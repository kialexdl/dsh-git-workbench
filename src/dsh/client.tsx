import React, { useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import { DshGitWorkbenchApp } from '../App.tsx';
import { setPendingFocusFile } from '../state/workbenchMemoryStore.ts';
import { buildDshFileResourceAddresses } from '../utils/dshFileUri.ts';
import './client.css';

export const GIT_WORKBENCH_ID = 'dsh-git-workbench';
export const GIT_WORKBENCH_KIND = 'dsh-git-workbench';
const NS = 'dshGitWorkbench';
const API_BASE = '/api/dsh-git-workbench';

type SnapshotSelectorHook<S> = <T>(selector: (snapshot: S) => T) => T | undefined;

interface SidebarRightTabInfoLike {
  readonly tab?: {
    readonly id?: string;
    readonly title?: string;
    readonly sessionId?: string;
    readonly visible?: boolean;
    readonly actions?: {
      bindCommands(commands: { readonly refresh?: () => void }): () => void;
    };
  };
  readonly sidebar?: {
    readonly sessionId?: string;
  };
  readonly pane?: {
    readonly id?: string;
    readonly sessionId?: string;
  };
  readonly panel?: {
    readonly id?: string;
    readonly sessionId?: string;
  };
}

interface SidebarRightServiceLike {
  openResource?(
    address: string,
    options?: {
      readonly paneId?: string;
      readonly replaceTab?: boolean;
      readonly revealIfOpened?: boolean;
      readonly destination?: 'sidebar' | 'float';
      readonly params?: { readonly line?: number };
    }
  ): unknown;
  openTab?(kind: string, options?: Record<string, unknown>): unknown;
}

interface ContextMenusServiceLike {
  register?(contribution: {
    id: string;
    target: string;
    order?: number;
    resolve: (target: unknown, signal?: AbortSignal) => readonly unknown[];
  }): () => void;
}

interface DshSessionSummaryLike {
  readonly id?: string;
  readonly cwd?: string;
  readonly workingDirectory?: string;
  readonly title?: string;
  readonly displayTitle?: string;
  readonly projectionValues?: { readonly workingDirectory?: string | null };
  readonly header?: {
    readonly cwd?: string;
    readonly title?: string;
  };
}

interface DshSessionsStateLike {
  readonly current?: string;
  readonly byId?: Record<string, DshSessionSummaryLike | undefined>;
  readonly projectionsBySession?: Record<
    string,
    { readonly workingDirectory?: string; readonly cwd?: string; readonly values?: { readonly workingDirectory?: string | null } } | undefined
  >;
}

interface DshSessionSnapshotLike {
  readonly id?: string;
  readonly cwd?: string;
  readonly workingDirectory?: string;
  readonly title?: string;
  readonly header?: {
    readonly cwd?: string;
    readonly title?: string;
  };
  readonly projections?: {
    readonly workingDirectory?: string;
    readonly cwd?: string;
  };
}

interface DshWorkspaceRowLike {
  readonly id?: string;
  readonly name?: string;
  readonly title?: string;
  readonly path?: string;
  readonly rootPath?: string;
  readonly sessionIds?: readonly string[];
}

interface DshWorkspacesStateLike {
  readonly items?: readonly DshWorkspaceRowLike[];
  readonly workspaces?: readonly DshWorkspaceRowLike[];
  readonly byId?: Record<string, DshWorkspaceRowLike | undefined>;
}

interface TabRuntimeProps {
  readonly sessionId?: string;
  readonly useTabInfo?: () => SidebarRightTabInfoLike;
  readonly useSession?: SnapshotSelectorHook<DshSessionSnapshotLike>;
  readonly useProjection?: (key: 'workingDirectory') => string | null | undefined;
  readonly useSessions?: SnapshotSelectorHook<DshSessionsStateLike>;
  readonly useWorkspaces?: SnapshotSelectorHook<DshWorkspacesStateLike>;
}

interface ClientContextLike {
  effect(callback: () => void | (() => void), label?: string): () => void;
  inject?: (
    deps: readonly string[],
    callback: (ctx: ClientContextLike & { contextMenus?: ContextMenusServiceLike }) => void
  ) => () => void;
  locale: {
    register(ns: string, dictionaries: Record<string, Record<string, string>>): () => void;
    bind(ns: string): (key: string) => string;
  };
  sidebarRight?: SidebarRightServiceLike;
  sidebarRightTabs: {
    register(definition: {
      id: string;
      kind: string;
      priority: 'builtin' | 'extension';
      title: () => string;
      guide?: readonly {
        id: string;
        order: number;
        title: () => string;
        description: () => string;
        icon: (props: { className?: string }) => ReactNode;
      }[];
    }): () => void;
  };
  slots: {
    inject(slotName: string, factory: () => () => void): () => void;
    register(
      descriptor: {
        name: string;
        key: string;
        locale?: string;
      },
      component: (props: TabRuntimeProps) => ReactNode
    ): () => void;
  };
}

let activeSidebarRightService: SidebarRightServiceLike | null = null;

const zh = {
  title: 'Git 工作台',
  guideTitle: '当前会话 Git 工作台',
  guideDescription: '自动跟随当前会话工作区，提供分支拓扑图、Changelists、Hunk 级 Diff 与交互式变基',
  locateInGitWorkbench: '在 Git 工作台中查看变更',
};

const en = {
  title: 'Git Workbench',
  guideTitle: 'Session Git Workbench',
  guideDescription: 'Automatically tracks the active session workspace with commit graph, changelists, hunk diff, and interactive rebase',
  locateInGitWorkbench: 'Show in Git Workbench',
};

function noopUseTabInfo(): SidebarRightTabInfoLike | undefined {
  return undefined;
}

function createNoopSelector<S>(): SnapshotSelectorHook<S> {
  return <T,>(_selector: (snapshot: S) => T): T | undefined => undefined;
}

const noopProjection = (): undefined => undefined;
const noopSessionSelector = createNoopSelector<DshSessionSnapshotLike>();
const noopSessionsSelector = createNoopSelector<DshSessionsStateLike>();
const noopWorkspacesSelector = createNoopSelector<DshWorkspacesStateLike>();

function GitWorkbenchIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width="16"
      height="16"
      aria-hidden="true"
    >
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="9" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M18 11.5c0 4.5-6 4.5-12 4.5" />
    </svg>
  );
}

