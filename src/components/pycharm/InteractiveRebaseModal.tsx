import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, GitCommitHorizontal, Play, X } from 'lucide-react';
import { CommitNode, RebaseAction, RebasePlanItem } from '../../types/git';

interface InteractiveRebaseModalProps {
  isOpen: boolean;
  repoName: string;
  baseCommit: CommitNode | null;
  commitsToRebase: CommitNode[];
  onClose: () => void;
  onExecuteRebase: (items: RebasePlanItem[]) => void;
}

const ACTION_OPTIONS: { value: RebaseAction; label: string; hint: string }[] = [
  { value: 'pick', label: 'Pick', hint: '保留该提交' },
  { value: 'reword', label: 'Reword', hint: '保留并修改提交消息' },
  { value: 'edit', label: 'Edit', hint: '暂停以修改提交内容' },
  { value: 'squash', label: 'Squash', hint: '压缩合并到上一条提交并编辑消息' },
  { value: 'fixup', label: 'Fixup', hint: '压缩合并到上一条并丢弃消息' },
  { value: 'drop', label: 'Drop', hint: '丢弃该提交' },
];

export const InteractiveRebaseModal: React.FC<InteractiveRebaseModalProps> = ({
  isOpen,
  repoName,
  baseCommit,
  commitsToRebase,
  onClose,
  onExecuteRebase,
}) => {
  const [items, setItems] = useState<RebasePlanItem[]>(() =>
    // Rebase executes oldest -> newest, matching PyCharm & git rebase -i todo list
    [...commitsToRebase].reverse().map((c) => ({
      hash: c.hash,
      shortHash: c.shortHash,
      subject: c.subject,
      author: c.author,
      action: 'pick',
      newMessage: c.subject,
    }))
  );

  // Sync if modal opened for a different base
  useEffect(() => {
    setItems(
      [...commitsToRebase].reverse().map((c) => ({
        hash: c.hash,
        shortHash: c.shortHash,
        subject: c.subject,
        author: c.author,
        action: 'pick',
        newMessage: c.subject,
      }))
    );
  }, [commitsToRebase]);

  if (!isOpen || !baseCommit) return null;

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const [removed] = next.splice(index, 1);
      next.splice(target, 0, removed);
      return next;
    });
  };

  const updateAction = (index: number, action: RebaseAction) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, action } : item))
    );
  };

  const updateMessage = (index: number, newMessage: string) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, newMessage } : item))
    );
  };

  const resultingCount = items.filter(
    (i) => i.action !== 'drop' && i.action !== 'squash' && i.action !== 'fixup'
  ).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-4 py-3 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#DFE1E5]">
              Rebase Commits · {repoName}
            </h2>
            <p className="text-[11px] font-mono text-[#868A91] mt-0.5">
              git rebase -i {baseCommit.shortHash} (Onto: {baseCommit.subject})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Commit Todo List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#323438] bg-[#1E1F22]">
          {items.map((item, idx) => (
            <div
              key={item.hash}
              className={`px-4 py-2.5 flex flex-col gap-2 transition-colors ${
                item.action === 'drop' ? 'opacity-45 bg-[#1E1F22]' : 'hover:bg-[#26282E]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <select
                    value={item.action}
                    onChange={(e) => updateAction(idx, e.target.value as RebaseAction)}
                    className={`h-7 px-2 rounded border text-xs font-mono focus:outline-none cursor-pointer ${
                      item.action === 'squash' || item.action === 'fixup'
                        ? 'bg-[#2E436E] border-[#3574F0] text-white'
                        : item.action === 'drop'
                        ? 'bg-[#48272B] border-[#F75464]/50 text-[#F75464]'
                        : item.action === 'reword'
                        ? 'bg-[#3A311D] border-[#E0A545]/50 text-[#E0A545]'
                        : 'bg-[#2B2D30] border-[#393B40] text-[#DFE1E5]'
                    }`}
                  >
                    {ACTION_OPTIONS.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={idx === 0 && (opt.value === 'squash' || opt.value === 'fixup')}
                        className="bg-[#2B2D30] text-[#DFE1E5]"
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <span className="font-mono text-[11px] text-[#868A91] shrink-0">
                    {item.shortHash}
                  </span>

                  <span className="text-xs text-[#DFE1E5] truncate flex-1">
                    {item.subject}
                  </span>

                  <span className="text-[11px] text-[#6F737A] shrink-0">{item.author}</span>
                </div>

                {/* Reorder Controls */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    title="上移提交"
                    className="p-1 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[#9DA0A8] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    title="下移提交"
                    className="p-1 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[#9DA0A8] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {(item.action === 'reword' || item.action === 'squash') && (
                <div className="pl-24 flex items-center gap-2">
                  <GitCommitHorizontal className="w-3.5 h-3.5 text-[#E0A545] shrink-0" />
                  <input
                    type="text"
                    value={item.newMessage ?? ''}
                    onChange={(e) => updateMessage(idx, e.target.value)}
                    placeholder="输入修改或合并后的提交消息..."
                    className="flex-1 h-7 px-2.5 rounded bg-[#2B2D30] border border-[#393B40] text-xs text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-[#393B40] bg-[#26282E] flex items-center justify-between">
          <div className="text-xs text-[#868A91] tabular-nums">
            共 {items.length} 条提交 · 变基后将生成 {resultingCount} 条提交
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#2B2D30] border border-[#393B40] text-xs text-[#DFE1E5] cursor-pointer"
            >
              取消
            </button>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => onExecuteRebase(items)}
              className="h-8 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-45 text-xs font-medium text-white flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Start Rebasing</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
