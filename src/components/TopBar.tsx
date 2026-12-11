import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Download,
  FolderGit2,
  FolderPlus,
  GitBranch,
  Loader2,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Trash2,
  Upload,
} from 'lucide-react';
import { Repository, Workspace } from '../types/git';

interface TopBarProps {
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  activeRepo: Repository | null;
  sessionScoped?: boolean;
  autoSyncEnabled: boolean;
  syncIntervalSec: number;
  isSyncing: boolean;
  busyAction?: { repoId: string; kind: 'pull' | 'fetch' | 'push' | 'checkout' } | null;
  onSelectWorkspace: (wsId: string) => void;
  onSelectRepo?: (repoId: string) => void;
  onCheckoutBranch?: (repoId: string, branchName: string, remoteBranch?: string) => void;
  onOpenBindModal: () => void;
  onDeleteWorkspace: (wsId: string) => void;
  onBackToBoard: () => void;
  onToggleAutoSync: () => void;
  onChangeSyncInterval: (sec: number) => void;
  onManualSyncAll: () => void;
  onOpenBatchPull: () => void;
  onRepoQuickPull: (repoId: string) => void;
  onRepoQuickPush: (repoId: string) => void;
}

type OpenMenu = 'workspace' | 'repo' | 'branch' | 'sync' | null;