function GitWorkbenchTabTitle({ useTabInfo }: TabRuntimeProps): ReactNode {
  const info = (useTabInfo ?? noopUseTabInfo)();
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
      <GitWorkbenchIcon />
      <span>{info?.tab?.title || 'Git 工作台'}</span>
    </span>
  );
}

function GitWorkbenchTabBody(props: TabRuntimeProps): ReactNode {
  const useTabInfoHook = props.useTabInfo ?? noopUseTabInfo;
  const useSessionHook = props.useSession ?? noopSessionSelector;
  const useProjectionHook = props.useProjection ?? noopProjection;
  const useSessionsHook = props.useSessions ?? noopSessionsSelector;
  const useWorkspacesHook = props.useWorkspaces ?? noopWorkspacesSelector;

  const info = useTabInfoHook();
  const bindCommands = info?.tab?.actions?.bindCommands;
  const tabVisible = info?.tab?.visible !== false;

  const propSessionId =
    props.sessionId ||
    info?.tab?.sessionId ||
    info?.sidebar?.sessionId ||
    info?.pane?.sessionId ||
    info?.panel?.sessionId ||
    '';

  const currentCatalogSessionId =
    useSessionsHook((state) => {
      try {
        return state?.current || '';
      } catch {
        return '';
      }
    }) || '';

  const effectiveSessionId = propSessionId || currentCatalogSessionId || '';
  // Current DSH exposes the committed directory as a session projection.
  const projectedCwd = useProjectionHook('workingDirectory');

  const dirFromSession =
    useSessionHook((snap) => {
      try {
        return (
          snap?.projections?.workingDirectory ||
          snap?.projections?.cwd ||
          snap?.workingDirectory ||
          snap?.header?.cwd ||
          snap?.cwd ||
          ''
        );
      } catch {
        return '';
      }
    }) || '';

  const titleFromSession =
    useSessionHook((snap) => {
      try {
        return snap?.title || snap?.header?.title || '';
      } catch {
        return '';
      }
    }) || '';

  const dirFromCatalog =
    useSessionsHook((state) => {
      try {
        const sid = effectiveSessionId;
        if (!sid || !state) return '';
        const proj = state.projectionsBySession?.[sid];
        const row = state.byId?.[sid];
        return (
          proj?.values?.workingDirectory ||
          row?.projectionValues?.workingDirectory ||
          proj?.workingDirectory ||
          proj?.cwd ||
          row?.workingDirectory ||
          row?.cwd ||
          row?.header?.cwd ||
          ''
        );
      } catch {
        return '';
      }
    }) || '';

  const wsNameFromStore =
    useWorkspacesHook((state) => {
      try {
        const sid = effectiveSessionId;
        if (!sid || !state) return '';
        const list =
          state.items ??
          state.workspaces ??
          (state.byId ? Object.values(state.byId) : []);
        const hit = list.find(
          (w) => w && Array.isArray(w.sessionIds) && w.sessionIds.includes(sid)
        );
        return hit?.title || hit?.name || '';
      } catch {
        return '';
      }
    }) || '';

  const wsPathFromStore =
    useWorkspacesHook((state) => {
      try {
        const sid = effectiveSessionId;
        if (!sid || !state) return '';
        const list =
          state.items ??
          state.workspaces ??
          (state.byId ? Object.values(state.byId) : []);
        const hit = list.find(
          (w) => w && Array.isArray(w.sessionIds) && w.sessionIds.includes(sid)
        );
        return hit?.path || hit?.rootPath || '';
      } catch {
        return '';
      }
    }) || '';

  const titleFromCatalog = useSessionsHook((state) => {
    const row = state?.byId?.[effectiveSessionId];
    return row?.title || row?.displayTitle || '';
  }) || '';

  const sessionCwd = projectedCwd || dirFromCatalog || dirFromSession || wsPathFromStore || null;
  const sessionWorkspaceName = wsNameFromStore || titleFromCatalog || titleFromSession || null;

  const handleOpenSourceFileInDsh = useCallback(
    async (absPath: string, line?: number): Promise<boolean> => {
      const openResource = activeSidebarRightService?.openResource;
      if (typeof openResource !== 'function') return false;

      const candidates = buildDshFileResourceAddresses({
        absPath,
        sessionId: effectiveSessionId || null,
        sessionCwd,
      });

      const options = {
        revealIfOpened: true,
        ...(line && line > 0 ? { params: { line } } : {}),
      };

      for (const address of candidates) {
        try {
          const result = openResource.call(activeSidebarRightService, address, options);
          if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
            await (result as PromiseLike<unknown>);
          }
          return true;
        } catch {
          // Try next canonical resource URI format
        }
      }
      return false;
    },
    [effectiveSessionId, sessionCwd]
  );

  useEffect(() => {
    if (!bindCommands) return;
    return bindCommands({
      refresh: () => {
        window.dispatchEvent(new CustomEvent('dsh-git-workbench:refresh'));
      },
    });
  }, [bindCommands]);

  return (
    <div style={{ height: '100%', width: '100%', minHeight: 0, display: 'flex' }}>
      <DshGitWorkbenchApp
        embedded
        apiBase={API_BASE}
        sessionId={effectiveSessionId || null}
        sessionCwd={sessionCwd}
        sessionWorkspaceName={sessionWorkspaceName}
        tabVisible={tabVisible}
        onOpenSourceFile={handleOpenSourceFileInDsh}
      />
    </div>
  );
}

