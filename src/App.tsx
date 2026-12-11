import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, FolderGit2, FolderSearch, Loader2, RefreshCw, Sparkles } from 'lucide-react';
import { gitBridge, GitCommandResultDTO, setGitBridgeApiBase } from './api/gitBridge';
import { BatchPullDrawer } from './components/BatchPullDrawer';
import { ContextMenuProvider } from './components/ContextMenu';
import { MultiRepoBoard } from './components/MultiRepoBoard';
import { PushBranchModal } from './components/PushBranchModal';
import { PyCharmGitWorkbench } from './components/pycharm/PyCharmGitWorkbench';
import { SourceFilePreviewModal } from './components/SourceFilePreviewModal';
import { TopBar } from './components/TopBar';
import { WorkspaceBindModal } from './components/WorkspaceBindModal';
import {
  consumePendingFocusFile,
  getAppMemory,
  setAppMemory,
} from './state/workbenchMemoryStore';
import { joinRepoPath } from './utils/dshFileUri';
import {
  BatchRepoTask,
  CommitNode,
  CommitSelectionPayload,
  DiffHunk,
  EnvironmentInfo,
  GitConsoleEntry,
  PullStrategy,
  RebasePlanItem,
  Repository,
  Workspace,
} from './types/git';

function nowTimeStr(): string {
  return new Date().toTimeString().slice(0, 8);
}

function normalizeRepository(raw: Repository): Repository {
  return {
    ...raw,
    changes: Array.isArray(raw.changes)
      ? raw.changes.map((c) => ({
          ...c,
          hunks: Array.isArray(c.hunks) ? c.hunks : [],
        }))
      : [],
    commits: Array.isArray(raw.commits)
      ? raw.commits.map((c) => ({
          ...c,
          parents: Array.isArray(c.parents) ? c.parents : [],
          refs: Array.isArray(c.refs) ? c.refs : [],
          files: Array.isArray(c.files) ? c.files : [],
        }))
      : [],
    branches: Array.isArray(raw.branches) ? raw.branches : [],
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    remotes: Array.isArray(raw.remotes) ? raw.remotes : [],
    changelists: Array.isArray(raw.changelists) ? raw.changelists : [],
    shelves: Array.isArray(raw.shelves)
      ? raw.shelves.map((s) => ({
          ...s,
          files: Array.isArray(s.files) ? s.files : [],
        }))
      : [],
    stashes: Array.isArray(raw.stashes)
      ? raw.stashes.map((s) => ({
          ...s,
          files: Array.isArray(s.files) ? s.files : [],
        }))
      : [],
    commitHistory: Array.isArray(raw.commitHistory) ? raw.commitHistory : [],
  };
}

function normalizeWorkspace(raw: Workspace): Workspace {
  return {
    ...raw,
    repos: Array.isArray(raw.repos) ? raw.repos.map(normalizeRepository) : [],
  };
}

interface WorkbenchErrorBoundaryProps {
  embedded: boolean;
  resetKey: string;
  children: ReactNode;
}

interface WorkbenchErrorBoundaryState {
  error: Error | null;
}

class WorkbenchErrorBoundary extends Component<
  WorkbenchErrorBoundaryProps,
  WorkbenchErrorBoundaryState