export const TopBar: React.FC<TopBarProps> = ({
  workspaces,
  activeWorkspace,
  activeRepo,
  sessionScoped = false,
  autoSyncEnabled,
  syncIntervalSec,
  isSyncing,
  busyAction = null,
  onSelectWorkspace,
  onSelectRepo,
  onCheckoutBranch,
  onOpenBindModal,
  onDeleteWorkspace,
  onBackToBoard,
  onToggleAutoSync,
  onChangeSyncInterval,
  onManualSyncAll,
  onOpenBatchPull,
  onRepoQuickPull,
  onRepoQuickPush,
}) => {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!sessionScoped && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchQuery('');
        setOpenMenu((prev) => (prev === 'workspace' ? null : 'workspace'));
      }
      if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sessionScoped]);

  const toggleMenu = (target: OpenMenu) => {
    setSearchQuery('');
    setOpenMenu((prev) => (prev === target ? null : target));
  };

  const filteredWorkspaces = useMemo(
    () =>
      workspaces.filter(
        (ws) =>
          ws.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ws.rootPath.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [workspaces, searchQuery]
  );

  const filteredRepos = useMemo(() => {
    if (!activeWorkspace) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeWorkspace.repos;
    return activeWorkspace.repos.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.currentBranch.toLowerCase().includes(q)
    );
  }, [activeWorkspace, searchQuery]);

  const filteredBranches = useMemo(() => {
    if (!activeRepo) return { local: [], remote: [] };
    const q = searchQuery.trim().toLowerCase();
    const local = activeRepo.branches.filter(
      (b) => b.kind === 'local' && (!q || b.name.toLowerCase().includes(q))
    );
    const remote = activeRepo.branches.filter(
      (b) => b.kind === 'remote' && (!q || b.name.toLowerCase().includes(q))
    );
    return { local, remote };
  }, [activeRepo, searchQuery]);

  const canShowBoardReturn =
    Boolean(activeRepo) && (!sessionScoped || (activeWorkspace?.repos.length ?? 0) > 1);
  const canSwitchRepos =
    Boolean(activeRepo) && Boolean(onSelectRepo) && (activeWorkspace?.repos.length ?? 0) > 1;
  const isPullingActive =
    Boolean(activeRepo) && busyAction?.repoId === activeRepo?.id && busyAction?.kind === 'pull';
  const isCheckingOutActive =
    Boolean(activeRepo) && busyAction?.repoId === activeRepo?.id && busyAction?.kind === 'checkout';

  return (
    <header
      ref={headerRef}
      className="h-10 bg-[#26282E] border-b border-[#393B40] px-2.5 sm:px-3 flex items-center justify-between gap-2 shrink-0 select-none z-30"
    >
      {/* Left Zone: Breadcrumb & Quick Switchers (Strictly Single-Row) */}
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        {!sessionScoped && (
          <>
            <button
              type="button"
              onClick={canShowBoardReturn ? onBackToBoard : undefined}
              className={`hidden md:inline text-xs font-semibold tracking-tight text-[#DFE1E5] whitespace-nowrap shrink-0 transition-colors ${
                canShowBoardReturn ? 'hover:text-white cursor-pointer' : 'cursor-default'
              }`}
            >
              DSH Git Workbench
            </button>
            <span className="hidden md:inline text-[#4E5157] shrink-0" aria-hidden="true">
              /
            </span>
          </>
        )}

        {/* Workspace Indicator (Board View or Standalone Switcher) */}
        {!activeRepo ? (
          sessionScoped ? (
            <div
              className="h-7 px-2 rounded flex items-center gap-1.5 text-xs font-medium text-[#DFE1E5] min-w-0"
              title={
                activeWorkspace
                  ? `当前会话工作区 (随会话自动切换): ${activeWorkspace.rootPath}`
                  : '正在识别当前会话工作区...'
              }
            >
              <FolderGit2 className="w-3.5 h-3.5 text-[#548AF7] shrink-0" />
              <span className="truncate font-semibold">
                {activeWorkspace ? activeWorkspace.name : '识别会话目录中...'}
              </span>
              {activeWorkspace && (
                <span className="text-[#868A91] font-mono tabular-nums text-[11px] shrink-0">
                  · {activeWorkspace.repos.length} 仓库
                </span>
              )}
            </div>
          ) : (
            <div className="relative min-w-0">
              <button
                type="button"
                onClick={() => toggleMenu('workspace')}
                className="h-7 px-2 rounded hover:bg-[#323438] flex items-center gap-1.5 text-xs font-medium text-[#DFE1E5] transition-colors whitespace-nowrap max-w-full cursor-pointer"
                title={
                  activeWorkspace
                    ? `当前工作区: ${activeWorkspace.rootPath} (Ctrl+K 切换)`
                    : '点击绑定本地 Git 工作区 (Ctrl+K)'
                }
              >
                <FolderGit2 className="w-3.5 h-3.5 text-[#548AF7] shrink-0" />
                <span className="max-w-[160px] sm:max-w-[220px] truncate">
                  {activeWorkspace ? activeWorkspace.name : '未绑定工作区'}
                </span>
                {activeWorkspace && (
                  <span className="text-[#868A91] font-mono tabular-nums text-[11px] shrink-0">
                    ({activeWorkspace.repos.length})
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
              </button>

              {openMenu === 'workspace' && (
                <div className="absolute left-0 top-9 w-[340px] sm:w-[380px] max-w-[calc(100vw-24px)] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden z-50">
                  <div className="p-2 border-b border-[#393B40] flex items-center gap-2 bg-[#26282E]">
                    <Search className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="检索工作区名称或本地路径..."
                      autoFocus
                      className="w-full bg-transparent text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                    />
                    <span className="text-[10px] font-mono text-[#6F737A] shrink-0">Ctrl+K</span>
                  </div>

                  <div className="max-h-64 overflow-y-auto py-1">
                    {filteredWorkspaces.length === 0 ? (
                      <div className="px-3 py-4 text-xs text-[#868A91] text-center">
                        {workspaces.length === 0 ? '尚未绑定任何本地工作区' : '未找到匹配的工作区'}
                      </div>
                    ) : (
                      filteredWorkspaces.map((ws) => {
                        const isActive = activeWorkspace?.id === ws.id;
                        return (
                          <div
                            key={ws.id}
                            className={`group flex items-center justify-between px-3 py-2 text-xs cursor-pointer transition-colors ${
                              isActive
                                ? 'bg-[#2E436E] text-white'
                                : 'text-[#DFE1E5] hover:bg-[#323438]'
                            }`}
                            onClick={() => {
                              onSelectWorkspace(ws.id);
                              setOpenMenu(null);
                            }}
                          >
                            <div className="min-w-0 pr-2">
                              <div className="flex items-center gap-2">
                                <span className="font-medium truncate">{ws.name}</span>
                                <span className="text-[11px] font-mono tabular-nums text-[#9DA0A8]">
                                  {ws.repos.length} repos
                                </span>
                              </div>
                              <div className="text-[11px] font-mono text-[#868A91] truncate mt-0.5">
                                {ws.rootPath}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteWorkspace(ws.id);
                              }}
                              title="解绑工作区"
                              className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] transition-opacity shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>

                  <div className="p-2 border-t border-[#393B40] bg-[#26282E]">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenBindModal();
                      }}
                      className="w-full h-8 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                      <span>绑定新的本地工作区</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        ) : (
          /* Single-Repo Contextual Breadcrumb: Back + Direct Repo Switcher + Direct Branch Switcher */
          <div className="flex items-center gap-1 min-w-0 flex-1">
            {canShowBoardReturn && (
              <button
                type="button"
                onClick={onBackToBoard}
                title="返回多仓库看板"
                className="h-7 px-1.5 rounded hover:bg-[#323438] text-xs text-[#9DA0A8] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">看板</span>
              </button>
            )}

            {/* Direct Repo Switcher */}
            <div className="relative min-w-0">
              <button
                type="button"
                onClick={canSwitchRepos ? () => toggleMenu('repo') : undefined}
                title={
                  canSwitchRepos
                    ? `${activeRepo.path}（点击快速切换同工作区其他仓库）`
                    : activeRepo.path
                }
                className={`h-7 px-1.5 rounded flex items-center gap-1 text-xs font-semibold text-white min-w-0 max-w-[140px] sm:max-w-[200px] transition-colors ${
                  canSwitchRepos ? 'hover:bg-[#323438] cursor-pointer' : 'cursor-default'
                }`}
              >
                <FolderGit2 className="w-3.5 h-3.5 text-[#548AF7] shrink-0" />
                <span className="truncate">{activeRepo.name}</span>
                {canSwitchRepos && (
                  <ChevronDown className="w-3 h-3 text-[#868A91] shrink-0" />
                )}
              </button>

              {openMenu === 'repo' && canSwitchRepos && activeWorkspace && (
                <div className="absolute left-0 top-9 w-[290px] sm:w-[320px] max-w-[calc(100vw-24px)] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden z-50">
                  <div className="p-2 border-b border-[#393B40] flex items-center gap-2 bg-[#26282E]">
                    <Search className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="快速切换工作区仓库..."
                      autoFocus
                      className="w-full bg-transparent text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                    />
                  </div>
                  <div className="max-h-64 overflow-y-auto py-1">
                    {filteredRepos.length === 0 ? (
                      <div className="px-3 py-3 text-xs text-[#868A91] text-center">
                        无匹配仓库
                      </div>
                    ) : (
                      filteredRepos.map((repoItem) => {
                        const isCurrent = repoItem.id === activeRepo.id;
                        return (
                          <button
                            key={repoItem.id}
                            type="button"
                            onClick={() => {
                              onSelectRepo?.(repoItem.id);
                              setOpenMenu(null);
                            }}
                            className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isCurrent
                                ? 'bg-[#2E436E] text-white'
                                : 'text-[#DFE1E5] hover:bg-[#323438]'
                            }`}
                          >
                            <div className="min-w-0 flex items-center gap-2">
                              <Check
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isCurrent ? 'text-white opacity-100' : 'opacity-0'
                                }`}
                              />
                              <div className="min-w-0">
                                <div className="font-medium truncate">{repoItem.name}</div>
                                <div className="text-[11px] font-mono text-[#9DA0A8] truncate">
                                  {repoItem.currentBranch}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums shrink-0">
                              {repoItem.changes.length > 0 && (
                                <span className="text-[#548AF7]">
                                  {repoItem.changes.length}Δ
                                </span>
                              )}
                              {repoItem.behind > 0 && (
                                <span className="text-[#E0A545]">↓{repoItem.behind}</span>
                              )}
                              {repoItem.ahead > 0 && (
                                <span className="text-[#57965C]">↑{repoItem.ahead}</span>
                              )}
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            <span className="text-[#4E5157] shrink-0" aria-hidden="true">
              /
            </span>

            {/* Direct Branch Switcher */}
            <div className="relative min-w-0">
              <button
                type="button"
                disabled={isCheckingOutActive}
                onClick={onCheckoutBranch ? () => toggleMenu('branch') : undefined}
                title={`当前分支 ${activeRepo.currentBranch}${
                  onCheckoutBranch ? '（点击快速切换分支）' : ''
                }`}
                className={`h-7 px-1.5 rounded flex items-center gap-1 text-xs font-mono text-[#548AF7] min-w-0 max-w-[140px] sm:max-w-[200px] transition-colors ${
                  onCheckoutBranch ? 'hover:bg-[#323438] cursor-pointer' : 'cursor-default'
                }`}
              >
                {isCheckingOutActive ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : (
                  <GitBranch className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate">{activeRepo.currentBranch}</span>
                {onCheckoutBranch && (
                  <ChevronDown className="w-3 h-3 text-[#868A91] shrink-0" />
                )}
              </button>

              {openMenu === 'branch' && onCheckoutBranch && (
                <div className="absolute left-0 top-9 w-[280px] sm:w-[310px] max-w-[calc(100vw-24px)] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden z-50">
                  <div className="p-2 border-b border-[#393B40] flex items-center gap-2 bg-[#26282E]">
                    <Search className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="筛选本地或远程分支..."
                      autoFocus
                      className="w-full bg-transparent text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                    />
                  </div>
                  <div className="max-h-72 overflow-y-auto py-1">
                    {filteredBranches.local.length > 0 && (
                      <div>
                        <div className="px-3 py-1 text-[10px] font-medium text-[#868A91]">
                          本地分支 ({filteredBranches.local.length})
                        </div>
                        {filteredBranches.local.map((b) => (
                          <button
                            key={b.name}
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              if (!b.isCurrent) {
                                onCheckoutBranch(activeRepo.id, b.name);
                              }
                            }}
                            className={`w-full px-3 py-1.5 text-left text-xs font-mono flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                              b.isCurrent
                                ? 'bg-[#2E436E] text-white'
                                : 'text-[#DFE1E5] hover:bg-[#323438]'
                            }`}
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <Check
                                className={`w-3 h-3 shrink-0 ${
                                  b.isCurrent ? 'opacity-100' : 'opacity-0'
                                }`}
                              />
                              <span className="truncate">{b.name}</span>
                            </span>
                            {((b.ahead ?? 0) > 0 || (b.behind ?? 0) > 0) && (
                              <span className="text-[10px] tabular-nums text-[#9DA0A8] shrink-0">
                                {(b.ahead ?? 0) > 0 ? `↑${b.ahead}` : ''}
                                {(b.ahead ?? 0) > 0 && (b.behind ?? 0) > 0 ? ' ' : ''}
                                {(b.behind ?? 0) > 0 ? `↓${b.behind}` : ''}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {filteredBranches.remote.length > 0 && (
                      <div className={filteredBranches.local.length > 0 ? 'mt-1 pt-1 border-t border-[#393B40]' : ''}>
                        <div className="px-3 py-1 text-[10px] font-medium text-[#868A91]">
                          远程分支 ({filteredBranches.remote.length})
                        </div>
                        {filteredBranches.remote.slice(0, 40).map((b) => {
                          const localName =
                            b.remoteName && b.name.startsWith(`${b.remoteName}/`)
                              ? b.name.slice(b.remoteName.length + 1)
                              : b.name.split('/').slice(1).join('/') || b.name;
                          return (
                            <button
                              key={b.name}
                              type="button"
                              onClick={() => {
                                setOpenMenu(null);
                                onCheckoutBranch(activeRepo.id, localName, b.name);
                              }}
                              className="w-full px-3 py-1.5 text-left text-xs font-mono text-[#9DA0A8] hover:text-white hover:bg-[#323438] truncate cursor-pointer transition-colors"
                              title={`检出并跟踪远程分支 ${b.name}`}
                            >
                              {b.name}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {filteredBranches.local.length === 0 && filteredBranches.remote.length === 0 && (
                      <div className="px-3 py-3 text-xs text-[#868A91] text-center">
                        无匹配分支
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {(activeRepo.ahead > 0 || activeRepo.behind > 0) && (
              <span
                className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono tabular-nums shrink-0"
                title={`领先远程 ${activeRepo.ahead} 个提交，落后 ${activeRepo.behind} 个提交`}
              >
                {activeRepo.ahead > 0 && (
                  <span className="text-[#548AF7]">↑{activeRepo.ahead}</span>
                )}
                {activeRepo.behind > 0 && (
                  <span className="text-[#E0A545]">↓{activeRepo.behind}</span>
                )}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Right Zone: Compact Controls & Primary Actions */}
      {activeWorkspace && (
        <div className="flex items-center gap-1 shrink-0">
          {/* Sync Settings Popover (Auto-watch toggle + throttle interval) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleMenu('sync')}
              title={
                autoSyncEnabled
                  ? `自动监听已开启（每 ${Math.round(syncIntervalSec / 60)} 分钟节流同步）`
                  : '自动监听已暂停（点击配置）'
              }
              className={`h-7 w-7 rounded flex items-center justify-center transition-colors cursor-pointer ${
                openMenu === 'sync'
                  ? 'bg-[#323438] text-white'
                  : autoSyncEnabled
                  ? 'text-[#9DA0A8] hover:text-white hover:bg-[#323438]'
                  : 'text-[#6F737A] hover:text-[#DFE1E5] hover:bg-[#323438]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            {openMenu === 'sync' && (
              <div className="absolute right-0 top-9 w-60 bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl p-3 space-y-3 z-50">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-[#DFE1E5]">自动监听同步</div>
                    <div className="text-[11px] text-[#868A91] mt-0.5">
                      节流触发 fs.watch 状态更新
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleAutoSync}
                    className={`h-6 px-2.5 rounded text-[11px] font-medium transition-colors cursor-pointer shrink-0 ${
                      autoSyncEnabled
                        ? 'bg-[#57965C]/20 text-[#57965C] hover:bg-[#57965C]/30'
                        : 'bg-[#1E1F22] text-[#868A91] hover:text-white'
                    }`}
                  >
                    {autoSyncEnabled ? '已开启' : '已暂停'}
                  </button>
                </div>

                <div className="pt-2 border-t border-[#393B40] space-y-1.5">
                  <div className="text-[11px] text-[#868A91]">状态同步节流周期</div>
                  <div className="grid grid-cols-4 gap-1 p-0.5 rounded bg-[#1E1F22]">
                    {[
                      { sec: 60, label: '1m' },
                      { sec: 120, label: '2m' },
                      { sec: 180, label: '3m' },
                      { sec: 300, label: '5m' },
                    ].map((opt) => (
                      <button
                        key={opt.sec}
                        type="button"
                        disabled={!autoSyncEnabled}
                        onClick={() => onChangeSyncInterval(opt.sec)}
                        className={`h-6 rounded text-[11px] font-mono transition-colors cursor-pointer disabled:opacity-40 ${
                          syncIntervalSec === opt.sec
                            ? 'bg-[#3574F0] text-white'
                            : 'text-[#9DA0A8] hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onManualSyncAll}
            disabled={isSyncing}
            title="立即同步工作区 Git 状态"
            className="h-7 px-2 rounded hover:bg-[#323438] text-xs text-[#9DA0A8] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-[#548AF7]' : ''}`} />
            <span className="hidden lg:inline">{isSyncing ? '同步中' : '同步'}</span>
          </button>

          {activeRepo ? (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={isPullingActive}
                onClick={() => onRepoQuickPull(activeRepo.id)}
                title="智能拉取最新提交（无冲突本地变更自动保留）"
                className={`h-7 px-2 rounded text-xs font-medium flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
                  activeRepo.behind > 0
                    ? 'bg-[#E0A545]/15 text-[#E0A545] hover:bg-[#E0A545]/25'
                    : 'hover:bg-[#323438] text-[#DFE1E5]'
                }`}
              >
                {isPullingActive ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#548AF7]" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#548AF7]" />
                )}
                <span>Pull{activeRepo.behind > 0 ? ` ↓${activeRepo.behind}` : ''}</span>
              </button>
              <button
                type="button"
                onClick={() => onRepoQuickPush(activeRepo.id)}
                title="推送当前分支到远程"
                className="h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Push{activeRepo.ahead > 0 ? ` ↑${activeRepo.ahead}` : ''}</span>
              </button>
            </div>
          ) : activeWorkspace.repos.length > 0 ? (
            <button
              type="button"
              onClick={onOpenBatchPull}
              className="h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>批量拉取</span>
            </button>
          ) : null}
        </div>
      )}
    </header>
  );
};
