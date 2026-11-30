import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Download,
  FolderGit2,
  FolderPlus,
  GitBranch,
  RefreshCw,
  Search,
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
  onSelectWorkspace: (wsId: string) => void;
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

export const TopBar: React.FC<TopBarProps> = ({
  workspaces,
  activeWorkspace,
  activeRepo,
  sessionScoped = false,
  autoSyncEnabled,
  syncIntervalSec,
  isSyncing,
  onSelectWorkspace,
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionScoped) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDropdownOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sessionScoped]);

  const filteredWorkspaces = workspaces.filter(
    (ws) =>
      ws.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ws.rootPath.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const canShowBoardReturn =
    Boolean(activeRepo) && (!sessionScoped || (activeWorkspace?.repos.length ?? 0) > 1);

  return (
    <header className="min-h-11 py-1.5 bg-[#2B2D30] border-b border-[#393B40] px-3 sm:px-4 flex flex-wrap items-center justify-between gap-2 sm:gap-4 shrink-0 select-none z-30">
      {/* Left Zone: Brand + Workspace Indicator/Switcher + Breadcrumb */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={canShowBoardReturn ? onBackToBoard : undefined}
          className={`text-sm font-semibold tracking-tight text-[#DFE1E5] transition-colors whitespace-nowrap shrink-0 ${
            canShowBoardReturn ? 'hover:text-white cursor-pointer' : 'cursor-default'
          }`}
        >
          DSH Git Workbench
        </button>

        <span className="text-[#4E5157] shrink-0" aria-hidden="true">
          /
        </span>

        {sessionScoped ? (
          <div
            className="h-8 px-2.5 rounded bg-[#1E1F22] border border-[#393B40] flex items-center gap-2 text-xs font-medium text-[#DFE1E5] whitespace-nowrap shrink-0"
            title={
              activeWorkspace
                ? `当前会话工作区 (随会话自动切换): ${activeWorkspace.rootPath}`
                : '正在识别当前会话工作区...'
            }
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#3574F0] shrink-0" />
            <span className="max-w-[150px] sm:max-w-[200px] truncate">
              {activeWorkspace ? activeWorkspace.name : '识别会话目录中...'}
            </span>
            {activeWorkspace && (
              <span className="text-[#6F737A] font-mono tabular-nums text-[11px]">
                ({activeWorkspace.repos.length})
              </span>
            )}
          </div>
        ) : (
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="h-8 px-2.5 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] flex items-center gap-2 text-xs font-medium text-[#DFE1E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={
                activeWorkspace
                  ? `当前工作区: ${activeWorkspace.rootPath} (Ctrl+K 切换)`
                  : '点击绑定本地 Git 工作区 (Ctrl+K)'
              }
            >
              <FolderGit2 className="w-3.5 h-3.5 text-[#3574F0] shrink-0" />
              <span className="max-w-[150px] sm:max-w-[180px] truncate">
                {activeWorkspace ? activeWorkspace.name : '未绑定工作区'}
              </span>
              {activeWorkspace && (
                <span className="text-[#6F737A] font-mono tabular-nums text-[11px]">
                  ({activeWorkspace.repos.length})
                </span>
              )}
              <ChevronDown className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-10 w-[340px] sm:w-[380px] max-w-[calc(100vw-24px)] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden z-50">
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
                      {workspaces.length === 0 ? '尚未绑定任何本地工作区' : '未找到匹配的 DSH 工作区'}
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
                              : 'text-[#DFE1E5] hover:bg-[#2F3136]'
                          }`}
                          onClick={() => {
                            onSelectWorkspace(ws.id);
                            setDropdownOpen(false);
                            setSearchQuery('');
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
                      setDropdownOpen(false);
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
        )}

        {/* Contextual Repo Breadcrumb when in Repo Detail View */}
        {activeRepo ? (
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {canShowBoardReturn && (
              <>
                <button
                  type="button"
                  onClick={onBackToBoard}
                  className="h-7 px-2 rounded hover:bg-[#393B40] text-xs text-[#9DA0A8] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>返回看板</span>
                </button>
                <span className="text-[#4E5157] shrink-0" aria-hidden="true">
                  /
                </span>
              </>
            )}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-semibold text-white truncate">
                {activeRepo.name}
              </span>
              <span className="text-[#4E5157]" aria-hidden="true">
                ·
              </span>
              <span className="flex items-center gap-1 text-xs font-mono text-[#548AF7] truncate">
                <GitBranch className="w-3.5 h-3.5 shrink-0" />
                {activeRepo.currentBranch}
              </span>
              {(activeRepo.ahead > 0 || activeRepo.behind > 0) && (
                <span className="text-[11px] font-mono tabular-nums text-[#868A91] whitespace-nowrap shrink-0">
                  {activeRepo.ahead > 0 ? `↑${activeRepo.ahead}` : ''}
                  {activeRepo.ahead > 0 && activeRepo.behind > 0 ? ' ' : ''}
                  {activeRepo.behind > 0 ? `↓${activeRepo.behind}` : ''}
                </span>
              )}
            </div>
          </div>
        ) : (
          activeWorkspace && (
            <div className="hidden lg:flex items-center gap-2 text-xs text-[#868A91] truncate">
              <span className="font-mono truncate">{activeWorkspace.rootPath}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{activeWorkspace.description}</span>
            </div>
          )
        )}
      </div>

      {/* Right Zone: Sync & Primary Actions */}
      {activeWorkspace && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded bg-[#1E1F22] border border-[#393B40] overflow-hidden shrink-0">
            <button
              type="button"
              onClick={onToggleAutoSync}
              title="切换工作区文件系统实时监听与定时同步 (已限制 1-5 分钟节流)"
              className={`h-8 px-2.5 text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                autoSyncEnabled
                  ? 'text-[#DFE1E5] hover:bg-[#26282E]'
                  : 'text-[#6F737A] hover:text-[#DFE1E5]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  autoSyncEnabled ? 'bg-[#57965C]' : 'bg-[#6F737A]'
                }`}
              />
              <span>{autoSyncEnabled ? '监听中' : '监听已暂停'}</span>
            </button>
            <select
              value={syncIntervalSec}
              disabled={!autoSyncEnabled}
              onChange={(e) => onChangeSyncInterval(Number(e.target.value))}
              title="限制 fs.watch + git status 触发频率 (1-5 分钟)"
              className="h-8 pl-1.5 pr-1.5 bg-[#26282E] border-l border-[#393B40] text-[11px] font-mono text-[#9DA0A8] focus:outline-none cursor-pointer disabled:opacity-50"
            >
              <option value={60}>1m</option>
              <option value={120}>2m</option>
              <option value={180}>3m</option>
              <option value={300}>5m</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onManualSyncAll}
            disabled={isSyncing}
            className="h-8 px-2.5 sm:px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] text-xs font-medium text-[#DFE1E5] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-[#3574F0]' : ''}`} />
            <span>{isSyncing ? '同步中...' : '同步状态'}</span>
          </button>

          {activeRepo ? (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onRepoQuickPull(activeRepo.id)}
                className="h-8 px-2.5 sm:px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] text-xs font-medium text-[#DFE1E5] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#548AF7]" />
                <span>Pull</span>
              </button>
              <button
                type="button"
                onClick={() => onRepoQuickPush(activeRepo.id)}
                className="h-8 px-2.5 sm:px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Push{activeRepo.ahead > 0 ? ` (${activeRepo.ahead})` : ''}</span>
              </button>
            </div>
          ) : activeWorkspace.repos.length > 0 ? (
            <button
              type="button"
              onClick={onOpenBatchPull}
              className="h-8 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
