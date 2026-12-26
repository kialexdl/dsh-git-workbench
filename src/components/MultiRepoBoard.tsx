import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  CheckSquare,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  GitBranch,
  GitFork,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Square,
  Upload,
} from 'lucide-react';
import { Repository, Workspace } from '../types/git';
import { copyTextToClipboard } from '../utils/dshFileUri';
import {
  getCachedLayoutWidth,
  getMultiRepoBoardUiState,
  setCachedLayoutWidth,
  setMultiRepoBoardUiState,
} from '../state/workbenchMemoryStore';
import { useWorkbenchContextMenu } from './ContextMenu';

interface MultiRepoBoardProps {
  workspace: Workspace;
  selectedRepoIds: string[];
  busyAction?: { repoId: string; kind: 'pull' | 'fetch' | 'push' | 'checkout' } | null;
  onToggleSelectRepo: (repoId: string) => void;
  onToggleSelectAll: (repoIds: string[]) => void;
  onOpenRepoDetail: (repoId: string) => void;
  onQuickFetchRepo: (repoId: string) => void;
  onQuickPullRepo: (repoId: string) => void;
  onOpenPushModal: (repoId: string) => void;
  onOpenBatchPull: () => void;
  onBatchCheckout: (repoIds: string[], branchName: string, createNew: boolean) => void;
  onCheckoutSingleBranch: (repoId: string, branchName: string) => void;
  onNotify?: (msg: string) => void;
  persistKey?: string;
}

type BoardSubView = 'repos' | 'branch-matrix';
type StatusFilter = 'all' | 'behind' | 'ahead' | 'dirty' | 'conflict';

