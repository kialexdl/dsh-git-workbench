import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, FolderGit2, FolderSearch, Loader2, RefreshCw, Sparkles } from 'lucide-react';
import { createGitBridge, GitCommandResultDTO } from './api/gitBridge';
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
import { joinRepoPath, workbenchFileCandidates, type WorkbenchFileMatch } from './utils/dshFileUri';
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
  sessionWorkspaceId?: string | null;
  sessionWorkspaceRevision?: string | null;
  sessionRemote?: boolean;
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
  includeExtraRoots,
  onChangeRoots,
  scopeKey,
}: DshGitWorkbenchAppProps & {
  includeExtraRoots: boolean;
  onChangeRoots: (include: boolean) => void;
  scopeKey: string;
}) {
  const sessionScoped = embedded;
  const resolver = useMemo(() => createGitBridge(apiBase), [apiBase]);
  const initialCache = useMemo(() => getAppMemory(scopeKey), []);

  const [workspaces, setWorkspaces] = useState<Workspace[]>(
    () => initialCache?.workspaces ?? []
  );
  const [initialLoading, setInitialLoading] = useState<boolean>(
    () => embedded || !(initialCache && initialCache.workspaces.length > 0 && initialCache.activeWorkspaceId)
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
  const [fileChoices, setFileChoices] = useState<WorkbenchFileMatch[]>([]);
  const [focusFileRequest, setFocusFileRequest] = useState<{
    repoId: string;
    relPath: string;
    nonce: number;
  } | null>(null);

  const resolveSeqRef = useRef(0);
  const lastResolvedKeyRef = useRef(initialCache?.lastResolvedKey ?? '');
  const lastFetchedAtRef = useRef(initialCache?.lastFetchedAt ?? 0);
  const activeWorkspaceIdRef = useRef<string | null>(activeWorkspaceId);
  activeWorkspaceIdRef.current = activeWorkspaceId;
  // This component is keyed by session, checkout, environment revision and directory mode.
  useEffect(() => {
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

  const gitBridge = useMemo(
    () => createGitBridge(apiBase, sessionId, activeWorkspace?.id, activeWorkspace?.scope?.revision),
    [apiBase, sessionId, activeWorkspace?.id, activeWorkspace?.scope?.revision]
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

      const nextKey = scopeKey;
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
        const res = await resolver.resolveSessionWorkspace({
          includeExtraRoots,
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
          setWorkspaces([resolvedWs]);
          setSelectedRepoIds(prev => prev.filter(id => resolvedWs.repos.some(r => r.id === id)));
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
        setActiveWorkspaceId(null);
        setActiveRepoId(null);
        setLoadError((err as Error).message || '无法解析当前会话工作区');
      } finally {
        if (seq === resolveSeqRef.current) {
          setInitialLoading(false);
        }
      }
    },
    [resolver, includeExtraRoots, scopeKey, sessionScoped, sessionId, sessionCwd, sessionWorkspaceName, tabVisible, appendConsole]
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
      const res = await resolver.getWorkspaces();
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
    if (sessionScoped) void syncSessionWorkspace(true);
    else void loadWorkspaces(false);
    return () => { resolveSeqRef.current++; };
  }, [sessionScoped, syncSessionWorkspace, loadWorkspaces]);

  // Physical file watches are coalesced on the server. Never discard a user's
  // worktree edit just because a Git action completed a few seconds beforehand.
  useEffect(() => {
    if (!autoSyncEnabled || !activeWorkspace || !tabVisible || activeWorkspace.scope?.previewOnly) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = gitBridge.subscribeEvents(({ workspaceId }) => {
      if (workspaceId !== activeWorkspace.id) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (sessionScoped) void syncSessionWorkspace(true);
        else void loadWorkspaces(true);
      }, 180);
    });
    return () => { clearTimeout(timer); unsubscribe(); };
  }, [gitBridge, activeWorkspace?.id, activeWorkspace?.scope?.previewOnly, autoSyncEnabled,
      tabVisible, sessionScoped, syncSessionWorkspace, loadWorkspaces]);

  // The server defaults to the current checkout only. Viewing other directories
  // must never silently add them to automatic fetch.
  useEffect(() => {
    if (!autoSyncEnabled || !activeWorkspace || !tabVisible || activeWorkspace.scope?.previewOnly) return;
    let stopped = false;
    let running = false;
    const interval = setInterval(async () => {
      if (running) return;
      running = true;
      const seq = resolveSeqRef.current;
      try {
        const res = await gitBridge.syncWorkspace(activeWorkspace.id);
        if (!stopped && seq === resolveSeqRef.current) upsertWorkspace(res.workspace);
      } catch {
        if (!stopped && sessionScoped) void syncSessionWorkspace(true);
      } finally { running = false; }
    }, syncIntervalSec * 1000);
    return () => { stopped = true; clearInterval(interval); };
  }, [gitBridge, autoSyncEnabled, activeWorkspace?.id, activeWorkspace?.scope?.previewOnly, syncIntervalSec,
      sessionScoped, tabVisible, upsertWorkspace, syncSessionWorkspace]);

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

  const chooseFile = useCallback((match: WorkbenchFileMatch) => {
    setFileChoices([]);
    setActiveRepoId(match.repoId);
    setFocusFileRequest({ ...match, nonce: Date.now() });
  }, []);

  const focusPathInWorkspace = useCallback(
    (rawPath: string) => {
      const trimmed = rawPath.trim();
      if (!trimmed) return;
      const ws = activeWorkspaceRef.current;
      if (!ws || ws.repos.length === 0) {
        notify('当前工作区尚无可用 Git 仓库');
        return;
      }

      const choices = workbenchFileCandidates(ws.repos, trimmed, ws.rootPath);
      if (choices.length === 1) {
        chooseFile(choices[0]);
      } else {
        setFileChoices(choices);
        if (!choices.length) notify('当前工作区未找到文件，请检查目录范围。');
      }
    },
    [notify, chooseFile]
  );

  useEffect(() => {
    if (!tabVisible || initialLoading || !activeWorkspace?.repos.length) return;
    const onFocusFile = (event: Event) => {
      const detail = (event as CustomEvent<{ path?: string; sessionId?: string }>).detail;
      if (!detail?.path || (detail.sessionId && detail.sessionId !== sessionId)) return;
      consumePendingFocusFile(sessionId);
      focusPathInWorkspace(detail.path);
    };
    window.addEventListener('dsh-git-workbench:focus-file', onFocusFile);
    const pending = consumePendingFocusFile(sessionId);
    if (pending) focusPathInWorkspace(pending);
    return () => window.removeEventListener('dsh-git-workbench:focus-file', onFocusFile);
  }, [activeWorkspace, focusPathInWorkspace, sessionId, tabVisible, initialLoading]);

  const runRealRepoAction = async (
    repoId: string,
    action: () => Promise<{ repo: Repository; cmdResult: GitCommandResultDTO }>,
    successToast?: string | ((repo: Repository) => string)
  ) => {
    try {
      const res = await action();
      if (!res?.repo || typeof res.repo !== 'object') {
        throw new Error('后端未返回有效的仓库状态数据');
      }
      const normalizedRepo = normalizeRepository(res.repo);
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
      if (sessionScoped && (activeWorkspace.scope?.previewOnly || !activeWorkspace.repos.length)) {
        await syncSessionWorkspace(true);
        return;
      }
      const targets = selectedRepoIds.length ? selectedRepoIds : activeWorkspace.scope?.primaryRepoIds;
      const res = await gitBridge.syncWorkspace(activeWorkspace.id, targets);
      if (activeWorkspace.id !== activeWorkspaceIdRef.current) return;
      upsertWorkspace(res.workspace);
      const count = targets?.length ?? res.workspace.repos.length;
      const message = res.failures.length
        ? `同步成功 ${count - res.failures.length} 个，失败 ${res.failures.length} 个（${res.failures.join('、')}）`
        : `已同步 ${count} 个仓库，其他仓库仅刷新本地状态`;
      appendConsole('Workspace', activeWorkspace.rootPath, 'git fetch --all --prune', message, res.failures.length ? 1 : 0);
      notify(message);
    } catch (err) {
      notify(`同步失败：${(err as Error).message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const syncAllRef = useRef(handleManualSyncAll);
  syncAllRef.current = handleManualSyncAll;

  useEffect(() => {
    const onRefresh = (event: Event) => {
      const origin = (event as CustomEvent).detail?.sessionId;
      if (!tabVisible || (origin && origin !== sessionId)) return;
      if (sessionScoped) void syncSessionWorkspace(true);
      else void syncAllRef.current();
    };
    window.addEventListener('dsh-git-workbench:refresh', onRefresh);
    return () => window.removeEventListener('dsh-git-workbench:refresh', onRefresh);
  }, [tabVisible, sessionId, sessionScoped, syncSessionWorkspace]);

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
    const targets = activeWorkspace.repos.filter(r => selectedRepoIds.includes(r.id));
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

    let completed = false;
    try {
      await gitBridge.batchPullStream(
        activeWorkspace.id,
        {
          repoIds: targets.map((t) => t.id),
          strategy: pullStrategy,
          concurrency: effectiveConcurrency,
        },
        (ev) => {
          if (ev.type === 'complete') completed = true;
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
      if (!completed) throw new Error('响应提前结束，请刷新核对执行结果。');
    } catch (streamErr) {
      const message = (streamErr as Error).message;
      setBatchTasks(prev => prev.map(t => t.status === 'queued' || t.status === 'running'
        ? { ...t, status: 'error', progress: 100, summary: message, cliOutput: message }
        : t));
      notify(`批量拉取中断，未自动重试。请先核对仓库状态。${message}`);
      return;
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
          [l.stdout, l.stderr].filter(Boolean).join('\n') || (l.exitCode === 0 ? '已切换分支' : '切换分支失败'),
          l.exitCode,
          l.durationMs
        );
      });
      const failed = res.logs.filter(l => l.exitCode !== 0);
      notify(failed.length
        ? `检出 ${branchName} 成功 ${res.logs.length - failed.length} 个，失败 ${failed.length} 个（${failed.map(l => l.cwd).join('、')}）`
        : `已在 ${res.logs.length} 个仓库批量检出分支 ${branchName}`);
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
      {!activeWorkspace?.scope?.previewOnly && !initialLoading && <TopBar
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
        onOpenBatchPull={() => selectedRepoIds.length ? setBatchDrawerOpen(true) : notify('请先勾选仓库，或勾选全选框。')}
        onRepoQuickPull={handleQuickPullRepo}
        onRepoQuickPush={(repoId) => setPushModalRepoId(repoId)}
      />}
      {!initialLoading && activeWorkspace?.scope && (
        <DirectoryBar workspace={activeWorkspace} onChange={onChangeRoots}
          busy={isBatchRunning || !!busyAction || isSyncing} selected={selectedRepoIds.length}
          onRefresh={() => void syncSessionWorkspace(true)} />
      )}

      {fileChoices.length > 0 && activeWorkspace && !activeWorkspace.scope?.previewOnly && (
        <section aria-label="选择文件所在仓库" className="shrink-0 max-h-48 overflow-y-auto border-b border-[#43454A] bg-[#2B2D30] px-3 py-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span>多个仓库存在同名文件，请选择要打开的文件</span>
            <button type="button" className="text-[#83ABFF] hover:underline" onClick={() => setFileChoices([])}>取消</button>
          </div>
          {fileChoices.map(choice => {
            const repo = activeWorkspace.repos.find(r => r.id === choice.repoId);
            return repo && <button type="button" key={repo.id} onClick={() => chooseFile(choice)}
              className="block w-full text-left text-[#83ABFF] hover:bg-[#383B40] break-all mt-1 p-1 rounded">
              {joinRepoPath(repo.path, choice.relPath)}
            </button>;
          })}
        </section>
      )}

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
      ) : activeWorkspace.scope?.previewOnly ? (
        <div className="p-4 overflow-auto text-xs text-[#DFE1E5] space-y-3">
          <p>当前仅能确认工作区或起始目录。打开会话并刷新后可操作仓库。</p>
          <p className="break-all text-[#9DA0A8]">{activeWorkspace.rootPath}</p>
          {activeWorkspace.repos.map(repo => <div key={repo.id} className="break-all">{repo.path} · {repo.currentBranch}</div>)}
        </div>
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
          onOpenBatchPull={() => selectedRepoIds.length ? setBatchDrawerOpen(true) : notify('请先勾选仓库，或勾选全选框。')}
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
        bridge={gitBridge}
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

function DirectoryBar({ workspace, busy, selected, onChange, onRefresh }: {
  workspace: Workspace; busy: boolean; selected: number; onChange: (include: boolean) => void; onRefresh: () => void;
}) {
  const scope = workspace.scope!;
  const [expanded, setExpanded] = useState(false);
  if (!scope.extraPaths.length && !scope.warning && !scope.previewOnly) return null;
  return (
    <section className="shrink-0 border-b border-[#393B40] bg-[#252629] text-xs text-[#DFE1E5] px-3 py-2 max-h-[36%] overflow-auto">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {scope.extraPaths.length > 0 && (
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={scope.included} disabled={busy}
              onChange={e => onChange(e.target.checked)} className="accent-[#3574F0]" />
            包含工作区其他目录 ({scope.extraPaths.length})
          </label>
        )}
        {scope.previewOnly && <span className="text-[#E2B761]">仅预览</span>}
        <button type="button" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}
          className="text-[#83ABFF] hover:underline cursor-pointer">{expanded ? '收起目录' : '查看目录'}</button>
        <button type="button" onClick={onRefresh} disabled={busy} className="ml-auto text-[#83ABFF] hover:underline cursor-pointer">重新扫描</button>
      </div>
      {scope.included && <p className="mt-1 text-[11px] text-[#ADB0B7]">自动同步仅限当前目录。{selected ? `手动同步已选 ${selected} 个仓库。` : '勾选后可同步其他仓库。'}</p>}
      {scope.warning && <p className="mt-1 text-[#E2B761]">{scope.warning}</p>}
      {scope.unavailable.length > 0 && <p className="mt-1 text-[#E2B761]">已跳过 {scope.unavailable.length} 个不可用目录</p>}
      {expanded && <ul className="mt-2 space-y-1 break-all">
        <li>{scope.previewOnly ? '预览' : '当前'} · {workspace.rootPath}</li>
        {scope.extraPaths.map(dir => <li key={dir} className="text-[#ADB0B7]">
          {scope.unavailable.includes(dir) ? '不可用' : scope.included ? '已包含' : '未包含'} · {dir}</li>)}
      </ul>}
    </section>
  );
}

function SessionWorkbench(props: DshGitWorkbenchAppProps) {
  const [include, setInclude] = useState(false);
  const scopeKey = JSON.stringify([props.apiBase, props.sessionId, props.sessionWorkspaceId,
    props.sessionCwd, props.sessionWorkspaceRevision, include]);
  if (props.embedded && (props.sessionRemote || !props.sessionId)) {
    return <div className="dsh-git-workbench-root p-4 text-xs">
      {props.sessionRemote ? '此会话使用其他执行主机，已停用本机 Git 操作。' : '请先打开一个本地会话。'}
    </div>;
  }
  return <DshGitWorkbenchAppInner key={scopeKey} {...props} scopeKey={scopeKey}
    includeExtraRoots={include} onChangeRoots={setInclude} />;
}

export function DshGitWorkbenchApp(props: DshGitWorkbenchAppProps) {
  const resetKey = JSON.stringify([props.apiBase, props.sessionId, props.sessionWorkspaceId, props.sessionCwd, props.sessionRemote]);
  return (
    <WorkbenchErrorBoundary embedded={Boolean(props.embedded)} resetKey={resetKey}>
      <SessionWorkbench key={resetKey} {...props} />
    </WorkbenchErrorBoundary>
  );
}

export default function App() {
  return <DshGitWorkbenchApp embedded={false} apiBase="/api" />;
}
