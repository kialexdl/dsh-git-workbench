import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, GitBranch, Plus, Upload, X } from 'lucide-react';
import { Repository } from '../types/git';

interface PushBranchModalProps {
  isOpen: boolean;
  repo: Repository | null;
  onClose: () => void;
  onConfirmPush: (
    repoId: string,
    remoteName: string,
    targetBranch: string,
    setUpstream: boolean,
    forceWithLease: boolean
  ) => void;
  onAddRemote?: (repoId: string, name: string, url: string) => Promise<void>;
}

export const PushBranchModal: React.FC<PushBranchModalProps> = ({
  isOpen,
  repo,
  onClose,
  onConfirmPush,
  onAddRemote,
}) => {
  const [remoteName, setRemoteName] = useState('origin');
  const [targetBranch, setTargetBranch] = useState('');
  const [setUpstream, setSetUpstream] = useState(true);
  const [forceWithLease, setForceWithLease] = useState(false);
  const [newRemoteOpen, setNewRemoteOpen] = useState(false);
  const [newRemoteName, setNewRemoteName] = useState('origin');
  const [newRemoteUrl, setNewRemoteUrl] = useState('');
  const [addingRemote, setAddingRemote] = useState(false);

  const availableRemotes = useMemo(() => {
    if (!repo) return [];
    const map = new Map<string, string>();
    (repo.remotes ?? []).forEach((rm) => map.set(rm.name, rm.url));
    repo.branches
      .filter((b) => b.kind === 'remote' && b.remoteName)
      .forEach((b) => {
        if (!map.has(b.remoteName!)) map.set(b.remoteName!, '');
      });
    return Array.from(map.entries()).map(([name, url]) => ({ name, url }));
  }, [repo]);

  const remoteBranchesForSelectedRemote = useMemo(() => {
    if (!repo) return [];
    const prefix = `${remoteName}/`;
    return repo.branches
      .filter((b) => b.kind === 'remote' && b.name.startsWith(prefix))
      .map((b) => b.name.slice(prefix.length));
  }, [repo, remoteName]);

  const initializedForRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isOpen || !repo) {
      initializedForRef.current = null;
      return;
    }
    if (initializedForRef.current === repo.id) return;
    initializedForRef.current = repo.id;

    const upstreamParts = repo.upstreamBranch?.split('/') ?? [];
    const remoteNames = availableRemotes.map((r) => r.name);
    const defaultRemote =
      upstreamParts.length > 1 && remoteNames.includes(upstreamParts[0])
        ? upstreamParts[0]
        : remoteNames[0] ?? 'origin';
    setRemoteName(defaultRemote);
    setTargetBranch(repo.currentBranch);
    setSetUpstream(true);
    setForceWithLease(false);
    setNewRemoteOpen(availableRemotes.length === 0);
    setNewRemoteName(availableRemotes.length === 0 ? 'origin' : 'upstream');
    setNewRemoteUrl('');
  }, [isOpen, repo, availableRemotes]);

  if (!isOpen || !repo) return null;

  const hasCommits = repo.commits.length > 0;
  const hasSelectedRemote = availableRemotes.some((r) => r.name === remoteName);
  const trimmedTarget = targetBranch.trim();
  const isNewRemoteBranch =
    trimmedTarget.length > 0 && !remoteBranchesForSelectedRemote.includes(trimmedTarget);

  const unpushedCommits =
    repo.ahead > 0 ? repo.commits.slice(0, repo.ahead) : [];
  const headCommit = repo.commits[0];

  const refspec =
    trimmedTarget && trimmedTarget !== repo.currentBranch
      ? `${repo.currentBranch}:${trimmedTarget}`
      : repo.currentBranch;

  const cliPreview = `git push${setUpstream ? ' -u' : ''}${
    forceWithLease ? ' --force-with-lease' : ''
  } ${remoteName} ${refspec}`;

  const handleSaveRemote = async () => {
    if (!onAddRemote || !newRemoteName.trim() || !newRemoteUrl.trim()) return;
    setAddingRemote(true);
    try {
      await onAddRemote(repo.id, newRemoteName.trim(), newRemoteUrl.trim());
      setRemoteName(newRemoteName.trim());
      setNewRemoteOpen(false);
    } finally {
      setAddingRemote(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasCommits || !hasSelectedRemote || !trimmedTarget || !remoteName.trim()) return;
    onConfirmPush(
      repo.id,
      remoteName.trim(),
      trimmedTarget,
      setUpstream,
      forceWithLease
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden flex flex-col">
        <div className="px-4 py-3 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Upload className="w-4 h-4 text-[#3574F0] shrink-0" />
            <h2 className="text-sm font-semibold text-[#DFE1E5] truncate">
              Push 分支到远程仓库 · {repo.name}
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

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {!hasCommits && (
            <div className="px-3 py-2 rounded bg-[#48272B]/70 border border-[#F75464]/40 text-xs text-[#F75464] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>当前仓库尚无任何提交记录（Unborn HEAD），请先完成首次 Commit 后再推送。</span>
            </div>
          )}

          {(availableRemotes.length === 0 || newRemoteOpen) && onAddRemote && (
            <div className="p-3 rounded bg-[#1E1F22] border border-[#3574F0]/50 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#DFE1E5]">
                <span>
                  {availableRemotes.length === 0
                    ? '当前仓库尚未配置 Remote 远端地址，请先添加：'
                    : '添加或更新 Git Remote'}
                </span>
                {availableRemotes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setNewRemoteOpen(false)}
                    className="text-[11px] text-[#868A91] hover:text-white cursor-pointer"
                  >
                    收起
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newRemoteName}
                  onChange={(e) => setNewRemoteName(e.target.value)}
                  placeholder="origin"
                  className="w-24 h-8 px-2 rounded bg-[#2B2D30] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
                />
                <input
                  type="text"
                  value={newRemoteUrl}
                  onChange={(e) => setNewRemoteUrl(e.target.value)}
                  placeholder="https://... 或 git@... 或本地 bare 仓库路径"
                  className="flex-1 min-w-[200px] h-8 px-2.5 rounded bg-[#2B2D30] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
                />
                <button
                  type="button"
                  disabled={addingRemote || !newRemoteName.trim() || !newRemoteUrl.trim()}
                  onClick={handleSaveRemote}
                  className="h-8 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-50 text-xs text-white cursor-pointer"
                >
                  {addingRemote ? '保存中...' : '添加 Remote'}
                </button>
              </div>
            </div>
          )}

          {/* Branch Mapping Bar */}
          <div className="p-3 rounded bg-[#1E1F22] border border-[#393B40] space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {/* Source Local Branch */}
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#2B2D30] border border-[#393B40] font-mono text-[#548AF7] shrink-0">
                <GitBranch className="w-3.5 h-3.5" />
                <span>{repo.currentBranch}</span>
              </div>

              <ArrowRight className="w-4 h-4 text-[#868A91] shrink-0" />

              {/* Remote Selector */}
              <select
                value={remoteName}
                onChange={(e) => setRemoteName(e.target.value)}
                disabled={availableRemotes.length === 0}
                className="h-8 px-2.5 rounded bg-[#2B2D30] border border-[#393B40] text-xs font-mono text-[#9876AA] focus:outline-none focus:border-[#3574F0] cursor-pointer disabled:opacity-50"
              >
                {availableRemotes.length === 0 ? (
                  <option value="">未配置 Remote</option>
                ) : (
                  availableRemotes.map((rem) => (
                    <option key={rem.name} value={rem.name} className="bg-[#2B2D30] text-[#DFE1E5]">
                      {rem.name}
                    </option>
                  ))
                )}
              </select>

              {onAddRemote && availableRemotes.length > 0 && !newRemoteOpen && (
                <button
                  type="button"
                  onClick={() => setNewRemoteOpen(true)}
                  title="添加新的 Remote"
                  className="h-8 w-8 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] flex items-center justify-center text-[#9DA0A8] hover:text-white cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              )}

              <span className="font-mono text-[#6F737A]">:</span>

              {/* Editable Target Branch (supports existing OR typing a brand-new branch name) */}
              <div className="flex-1 min-w-[180px] relative">
                <input
                  type="text"
                  list={`remote-branches-${repo.id}`}
                  value={targetBranch}
                  onChange={(e) => setTargetBranch(e.target.value)}
                  placeholder="输入目标远程分支名（可新建）..."
                  required
                  className="w-full h-8 px-2.5 rounded bg-[#2B2D30] border border-[#3574F0] text-xs font-mono text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                />
                <datalist id={`remote-branches-${repo.id}`}>
                  {remoteBranchesForSelectedRemote.map((b) => (
                    <option key={b} value={b} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="text-[#868A91] truncate">
                {headCommit ? (
                  <>
                    当前 HEAD: <span className="font-mono text-[#DFE1E5]">{headCommit.shortHash}</span>{' '}
                    · {headCommit.subject}
                  </>
                ) : (
                  <span>当前 HEAD: 尚无提交</span>
                )}
              </div>
              {trimmedTarget && hasSelectedRemote && (
                <span
                  className={`font-mono shrink-0 ${
                    isNewRemoteBranch ? 'text-[#57965C]' : 'text-[#548AF7]'
                  }`}
                >
                  {isNewRemoteBranch
                    ? `+ 将在 ${remoteName} 新建分支 ${trimmedTarget}`
                    : `将推送至已有分支 ${remoteName}/${trimmedTarget}`}
                </span>
              )}
            </div>
          </div>

          {/* Commits to Push */}
          <div className="border border-[#393B40] rounded bg-[#1E1F22] overflow-hidden">
            <div className="px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between text-[11px] text-[#9DA0A8]">
              <span>待推送提交记录</span>
              <span className="font-mono tabular-nums">
                {unpushedCommits.length > 0
                  ? `${unpushedCommits.length} 个未推送提交`
                  : '0 个新增提交（支持直接推送当前分支快照）'}
              </span>
            </div>

            <div className="max-h-40 overflow-y-auto divide-y divide-[#323438]">
              {unpushedCommits.length === 0 ? (
                <div className="px-3 py-4 text-xs text-[#9DA0A8]">
                  当前本地分支相对上游无新增提交；可直接将本地{' '}
                  <span className="font-mono text-[#548AF7]">{repo.currentBranch}</span>{' '}
                  最新指向 ({headCommit?.shortHash}) 推送到{' '}
                  <span className="font-mono text-[#57965C]">
                    {remoteName}/{trimmedTarget || '...'}
                  </span>
                  。
                </div>
              ) : (
                unpushedCommits.map((c) => (
                  <div
                    key={c.hash}
                    className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[11px] text-[#548AF7] shrink-0">
                        {c.shortHash}
                      </span>
                      <span className="text-[#DFE1E5] truncate">{c.subject}</span>
                    </div>
                    <span className="text-[11px] text-[#868A91] shrink-0">
                      {c.author} · {c.timestamp}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Push Options & Exact Git CLI Command Preview */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-5 text-xs text-[#DFE1E5]">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={setUpstream}
                  onChange={(e) => setSetUpstream(e.target.checked)}
                  className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                />
                <span>设为上游跟踪分支 (-u / --set-upstream)</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={forceWithLease}
                  onChange={(e) => setForceWithLease(e.target.checked)}
                  className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                />
                <span className="text-[#E0A545]">Force Push (--force-with-lease)</span>
              </label>
            </div>

            {!isNewRemoteBranch && repo.behind > 0 && (
              <div className="px-3 py-2 rounded bg-[#3A311D]/60 border border-[#E0A545]/40 text-[11px] text-[#E0A545] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    远程分支 {remoteName}/{trimmedTarget} 与本地存在分叉（落后 ↓{repo.behind}，如 Amend/Rebase 改写了已推送提交）。
                    {forceWithLease ? ' 已启用安全强推覆盖远端。' : ' 普通 Push 将被拒绝，请勾选 Force Push。'}
                  </span>
                </div>
                {!forceWithLease && (
                  <button
                    type="button"
                    onClick={() => setForceWithLease(true)}
                    className="px-2 py-0.5 rounded bg-[#E0A545] text-[#1E1F22] font-medium shrink-0 cursor-pointer"
                  >
                    启用强推
                  </button>
                )}
              </div>
            )}

            <div className="px-3 py-2 rounded bg-[#1E1F22] border border-[#323438] text-[11px] font-mono text-[#868A91] truncate">
              &gt; {cliPreview}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#393B40]">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] text-xs font-medium text-[#DFE1E5] cursor-pointer"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={!hasCommits || !hasSelectedRemote || !trimmedTarget}
              className={`h-8 px-4 rounded disabled:opacity-45 text-xs font-medium text-white flex items-center gap-1.5 cursor-pointer ${
                forceWithLease
                  ? 'bg-[#D97706] hover:bg-[#E0A545]'
                  : 'bg-[#3574F0] hover:bg-[#4682FA]'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>
                {isNewRemoteBranch
                  ? '推送并新建远程分支'
                  : forceWithLease
                  ? 'Force Push (--force-with-lease)'
                  : 'Push'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
