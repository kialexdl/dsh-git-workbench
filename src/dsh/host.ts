import { sessionResolver } from './session.ts';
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
    const handleGitWorkbench = createGitWorkbenchHandler({ resolveSession: sessionResolver(webCtx) });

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