> {
  state: WorkbenchErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): WorkbenchErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[dsh-git-workbench] Uncaught render error:', error, info.componentStack);
  }

  componentDidUpdate(prevProps: WorkbenchErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render(): ReactNode {
    if (this.state.error) {
      return (
        <div
          className={
            this.props.embedded
              ? 'dsh-git-workbench-root h-full w-full min-h-0 flex items-center justify-center bg-[#1E1F22] text-[#DFE1E5] p-6'
              : 'dsh-git-workbench-root h-screen w-screen flex items-center justify-center bg-[#1E1F22] text-[#DFE1E5] p-6'
          }
        >
          <div className="w-full max-w-md bg-[#2B2D30] border border-[#F75464]/50 rounded-lg p-5 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-[#F75464] text-sm font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Git 工作台发生异常</span>
            </div>
            <p className="text-xs font-mono text-[#9DA0A8] break-all">
              {this.state.error.message || String(this.state.error)}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => this.setState({ error: null })}
                className="h-8 px-3.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>重新加载工作台</span>
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export interface DshGitWorkbenchAppProps {
  embedded?: boolean;
  apiBase?: string;
  sessionId?: string | null;
  sessionCwd?: string | null;
  sessionWorkspaceName?: string | null;
  tabVisible?: boolean;
  onOpenSourceFile?: (absPath: string, line?: number) => boolean | Promise<boolean>;
}

function DshGitWorkbenchAppInner({
  embedded = false,
  apiBase = '/api',
  sessionId = null,
  sessionCwd = null,
  sessionWorkspaceName = null,
  tabVisible = true,
  onOpenSourceFile,
}: DshGitWorkbenchAppProps) {
  useMemo(() => {
    setGitBridgeApiBase(apiBase);
  }, [apiBase]);

  const sessionScoped = embedded && Boolean(sessionId || sessionCwd);
  const scopeKey = sessionScoped
    ? `${sessionId ?? ''}::${sessionCwd ?? ''}`
    : embedded
    ? '__embedded_default__'
    : '__standalone__';

  const initialCache = useMemo(() => getAppMemory(scopeKey), []);

  const [workspaces, setWorkspaces] = useState<Workspace[]>(
    () => initialCache?.workspaces ?? []
  );
  const [initialLoading, setInitialLoading] = useState<boolean>(
    () => !(initialCache && initialCache.workspaces.length > 0 && initialCache.activeWorkspaceId)
  );
  const [loadError, setLoadError] = useState<string | null>(null);
  const [environment, setEnvironment] = useState<EnvironmentInfo | null>(
    () => initialCache?.environment ?? null
  );

  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(
    () => initialCache?.activeWorkspaceId ?? null
  );
  const [activeRepoId, setActiveRepoId] = useState<string | null>(
    () => initialCache?.activeRepoId ?? null
  );
  const [selectedRepoIds, setSelectedRepoIds] = useState<string[]>(
    () => initialCache?.selectedRepoIds ?? []
  );
  const [consoleLogs, setConsoleLogs] = useState<GitConsoleEntry[]>(
    () => initialCache?.consoleLogs ?? []
  );

  const [bindModalOpen, setBindModalOpen] = useState(false);
  const [batchDrawerOpen, setBatchDrawerOpen] = useState(false);
  const [pushModalRepoId, setPushModalRepoId] = useState<string | null>(null);
  const [pullStrategy, setPullStrategy] = useState<PullStrategy>(
    () => initialCache?.pullStrategy ?? 'rebase'
  );
  const [batchConcurrency, setBatchConcurrency] = useState<number>(
    () => initialCache?.batchConcurrency ?? 6
  );
  const [batchTasks, setBatchTasks] = useState<BatchRepoTask[]>([]);
  const [isBatchRunning, setIsBatchRunning] = useState(false);

  const [autoSyncEnabled, setAutoSyncEnabled] = useState<boolean>(
    () => initialCache?.autoSyncEnabled ?? true
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [busyAction, setBusyAction] = useState<{
    repoId: string;
    kind: 'pull' | 'fetch' | 'push' | 'checkout';
  } | null>(null);
  const [quickBindingCwd, setQuickBindingCwd] = useState(false);
  const [initializingDemo, setInitializingDemo] = useState(false);
  const [initializingGit, setInitializingGit] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [sourcePreview, setSourcePreview] = useState<{
    repoId: string;
    repoName: string;
    filePath: string;
    refHash?: string;
    line?: number;
  } | null>(null);
  const [focusFileRequest, setFocusFileRequest] = useState<{
    repoId: string;
    relPath: string;
    nonce: number;
  } | null>(null);

  const resolveSeqRef = useRef(0);
  const prevScopeKeyRef = useRef(scopeKey);
  const lastResolvedKeyRef = useRef(initialCache?.lastResolvedKey ?? '');
  const lastFetchedAtRef = useRef(initialCache?.lastFetchedAt ?? 0);
  const activeWorkspaceIdRef = useRef<string | null>(activeWorkspaceId);
  activeWorkspaceIdRef.current = activeWorkspaceId;
  const lastActionSyncMapRef = useRef<Record<string, number>>({});
  const lastSseRefreshAtRef = useRef<number>(initialCache?.lastFetchedAt ?? 0);

  const skipNextPersistForScopeRef = useRef<string | null>(null);

  // If the user switches to a different DSH session while mounted, restore its cached state if available
  useEffect(() => {
    if (prevScopeKeyRef.current === scopeKey) return;
    prevScopeKeyRef.current = scopeKey;
    skipNextPersistForScopeRef.current = scopeKey;
    const cached = getAppMemory(scopeKey);
    if (cached && cached.workspaces.length > 0 && cached.activeWorkspaceId) {
      lastResolvedKeyRef.current = cached.lastResolvedKey;
      lastFetchedAtRef.current = cached.lastFetchedAt;
      activeWorkspaceIdRef.current = cached.activeWorkspaceId;
      setWorkspaces(cached.workspaces);
      setEnvironment(cached.environment);
      setActiveWorkspaceId(cached.activeWorkspaceId);
      setActiveRepoId(cached.activeRepoId);
      setSelectedRepoIds(cached.selectedRepoIds);
      setConsoleLogs(cached.consoleLogs);
      setPullStrategy(cached.pullStrategy);
      setBatchConcurrency(cached.batchConcurrency);
      setAutoSyncEnabled(cached.autoSyncEnabled);
      setInitialLoading(false);
      setLoadError(null);
    } else {
      lastResolvedKeyRef.current = '';
      lastFetchedAtRef.current = 0;
      activeWorkspaceIdRef.current = null;
      setActiveWorkspaceId(null);
      setActiveRepoId(null);
    }
  }, [scopeKey]);

  // Persist current scope snapshot in module memory so returning from a DSH source-file tab restores immediately
  useEffect(() => {
    if (skipNextPersistForScopeRef.current === scopeKey) {
      skipNextPersistForScopeRef.current = null;
      return;
    }
    if (workspaces.length === 0 && lastFetchedAtRef.current === 0) {
      return;
    }
    setAppMemory(scopeKey, {
      workspaces,
      environment,
      activeWorkspaceId,
      activeRepoId,
      selectedRepoIds,
      consoleLogs,
      pullStrategy,
      batchConcurrency,
      autoSyncEnabled,
      lastResolvedKey: lastResolvedKeyRef.current,
      lastFetchedAt: lastFetchedAtRef.current,
    });
  }, [
    scopeKey,
    workspaces,
    environment,
    activeWorkspaceId,
    activeRepoId,
    selectedRepoIds,
    consoleLogs,
    pullStrategy,
    batchConcurrency,
    autoSyncEnabled,
  ]);

  const activeWorkspace = useMemo(
    () =>
      sessionScoped
        ? workspaces.find((w) => w.id === activeWorkspaceId) ?? null
        : workspaces.find((w) => w.id === activeWorkspaceId) ?? workspaces[0] ?? null,
    [sessionScoped, workspaces, activeWorkspaceId]
  );

  const syncIntervalSec = useMemo(() => {
    const raw = activeWorkspace?.autoFetchSec ?? 120;
    return Math.min(300, Math.max(60, Math.round(raw)));
  }, [activeWorkspace?.autoFetchSec]);

  const activeRepo = useMemo(
    () => activeWorkspace?.repos.find((r) => r.id === activeRepoId) ?? null,
    [activeWorkspace, activeRepoId]
  );

  const pushModalRepo = useMemo(
    () => activeWorkspace?.repos.find((r) => r.id === pushModalRepoId) ?? null,
    [activeWorkspace, pushModalRepoId]
  );

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  const appendConsole = useCallback(
    (
      repoName: string,
      cwd: string,
      command: string,
      output: string,
      exitCode = 0,
      durationMs = 0
    ) => {
      setConsoleLogs((prev) => [
        {
          id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: nowTimeStr(),
          repoName,
          cwd,
          command,
          exitCode,
          durationMs,
          output,
        },
        ...prev.slice(0, 149),
      ]);
    },
    []
  );

  const recordCliResult = useCallback(
    (repo: Repository, cmdResult: GitCommandResultDTO) => {
      const out =
        [cmdResult.stdout, cmdResult.stderr].filter(Boolean).join('\n').trim() ||
        '(completed with no output)';
      appendConsole(
        repo.name,
        repo.path,
        cmdResult.command,
        out,
        cmdResult.exitCode,
        cmdResult.durationMs
      );
    },
    [appendConsole]
  );

  const replaceRepoInWorkspaces = useCallback((nextRepo: Repository) => {
    if (!nextRepo || typeof nextRepo !== 'object' || !nextRepo.id) return;
    const normalized = normalizeRepository(nextRepo);
    setWorkspaces((prev) =>
      prev.map((ws) =>
        ws.repos.some((r) => r.id === normalized.id)
          ? {
              ...ws,
              repos: ws.repos.map((r) => (r.id === normalized.id ? normalized : r)),
            }
          : ws
      )
    );
  }, []);

  const upsertWorkspace = useCallback((nextWs: Workspace) => {
    if (!nextWs || typeof nextWs !== 'object' || !nextWs.id) return;
    const normalized = normalizeWorkspace(nextWs);
    setWorkspaces((prev) => {
      const exists = prev.some((w) => w.id === normalized.id);
      return exists ? prev.map((w) => (w.id === normalized.id ? normalized : w)) : [...prev, normalized];
    });
  }, []);

  const syncSessionWorkspace = useCallback(
    async (force = false) => {
      if (!sessionScoped) return;
      if (!tabVisible) return;

      const nextKey = `${sessionId ?? ''}::${sessionCwd ?? ''}`;
      if (!force && lastResolvedKeyRef.current === nextKey && activeWorkspaceIdRef.current) {
        setInitialLoading(false);
        return;
      }

      const seq = ++resolveSeqRef.current;
      // Only show full-screen loading spinner when we do not yet have any workspace loaded
      if (!activeWorkspaceIdRef.current) {
        setInitialLoading(true);
      }
      setLoadError(null);

      try {
        const res = await gitBridge.resolveSessionWorkspace({
          rootPath: sessionCwd ?? undefined,
          sessionId: sessionId ?? undefined,
          name: sessionWorkspaceName ?? undefined,
        });
        if (seq !== resolveSeqRef.current) return;

        if (res?.workspace && typeof res.workspace === 'object') {
          const resolvedWs = normalizeWorkspace(res.workspace);
          const isDifferentWorkspace = activeWorkspaceIdRef.current !== resolvedWs.id;
          lastResolvedKeyRef.current = nextKey;
          lastFetchedAtRef.current = Date.now();
          upsertWorkspace(resolvedWs);
          setActiveWorkspaceId(resolvedWs.id);

          const repoList = resolvedWs.repos;
          setActiveRepoId((prevRepoId) => {
            if (repoList.length === 1) return repoList[0].id;
            if (!isDifferentWorkspace && prevRepoId && repoList.some((r) => r.id === prevRepoId)) {
              return prevRepoId;
            }
            return null;
          });

          if (isDifferentWorkspace) {
            setSelectedRepoIds([]);
            setBatchTasks([]);
            appendConsole(
              'Session',
              resolvedWs.rootPath,
              `resolve-session-workspace (${repoList.length} repos)`,
              `已自动切换至当前会话工作区 ${resolvedWs.rootPath}${
                repoList.length > 0 ? ` (${repoList.length} 个 Git 仓库)` : ' (未检测到 Git 仓库)'
              }`
            );
          }
        } else {
          setActiveWorkspaceId(null);
          setActiveRepoId(null);
        }
      } catch (err) {
        if (seq !== resolveSeqRef.current) return;
        setLoadError((err as Error).message || '无法解析当前会话工作区');
      } finally {
        if (seq === resolveSeqRef.current) {
          setInitialLoading(false);
        }
      }
    },
    [sessionScoped, sessionId, sessionCwd, sessionWorkspaceName, tabVisible, upsertWorkspace, appendConsole]
  );

  const loadWorkspaces = useCallback(async (force = false) => {
    if (!force && activeWorkspaceIdRef.current && lastFetchedAtRef.current > 0) {
      setInitialLoading(false);
      return;
    }
    if (!activeWorkspaceIdRef.current) {
      setInitialLoading(true);
    }
    setLoadError(null);
    try {
      const res = await gitBridge.getWorkspaces();
      if (!Array.isArray(res?.workspaces)) {
        throw new Error('后端返回的 workspaces 数据格式无效，请检查插件服务端是否正常启动');
      }
      const normalizedList = res.workspaces.map(normalizeWorkspace);
      lastFetchedAtRef.current = Date.now();
      setWorkspaces(normalizedList);
      setEnvironment(res.environment ?? null);
      setActiveWorkspaceId((prev) =>
        prev && normalizedList.some((w) => w.id === prev)
          ? prev
          : res.activeWorkspaceId ?? normalizedList[0]?.id ?? null
      );
    } catch (err) {
      setLoadError((err as Error).message || '无法连接 Git Workbench 后端服务');
    } finally {
      setInitialLoading(false);
    }
  }, []);

  // Resolve current session workspace automatically in DSH mode, or load bound workspaces in standalone mode
  useEffect(() => {
    if (sessionScoped) {
      void syncSessionWorkspace(false);
    } else {
      void loadWorkspaces(false);
    }
  }, [sessionScoped, syncSessionWorkspace, loadWorkspaces]);

  // When returning to this DSH tab, preserve existing state without forcing a reload;
  // only resolve if nothing has been loaded yet.
  const prevVisibleRef = useRef(tabVisible);
  useEffect(() => {
    const becameVisible = !prevVisibleRef.current && tabVisible;
    prevVisibleRef.current = tabVisible;
    if (becameVisible && sessionScoped && !activeWorkspaceIdRef.current) {
      void syncSessionWorkspace(false);
    }
  }, [tabVisible, sessionScoped, syncSessionWorkspace]);

  // Subscribe to backend fs.watch SSE events for real-time status updates (throttled to 1-5 min)
  useEffect(() => {
    if (!autoSyncEnabled || workspaces.length === 0 || (embedded && !tabVisible)) return;

    const minCooldownMs = syncIntervalSec * 1000;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let refreshing = false;
    const pendingRepoIds = new Set<string>();

    const flushRefresh = async () => {
      if (refreshing) return;
      const batch = Array.from(pendingRepoIds);
      pendingRepoIds.clear();
      if (batch.length === 0) return;

      refreshing = true;
      lastSseRefreshAtRef.current = Date.now();
      try {
        if (sessionScoped && (sessionCwd || sessionId)) {
          const res = await gitBridge.resolveSessionWorkspace({
            rootPath: sessionCwd ?? undefined,
            sessionId: sessionId ?? undefined,
            name: sessionWorkspaceName ?? undefined,
          });
          if (res?.workspace && typeof res.workspace === 'object') {
            const normalizedWs = normalizeWorkspace(res.workspace);
            const now = Date.now();
            for (const r of normalizedWs.repos) {
              lastActionSyncMapRef.current[r.id] = now;
            }
            upsertWorkspace(normalizedWs);
            for (const changedId of batch) {
              const changedRepo = normalizedWs.repos.find((r) => r.id === changedId);
              if (changedRepo) {
                appendConsole(
                  changedRepo.name,
                  changedRepo.path,
                  'fs.watch + git status --porcelain=v2',
                  `实时监听检测到文件系统变更，已刷新仓库状态 (${changedRepo.changes.length} 处工作区变更)`
                );
              }
            }
          }
        } else {
          const res = await gitBridge.getWorkspaces();
          if (!Array.isArray(res?.workspaces)) return;
          const normalizedList = res.workspaces.map(normalizeWorkspace);
          const now = Date.now();
          for (const w of normalizedList) {
            for (const r of w.repos) {
              lastActionSyncMapRef.current[r.id] = now;
            }
          }
          setWorkspaces(normalizedList);
          if (res.environment) setEnvironment(res.environment);
          const targetWs =
            normalizedList.find((w) => w.id === activeWorkspaceIdRef.current) ?? normalizedList[0];
          for (const changedId of batch) {
            const changedRepo = targetWs?.repos.find((r) => r.id === changedId);
            if (changedRepo) {
              appendConsole(
                changedRepo.name,
                changedRepo.path,
                'fs.watch + git status --porcelain=v2',
                `实时监听检测到文件系统变更，已刷新仓库状态 (${changedRepo.changes.length} 处工作区变更)`
              );
            }
          }
        }
      } catch {
        // ignore transient refresh failure
      } finally {
        refreshing = false;
        if (pendingRepoIds.size > 0) {
          timer = setTimeout(() => void flushRefresh(), minCooldownMs);
        }
      }
    };

    const unsubscribe = gitBridge.subscribeEvents(({ repoId }) => {
      const now = Date.now();
      const lastActionAt = lastActionSyncMapRef.current[repoId] ?? 0;
      if (now - lastActionAt < 8000) {
        return;
      }
      pendingRepoIds.add(repoId);
      if (timer) return;
      const sinceLastRefresh = now - lastSseRefreshAtRef.current;
      const delayMs =
        sinceLastRefresh >= minCooldownMs ? 1500 : minCooldownMs - sinceLastRefresh;
      timer = setTimeout(() => {
        timer = null;
        void flushRefresh();
      }, delayMs);
    });

    return () => {
      if (timer) clearTimeout(timer);
      unsubscribe();
    };
  }, [
    autoSyncEnabled,
    syncIntervalSec,
    workspaces.length,
    embedded,
    tabVisible,
    sessionScoped,
    sessionCwd,
    sessionId,
    sessionWorkspaceName,
    upsertWorkspace,
    appendConsole,
  ]);

  // Periodic background fetch/sync heartbeat (restricted to 1-5 min, paused when tab hidden)
  useEffect(() => {
    if (!autoSyncEnabled || !activeWorkspace || (embedded && !tabVisible)) return;
    const periodMs = syncIntervalSec * 1000;
    const interval = setInterval(async () => {
      try {
        const res = await gitBridge.syncWorkspace(activeWorkspace.id);
        if (!res?.workspace || typeof res.workspace !== 'object') return;
        const normalizedWs = normalizeWorkspace(res.workspace);
        const now = Date.now();
        for (const r of normalizedWs.repos) {
          lastActionSyncMapRef.current[r.id] = now;
        }
        lastSseRefreshAtRef.current = now;
        upsertWorkspace(normalizedWs);
      } catch {
        // ignore background sync error
      }
    }, periodMs);
    return () => clearInterval(interval);
  }, [autoSyncEnabled, activeWorkspace?.id, syncIntervalSec, embedded, tabVisible, upsertWorkspace]);

  const findRepoById = useCallback(
    (repoId: string): Repository | undefined =>
      activeWorkspace?.repos.find((r) => r.id === repoId) ??
      workspaces.flatMap((w) => w.repos).find((r) => r.id === repoId),
    [activeWorkspace, workspaces]
  );

  const handleOpenSourceFile = useCallback(
    async (
      repoId: string,
      filePath: string,
      opts?: { line?: number; ref?: string; forceModal?: boolean }
    ) => {
      const repo = findRepoById(repoId);
      if (!repo) return;
      if (!opts?.ref && !opts?.forceModal && onOpenSourceFile) {
        try {
          const absPath = joinRepoPath(repo.path, filePath);
          const opened = await onOpenSourceFile(absPath, opts?.line);
          if (opened) {
            const fileName = filePath.split(/[\\/]/).pop() || filePath;
            notify(`已在 DSH 文件查看器中打开：${fileName}`);
            return;
          }
        } catch {
          // Fall back to read-only source preview modal
        }
      }
      setSourcePreview({
        repoId: repo.id,
        repoName: repo.name,
        filePath,
        refHash: opts?.ref,
        line: opts?.line,
      });
    },
    [findRepoById, onOpenSourceFile, notify]
  );

  // Listen for DSH native file context-menu "在 Git 工作台中定位" requests
  const activeWorkspaceRef = useRef<Workspace | null>(null);
  activeWorkspaceRef.current = activeWorkspace;

  const focusPathInWorkspace = useCallback(
    (rawPath: string) => {
      const trimmed = rawPath.trim();
      if (!trimmed) return;
      const ws = activeWorkspaceRef.current;
      if (!ws || ws.repos.length === 0) {
        notify('当前工作区尚无可用 Git 仓库');
        return;
      }

      const normalizePath = (p: string) => {
        const unified = p.replace(/\\/g, '/').replace(/\/+$/, '');
        return /^[A-Za-z]:/.test(unified) ? unified.toLowerCase() : unified;
      };

      const normTarget = normalizePath(trimmed);
      const sortedRepos = [...ws.repos].sort((a, b) => b.path.length - a.path.length);
      let matchedRepo: Repository | null = null;
      let relPath = trimmed.replace(/\\/g, '/').replace(/^\/+/, '');

      for (const r of sortedRepos) {
        const normRepo = normalizePath(r.path);
        if (normTarget === normRepo || normTarget.startsWith(`${normRepo}/`)) {
          matchedRepo = r;
          const sliced = trimmed
            .replace(/\\/g, '/')
            .slice(r.path.replace(/\\/g, '/').replace(/\/+$/, '').length)
            .replace(/^\/+/, '');
          relPath = sliced;
          break;
        }
      }

      if (!matchedRepo) {
        for (const r of sortedRepos) {
          const hit = r.changes.find(
            (c) =>
              normalizePath(c.path) === normTarget ||
              normTarget.endsWith(`/${normalizePath(c.path)}`)
          );
          if (hit) {
            matchedRepo = r;
            relPath = hit.path;
            break;
          }
        }
      }

      if (!matchedRepo && ws.repos.length === 1) {
        matchedRepo = ws.repos[0];
      }

      if (matchedRepo) {
        setActiveRepoId(matchedRepo.id);
        if (relPath) {
          setFocusFileRequest({
            repoId: matchedRepo.id,
            relPath,
            nonce: Date.now(),
          });
        }
      } else {
        notify(`未在当前工作区仓库中匹配到文件：${trimmed}`);
      }
    },
    [notify]
  );

  useEffect(() => {
    const onFocusFile = (ev: Event) => {
      const detail = (ev as CustomEvent<{ path?: string }>).detail;
      if (detail?.path) {
        consumePendingFocusFile();
        focusPathInWorkspace(detail.path);
      }
    };

    window.addEventListener('dsh-git-workbench:focus-file', onFocusFile);
    return () => window.removeEventListener('dsh-git-workbench:focus-file', onFocusFile);
  }, [focusPathInWorkspace]);

  // If the user triggered "在 Git 工作台中查看变更" while this tab was unmounted, consume it as soon as workspace is ready
  useEffect(() => {
    if (!activeWorkspace || activeWorkspace.repos.length === 0) return;
    const pending = consumePendingFocusFile();
    if (pending) {
      focusPathInWorkspace(pending);
    }
  }, [activeWorkspace, focusPathInWorkspace]);

  const runRealRepoAction = async (
    repoId: string,
    action: () => Promise<{ repo: Repository; cmdResult: GitCommandResultDTO }>,
    successToast?: string | ((repo: Repository) => string)
  ) => {
    try {
      lastActionSyncMapRef.current[repoId] = Date.now();
      const res = await action();
      if (!res?.repo || typeof res.repo !== 'object') {
        throw new Error('后端未返回有效的仓库状态数据');
      }
      const normalizedRepo = normalizeRepository(res.repo);
      lastActionSyncMapRef.current[repoId] = Date.now();
      replaceRepoInWorkspaces(normalizedRepo);
      if (res.cmdResult) {
        recordCliResult(normalizedRepo, res.cmdResult);
      }
      if (res.cmdResult && res.cmdResult.exitCode !== 0) {
        const errLine =
          (res.cmdResult.stderr || '').split(/\r?\n/).find((l) => l.trim()) ||
          (res.cmdResult.stdout || '').split(/\r?\n/).find((l) => l.trim()) ||
          'Git 命令执行失败';
        notify(`${normalizedRepo.name}: ${errLine}`);
      } else if (successToast) {
        notify(
          typeof successToast === 'function' ? successToast(normalizedRepo) : successToast
        );
      }
      return { ...res, repo: normalizedRepo };
    } catch (err) {
      const msg = (err as Error).message;
      const targetRepo = findRepoById(repoId);
      if (targetRepo) {
        appendConsole(targetRepo.name, targetRepo.path, 'git action', msg, 1);
      }
      notify(msg);
      return null;
    }
  };

  const handleSelectWorkspace = async (wsId: string) => {
    try {
      const res = await gitBridge.activateWorkspace(wsId);
      upsertWorkspace(res.workspace);
      setActiveWorkspaceId(wsId);
      setActiveRepoId(null);
      setSelectedRepoIds([]);
      setBatchTasks([]);
      notify(`已切换工作区：${res.workspace.name}`);
    } catch (err) {
      notify((err as Error).message);
    }
  };

  const handleBindWorkspace = (ws: Workspace) => {
    upsertWorkspace(ws);
    setActiveWorkspaceId(ws.id);
    setActiveRepoId(null);
    setSelectedRepoIds([]);
    setBatchTasks([]);
    appendConsole(
      'Workspace',
      ws.rootPath,
      `dsh-workspace bind "${ws.name}" (${ws.repos.length} repos)`,
      `已绑定本地工作区 ${ws.rootPath} 并启动实时文件系统监听。`
    );
    notify(`已绑定本地工作区：${ws.name} (${ws.repos.length} 个仓库)`);
  };

  const handleQuickBindCwd = async () => {
    if (!environment?.cwd) return;
    setQuickBindingCwd(true);
    try {
      const scanRes = await gitBridge.scanWorkspace(environment.cwd, 2);
      if (scanRes.repos.length === 0) {
        setBindModalOpen(true);
        notify('当前目录未扫描到 Git 仓库，请手动选择目录');
        return;
      }
      const folderName =
        environment.cwd.split(/[\\/]/).filter(Boolean).pop() || 'Local Workspace';
      const bindRes = await gitBridge.bindWorkspace({
        name: folderName,
        rootPath: environment.cwd,
        scanDepth: 2,
        autoFetchSec: 60,
        description: `自动扫描绑定自 ${environment.cwd}`,
        repos: scanRes.repos.map((r) => ({ name: r.name, path: r.path })),
      });
      handleBindWorkspace(bindRes.workspace);
    } catch (err) {
      notify(`快捷绑定失败：${(err as Error).message}`);
    } finally {
      setQuickBindingCwd(false);
    }
  };

  const handleInitDemoWorkspace = async () => {
    setInitializingDemo(true);
    try {
      notify('正在初始化本地真实 Git 仓库与 Bare Remote...');
      const res = await gitBridge.initDemoWorkspace();
      upsertWorkspace(res.workspace);
      setActiveWorkspaceId(res.workspace.id);
      setActiveRepoId(null);
      setSelectedRepoIds([]);
      setBatchTasks([]);
      appendConsole(
        'Workspace',
        res.workspace.rootPath,
        `git init --bare && git clone (${res.workspace.repos.length} repos)`,
        `已在 ${res.workspace.rootPath} 生成真实 Git 测试集群（含 Bare Remote、分支、Stash 及工作区修改）。`
      );
      notify(`真实 Git 测试工作区已就绪 (${res.workspace.repos.length} 个仓库)`);
    } catch (err) {
      notify(`初始化真实工作区失败：${(err as Error).message}`);
    } finally {
      setInitializingDemo(false);
    }
  };

  const handleDeleteWorkspace = async (wsId: string) => {
    try {
      const res = await gitBridge.deleteWorkspace(wsId);
      setWorkspaces((prev) => {
        const next = prev.filter((w) => w.id !== wsId);
        if (activeWorkspaceId === wsId) {
          setActiveWorkspaceId(res.activeWorkspaceId ?? next[0]?.id ?? null);
          setActiveRepoId(null);
          setSelectedRepoIds([]);
          setBatchTasks([]);
        }
        return next;
      });
      notify('已解绑工作区');
    } catch (err) {
      notify((err as Error).message);
    }
  };

  const handleInitGitInActiveWorkspace = async () => {
    if (!activeWorkspace) return;
    setInitializingGit(true);
    try {
      const res = await gitBridge.initGitInWorkspace(activeWorkspace.id);
      upsertWorkspace(res.workspace);
      if (res.workspace.repos.length === 1) {
        setActiveRepoId(res.workspace.repos[0].id);
      }
      appendConsole(
        res.workspace.name,
        res.workspace.rootPath,
        res.cmdResult.command,
        res.cmdResult.stdout || 'Initialized empty Git repository.'
      );
      notify(`已在 ${res.workspace.rootPath} 初始化 Git 仓库`);
    } catch (err) {
      notify(`git init 失败：${(err as Error).message}`);
    } finally {
      setInitializingGit(false);
    }
  };

  const handleChangeSyncInterval = async (sec: number) => {
    const clamped = Math.min(300, Math.max(60, Math.round(sec)));
    if (!activeWorkspace) return;
    try {
      const res = await gitBridge.updateWorkspaceSettings(activeWorkspace.id, clamped);
      upsertWorkspace(res.workspace);
      notify(`已将监听与自动同步频率设为每 ${Math.round(clamped / 60)} 分钟一次`);
    } catch (err) {
      notify(`更新同步频率失败：${(err as Error).message}`);
    }
  };

  const handleManualSyncAll = async () => {
    if (!activeWorkspace) {
      if (sessionScoped) {
        await syncSessionWorkspace(true);
      }
      return;
    }
    setIsSyncing(true);
    try {
      if (sessionScoped && activeWorkspace.repos.length === 0) {
        await syncSessionWorkspace(true);
        notify('已重新扫描当前会话目录');
        return;
      }
      const res = await gitBridge.syncWorkspace(activeWorkspace.id);
      const now = Date.now();
      for (const r of res.workspace.repos) {
        lastActionSyncMapRef.current[r.id] = now;
      }
      lastSseRefreshAtRef.current = now;
      upsertWorkspace(res.workspace);
      appendConsole(
        'Workspace',
        activeWorkspace.rootPath,
        `git fetch --all --prune (并发 ${res.workspace.repos.length} 仓库)`,
        `已通过真实 Git CLI 同步工作区 ${res.workspace.name} 全部仓库最新状态。`
      );
      notify(`工作区 ${res.workspace.name} 状态已同步`);
    } catch (err) {
      notify(`同步失败：${(err as Error).message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const syncAllRef = useRef(handleManualSyncAll);
  syncAllRef.current = handleManualSyncAll;

  useEffect(() => {
    const onRefresh = () => {
      void syncAllRef.current();
    };
    window.addEventListener('dsh-git-workbench:refresh', onRefresh);
    return () => window.removeEventListener('dsh-git-workbench:refresh', onRefresh);
  }, []);

  const handleQuickFetchRepo = async (repoId: string) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    setBusyAction({ repoId, kind: 'fetch' });
    try {
      await runRealRepoAction(
        repoId,
        () => gitBridge.fetchRepo(repoId),
        `${repo.name}: Fetch 完成`
      );
    } finally {
      setBusyAction((curr) =>
        curr?.repoId === repoId && curr?.kind === 'fetch' ? null : curr
      );
    }
  };

  const handleQuickPullRepo = async (repoId: string) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    setBusyAction({ repoId, kind: 'pull' });
    try {
      await runRealRepoAction(
        repoId,
        () => gitBridge.pullRepo(repoId, pullStrategy),
        (nextRepo) =>
          nextRepo.health === 'CONFLICT'
            ? `${nextRepo.name}: 拉取发生冲突，请在冲突解决器处理`
            : `${nextRepo.name}: Pull 完成`
      );
    } finally {
      setBusyAction((curr) =>
        curr?.repoId === repoId && curr?.kind === 'pull' ? null : curr
      );
    }
  };

  const handleStartBatchPull = async () => {
    if (!activeWorkspace) return;
    const targets =
      selectedRepoIds.length > 0
        ? activeWorkspace.repos.filter((r) => selectedRepoIds.includes(r.id))
        : activeWorkspace.repos;
    if (targets.length === 0) return;

    const effectiveConcurrency = Math.max(1, Math.min(12, batchConcurrency, targets.length));
    const startedAt = performance.now();

    setIsBatchRunning(true);
    setBatchTasks(
      targets.map((r) => ({
        repoId: r.id,
        repoName: r.name,
        branch: r.currentBranch,
        status: 'queued',
        progress: 0,
        summary: '等待并发调度...',
        cliOutput: '',
      }))
    );

    const markRunning = (repoId: string) => {
      setBatchTasks((prev) =>
        prev.map((t) =>
          t.repoId === repoId
            ? {
                ...t,
                status: 'running',
                progress: 50,
                summary: `正在并发执行 git pull --${pullStrategy}...`,
              }
            : t
        )
      );
    };

    const applyPullDone = (
      repo: Repository,
      cmdResult: GitCommandResultDTO,
      status?: 'updated' | 'up-to-date' | 'conflict' | 'error',
      summary?: string,
      output?: string
    ) => {
      replaceRepoInWorkspaces(repo);
      recordCliResult(repo, cmdResult);
      const out =
        output ??
        ([cmdResult.stdout, cmdResult.stderr].filter(Boolean).join('\n').trim() ||
          'Already up to date.');
      const isConflict =
        status === 'conflict' ||
        repo.health === 'CONFLICT' ||
        /CONFLICT|could not apply|Automatic merge failed/i.test(out);
      const isUpToDate =
        status === 'up-to-date' || (cmdResult.exitCode === 0 && /Already up to date/i.test(out));
      const finalStatus =
        status ??
        (cmdResult.exitCode === 0
          ? isUpToDate
            ? 'up-to-date'
            : 'updated'
          : isConflict
          ? 'conflict'
          : 'error');
      const finalSummary =
        summary ??
        (cmdResult.exitCode === 0
          ? isUpToDate
            ? '已是最新版本'
            : `已成功拉取最新提交 (${cmdResult.durationMs}ms)`
          : isConflict
          ? '合并发生冲突，需在 Git 视图解决'
          : '拉取失败，请查看 CLI 输出');

      setBatchTasks((prev) =>
        prev.map((t) =>
          t.repoId === repo.id
            ? {
                ...t,
                status: finalStatus,
                progress: 100,
                summary: finalSummary,
                cliOutput: `> ${cmdResult.command}\n${out}`,
              }
            : t
        )
      );
    };

    let receivedAnyEvent = false;
    try {
      await gitBridge.batchPullStream(
        activeWorkspace.id,
        {
          repoIds: targets.map((t) => t.id),
          strategy: pullStrategy,
          concurrency: effectiveConcurrency,
        },
        (ev) => {
          receivedAnyEvent = true;
          if (ev.type === 'start') {
            markRunning(ev.repoId);
          } else if (ev.type === 'done') {
            applyPullDone(ev.repo, ev.cmdResult, ev.status, ev.summary, ev.output);
          } else if (ev.type === 'error') {
            setBatchTasks((prev) =>
              prev.map((t) =>
                t.repoId === ev.repoId
                  ? {
                      ...t,
                      status: 'error',
                      progress: 100,
                      summary: ev.error,
                      cliOutput: ev.error,
                    }
                  : t
              )
            );
          }
        }
      );
    } catch (streamErr) {
      if (receivedAnyEvent) {
        notify(`并发批量拉取部分中断：${(streamErr as Error).message}`);
      } else {
        // Fallback to bounded concurrent per-repo HTTP requests if stream body is unavailable
        let cursor = 0;
        const clientConcurrency = Math.min(6, effectiveConcurrency);
        const workers = Array.from({ length: clientConcurrency }, async () => {
          while (cursor < targets.length) {
            const target = targets[cursor++];
            if (!target) break;
            markRunning(target.id);
            try {
              const res = await gitBridge.pullRepo(target.id, pullStrategy);
              applyPullDone(res.repo, res.cmdResult);
            } catch (err) {
              setBatchTasks((prev) =>
                prev.map((t) =>
                  t.repoId === target.id
                    ? {
                        ...t,
                        status: 'error',
                        progress: 100,
                        summary: (err as Error).message,
                        cliOutput: (err as Error).message,
                      }
                    : t
                )
              );
            }
          }
        });
        await Promise.all(workers);
      }
    } finally {
      setIsBatchRunning(false);
    }

    const elapsedSec = ((performance.now() - startedAt) / 1000).toFixed(1);
    notify(
      `并发批量拉取完成 (${targets.length} 个仓库 · ${effectiveConcurrency} 并发 · ${elapsedSec}s)`
    );
  };

  const handleCheckoutBranch = async (
    repoId: string,
    branchName: string,
    remoteBranch?: string
  ) => {
    const repo = findRepoById(repoId);
    if (!repo) return;

    const existsLocal = repo.branches.some(
      (b) => b.kind === 'local' && b.name === branchName
    );
    setBusyAction({ repoId, kind: 'checkout' });
    try {
      await runRealRepoAction(
        repoId,
        () =>
          gitBridge.checkout(repoId, {
            branchName,
            createNew: !existsLocal && !remoteBranch,
            remoteBranch,
          }),
        `${repo.name}: 已切换至分支 ${branchName}`
      );
    } finally {
      setBusyAction((curr) =>
        curr?.repoId === repoId && curr?.kind === 'checkout' ? null : curr
      );
    }
  };

  const handleBatchCheckout = async (
    repoIds: string[],
    branchName: string,
    createNew: boolean
  ) => {
    if (!activeWorkspace) return;
    try {
      const res = await gitBridge.batchCheckout(activeWorkspace.id, {
        repoIds,
        branchName,
        createNew,
      });
      upsertWorkspace(res.workspace);
      res.logs.forEach((l) => {
        appendConsole(
          l.repoName,
          l.cwd,
          l.command,
          [l.stdout, l.stderr].filter(Boolean).join('\n') || 'Switched branch.',
          l.exitCode,
          l.durationMs
        );
      });
      notify(`已在 ${repoIds.length} 个仓库批量检出分支 ${branchName}`);
    } catch (err) {
      notify((err as Error).message);
    }
  };

  const handleStageFiles = async (repoId: string, filePaths: string[], staged: boolean) => {
    if (filePaths.length === 0) return;
    await runRealRepoAction(
      repoId,
      () =>
        filePaths.length === 1
          ? gitBridge.stageFile(repoId, filePaths[0], staged)
          : gitBridge.stageAll(repoId, filePaths, staged),
      staged
        ? `已执行 git add 暂存 ${filePaths.length} 个文件`
        : `已取消暂存 ${filePaths.length} 个文件`
    );
  };

  const handleToggleHunkStage = async (repoId: string, fileId: string, hunkId: string) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    const hunk = file?.hunks.find((h) => h.id === hunkId);
    if (!repo || !file || !hunk) return;
    await runRealRepoAction(repoId, () =>
      gitBridge.applyHunk(repoId, file.path, hunk, hunk.staged ? 'unstage' : 'stage')
    );
  };

  const handleRollbackFile = async (repoId: string, fileId: string) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    if (!repo || !file) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.rollbackFile(repoId, file.path, file.type === '?'),
      `已回滚文件：${file.path}`
    );
  };

  const handleRollbackHunk = async (repoId: string, fileId: string, hunkId: string) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    const hunk = file?.hunks.find((h) => h.id === hunkId);
    if (!repo || !file || !hunk) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.applyHunk(repoId, file.path, hunk, 'rollback'),
      '已回滚所选代码块 (Hunk)'
    );
  };

  const handleCreateChangelist = async (repoId: string, name: string) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.updateChangelist(repoId, { action: 'create', name }),
      `已创建 Changelist：${name}`
    );
  };

  const handleMoveToChangelist = async (
    repoId: string,
    fileId: string,
    changelistId: string
  ) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    if (!repo || !file) return;
    await runRealRepoAction(repoId, () =>
      gitBridge.updateChangelist(repoId, {
        action: 'move',
        filePath: file.path,
        changelistId,
      })
    );
  };

  const handleCommit = async (
    repoId: string,
    message: string,
    amend: boolean,
    pushAfter: boolean,
    filePaths?: string[],
    selection?: CommitSelectionPayload
  ): Promise<boolean> => {
    const res = await runRealRepoAction(
      repoId,
      () => gitBridge.commit(repoId, message, amend, filePaths, selection),
      (nextRepo) =>
        `已${amend ? ' Amend ' : '提交'}到本地分支 (${nextRepo.commits[0]?.shortHash ?? 'HEAD'})`
    );
    const ok = Boolean(res && res.cmdResult.exitCode === 0);
    if (ok && pushAfter) {
      setPushModalRepoId(repoId);
    }
    return ok;
  };

  const handleShelveChangelist = async (
    repoId: string,
    changelistId: string,
    title: string,
    filePaths?: string[]
  ) => {
    const repo = findRepoById(repoId);
    const filesToShelve =
      filePaths && filePaths.length > 0
        ? repo?.changes.filter((c) => filePaths.includes(c.path)) ?? []
        : changelistId === '__ALL__'
        ? repo?.changes ?? []
        : changelistId === '__STAGED__'
        ? repo?.changes.filter((c) => c.staged) ?? []
        : repo?.changes.filter((c) => c.changelistId === changelistId) ?? [];
    if (!repo || filesToShelve.length === 0) return;

    const clName =
      changelistId === '__CHECKED__' || changelistId === '__STAGED__' || changelistId === '__ALL__'
        ? 'Selected Changes'
        : repo.changelists.find((cl) => cl.id === changelistId)?.name ?? 'Changes';

    await runRealRepoAction(
      repoId,
      () =>
        gitBridge.shelve(repoId, {
          title,
          changelistName: clName,
          filePaths: filesToShelve.map((f) => f.path),
        }),
      `已将 ${filesToShelve.length} 个文件保存为离线补丁至储藏箱`
    );
  };

  const handleUnshelve = async (repoId: string, shelfId: string, keep = false) => {
    const repo = findRepoById(repoId);
    const shelf = repo?.shelves.find((s) => s.id === shelfId);
    if (!repo || !shelf) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.unshelve(repoId, shelfId, keep),
      keep
        ? `已恢复离线补丁「${shelf.title}」（保留储藏副本）`
        : `已恢复并移出离线补丁「${shelf.title}」`
    );
  };

  const handleDeleteShelf = async (repoId: string, shelfId: string) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.deleteShelf(repoId, shelfId),
      '已删除离线补丁'
    );
  };

  const handleSaveStash = async (
    repoId: string,
    message: string,
    includeUntracked: boolean,
    filePaths?: string[]
  ) => {
    const repo = findRepoById(repoId);
    if (!repo || repo.changes.length === 0) return;
    const cleanPaths =
      filePaths && filePaths.length > 0 && filePaths.length < repo.changes.length
        ? filePaths
        : undefined;
    await runRealRepoAction(
      repoId,
      () => gitBridge.saveStash(repoId, message, includeUntracked, cleanPaths),
      cleanPaths
        ? `已储藏 ${cleanPaths.length} 个文件至储藏箱${message ? `：${message}` : ''}`
        : `已储藏全部变更至储藏箱${message ? `：${message}` : ''}`
    );
  };

  const handleApplyStash = async (repoId: string, stashId: string, pop: boolean) => {
    const repo = findRepoById(repoId);
    const stash = repo?.stashes.find((s) => s.id === stashId);
    if (!repo || !stash) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.applyStash(repoId, stash.ref, pop),
      pop ? `已恢复并弹出 ${stash.ref}` : `已恢复 ${stash.ref}（保留储藏副本）`
    );
  };

  const handleDropStash = async (repoId: string, stashId: string) => {
    const repo = findRepoById(repoId);
    const stash = repo?.stashes.find((s) => s.id === stashId);
    if (!repo || !stash) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.dropStash(repoId, stash.ref),
      `已删除 ${stash.ref}`
    );
  };

  const handleResolveConflict = async (
    repoId: string,
    fileId: string,
    resolvedLines: string[]
  ) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    if (!repo || !file) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.resolveConflict(repoId, file.path, resolvedLines),
      `已标记冲突解决并暂存：${file.path}`
    );
  };

  const handleCompleteMergeOrRebase = async (repoId: string) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.continueMergeOrRebase(repoId),
      `${repo.name}: 已完成合并/变基`
    );
  };

  const handleAbortMergeOrRebase = async (repoId: string) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.abortMergeOrRebase(repoId),
      `${repo.name}: 已中止合并/变基并恢复现场`
    );
  };

  const handleCreateBranch = async (repoId: string, name: string, fromHash?: string) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.checkout(repoId, { branchName: name, createNew: true, fromHash }),
      `已创建并检出分支 ${name}`
    );
  };

  const handleDeleteBranch = async (repoId: string, branchName: string, force = false) => {
    const repo = findRepoById(repoId);
    if (!repo || branchName === repo.currentBranch) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.deleteBranch(repoId, branchName, force),
      `已${force ? '强制' : ''}删除本地分支 ${branchName}`
    );
  };

  const handleMergeBranch = async (repoId: string, sourceBranch: string) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.mergeBranch(repoId, sourceBranch),
      (nextRepo) =>
        nextRepo.health === 'CONFLICT'
          ? `${nextRepo.name}: 合并发生冲突，请在冲突解决器处理`
          : `已合并 ${sourceBranch} 至 ${nextRepo.currentBranch}`
    );
  };

  const handleRebaseOntoBranch = async (repoId: string, targetBranch: string) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge.rebaseBranch(repoId, targetBranch),
      (nextRepo) =>
        nextRepo.health === 'CONFLICT'
          ? `${nextRepo.name}: Rebase 遇到冲突，请在冲突解决器处理`
          : `已将 ${nextRepo.currentBranch} 变基至 ${targetBranch}`
    );
  };

  const handleCherryPick = async (repoId: string, commit: CommitNode) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.cherryPick(repoId, commit.hash),
      (nextRepo) =>
        nextRepo.health === 'CONFLICT'
          ? `${nextRepo.name}: Cherry-Pick 存在冲突，请解决后继续`
          : `Cherry-Pick 成功：${commit.shortHash}`
    );
  };

  const handleExecuteInteractiveRebase = async (
    repoId: string,
    baseHash: string,
    items: RebasePlanItem[]
  ) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.interactiveRebase(repoId, baseHash, items),
      `Interactive Rebase 完成：处理了 ${items.length} 条提交`
    );
  };

  const handleResetBranch = async (
    repoId: string,
    commit: CommitNode,
    mode: 'soft' | 'mixed' | 'hard'
  ) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.resetBranch(repoId, commit.hash, mode),
      `已执行 Reset --${mode} 至 ${commit.shortHash}`
    );
  };

  const handleRevertCommit = async (repoId: string, commit: CommitNode) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.revertCommit(repoId, commit.hash),
      (nextRepo) => `已生成 Revert 提交 (${nextRepo.commits[0]?.shortHash ?? 'HEAD'})`
    );
  };

  const handleCreateTag = async (repoId: string, commitHash: string, tagName: string) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge.createTag(repoId, commitHash, tagName),
      `已创建标签 ${tagName}`
    );
  };

  const handleEditCommitMessage = async (
    repoId: string,
    commit: CommitNode,
    newSubject: string,
    newBody?: string
  ) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    const targetIdx = repo.commits.findIndex((c) => c.hash === commit.hash);
    const isHead = targetIdx === 0;

    await runRealRepoAction(
      repoId,
      () =>
        gitBridge.reword(repoId, {
          commitHash: commit.hash,
          isHead,
          subject: newSubject,
          body: newBody,
        }),
      (nextRepo) =>
        nextRepo.behind > 0
          ? `已修改提交信息 (${nextRepo.commits[0]?.shortHash ?? 'HEAD'})，推送远端时需使用 Force Push`
          : `已修改提交信息`
    );
  };

  const handleConfirmPush = async (
    repoId: string,
    remoteName: string,
    targetBranch: string,
    setUpstream: boolean,
    forceWithLease: boolean
  ) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () =>
        gitBridge.pushRepo(repoId, {
          remoteName,
          targetBranch,
          setUpstream,
          forceWithLease,
        }),
      forceWithLease
        ? `${repo.name}: Force Push 成功 (${remoteName}/${targetBranch})`
        : `${repo.name}: 已推送至 ${remoteName}/${targetBranch}`
    );
  };

  const handleAddRemote = async (repoId: string, name: string, url: string) => {
    const res = await runRealRepoAction(
      repoId,
      () => gitBridge.addRemote(repoId, name, url),
      `已配置 Remote: ${name}`
    );
    if (!res || res.cmdResult.exitCode !== 0) {
      throw new Error(res?.cmdResult.stderr || '配置 Remote 失败');
    }
  };

  const handleLoadCommitDetails = async (repoId: string, commitHash: string) => {
    try {
      const res = await gitBridge.fetchCommitFiles(repoId, commitHash);
      const files = Array.isArray(res?.files) ? res.files : [];
      setWorkspaces((prev) =>
        prev.map((ws) => ({
          ...ws,
          repos: ws.repos.map((r) =>
            r.id === repoId
              ? {
                  ...r,
                  commits: r.commits.map((c) =>
                    c.hash === commitHash ? { ...c, files } : c
                  ),
                }
              : r
          ),
        }))
      );
    } catch {
      // ignore lazy load failure
    }
  };

  const handleLoadCommitFileDiff = async (
    repoId: string,
    commitHash: string,
    filePath: string
  ): Promise<DiffHunk[]> => {
    try {
      const res = await gitBridge.fetchCommitFileDiff(repoId, commitHash, filePath);
      return Array.isArray(res?.hunks) ? res.hunks : [];
    } catch {
      return [];
    }
  };

  const handleLoadStashFiles = async (repoId: string, stashIndex: number) => {
    try {
      const res = await gitBridge.fetchStashFiles(repoId, stashIndex);
      const files = Array.isArray(res?.files) ? res.files : [];
      setWorkspaces((prev) =>
        prev.map((ws) => ({
          ...ws,
          repos: ws.repos.map((r) =>
            r.id === repoId
              ? {
                  ...r,
                  stashes: r.stashes.map((st) =>
                    st.index === stashIndex ? { ...st, files } : st
                  ),
                }
              : r
          ),
        }))
      );
    } catch {
      // ignore lazy load failure
    }
  };

  const handleLoadStashFileDiff = async (
    repoId: string,
    stashIndex: number,
    filePath: string
  ): Promise<DiffHunk[]> => {
    try {
      const res = await gitBridge.fetchStashFileDiff(repoId, stashIndex, filePath);
      return Array.isArray(res?.hunks) ? res.hunks : [];
    } catch {
      return [];
    }
  };

  const handleLoadShelfFileDiff = async (
    repoId: string,
    shelfId: string,
    filePath: string
  ): Promise<DiffHunk[]> => {
    try {
      const res = await gitBridge.fetchShelfFileDiff(repoId, shelfId, filePath);
      return Array.isArray(res?.hunks) ? res.hunks : [];
    } catch {
      return [];
    }
  };

  return (
    <ContextMenuProvider>
    <div
      className={
        embedded
          ? 'dsh-git-workbench-root relative h-full w-full min-h-0 flex flex-col bg-[#1E1F22] text-[#DFE1E5] overflow-hidden'
          : 'dsh-git-workbench-root h-screen w-screen flex flex-col bg-[#1E1F22] text-[#DFE1E5] overflow-hidden'
      }
    >
      <TopBar
        workspaces={workspaces}
        activeWorkspace={activeWorkspace}
        activeRepo={activeRepo}
        sessionScoped={sessionScoped}
        autoSyncEnabled={autoSyncEnabled}
        syncIntervalSec={syncIntervalSec}
        isSyncing={isSyncing}
        busyAction={busyAction}
        onSelectWorkspace={handleSelectWorkspace}
        onOpenBindModal={() => setBindModalOpen(true)}
        onDeleteWorkspace={handleDeleteWorkspace}
        onBackToBoard={() => setActiveRepoId(null)}
        onSelectRepo={(repoId) => setActiveRepoId(repoId)}
        onCheckoutBranch={handleCheckoutBranch}
        onToggleAutoSync={() => {
          setAutoSyncEnabled((v) => !v);
          notify(!autoSyncEnabled ? '已开启实时文件监听同步' : '已暂停实时监听');
        }}
        onChangeSyncInterval={handleChangeSyncInterval}
        onManualSyncAll={handleManualSyncAll}
        onOpenBatchPull={() => setBatchDrawerOpen(true)}
        onRepoQuickPull={handleQuickPullRepo}
        onRepoQuickPush={(repoId) => setPushModalRepoId(repoId)}
      />

      {initialLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 text-xs text-[#9DA0A8]">
          <Loader2 className="w-6 h-6 text-[#3574F0] animate-spin" />
          <span>
            {sessionScoped
              ? '正在识别当前会话工作区并扫描 Git 仓库...'
              : '正在连接本地 Git 引擎与文件系统监听...'}
          </span>
        </div>
      ) : !activeWorkspace ? (
        sessionScoped ? (
          <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
            <div className="w-full max-w-lg bg-[#2B2D30] border border-[#393B40] rounded-lg p-6 space-y-4 shadow-xl">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#3574F0]/15 border border-[#3574F0]/40 flex items-center justify-center shrink-0">
                  <FolderGit2 className="w-5 h-5 text-[#548AF7]" />
                </div>
                <div className="space-y-1">
                  <h1 className="text-base font-semibold text-[#DFE1E5]">
                    等待识别当前会话工作区
                  </h1>
                  <p className="text-xs text-[#9DA0A8] leading-relaxed">
                    当前会话尚未提供有效的工作目录，切换或进入包含本地目录的会话后将自动载入对应 Git 仓库。
                  </p>
                </div>
              </div>
              {loadError && (
                <div className="p-3 rounded bg-[#48272B]/60 border border-[#F75464]/40 text-xs text-[#F75464]">
                  {loadError}
                </div>
              )}
              <button
                type="button"
                onClick={() => void syncSessionWorkspace(true)}
                className="w-full h-9 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>重新识别当前会话目录</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
            <div className="w-full max-w-xl bg-[#2B2D30] border border-[#393B40] rounded-lg p-6 space-y-5 shadow-xl">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#3574F0]/15 border border-[#3574F0]/40 flex items-center justify-center shrink-0">
                  <FolderGit2 className="w-5 h-5 text-[#548AF7]" />
                </div>
                <div className="space-y-1">
                  <h1 className="text-base font-semibold text-[#DFE1E5]">
                    尚未绑定本地 Git 工作区
                  </h1>
                  <p className="text-xs text-[#9DA0A8] leading-relaxed">
                    通过真实 Git CLI 与文件系统实时监听管理多个本地仓库：支持逐代码块 (Hunk) 暂存与回滚、Commit Amend、修改历史提交信息、交互式 Rebase、Shelf / Stash、三方冲突解决与推送新建远程分支。
                  </p>
                </div>
              </div>

              {loadError && (
                <div className="p-3 rounded bg-[#48272B]/60 border border-[#F75464]/40 flex items-center justify-between gap-3 text-xs text-[#F75464]">
                  <span>{loadError}</span>
                  <button
                    type="button"
                    onClick={() => void loadWorkspaces(true)}
                    className="h-7 px-2.5 rounded bg-[#1E1F22] border border-[#F75464]/40 text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>重试</span>
                  </button>
                </div>
              )}

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setBindModalOpen(true)}
                  className="w-full h-10 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FolderSearch className="w-4 h-4" />
                  <span>绑定本地目录 / 浏览文件夹</span>
                </button>

                {environment && (environment.cwdIsGitRepo || environment.cwdHasGitRepos) && (
                  <button
                    type="button"
                    disabled={quickBindingCwd}
                    onClick={() => void handleQuickBindCwd()}
                    className="w-full h-9 px-4 rounded bg-[#1E1F22] hover:bg-[#323438] border border-[#3574F0]/50 text-xs text-[#DFE1E5] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {quickBindingCwd ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#548AF7]" />
                    ) : (
                      <FolderGit2 className="w-3.5 h-3.5 text-[#548AF7]" />
                    )}
                    <span className="truncate">
                      一键扫描并绑定当前目录 ({environment.cwd})
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={initializingDemo}
                  onClick={() => void handleInitDemoWorkspace()}
                  className="w-full h-9 px-4 rounded bg-[#1E1F22] hover:bg-[#323438] border border-[#393B40] text-xs text-[#9DA0A8] hover:text-[#DFE1E5] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {initializingDemo ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#E0A545]" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-[#E0A545]" />
                  )}
                  <span>初始化本地真实 Git 测试工作区 (自动创建 Bare Remote 与克隆)</span>
                </button>
              </div>

              {environment && (
                <div className="pt-2 border-t border-[#393B40] text-[11px] font-mono text-[#6F737A] flex flex-wrap items-center justify-between gap-2">
                  <span className="truncate">当前目录: {environment.cwd}</span>
                  <span>{environment.gitVersion}</span>
                </div>
              )}
            </div>
          </div>
        )
      ) : activeWorkspace.repos.length === 0 ? (
        <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
          <div className="w-full max-w-lg bg-[#2B2D30] border border-[#393B40] rounded-lg p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3574F0]/15 border border-[#3574F0]/40 flex items-center justify-center shrink-0">
                <FolderGit2 className="w-5 h-5 text-[#548AF7]" />
              </div>
              <div className="space-y-1 min-w-0">
                <h1 className="text-base font-semibold text-[#DFE1E5]">
                  当前工作区未检测到 Git 仓库
                </h1>
                <p className="text-xs font-mono text-[#9DA0A8] break-all">
                  {activeWorkspace.rootPath}
                </p>
                <p className="text-xs text-[#868A91] leading-relaxed">
                  已自动定位到当前会话所在目录，但该目录及其子目录内尚未包含 `.git` 仓库。你可以直接初始化仓库，或切换至包含 Git 仓库的会话。
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                disabled={initializingGit}
                onClick={() => void handleInitGitInActiveWorkspace()}
                className="flex-1 h-9 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-60 text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                {initializingGit ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <FolderGit2 className="w-3.5 h-3.5" />
                )}
                <span>在此目录初始化 Git 仓库</span>
              </button>
              <button
                type="button"
                onClick={() => void handleManualSyncAll()}
                className="h-9 px-4 rounded bg-[#1E1F22] hover:bg-[#323438] border border-[#393B40] text-xs text-[#DFE1E5] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-[#3574F0]' : ''}`} />
                <span>重新扫描</span>
              </button>
            </div>
          </div>
        </div>
      ) : activeRepo ? (
        <PyCharmGitWorkbench
          key={activeRepo.id}
          repo={activeRepo}
          consoleLogs={consoleLogs}
          onStageFiles={handleStageFiles}
          onToggleHunkStage={handleToggleHunkStage}
          onRollbackFile={handleRollbackFile}
          onRollbackHunk={handleRollbackHunk}
          onCreateChangelist={handleCreateChangelist}
          onMoveToChangelist={handleMoveToChangelist}
          onCommit={handleCommit}
          onShelveChangelist={handleShelveChangelist}
          onUnshelve={handleUnshelve}
          onDeleteShelf={handleDeleteShelf}
          onSaveStash={handleSaveStash}
          onApplyStash={handleApplyStash}
          onDropStash={handleDropStash}
          onResolveConflict={handleResolveConflict}
          onCompleteMergeOrRebase={handleCompleteMergeOrRebase}
          onAbortMergeOrRebase={handleAbortMergeOrRebase}
          onCheckoutBranch={handleCheckoutBranch}
          onCreateBranch={handleCreateBranch}
          onDeleteBranch={handleDeleteBranch}
          onMergeBranch={handleMergeBranch}
          onRebaseOntoBranch={handleRebaseOntoBranch}
          onCherryPick={handleCherryPick}
          onExecuteInteractiveRebase={handleExecuteInteractiveRebase}
          onResetBranch={handleResetBranch}
          onRevertCommit={handleRevertCommit}
          onCreateTag={handleCreateTag}
          onEditCommitMessage={handleEditCommitMessage}
          onOpenPushModal={(repoId) => setPushModalRepoId(repoId)}
          onLoadCommitDetails={handleLoadCommitDetails}
          onLoadCommitFileDiff={handleLoadCommitFileDiff}
          onLoadStashFiles={handleLoadStashFiles}
          onLoadStashFileDiff={handleLoadStashFileDiff}
          onLoadShelfFileDiff={handleLoadShelfFileDiff}
          onOpenSourceFile={handleOpenSourceFile}
          onNotify={notify}
          focusFileRequest={
            focusFileRequest && focusFileRequest.repoId === activeRepo.id
              ? focusFileRequest
              : null
          }
          persistKey={`${scopeKey}::${activeRepo.id}`}
        />
      ) : (
        <MultiRepoBoard
          workspace={activeWorkspace}
          selectedRepoIds={selectedRepoIds}
          busyAction={busyAction}
          onToggleSelectRepo={(repoId) =>
            setSelectedRepoIds((prev) =>
              prev.includes(repoId)
                ? prev.filter((id) => id !== repoId)
                : [...prev, repoId]
            )
          }
          onToggleSelectAll={(ids) => setSelectedRepoIds(ids)}
          onOpenRepoDetail={(repoId) => setActiveRepoId(repoId)}
          onQuickFetchRepo={handleQuickFetchRepo}
          onQuickPullRepo={handleQuickPullRepo}
          onOpenPushModal={(repoId) => setPushModalRepoId(repoId)}
          onOpenBatchPull={() => setBatchDrawerOpen(true)}
          onBatchCheckout={handleBatchCheckout}
          onCheckoutSingleBranch={handleCheckoutBranch}
          onNotify={notify}
          persistKey={`${scopeKey}::${activeWorkspace.id}`}
        />
      )}

      {!sessionScoped && (
        <WorkspaceBindModal
          isOpen={bindModalOpen}
          defaultRootPath={environment?.cwd || environment?.homeDir || ''}
          onClose={() => setBindModalOpen(false)}
          onBindWorkspace={handleBindWorkspace}
          onInitDemoWorkspace={handleInitDemoWorkspace}
        />
      )}

      <PushBranchModal
        isOpen={!!pushModalRepo}
        repo={pushModalRepo}
        onClose={() => setPushModalRepoId(null)}
        onConfirmPush={handleConfirmPush}
        onAddRemote={handleAddRemote}
      />

      {activeWorkspace && (
        <BatchPullDrawer
          isOpen={batchDrawerOpen}
          repos={activeWorkspace.repos}
          selectedRepoIds={selectedRepoIds}
          tasks={batchTasks}
          isRunning={isBatchRunning}
          strategy={pullStrategy}
          concurrency={batchConcurrency}
          onChangeStrategy={setPullStrategy}
          onChangeConcurrency={setBatchConcurrency}
          onStartBatchPull={handleStartBatchPull}
          onClose={() => setBatchDrawerOpen(false)}
          onOpenRepoConflict={(repoId) => {
            setBatchDrawerOpen(false);
            setActiveRepoId(repoId);
          }}
        />
      )}

      <SourceFilePreviewModal
        isOpen={!!sourcePreview}
        repoId={sourcePreview?.repoId ?? null}
        repoName={sourcePreview?.repoName ?? ''}
        filePath={sourcePreview?.filePath ?? null}
        refHash={sourcePreview?.refHash}
        highlightLine={sourcePreview?.line}
        onClose={() => setSourcePreview(null)}
      />

      {toast && (
        <div
          className={
            embedded
              ? 'absolute bottom-3 right-3 z-50 px-3.5 py-2 rounded bg-[#2B2D30] border border-[#3574F0] shadow-xl text-xs text-[#DFE1E5]'
              : 'fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded bg-[#2B2D30] border border-[#3574F0] shadow-xl text-xs text-[#DFE1E5]'
          }
        >
          {toast}
        </div>
      )}
    </div>
    </ContextMenuProvider>
  );
}

export function DshGitWorkbenchApp(props: DshGitWorkbenchAppProps) {
  const resetKey = `${props.sessionId ?? ''}::${props.sessionCwd ?? ''}::${props.apiBase ?? ''}`;
  return (
    <WorkbenchErrorBoundary embedded={Boolean(props.embedded)} resetKey={resetKey}>
      <DshGitWorkbenchAppInner {...props} />
    </WorkbenchErrorBoundary>
  );
}

export default function App() {
  return <DshGitWorkbenchApp embedded={false} apiBase="/api" />;
}
