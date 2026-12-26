import React, { useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import { DshGitWorkbenchApp } from '../App.tsx';
import { setPendingFocusFile } from '../state/workbenchMemoryStore.ts';
import { buildDshFileResourceAddresses } from '../utils/dshFileUri.ts';
import CLIENT_CSS_TEXT from './client.css?inline';

export const GIT_WORKBENCH_ID = 'dsh-git-workbench';
export const GIT_WORKBENCH_KIND = 'dsh-git-workbench';
const NS = 'dshGitWorkbench';
const API_BASE = '/api/dsh-git-workbench';
const RUNTIME_STYLE_ID = 'dsh-git-workbench-runtime-styles';

function ensureWorkbenchStylesMounted(): () => void {
  if (typeof document === 'undefined' || typeof CLIENT_CSS_TEXT !== 'string' || !CLIENT_CSS_TEXT) {
    return () => {};
  }
  try {
    const existing = document.getElementById(RUNTIME_STYLE_ID) as HTMLStyleElement | null;
    if (existing) {
      if (existing.textContent !== CLIENT_CSS_TEXT) {
        existing.textContent = CLIENT_CSS_TEXT;
      }
      return () => {};
    }
    const styleEl = document.createElement('style');
    styleEl.id = RUNTIME_STYLE_ID;
    styleEl.setAttribute('data-dsh-git-workbench', 'true');
    styleEl.textContent = CLIENT_CSS_TEXT;
    const mountTarget = document.head || document.documentElement;
    if (mountTarget) {
      mountTarget.appendChild(styleEl);
    }
    return () => {
      try {
        styleEl.remove();
      } catch {
        // Ignore cleanup errors during window teardown
      }
    };
  } catch {
    return () => {};
  }
}

type SnapshotSelectorHook<S> = <T>(selector: (snapshot: S) => T) => T | undefined;

interface SidebarRightTabInfoLike {
  readonly tab?: {
    readonly id?: string;
    readonly title?: string;
    readonly sessionId?: string;
    readonly visible?: boolean;
    readonly actions?: SidebarRightServiceLike & {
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
    readonly isFloating?: boolean;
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
  readonly workspaceId?: string;
  readonly defaultEnvironmentId?: string;
  readonly updatedAt?: string;
  readonly name?: string;
  readonly title?: string;
  readonly path?: string;
  readonly rootPath?: string;
  readonly sessionIds?: readonly string[];
}

interface DshEnvironment {
  readonly environmentId: string;
  readonly updatedAt: string;
  readonly resources: readonly { readonly kind: string; readonly path: string }[];
}

interface EnvironmentSource {
  getSnapshot(): readonly DshEnvironment[];
  subscribe(listener: () => void): () => void;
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
  readonly useProjection?: (key: 'workingDirectory' | 'workingDirectoryHost') => unknown;
  readonly useSessions?: SnapshotSelectorHook<DshSessionsStateLike>;
  readonly useWorkspaces?: SnapshotSelectorHook<DshWorkspacesStateLike>;
  readonly useGitWorkbenchEnvironments?: SnapshotSelectorHook<readonly DshEnvironment[]>;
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
  workspaces?: { readonly environments?: EnvironmentSource };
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
        inject?: () => { hooks: { gitWorkbenchEnvironments: EnvironmentSource } };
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
const noopEnvironmentsSelector = createNoopSelector<readonly DshEnvironment[]>();

// Only the workspace list is a standard sidebar hook. Keep a stable, empty
// source on rc.5 and follow the optional, independently updated 0.4 service.
function workspaceEnvironments(ctx: ClientContextLike): EnvironmentSource {
  let rows: readonly DshEnvironment[] = [];
  const listeners = new Set<() => void>();
  function publish(next: readonly DshEnvironment[]) {
    rows = next;
    for (const listener of listeners) listener();
  }
  ctx.inject?.(['workspaces'], (scope) => {
    const source = scope.workspaces?.environments;
    if (!source) return;
    scope.effect(() => {
      const sync = () => publish(source.getSnapshot());
      sync();
      const dispose = source.subscribe(sync);
      return () => {
        dispose();
        publish([]);
      };
    }, 'dsh-git-workbench: workspace environments');
  });
  return {
    getSnapshot: () => rows,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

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

function asNonEmptyString(value: unknown): string {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed;
  }
  return '';
}

function resolveTabTitle(rawTitle: unknown): string {
  if (typeof rawTitle === 'function') {
    try {
      return asNonEmptyString((rawTitle as () => unknown)()) || 'Git 工作台';
    } catch {
      return 'Git 工作台';
    }
  }
  return asNonEmptyString(rawTitle) || 'Git 工作台';
}

function extractWorkspaceList(state: DshWorkspacesStateLike | undefined | null): readonly DshWorkspaceRowLike[] {
  if (!state || typeof state !== 'object') return [];
  if (Array.isArray(state.items)) return state.items;
  if (Array.isArray(state.workspaces)) return state.workspaces;
  if (state.byId && typeof state.byId === 'object') {
    return Object.values(state.byId).filter(
      (item): item is DshWorkspaceRowLike => Boolean(item && typeof item === 'object')
    );
  }
  return [];
}

function GitWorkbenchTabTitle({ useTabInfo }: TabRuntimeProps): ReactNode {
  const useTabInfoHook = typeof useTabInfo === 'function' ? useTabInfo : noopUseTabInfo;
  let info: SidebarRightTabInfoLike | undefined;
  try {
    info = useTabInfoHook();
  } catch {
    info = undefined;
  }
  const titleText = resolveTabTitle(info?.tab?.title);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
      <GitWorkbenchIcon />
      <span>{titleText}</span>
    </span>
  );
}

function GitWorkbenchTabBody(props: TabRuntimeProps): ReactNode {
  const useTabInfoHook = typeof props.useTabInfo === 'function' ? props.useTabInfo : noopUseTabInfo;
  const useSessionHook =
    typeof props.useSession === 'function' ? props.useSession : noopSessionSelector;
  const useProjectionHook =
    typeof props.useProjection === 'function' ? props.useProjection : noopProjection;
  const useSessionsHook =
    typeof props.useSessions === 'function' ? props.useSessions : noopSessionsSelector;
  const useWorkspacesHook =
    typeof props.useWorkspaces === 'function' ? props.useWorkspaces : noopWorkspacesSelector;

  const useEnvironmentsHook = typeof props.useGitWorkbenchEnvironments === 'function'
    ? props.useGitWorkbenchEnvironments
    : noopEnvironmentsSelector;

  let info: SidebarRightTabInfoLike | undefined;
  try {
    info = useTabInfoHook();
  } catch {
    info = undefined;
  }
  const tabActions = info?.tab?.actions;
  const paneId = info?.panel?.isFloating ? undefined : info?.panel?.id;
  const tabVisible = info?.tab?.visible !== false;

  const propSessionId =
    asNonEmptyString(props.sessionId) ||
    asNonEmptyString(info?.tab?.sessionId) ||
    asNonEmptyString(info?.sidebar?.sessionId) ||
    asNonEmptyString(info?.pane?.sessionId) ||
    asNonEmptyString(info?.panel?.sessionId);

  let rawCurrentCatalogSessionId: unknown = '';
  try {
    rawCurrentCatalogSessionId = useSessionsHook((state) => {
      try {
        return asNonEmptyString(state?.current);
      } catch {
        return '';
      }
    });
  } catch {
    rawCurrentCatalogSessionId = '';
  }
  const currentCatalogSessionId = asNonEmptyString(rawCurrentCatalogSessionId);

  const effectiveSessionId = propSessionId || currentCatalogSessionId || '';

  // Current DSH exposes the committed directory as a session projection.
  let rawProjectedCwd: unknown = '';
  try {
    rawProjectedCwd = useProjectionHook('workingDirectory');
  } catch {
    rawProjectedCwd = '';
  }
  const projectedCwd = asNonEmptyString(rawProjectedCwd);

  // This projection exists on retained sessions, never on catalog rows. Do
  // not reinterpret a remote path as a similarly named local checkout.
  let sessionRemote = false;
  try {
    const host = useProjectionHook('workingDirectoryHost');
    sessionRemote = Boolean(host && typeof host === 'object' && 'id' in host && asNonEmptyString(host.id));
  } catch {
    // Older session providers may have no host projection.
  }

  let rawDirFromSession: unknown = '';
  try {
    rawDirFromSession = useSessionHook((snap) => {
      try {
        return (
          asNonEmptyString(snap?.projections?.workingDirectory) ||
          asNonEmptyString(snap?.projections?.cwd) ||
          asNonEmptyString(snap?.workingDirectory) ||
          asNonEmptyString(snap?.header?.cwd) ||
          asNonEmptyString(snap?.cwd)
        );
      } catch {
        return '';
      }
    });
  } catch {
    rawDirFromSession = '';
  }
  const dirFromSession = asNonEmptyString(rawDirFromSession);

  let rawTitleFromSession: unknown = '';
  try {
    rawTitleFromSession = useSessionHook((snap) => {
      try {
        return asNonEmptyString(snap?.title) || asNonEmptyString(snap?.header?.title);
      } catch {
        return '';
      }
    });
  } catch {
    rawTitleFromSession = '';
  }
  const titleFromSession = asNonEmptyString(rawTitleFromSession);

  let rawDirFromCatalog: unknown = '';
  try {
    rawDirFromCatalog = useSessionsHook((state) => {
      try {
        const sid = effectiveSessionId;
        if (!sid || !state) return '';
        const proj = state.projectionsBySession?.[sid];
        const row = state.byId?.[sid];
        return (
          asNonEmptyString(proj?.values?.workingDirectory) ||
          asNonEmptyString(row?.projectionValues?.workingDirectory) ||
          asNonEmptyString(proj?.workingDirectory) ||
          asNonEmptyString(proj?.cwd) ||
          asNonEmptyString(row?.workingDirectory) ||
          asNonEmptyString(row?.cwd) ||
          asNonEmptyString(row?.header?.cwd)
        );
      } catch {
        return '';
      }
    });
  } catch {
    rawDirFromCatalog = '';
  }
  const dirFromCatalog = asNonEmptyString(rawDirFromCatalog);

  let workspace: DshWorkspaceRowLike | undefined;
  try {
    workspace = useWorkspacesHook((state) => extractWorkspaceList(state).find(
      (row) => effectiveSessionId && Array.isArray(row?.sessionIds) && row.sessionIds.includes(effectiveSessionId)
    ));
  } catch {
    workspace = undefined;
  }
  const wsNameFromStore = asNonEmptyString(workspace?.title) || asNonEmptyString(workspace?.name);
  const wsPathFromStore = asNonEmptyString(workspace?.path) || asNonEmptyString(workspace?.rootPath);
  const workspaceId = asNonEmptyString(workspace?.workspaceId) || asNonEmptyString(workspace?.id);
  const environmentId = asNonEmptyString(workspace?.defaultEnvironmentId);
  let environmentRevision: unknown;
  try {
    environmentRevision = useEnvironmentsHook((rows) => {
      if (!environmentId || !Array.isArray(rows)) return '';
      const env = rows.find((row) => row.environmentId === environmentId);
      return env ? JSON.stringify([env.updatedAt, env.resources]) : '';
    });
  } catch {
    environmentRevision = '';
  }
  // Triggers an authoritative host re-resolve even if the main directory
  // stayed unchanged. Only the host chooses which directories to scan.
  const workspaceRevision = workspaceId
    ? JSON.stringify([asNonEmptyString(workspace?.updatedAt), environmentId, asNonEmptyString(environmentRevision)])
    : null;

  let rawTitleFromCatalog: unknown = '';
  try {
    rawTitleFromCatalog = useSessionsHook((state) => {
      try {
        const sid = effectiveSessionId;
        if (!sid || !state) return '';
        const row = state.byId?.[sid];
        return asNonEmptyString(row?.title) || asNonEmptyString(row?.displayTitle);
      } catch {
        return '';
      }
    });
  } catch {
    rawTitleFromCatalog = '';
  }
  const titleFromCatalog = asNonEmptyString(rawTitleFromCatalog);

  const sessionCwd = sessionRemote ? null : projectedCwd || dirFromCatalog || dirFromSession || wsPathFromStore || null;
  const sessionWorkspaceName = wsNameFromStore || titleFromCatalog || titleFromSession || null;

  const handleOpenSourceFileInDsh = useCallback(
    async (absPath: string, line?: number): Promise<boolean> => {
      if (sessionRemote) return false;
      const owner = typeof tabActions?.openResource === 'function' ? tabActions : activeSidebarRightService;
      const openResource = owner?.openResource;
      if (typeof openResource !== 'function') return false;

      const candidates = buildDshFileResourceAddresses({
        absPath,
        sessionId: effectiveSessionId || null,
        sessionCwd,
      });

      const options = {
        revealIfOpened: true,
        ...(paneId ? { paneId } : {}),
        ...(line && line > 0 ? { params: { line } } : {}),
      };

      for (const address of candidates) {
        try {
          const result = openResource.call(owner, address, options);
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
    [effectiveSessionId, sessionCwd, sessionRemote, tabActions, paneId]
  );

  useEffect(() => {
    ensureWorkbenchStylesMounted();
  }, []);

  useEffect(() => {
    if (!tabActions || typeof tabActions.bindCommands !== 'function') return;
    let disposer: unknown;
    try {
      disposer = tabActions.bindCommands({
        refresh: () => {
          window.dispatchEvent(new CustomEvent('dsh-git-workbench:refresh', {
            detail: { sessionId: effectiveSessionId },
          }));
        },
      });
    } catch {
      return;
    }
    if (typeof disposer === 'function') {
      return () => {
        try {
          (disposer as () => void)();
        } catch {
          // Ignore host cleanup errors during tab unmount
        }
      };
    }
  }, [tabActions, effectiveSessionId]);

  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        minHeight: 0,
        minWidth: 0,
        flex: '1 1 0%',
        display: 'flex',
        overflow: 'hidden',
      }}
    >
      <DshGitWorkbenchApp
        embedded
        apiBase={API_BASE}
        sessionId={effectiveSessionId || null}
        sessionCwd={sessionCwd}
        sessionWorkspaceName={sessionWorkspaceName}
        sessionWorkspaceId={workspaceId || null}
        sessionWorkspaceRevision={workspaceRevision}
        sessionRemote={sessionRemote}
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
  ctx.effect(() => ensureWorkbenchStylesMounted(), 'dsh-git-workbench: runtime styles');

  activeSidebarRightService = ctx.sidebarRight ?? null;
  ctx.effect(() => () => {
    if (activeSidebarRightService === (ctx.sidebarRight ?? null)) {
      activeSidebarRightService = null;
    }
  }, 'dsh-git-workbench: sidebarRight ref cleanup');

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-git-workbench: locale');
  const t = ctx.locale.bind(NS);
  const environments = workspaceEnvironments(ctx);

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
            inject: () => ({ hooks: { gitWorkbenchEnvironments: environments } }),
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
                const file = target as { sessionId?: unknown; paneId?: unknown } | null;
                const sessionId = asNonEmptyString(file?.sessionId);
                const paneId = asNonEmptyString(file?.paneId);
                if (!filePath || !sessionId) return [];
                return [{
                  id: 'dsh-git-workbench:locate-file',
                  label: t('locateInGitWorkbench'),
                  run: () => {
                    ctx.sidebarRight?.openTab?.(GIT_WORKBENCH_KIND, {
                      revealIfOpened: true,
                      ...(paneId ? { paneId } : {}),
                    });
                    setPendingFocusFile(filePath, sessionId);
                    window.dispatchEvent(
                      new CustomEvent('dsh-git-workbench:focus-file', {
                        detail: { path: filePath, sessionId },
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
