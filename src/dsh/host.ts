import type { IncomingMessage, ServerResponse } from 'node:http';
import { createGitWorkbenchHandler } from '../../server/router.ts';
import { realtimeWatcher } from '../../server/realtimeWatcher.ts';

export const DSH_GIT_WORKBENCH_API_PREFIX = '/api/dsh-git-workbench';

export interface DshWebRoute {
  kind: 'exact' | 'prefix';
  path: string;
  handler: (req: IncomingMessage, res: ServerResponse, peer?: unknown) => void | Promise<void>;
  auth?: 'anonymous' | 'required' | 'deny';
}

export interface DshWebServerService {
  register(route: DshWebRoute): () => void;
}

export interface DshHostContext {
  effect(callback: () => void | (() => void), label?: string): () => void;
  inject(deps: readonly string[], callback: (ctx: DshHostContext & { webServer: DshWebServerService }) => void): () => void;
  logger?: {
    info?: (...args: unknown[]) => void;
    warn?: (...args: unknown[]) => void;
  };
}

export const name = 'dsh-git-workbench';

export function apply(ctx: DshHostContext): void {
  ctx.effect(() => () => {
    realtimeWatcher.stopWatchers();
  }, 'dsh-git-workbench: watcher cleanup');

  ctx.inject(['webServer'], (webCtx) => {
    const resolveSessionCwd = (
      sessionId: string
    ): { cwd?: string; name?: string } | null => {
      try {
        const anyCtx = ctx as unknown as {
          get?: (serviceName: string, strict?: boolean) => unknown;
          workingDirectory?: { get?: (session: object) => string };
          sessions?: {
            get?: (id: string) => { header?: { cwd?: string; title?: string }; cwd?: string } | undefined;
          };
          workspaceRegistry?: {
            list?: () => Array<{ name?: string; title?: string; path?: string; sessionIds?: string[] }>;
          };
        };
        const sessionsSvc = (typeof anyCtx.get === 'function' ? anyCtx.get('sessions', false) : anyCtx.sessions) as
          | {
              get?: (
                id: string
              ) => { header?: { cwd?: string; title?: string }; cwd?: string } | undefined;
            }
          | undefined;
        const session = sessionsSvc?.get?.(sessionId);
        const wdSvc = (typeof anyCtx.get === 'function' ? anyCtx.get('workingDirectory', false) : anyCtx.workingDirectory) as
          | { get?: (session: object) => string }
          | undefined;
        let projectedCwd: string | undefined;
        if (session) {
          try { projectedCwd = wdSvc?.get?.(session); } catch { /* older hosts may not provide this projection */ }
        }
        const cwd = projectedCwd || session?.header?.cwd || session?.cwd;

        const wsSvc = (typeof anyCtx.get === 'function' ? anyCtx.get('workspaceRegistry', false) : anyCtx.workspaceRegistry) as
          | {
              list?: () => Array<{ name?: string; title?: string; path?: string; sessionIds?: string[] }>;
            }
          | undefined;
        const wsList = wsSvc?.list?.() ?? [];
        const matchedWs = wsList.find(
          (w) => Array.isArray(w.sessionIds) && w.sessionIds.includes(sessionId)
        );

        if (cwd || matchedWs?.path) {
          return {
            cwd: cwd || matchedWs?.path,
            name: matchedWs?.title || matchedWs?.name || session?.header?.title,
          };
        }
      } catch {
        // Fallback to client-side session directory hooks
      }
      return null;
    };

    const handleGitWorkbench = createGitWorkbenchHandler({ resolveSessionCwd });

    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'prefix',
          path: DSH_GIT_WORKBENCH_API_PREFIX,
          auth: 'required',
          handler: async (req, res) => {
            try {
              const handled = await handleGitWorkbench(req, res);
              if (!handled && !res.writableEnded) {
                const body = JSON.stringify({ error: 'Not Found' });
                res.writeHead(404, {
                  'Content-Type': 'application/json; charset=utf-8',
                  'Content-Length': Buffer.byteLength(body),
                });
                res.end(body);
              }
            } catch (err) {
              if (!res.headersSent && !res.writableEnded) {
                const body = JSON.stringify({
                  error: (err as Error)?.message || 'DSH Git Workbench 内部错误',
                });
                res.writeHead(500, {
                  'Content-Type': 'application/json; charset=utf-8',
                  'Content-Length': Buffer.byteLength(body),
                });
                res.end(body);
              } else if (!res.writableEnded) {
                res.end();
              }
            }
          },
        }),
      'dsh-git-workbench: webserver routes'
    );

    webCtx.logger?.info?.(
      `[dsh-git-workbench] mounted HTTP + SSE routes at ${DSH_GIT_WORKBENCH_API_PREFIX}`
    );
  });
}
