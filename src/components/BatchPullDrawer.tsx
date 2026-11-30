import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  Loader2,
  Play,
  X,
  XCircle,
} from 'lucide-react';
import { BatchRepoTask, PullStrategy, Repository } from '../types/git';

interface BatchPullDrawerProps {
  isOpen: boolean;
  repos: Repository[];
  selectedRepoIds: string[];
  tasks: BatchRepoTask[];
  isRunning: boolean;
  strategy: PullStrategy;
  concurrency: number;
  onChangeStrategy: (strategy: PullStrategy) => void;
  onChangeConcurrency: (concurrency: number) => void;
  onStartBatchPull: () => void;
  onClose: () => void;
  onOpenRepoConflict: (repoId: string) => void;
}

const CONCURRENCY_OPTIONS = [4, 6, 8, 12] as const;

export const BatchPullDrawer: React.FC<BatchPullDrawerProps> = ({
  isOpen,
  repos,
  selectedRepoIds,
  tasks,
  isRunning,
  strategy,
  concurrency,
  onChangeStrategy,
  onChangeConcurrency,
  onStartBatchPull,
  onClose,
  onOpenRepoConflict,
}) => {
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  if (!isOpen) return null;

  const targetRepos =
    selectedRepoIds.length > 0
      ? repos.filter((r) => selectedRepoIds.includes(r.id))
      : repos;

  const runningCount = tasks.filter((t) => t.status === 'running').length;
  const completedCount = tasks.filter(
    (t) => t.status !== 'queued' && t.status !== 'running'
  ).length;
  const conflictCount = tasks.filter((t) => t.status === 'conflict').length;
  const errorCount = tasks.filter((t) => t.status === 'error').length;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-[460px] max-w-full bg-[#2B2D30] border-l border-[#393B40] shadow-2xl flex flex-col">
      <div className="px-4 py-3 border-b border-[#393B40] flex items-center justify-between bg-[#26282E]">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-[#3574F0]" />
          <h2 className="text-sm font-semibold text-[#DFE1E5]">
            批量拉取调度台 ({targetRepos.length} 个仓库)
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Strategy, Concurrency & Run Bar */}
      <div className="p-4 border-b border-[#393B40] space-y-3 bg-[#1E1F22]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#9DA0A8]">拉取策略 (git pull)</span>
            <div className="flex flex-wrap items-center gap-1 p-0.5 rounded bg-[#2B2D30] border border-[#393B40]">
              {(
                [
                  { id: 'merge', label: 'Merge' },
                  { id: 'rebase', label: 'Rebase (--rebase)' },
                  { id: 'ff-only', label: 'FF Only' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isRunning}
                  onClick={() => onChangeStrategy(opt.id)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    strategy === opt.id
                      ? 'bg-[#3574F0] text-white'
                      : 'text-[#9DA0A8] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="text-[11px] text-[#6F737A]">
            有本地未提交变更且无冲突时将自动暂存并恢复（保留 git add 暂存状态），不会中断批量拉取
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#9DA0A8]">并发度</span>
          <div className="flex flex-wrap items-center gap-1 p-0.5 rounded bg-[#2B2D30] border border-[#393B40]">
            {CONCURRENCY_OPTIONS.map((num) => (
              <button
                key={num}
                type="button"
                disabled={isRunning}
                onClick={() => onChangeConcurrency(num)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono tabular-nums font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  concurrency === num
                    ? 'bg-[#3574F0] text-white'
                    : 'text-[#9DA0A8] hover:text-white'
                }`}
              >
                {num} 并发
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-[#868A91] tabular-nums">
            {tasks.length > 0 ? (
              <span>
                {runningCount > 0 ? `并发中 ${runningCount} · ` : ''}
                已完成 {completedCount}/{tasks.length}
                {conflictCount > 0 && (
                  <span className="text-[#F75464] ml-2">· {conflictCount} 冲突</span>
                )}
                {errorCount > 0 && (
                  <span className="text-[#F75464] ml-2">· {errorCount} 失败</span>
                )}
              </span>
            ) : (
              <span>将以最多 {Math.min(concurrency, Math.max(1, targetRepos.length))} 路并发执行 git pull</span>
            )}
          </div>
          <button
            type="button"
            disabled={isRunning || targetRepos.length === 0}
            onClick={onStartBatchPull}
            className="h-8 px-3.5 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-50 text-xs font-medium text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>并发执行中...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>开始并发拉取</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Task Queue List */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#323438]">
        {tasks.length === 0 ? (
          targetRepos.map((repo) => (
            <div key={repo.id} className="px-4 py-3 flex items-center justify-between text-xs">
              <div className="min-w-0">
                <div className="font-medium text-[#DFE1E5] truncate">{repo.name}</div>
                <div className="text-[11px] font-mono text-[#6F737A] truncate mt-0.5">
                  {repo.currentBranch} · {repo.behind > 0 ? `落后 ↓${repo.behind}` : '待检查远程'}
                </div>
              </div>
              <span className="text-[11px] text-[#868A91] shrink-0">待执行</span>
            </div>
          ))
        ) : (
          tasks.map((task) => {
            const isExpanded = expandedTaskId === task.repoId;
            return (
              <div key={task.repoId} className="bg-[#2B2D30]">
                <div
                  className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#2F3136] cursor-pointer"
                  onClick={() => setExpandedTaskId(isExpanded ? null : task.repoId)}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-[#DFE1E5] truncate">
                          {task.repoName}
                        </span>
                        <span className="text-[11px] font-mono text-[#548AF7] truncate">
                          {task.branch}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#868A91] mt-0.5 truncate">
                        {task.summary}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {task.status === 'running' && (
                      <Loader2 className="w-4 h-4 text-[#3574F0] animate-spin" />
                    )}
                    {(task.status === 'updated' || task.status === 'up-to-date') && (
                      <CheckCircle2 className="w-4 h-4 text-[#57965C]" />
                    )}
                    {task.status === 'conflict' && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenRepoConflict(task.repoId);
                        }}
                        className="px-2 py-1 rounded bg-[#F75464]/15 border border-[#F75464]/40 text-[#F75464] hover:bg-[#F75464]/25 text-[11px] font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        <AlertTriangle className="w-3 h-3" />
                        <span>处理冲突</span>
                      </button>
                    )}
                    {task.status === 'error' && (
                      <XCircle className="w-4 h-4 text-[#F75464]" />
                    )}
                    {task.status === 'queued' && (
                      <span className="text-[11px] text-[#6F737A]">排队中</span>
                    )}
                  </div>
                </div>

                {/* Progress bar */}
                {task.status === 'running' && (
                  <div className="h-0.5 bg-[#1E1F22] w-full">
                    <div
                      className="h-full bg-[#3574F0] transition-all duration-200"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                )}

                {isExpanded && (
                  <pre className="px-4 py-2.5 bg-[#1E1F22] border-t border-[#323438] text-[11px] font-mono text-[#9DA0A8] whitespace-pre-wrap overflow-x-auto">
                    {task.cliOutput}
                  </pre>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