function extractPathFromDshFileTarget(target: unknown): string {
  if (!target || typeof target !== 'object') return '';
  const obj = target as Record<string, unknown>;
  for (const key of ['path', 'filePath', 'relPath', 'fullPath', 'address']) {
    const val = obj[key];
    if (typeof val === 'string' && val.trim()) return val.trim();
  }
  return '';
}

export const inject = ['slots', 'locale', 'sidebarRightTabs', 'sidebarRight'] as const;

export function apply(ctx: ClientContextLike): void {
  activeSidebarRightService = ctx.sidebarRight ?? null;
  ctx.effect(() => () => {
    if (activeSidebarRightService === (ctx.sidebarRight ?? null)) {
      activeSidebarRightService = null;
    }
  }, 'dsh-git-workbench: sidebarRight ref cleanup');

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-git-workbench: locale');
  const t = ctx.locale.bind(NS);

  ctx.effect(
    () =>
      ctx.sidebarRightTabs.register({
        id: GIT_WORKBENCH_ID,
        kind: GIT_WORKBENCH_KIND,
        priority: 'extension',
        title: () => t('title'),
        guide: [
          {
            id: 'git-workbench',
            order: 60,
            title: () => t('guideTitle'),
            description: () => t('guideDescription'),
            icon: GitWorkbenchIcon,
          },
        ],
      }),
    'dsh-git-workbench: right sidebar tab type'
  );

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.pane.tab', () =>
        ctx.slots.register(
          {
            name: 'sidebar.right.pane.tab',
            key: GIT_WORKBENCH_ID,
            locale: NS,
          },
          GitWorkbenchTabBody
        )
      ),
    'dsh-git-workbench: right sidebar tab body'
  );

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.pane.tab.title', () =>
        ctx.slots.register(
          {
            name: 'sidebar.right.pane.tab.title',
            key: GIT_WORKBENCH_ID,
          },
          GitWorkbenchTabTitle
        )
      ),
    'dsh-git-workbench: right sidebar tab title'
  );

  // Optional non-blocking integration with DSH's native right-click context menu service
  if (typeof ctx.inject === 'function') {
    try {
      ctx.inject(['contextMenus'], (menuCtx) => {
        const reg = menuCtx.contextMenus?.register;
        if (typeof reg !== 'function') return;
        menuCtx.effect(
          () =>
            reg.call(menuCtx.contextMenus, {
              id: 'dsh-git-workbench:locate-file',
              target: 'file',
              order: 85,
              resolve: (target: unknown) => {
                const filePath = extractPathFromDshFileTarget(target);
                if (!filePath) return [];
                return [{
                  id: 'dsh-git-workbench:locate-file',
                  label: t('locateInGitWorkbench'),
                  run: () => {
                    setPendingFocusFile(filePath);
                    try {
                      ctx.sidebarRight?.openTab?.(GIT_WORKBENCH_KIND, { revealIfOpened: true });
                    } catch {
                      // Tab may already be open in right sidebar
                    }
                    window.dispatchEvent(
                      new CustomEvent('dsh-git-workbench:focus-file', {
                        detail: { path: filePath },
                      })
                    );
                  },
                }];
              },
            }),
          'dsh-git-workbench: DSH native file context menu'
        );
      });
    } catch {
      // Ignore if contextMenus service is not registered in this DSH build
    }
  }
}