export const MultiRepoBoard: React.FC<MultiRepoBoardProps> = ({
  workspace,
  selectedRepoIds,
  busyAction = null,
  onToggleSelectRepo,
  onToggleSelectAll,
  onOpenRepoDetail,
  onQuickFetchRepo,
  onQuickPullRepo,
  onOpenPushModal,
  onOpenBatchPull,
  onBatchCheckout,
  onCheckoutSingleBranch,
  onNotify,
  persistKey,
}) => {
  const { openContextMenu } = useWorkbenchContextMenu();
  const effectivePersistKey = persistKey || `board::${workspace.id}`;
  const layoutKey = 'board::layoutWidth';
  const savedUi = useMemo(() => getMultiRepoBoardUiState(effectivePersistKey), []);

  const [subView, setSubView] = useState<BoardSubView>(() => savedUi?.subView ?? 'repos');
  const [searchQuery, setSearchQuery] = useState(() => savedUi?.searchQuery ?? '');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(
    () => savedUi?.statusFilter ?? 'all'
  );

  // Batch branch modal/bar state
  const [batchBranchName, setBatchBranchName] = useState(() => savedUi?.batchBranchName ?? '');
  const [createIfMissing, setCreateIfMissing] = useState(() => savedUi?.createIfMissing ?? true);

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(
    () => getCachedLayoutWidth(layoutKey) || 1024
  );
  const selectAllRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMultiRepoBoardUiState(effectivePersistKey, {
      subView,
      searchQuery,
      statusFilter,
      batchBranchName,
      createIfMissing,
    });
  }, [
    effectivePersistKey,
    subView,
    searchQuery,
    statusFilter,
    batchBranchName,
    createIfMissing,
  ]);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth);
        setCachedLayoutWidth(layoutKey, el.clientWidth);
      }
    };
    updateWidth();
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setContainerWidth(entry.contentRect.width);
          setCachedLayoutWidth(layoutKey, entry.contentRect.width);
        }
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isCompact = containerWidth > 0 && containerWidth < 780;

  const stats = useMemo(() => {
    const repos = workspace.repos;
    return {
      total: repos.length,
      behind: repos.filter((r) => r.behind > 0).length,
      ahead: repos.filter((r) => r.ahead > 0).length,
      dirty: repos.filter((r) => r.changes.length > 0).length,
      conflict: repos.filter((r) => r.health === 'CONFLICT' || r.changes.some((c) => c.type === 'U')).length,
    };
  }, [workspace.repos]);

  const filteredRepos = useMemo(() => {
    return workspace.repos.filter((repo) => {
      const matchesQuery =
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.currentBranch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.path.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesQuery) return false;
      if (statusFilter === 'behind') return repo.behind > 0;
      if (statusFilter === 'ahead') return repo.ahead > 0;
      if (statusFilter === 'dirty') return repo.changes.length > 0;
      if (statusFilter === 'conflict') {
        return repo.health === 'CONFLICT' || repo.changes.some((c) => c.type === 'U');
      }
      return true;
    });
  }, [workspace.repos, searchQuery, statusFilter]);

  const selectedFilteredCount = useMemo(
    () => filteredRepos.filter((r) => selectedRepoIds.includes(r.id)).length,
    [filteredRepos, selectedRepoIds]
  );

  const allFilteredSelected =
    filteredRepos.length > 0 && selectedFilteredCount === filteredRepos.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate =
        selectedFilteredCount > 0 && selectedFilteredCount < filteredRepos.length;
    }
  }, [selectedFilteredCount, filteredRepos.length]);

  // Compute unique local branches across all repos in workspace for Branch Matrix
  const matrixBranches = useMemo(() => {
    const set = new Set<string>();
    workspace.repos.forEach((r) => {
      r.branches
        .filter((b) => b.kind === 'local')
        .forEach((b) => set.add(b.name));
    });
    return Array.from(set);
  }, [workspace.repos]);

  const targetIdsForBatch =
    workspace.repos.filter(r => selectedRepoIds.includes(r.id)).map(r => r.id);

  const handleRepoContextMenu = (e: React.MouseEvent, repo: Repository) => {
    const isSelected = selectedRepoIds.includes(repo.id);
    openContextMenu(
      e,
      [
        {
          id: 'open-repo',
          label: '打开 Git 工作台',
          icon: <ExternalLink className="w-3.5 h-3.5 text-[#548AF7]" />,
          onSelect: () => onOpenRepoDetail(repo.id),
        },
        {
          id: 'repo-fetch',
          label: 'Fetch (git fetch --all --prune)',
          icon: <RefreshCw className="w-3.5 h-3.5 text-[#9DA0A8]" />,
          dividerBefore: true,
          onSelect: () => onQuickFetchRepo(repo.id),
        },
        {
          id: 'repo-pull',
          label: 'Pull 拉取最新提交',
          icon: <Download className="w-3.5 h-3.5 text-[#548AF7]" />,
          onSelect: () => onQuickPullRepo(repo.id),
        },
        {
          id: 'repo-push',
          label: 'Push 推送当前分支...',
          icon: <Upload className="w-3.5 h-3.5 text-[#57965C]" />,
          onSelect: () => onOpenPushModal(repo.id),
        },
        {
          id: 'repo-select',
          label: isSelected ? '取消批量勾选' : '勾选参与批量操作',
          icon: isSelected ? (
            <Square className="w-3.5 h-3.5 text-[#9DA0A8]" />
          ) : (
            <CheckSquare className="w-3.5 h-3.5 text-[#548AF7]" />
          ),
          dividerBefore: true,
          onSelect: () => onToggleSelectRepo(repo.id),
        },
        {
          id: 'copy-repo-path',
          label: '复制仓库本地路径',
          icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
          dividerBefore: true,
          onSelect: () => {
            void copyTextToClipboard(repo.path).then((ok) => {
              if (ok) onNotify?.(`已复制仓库路径：${repo.path}`);
            });
          },
        },
        {
          id: 'copy-repo-branch',
          label: `复制当前分支名 (${repo.currentBranch})`,
          icon: <GitBranch className="w-3.5 h-3.5 text-[#9DA0A8]" />,
          onSelect: () => {
            void copyTextToClipboard(repo.currentBranch).then((ok) => {
              if (ok) onNotify?.(`已复制分支名：${repo.currentBranch}`);
            });
          },
        },
      ],
      repo.name
    );
  };

  return (
    <div ref={containerRef} className="flex-1 flex flex-col min-h-0 min-w-0 bg-[#1E1F22]">
      {/* Unified Compact Board Header (Sub-view + Search + Interactive KPI-Filter Strip) */}
      <div className="px-3 sm:px-5 py-2 border-b border-[#393B40] bg-[#26282E] space-y-2 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {/* Segmented View Switch */}
            <div className="flex items-center gap-0.5 p-0.5 rounded bg-[#1E1F22] shrink-0">
              <button
                type="button"
                onClick={() => setSubView('repos')}
                className={`h-7 px-2.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  subView === 'repos'
                    ? 'bg-[#3574F0] text-white'
                    : 'text-[#9DA0A8] hover:text-white'
                }`}
              >
                <FolderGit2 className="w-3.5 h-3.5 shrink-0" />
                <span>仓库看板</span>
              </button>
              <button
                type="button"
                onClick={() => setSubView('branch-matrix')}
                className={`h-7 px-2.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  subView === 'branch-matrix'
                    ? 'bg-[#3574F0] text-white'
                    : 'text-[#9DA0A8] hover:text-white'
                }`}
              >
                <GitFork className="w-3.5 h-3.5 shrink-0" />
                <span>分支矩阵</span>
              </button>
            </div>

            {subView === 'repos' && (
              <div className="relative flex-1 min-w-[140px] max-w-[280px]">
                <Search className="w-3.5 h-3.5 text-[#868A91] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="筛选仓库、分支或路径..."
                  className="h-7 pl-8 pr-2.5 w-full rounded bg-[#1E1F22] border border-[#393B40]/80 text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isCompact && (
              <span
                className="text-[11px] font-mono text-[#6F737A] truncate max-w-[260px]"
                title={workspace.rootPath}
              >
                {workspace.rootPath}
              </span>
            )}
            {selectedRepoIds.length > 0 && (
              <button
                type="button"
                onClick={onOpenBatchPull}
                className="h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>批量拉取所选 ({selectedRepoIds.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Merged KPI + Status Filter Strip */}
        {subView === 'repos' && (
          <div className="flex items-center justify-between gap-2 overflow-x-auto">
            <div className="flex items-center gap-1 shrink-0">
              {(
                [
                  { id: 'all', label: '全部', count: stats.total, accent: 'text-[#DFE1E5]' },
                  { id: 'behind', label: '待拉取', count: stats.behind, accent: 'text-[#E0A545]' },
                  { id: 'ahead', label: '待推送', count: stats.ahead, accent: 'text-[#548AF7]' },
                  { id: 'dirty', label: '未提交', count: stats.dirty, accent: 'text-[#DFE1E5]' },
                  {
                    id: 'conflict',
                    label: '冲突',
                    count: stats.conflict,
                    accent: stats.conflict > 0 ? 'text-[#F75464]' : 'text-[#57965C]',
                  },
                ] as const
              ).map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`h-6 px-2 rounded text-[11px] font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#2E436E] text-white'
                        : 'text-[#9DA0A8] hover:text-white hover:bg-[#323438]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono tabular-nums ${
                        active ? 'text-white' : tab.count > 0 ? tab.accent : 'text-[#6F737A]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {isCompact && (
              <label className="flex items-center gap-1.5 text-[11px] text-[#9DA0A8] cursor-pointer select-none shrink-0">
                <input
                  ref={selectAllRef}
                  type="checkbox"
                  checked={allFilteredSelected}
                  onChange={() =>
                    onToggleSelectAll(
                      allFilteredSelected ? [] : filteredRepos.map((r) => r.id)
                    )
                  }
                  className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
                />
                <span className="tabular-nums">
                  全选 ({selectedFilteredCount}/{filteredRepos.length})
                </span>
              </label>
            )}
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {subView === 'repos' ? (
        isCompact ? (
          <div className="flex-1 overflow-y-auto min-h-0">

            {filteredRepos.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#868A91]">
                当前筛选条件下无匹配仓库
              </div>
            ) : (
              <div>
                {filteredRepos.map((repo) => {
                  const isSelected = selectedRepoIds.includes(repo.id);
                  const latestCommit = repo.commits[0];
                  const conflictCount = repo.changes.filter((c) => c.type === 'U').length;
                  const modifiedCount = repo.changes.filter((c) => c.type === 'M').length;
                  const untrackedCount = repo.changes.filter((c) => c.type === '?').length;
                  const addedCount = repo.changes.filter((c) => c.type === 'A').length;

                  return (
                    <div
                      key={repo.id}
                      onClick={() => onOpenRepoDetail(repo.id)}
                      onContextMenu={(e) => handleRepoContextMenu(e, repo)}
                      className={`p-3 border-b border-[#323438] transition-colors cursor-pointer space-y-2 ${
                        isSelected ? 'bg-[#2E436E]/30' : 'hover:bg-[#26282E]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onClick={(e) => e.stopPropagation()}
                            onChange={() => onToggleSelectRepo(repo.id)}
                            className="mt-0.5 rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-semibold text-[#DFE1E5] truncate">
                                {repo.name}
                              </span>
                              <span className="text-[10px] font-mono text-[#6F737A]">
                                {repo.eolMode}
                              </span>
                            </div>
                            <div className="text-[11px] font-mono text-[#6F737A] truncate">
                              {repo.path}
                            </div>
                          </div>
                        </div>

                        <div
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#548AF7] shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GitBranch className="w-3 h-3 shrink-0" />
                          <select
                            value={repo.currentBranch}
                            onChange={(e) => onCheckoutSingleBranch(repo.id, e.target.value)}
                            className="bg-[#1E1F22] border border-[#393B40] rounded px-1.5 py-0.5 text-[11px] focus:outline-none cursor-pointer text-[#548AF7] max-w-[130px]"
                          >
                            {repo.branches
                              .filter((b) => b.kind === 'local')
                              .map((b) => (
                                <option
                                  key={b.name}
                                  value={b.name}
                                  className="bg-[#2B2D30] text-[#DFE1E5]"
                                >
                                  {b.name}
                                </option>
                              ))}
                          </select>
                        </div>
                      </div>

                      {/* Sync & Dirty Metrics Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pl-6 text-[11px] font-mono tabular-nums">
                        <div>
                          {conflictCount > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[#F75464] font-medium">
                              <AlertTriangle className="w-3 h-3 shrink-0" />
                              <span>存在 {conflictCount} 处冲突</span>
                            </span>
                          ) : repo.ahead === 0 && repo.behind === 0 ? (
                            <span className="inline-flex items-center gap-1 text-[#57965C]">
                              <CheckCircle2 className="w-3 h-3 shrink-0" />
                              <span>已同步 · {repo.lastSyncAt}</span>
                            </span>
                          ) : (
                            <div className="flex items-center gap-2">
                              {repo.ahead > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[#548AF7]">
                                  <ArrowUp className="w-3 h-3" />
                                  {repo.ahead}
                                </span>
                              )}
                              {repo.behind > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[#E0A545]">
                                  <ArrowDown className="w-3 h-3" />
                                  {repo.behind}
                                </span>
                              )}
                              <span className="font-sans text-[#6F737A]">· {repo.lastSyncAt}</span>
                            </div>
                          )}
                        </div>

                        <div>
                          {repo.changes.length === 0 ? (
                            <span className="text-[#6F737A]">工作树干净</span>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              {modifiedCount > 0 && (
                                <span className="text-[#548AF7]">{modifiedCount}M</span>
                              )}
                              {addedCount > 0 && (
                                <span className="text-[#57965C]">{addedCount}A</span>
                              )}
                              {untrackedCount > 0 && (
                                <span className="text-[#D16969]">{untrackedCount}?</span>
                              )}
                              {conflictCount > 0 && (
                                <span className="text-[#F75464]">{conflictCount}U</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {latestCommit && (
                        <div className="pl-6 text-[11px] text-[#9DA0A8] truncate">
                          <span className="font-mono text-[#868A91] mr-1.5">
                            {latestCommit.shortHash}
                          </span>
                          <span className="text-[#DFE1E5]">{latestCommit.subject}</span>
                          <span className="text-[#6F737A] ml-1.5">
                            · {latestCommit.author}
                          </span>
                        </div>
                      )}

                      {/* Clean Contextual Quick Actions (low visual noise) */}
                      <div
                        className="pl-6 flex items-center justify-between gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={busyAction?.repoId === repo.id}
                            onClick={() => onQuickFetchRepo(repo.id)}
                            title="git fetch --all --prune"
                            className="h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50"
                          >
                            {busyAction?.repoId === repo.id && busyAction.kind === 'fetch' ? (
                              <Loader2 className="w-3 h-3 animate-spin text-[#548AF7]" />
                            ) : (
                              <RefreshCw className="w-3 h-3" />
                            )}
                            <span>Fetch</span>
                          </button>
                          <button
                            type="button"
                            disabled={busyAction?.repoId === repo.id}
                            onClick={() => onQuickPullRepo(repo.id)}
                            title="智能拉取最新提交"
                            className={`h-6 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                              repo.behind > 0
                                ? 'bg-[#E0A545]/15 text-[#E0A545] hover:bg-[#E0A545]/25 font-medium'
                                : 'hover:bg-[#323438] text-[#9DA0A8] hover:text-white'
                            }`}
                          >
                            {busyAction?.repoId === repo.id && busyAction.kind === 'pull' ? (
                              <Loader2 className="w-3 h-3 animate-spin text-[#548AF7]" />
                            ) : (
                              <Download className="w-3 h-3 text-[#548AF7]" />
                            )}
                            <span>Pull</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenPushModal(repo.id)}
                            title="推送当前分支到 Remote (支持新建远程分支)"
                            className={`h-6 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                              repo.ahead > 0
                                ? 'bg-[#3574F0]/15 text-[#548AF7] hover:bg-[#3574F0]/25 font-medium'
                                : 'hover:bg-[#323438] text-[#9DA0A8] hover:text-white'
                            }`}
                          >
                            <Upload className="w-3 h-3 text-[#57965C]" />
                            <span>Push</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenRepoDetail(repo.id)}
                          className="h-6 px-2 rounded hover:bg-[#3574F0] text-[11px] font-medium text-[#548AF7] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>进入</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 overflow-auto min-h-0">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-[#26282E] border-b border-[#393B40] text-[11px] font-medium text-[#868A91]">
                <tr>
                  <th className="py-2.5 pl-6 pr-2 w-10">
                    <input
                      ref={selectAllRef}
                      type="checkbox"
                      checked={allFilteredSelected}
                      onChange={() =>
                        onToggleSelectAll(
                          allFilteredSelected ? [] : filteredRepos.map((r) => r.id)
                        )
                      }
                      className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
                    />
                  </th>
                  <th className="py-2.5 px-3">仓库名称与本地路径</th>
                  <th className="py-2.5 px-3">当前分支</th>
                  <th className="py-2.5 px-3">远程同步状态</th>
                  <th className="py-2.5 px-3">工作区变更</th>
                  <th className="py-2.5 px-3">最近提交</th>
                  <th className="py-2.5 pl-3 pr-6 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2B2D30] text-xs">
                {filteredRepos.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#868A91]">
                      当前筛选条件下无匹配仓库
                    </td>
                  </tr>
                ) : (
                  filteredRepos.map((repo) => {
                    const isSelected = selectedRepoIds.includes(repo.id);
                    const latestCommit = repo.commits[0];
                    const conflictCount = repo.changes.filter((c) => c.type === 'U').length;
                    const modifiedCount = repo.changes.filter((c) => c.type === 'M').length;
                    const untrackedCount = repo.changes.filter((c) => c.type === '?').length;
                    const addedCount = repo.changes.filter((c) => c.type === 'A').length;

                    return (
                      <tr
                        key={repo.id}
                        onClick={() => onOpenRepoDetail(repo.id)}
                        onContextMenu={(e) => handleRepoContextMenu(e, repo)}
                        className={`group transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#2E436E]/35 hover:bg-[#2E436E]/50'
                            : 'hover:bg-[#26282E]'
                        }`}
                      >
                        <td
                          className="py-2.5 pl-6 pr-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => onToggleSelectRepo(repo.id)}
                            className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#DFE1E5] group-hover:text-white">
                              {repo.name}
                            </span>
                            <span className="text-[11px] font-mono text-[#6F737A]">
                              {repo.eolMode}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-[#6F737A] truncate max-w-[300px]">
                            {repo.path}
                          </div>
                        </td>
                        <td className="py-2.5 px-3" onClick={(e) => e.stopPropagation()}>
                          <div className="inline-flex items-center gap-1.5 font-mono text-[#548AF7]">
                            <GitBranch className="w-3.5 h-3.5 shrink-0" />
                            <select
                              value={repo.currentBranch}
                              onChange={(e) => onCheckoutSingleBranch(repo.id, e.target.value)}
                              className="bg-transparent hover:bg-[#2B2D30] rounded px-1 py-0.5 focus:outline-none cursor-pointer text-[#548AF7]"
                            >
                              {repo.branches
                                .filter((b) => b.kind === 'local')
                                .map((b) => (
                                  <option
                                    key={b.name}
                                    value={b.name}
                                    className="bg-[#2B2D30] text-[#DFE1E5]"
                                  >
                                    {b.name}
                                  </option>
                                ))}
                            </select>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-mono tabular-nums">
                          {conflictCount > 0 ? (
                            <span className="inline-flex items-center gap-1.5 text-[#F75464] font-medium">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              <span>存在 {conflictCount} 处冲突</span>
                            </span>
                          ) : repo.ahead === 0 && repo.behind === 0 ? (
                            <span className="inline-flex items-center gap-1.5 text-[#57965C]">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              <span>已同步 · {repo.lastSyncAt}</span>
                            </span>
                          ) : (
                            <div className="flex items-center gap-2.5">
                              {repo.ahead > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[#548AF7]">
                                  <ArrowUp className="w-3 h-3" />
                                  {repo.ahead}
                                </span>
                              )}
                              {repo.behind > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[#E0A545]">
                                  <ArrowDown className="w-3 h-3" />
                                  {repo.behind}
                                </span>
                              )}
                              <span className="text-[11px] font-sans text-[#6F737A]">
                                · {repo.lastSyncAt}
                              </span>
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono tabular-nums">
                          {repo.changes.length === 0 ? (
                            <span className="text-[#6F737A]">工作树干净</span>
                          ) : (
                            <div className="flex items-center gap-2 text-[11px]">
                              {modifiedCount > 0 && (
                                <span className="text-[#548AF7]">{modifiedCount}M</span>
                              )}
                              {addedCount > 0 && (
                                <span className="text-[#57965C]">{addedCount}A</span>
                              )}
                              {untrackedCount > 0 && (
                                <span className="text-[#D16969]">{untrackedCount}?</span>
                              )}
                              {conflictCount > 0 && (
                                <span className="text-[#F75464]">{conflictCount}U</span>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-3 max-w-[260px]">
                          {latestCommit ? (
                            <div className="truncate">
                              <span className="font-mono text-[#868A91] mr-1.5">
                                {latestCommit.shortHash}
                              </span>
                              <span className="text-[#DFE1E5]">{latestCommit.subject}</span>
                            </div>
                          ) : (
                            <span className="text-[#6F737A]">—</span>
                          )}
                          {latestCommit && (
                            <div className="text-[11px] text-[#6F737A] mt-0.5">
                              {latestCommit.author} · {latestCommit.timestamp}
                            </div>
                          )}
                        </td>
                        <td
                          className="py-2.5 pl-3 pr-6 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={busyAction?.repoId === repo.id}
                              onClick={() => onQuickFetchRepo(repo.id)}
                              title="git fetch --all --prune"
                              className="h-7 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50"
                            >
                              {busyAction?.repoId === repo.id && busyAction.kind === 'fetch' ? (
                                <Loader2 className="w-3 h-3 animate-spin text-[#548AF7]" />
                              ) : (
                                <RefreshCw className="w-3 h-3" />
                              )}
                              <span>Fetch</span>
                            </button>
                            <button
                              type="button"
                              disabled={busyAction?.repoId === repo.id}
                              onClick={() => onQuickPullRepo(repo.id)}
                              title="智能拉取最新提交"
                              className={`h-7 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                                repo.behind > 0
                                  ? 'bg-[#E0A545]/15 text-[#E0A545] hover:bg-[#E0A545]/25 font-medium'
                                  : 'hover:bg-[#323438] text-[#9DA0A8] hover:text-white'
                              }`}
                            >
                              {busyAction?.repoId === repo.id && busyAction.kind === 'pull' ? (
                                <Loader2 className="w-3 h-3 animate-spin text-[#548AF7]" />
                              ) : (
                                <Download className="w-3 h-3 text-[#548AF7]" />
                              )}
                              <span>Pull</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenPushModal(repo.id)}
                              title="推送当前分支到 Remote (支持新建远程分支)"
                              className={`h-7 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                                repo.ahead > 0
                                  ? 'bg-[#3574F0]/15 text-[#548AF7] hover:bg-[#3574F0]/25 font-medium'
                                  : 'hover:bg-[#323438] text-[#9DA0A8] hover:text-white'
                              }`}
                            >
                              <Upload className="w-3 h-3 text-[#57965C]" />
                              <span>Push</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenRepoDetail(repo.id)}
                              className="h-7 px-2.5 rounded bg-[#3574F0]/15 hover:bg-[#3574F0] text-[11px] font-medium text-[#548AF7] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <span>工作台</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )
      ) : (
        /* Branch Matrix View */
        <div className="flex-1 flex flex-col min-h-0">
          {/* Batch Branch Operations Bar */}
          <div className="px-4 sm:px-6 py-3 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-3 sm:gap-4 shrink-0">
            <div className="text-xs text-[#9DA0A8]">
              跨仓库分支对齐矩阵 · 点击单元格可快速检出该分支，或对
              <span className="text-white font-medium mx-1">
                {targetIdsForBatch.length > 0 ? `已选 ${targetIdsForBatch.length} 个` : '勾选的'}
              </span>
              仓库批量切换/创建分支
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={batchBranchName}
                onChange={(e) => setBatchBranchName(e.target.value)}
                placeholder="输入目标分支名..."
                className="h-7 px-2.5 w-44 sm:w-48 rounded bg-[#1E1F22] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
              />
              <label className="flex items-center gap-1.5 text-xs text-[#9DA0A8] whitespace-nowrap cursor-pointer">
                <input
                  type="checkbox"
                  checked={createIfMissing}
                  onChange={(e) => setCreateIfMissing(e.target.checked)}
                  className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                />
                <span>不存在时自动创建</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!batchBranchName.trim() || !targetIdsForBatch.length) return;
                  onBatchCheckout(targetIdsForBatch, batchBranchName.trim(), createIfMissing);
                }}
                disabled={!targetIdsForBatch.length || !batchBranchName.trim()}
                className="h-7 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>批量检出 / 建分支</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-[#26282E] border-b border-[#393B40] text-[11px] font-medium text-[#868A91]">
                <tr>
                  <th className="py-2.5 pl-6 pr-3 w-10">
                    <input
                      type="checkbox"
                      checked={
                        workspace.repos.length > 0 &&
                        workspace.repos.every((r) => selectedRepoIds.includes(r.id))
                      }
                      onChange={() =>
                        onToggleSelectAll(
                          workspace.repos.every((r) => selectedRepoIds.includes(r.id))
                            ? []
                            : workspace.repos.map((r) => r.id)
                        )
                      }
                      className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                    />
                  </th>
                  <th className="py-2.5 px-3 min-w-[200px]">仓库</th>
                  {matrixBranches.map((branchName) => (
                    <th key={branchName} className="py-2.5 px-3 font-mono text-[#DFE1E5]">
                      {branchName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2B2D30] text-xs">
                {workspace.repos.map((repo) => {
                  const isSelected = selectedRepoIds.includes(repo.id);
                  return (
                    <tr key={repo.id} className="hover:bg-[#26282E]">
                      <td className="py-2.5 pl-6 pr-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleSelectRepo(repo.id)}
                          className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                        />
                      </td>
                      <td className="py-2.5 px-3">
                        <button
                          type="button"
                          onClick={() => onOpenRepoDetail(repo.id)}
                          className="font-semibold text-[#DFE1E5] hover:text-[#548AF7] text-left cursor-pointer"
                        >
                          {repo.name}
                        </button>
                      </td>
                      {matrixBranches.map((branchName) => {
                        const branch = repo.branches.find(
                          (b) => b.kind === 'local' && b.name === branchName
                        );
                        if (!branch) {
                          return (
                            <td key={branchName} className="py-2.5 px-3 text-[#4E5157] font-mono">
                              —
                            </td>
                          );
                        }
                        const isHead = repo.currentBranch === branch.name;
                        return (
                          <td key={branchName} className="py-2.5 px-3">
                            <button
                              type="button"
                              onClick={() => onCheckoutSingleBranch(repo.id, branch.name)}
                              title={isHead ? '当前检出分支 (HEAD)' : `点击检出 ${branch.name}`}
                              className={`px-2 py-1 rounded text-[11px] font-mono tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                                isHead
                                  ? 'bg-[#2E436E] border border-[#3574F0] text-white font-medium'
                                  : 'bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[#9DA0A8]'
                              }`}
                            >
                              {isHead ? 'HEAD' : '存在'}
                              {(branch.ahead ?? 0) > 0 && ` ↑${branch.ahead}`}
                              {(branch.behind ?? 0) > 0 && ` ↓${branch.behind}`}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
