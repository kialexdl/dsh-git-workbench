import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Copy,
  FileCode2,
  FileDiff,
  Filter,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  Layers,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CommitFileEntry,
  CommitNode,
  GitBranch as GitBranchType,
  Repository,
} from '../../types/git';
import { computeDagLayout } from '../../utils/dagLayout';
import { copyTextToClipboard } from '../../utils/dshFileUri';
import {
  getCachedLayoutWidth,
  getGitLogUiState,
  setCachedLayoutWidth,
  setGitLogUiState,
} from '../../state/workbenchMemoryStore';
import { ContextMenuItem, useWorkbenchContextMenu } from '../ContextMenu';

interface GitLogTabProps {
  repo: Repository;
  selectedCommitHash: string | null;
  onSelectCommit: (hash: string) => void;
  onSelectCommitFile: (commit: CommitNode, file: CommitFileEntry) => void;
  onCheckoutBranch: (branchName: string, remoteBranch?: string) => void;
  onCreateBranch: (name: string, fromCommitHash?: string) => void;
  onDeleteBranch: (branchName: string, force?: boolean) => void;
  onMergeBranch: (sourceBranch: string) => void;
  onRebaseOntoBranch: (targetBranch: string) => void;
  onCherryPick: (commit: CommitNode) => void;
  onOpenInteractiveRebase: (baseCommit: CommitNode) => void;
  onResetBranch: (commit: CommitNode, mode: 'soft' | 'mixed' | 'hard') => void;
  onRevertCommit: (commit: CommitNode) => void;
  onCreateTag: (commitHash: string, tagName: string) => void;
  onEditCommitMessage: (commit: CommitNode, newSubject: string, newBody?: string) => void;
  onOpenPushModal: () => void;
  onLoadCommitDetails?: (commit: CommitNode) => void;
  onOpenSourceFile?: (
    filePath: string,
    opts?: { ref?: string; forceModal?: boolean }
  ) => void;
  onNotify?: (msg: string) => void;
  persistKey?: string;
}

const ROW_HEIGHT = 34;
const LANE_WIDTH = 16;
const GRAPH_LEFT_PAD = 12;

export const GitLogTab: React.FC<GitLogTabProps> = ({
  repo,
  selectedCommitHash,
  onSelectCommit,
  onSelectCommitFile,
  onCheckoutBranch,
  onCreateBranch,
  onDeleteBranch,
  onMergeBranch,
  onRebaseOntoBranch,
  onCherryPick,
  onOpenInteractiveRebase,
  onResetBranch,
  onRevertCommit,
  onCreateTag,
  onEditCommitMessage,
  onOpenPushModal,
  onLoadCommitDetails,
  onOpenSourceFile,
  onNotify,
  persistKey,
}) => {
  const { openContextMenu } = useWorkbenchContextMenu();
  const effectivePersistKey = persistKey || `gitlog::${repo.id}`;
  const layoutKey = 'gitlog::layoutWidth';
  const savedUi = useMemo(() => getGitLogUiState(effectivePersistKey), []);

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(
    () => getCachedLayoutWidth(layoutKey)
  );

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    if (el.clientWidth > 0) {
      setContainerWidth(el.clientWidth);
      setCachedLayoutWidth(layoutKey, el.clientWidth);
    }
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        if (w > 0) {
          setContainerWidth(w);
          setCachedLayoutWidth(layoutKey, w);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isNarrow = containerWidth > 0 && containerWidth < 780;
  const [narrowSidePanel, setNarrowSidePanel] = useState<'none' | 'branches' | 'inspector'>(
    () => savedUi?.narrowSidePanel ?? 'none'
  );

  const [branchSearch, setBranchSearch] = useState(() => savedUi?.branchSearch ?? '');
  const [textFilter, setTextFilter] = useState(() => savedUi?.textFilter ?? '');
  const [branchFilter, setBranchFilter] = useState<string>(() => savedUi?.branchFilter ?? 'ALL');
  const [userFilter, setUserFilter] = useState<string>(() => savedUi?.userFilter ?? 'ALL');

  const [localExpanded, setLocalExpanded] = useState(() => savedUi?.localExpanded ?? true);
  const [remoteExpanded, setRemoteExpanded] = useState(() => savedUi?.remoteExpanded ?? true);
  const [tagsExpanded, setTagsExpanded] = useState(() => savedUi?.tagsExpanded ?? true);

  const [newBranchPrompt, setNewBranchPrompt] = useState<{
    open: boolean;
    fromHash?: string;
    name: string;
  }>({ open: false, name: '' });

  const [newTagPrompt, setNewTagPrompt] = useState<{
    open: boolean;
    hash: string;
    name: string;
  }>({ open: false, hash: '', name: '' });

  const [resetMenuOpen, setResetMenuOpen] = useState(false);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [showBranchesPane, setShowBranchesPane] = useState(() => savedUi?.showBranchesPane ?? true);
  const [showInspectorPane, setShowInspectorPane] = useState(
    () => savedUi?.showInspectorPane ?? true
  );
  const [deleteBranchTarget, setDeleteBranchTarget] = useState<string | null>(null);
  const [editingCommit, setEditingCommit] = useState<{
    hash: string;
    subject: string;
    body: string;
  } | null>(null);

  useEffect(() => {
    setGitLogUiState(effectivePersistKey, {
      narrowSidePanel,
      branchSearch,
      textFilter,
      branchFilter,
      userFilter,
      localExpanded,
      remoteExpanded,
      tagsExpanded,
      showBranchesPane,
      showInspectorPane,
    });
  }, [
    effectivePersistKey,
    narrowSidePanel,
    branchSearch,
    textFilter,
    branchFilter,
    userFilter,
    localExpanded,
    remoteExpanded,
    tagsExpanded,
    showBranchesPane,
    showInspectorPane,
  ]);

  const branchesVisible = isNarrow ? narrowSidePanel === 'branches' : showBranchesPane;
  const inspectorVisible = isNarrow ? narrowSidePanel === 'inspector' : showInspectorPane;

  const localBranches = repo.branches.filter(
    (b) =>
      b.kind === 'local' &&
      b.name.toLowerCase().includes(branchSearch.toLowerCase())
  );
  const remoteBranches = repo.branches.filter(
    (b) =>
      b.kind === 'remote' &&
      b.name.toLowerCase().includes(branchSearch.toLowerCase())
  );
  const filteredTags = repo.tags.filter((t) =>
    t.name.toLowerCase().includes(branchSearch.toLowerCase())
  );

  const authors = useMemo(
    () => Array.from(new Set(repo.commits.map((c) => c.author))),
    [repo.commits]
  );

  // Build full reachable commit ancestry for selected branch filter
  const branchReachableHashes = useMemo(() => {
    if (branchFilter === 'ALL') return null;
    const byHash = new Map(repo.commits.map((c) => [c.hash, c]));
    const branch = repo.branches.find((b) => b.name === branchFilter);
    const tipCommit = branch
      ? repo.commits.find(
          (c) =>
            (branch.commitHash && c.hash.startsWith(branch.commitHash)) ||
            c.refs.some((r) => r.name === branchFilter)
        )
      : repo.commits.find((c) => c.refs.some((r) => r.name === branchFilter));

    const reachable = new Set<string>();
    if (!tipCommit) return reachable;
    const queue: string[] = [tipCommit.hash];
    while (queue.length > 0) {
      const h = queue.shift()!;
      if (reachable.has(h)) continue;
      reachable.add(h);
      const node = byHash.get(h);
      if (node) {
        for (const p of node.parents) {
          if (!reachable.has(p) && byHash.has(p)) {
            queue.push(p);
          }
        }
      }
    }
    return reachable;
  }, [repo.commits, repo.branches, branchFilter]);

  const filteredCommits = useMemo(() => {
    return repo.commits.filter((c) => {
      if (userFilter !== 'ALL' && c.author !== userFilter) return false;
      if (branchReachableHashes !== null && !branchReachableHashes.has(c.hash)) {
        return false;
      }
      if (textFilter.trim()) {
        const q = textFilter.toLowerCase();
        return (
          c.subject.toLowerCase().includes(q) ||
          c.shortHash.toLowerCase().includes(q) ||
          c.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [repo.commits, userFilter, branchReachableHashes, textFilter]);

  const dag = useMemo(() => computeDagLayout(filteredCommits), [filteredCommits]);
  const svgWidth = Math.max(52, dag.maxLanes * LANE_WIDTH + GRAPH_LEFT_PAD * 2);
  const svgHeight = Math.max(ROW_HEIGHT, dag.rows.length * ROW_HEIGHT);

  const selectedCommit =
    repo.commits.find((c) => c.hash === selectedCommitHash) ?? repo.commits[0] ?? null;

  const canRebaseFromCommit = (target: CommitNode | null): boolean => {
    if (!target) return false;
    const byHash = new Map(repo.commits.map((c) => [c.hash, c]));
    const headCommit =
      repo.commits.find((c) => c.refs.some((r) => r.kind === 'head')) ?? repo.commits[0];
    if (!headCommit || headCommit.hash === target.hash) return false;
    const visited = new Set<string>();
    const queue = [headCommit.hash];
    while (queue.length > 0) {
      const h = queue.shift()!;
      if (visited.has(h)) continue;
      visited.add(h);
      if (h === target.hash) return true;
      const node = byHash.get(h);
      if (node) {
        for (const p of node.parents) {
          if (!visited.has(p) && byHash.has(p)) queue.push(p);
        }
      }
    }
    return false;
  };

  const canInteractiveRebase = useMemo(
    () => canRebaseFromCommit(selectedCommit),
    [repo.commits, selectedCommit]
  );

  const handleCopyHash = (hash: string, label?: string) => {
    void copyTextToClipboard(hash).then((ok) => {
      if (ok) {
        setCopiedHash(hash);
        onNotify?.(`已复制 ${label ?? hash.slice(0, 8)}`);
        setTimeout(() => setCopiedHash((prev) => (prev === hash ? null : prev)), 1500);
      }
    });
  };

  const renderBranchRow = (branch: GitBranchType) => {
    const isCurrent = branch.kind === 'local' && branch.name === repo.currentBranch;
    const localTrackingName =
      branch.kind === 'remote'
        ? branch.remoteName && branch.name.startsWith(`${branch.remoteName}/`)
          ? branch.name.slice(branch.remoteName.length + 1)
          : branch.name.replace(/^[^/]+\//, '')
        : branch.name;

    const handleBranchContextMenu = (e: React.MouseEvent) => {
      const isFiltered = branchFilter === branch.name;
      const items: ContextMenuItem[] = [];
      if (branch.kind === 'local' && !isCurrent) {
        items.push({
          id: 'checkout-local',
          label: `检出分支 ${branch.name}`,
          icon: <GitBranch className="w-3.5 h-3.5 text-[#548AF7]" />,
          onSelect: () => onCheckoutBranch(branch.name),
        });
      }
      if (branch.kind === 'remote') {
        items.push({
          id: 'checkout-remote',
          label: `检出为本地跟踪分支 ${localTrackingName}`,
          icon: <GitBranch className="w-3.5 h-3.5 text-[#9876AA]" />,
          onSelect: () => onCheckoutBranch(localTrackingName, branch.name),
        });
      }
      if (branch.kind === 'local' && isCurrent) {
        items.push({
          id: 'push-current',
          label: '推送当前分支 (Push)...',
          icon: <Upload className="w-3.5 h-3.5 text-[#57965C]" />,
          onSelect: onOpenPushModal,
        });
      }
      items.push({
        id: 'filter-branch',
        label: isFiltered ? '清除分支提交筛选' : '按此分支筛选提交',
        icon: <Filter className="w-3.5 h-3.5 text-[#9DA0A8]" />,
        dividerBefore: items.length > 0,
        onSelect: () => setBranchFilter(isFiltered ? 'ALL' : branch.name),
      });
      if (!isCurrent) {
        items.push(
          {
            id: 'merge-branch',
            label: `合并到 ${repo.currentBranch} (Merge)`,
            icon: <GitMerge className="w-3.5 h-3.5 text-[#57965C]" />,
            dividerBefore: true,
            onSelect: () => onMergeBranch(branch.name),
          },
          {
            id: 'rebase-branch',
            label: `将 ${repo.currentBranch} 变基到此分支 (Rebase)`,
            icon: <Layers className="w-3.5 h-3.5 text-[#E0A545]" />,
            onSelect: () => onRebaseOntoBranch(branch.name),
          }
        );
      }
      if (branch.kind === 'local' && !isCurrent) {
        items.push({
          id: 'delete-branch',
          label: '删除本地分支...',
          icon: <Trash2 className="w-3.5 h-3.5 text-[#F75464]" />,
          danger: true,
          dividerBefore: true,
          onSelect: () => setDeleteBranchTarget(branch.name),
        });
      }
      items.push({
        id: 'copy-branch',
        label: '复制分支名',
        icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
        dividerBefore: true,
        onSelect: () => {
          void copyTextToClipboard(branch.name).then((ok) => {
            if (ok) onNotify?.(`已复制分支名：${branch.name}`);
          });
        },
      });
      openContextMenu(e, items, branch.name);
    };

    return (
      <div
        key={`${branch.kind}-${branch.name}`}
        onContextMenu={handleBranchContextMenu}
        className={`group px-2.5 py-1 flex items-center justify-between gap-1.5 text-xs rounded mx-1 ${
          isCurrent ? 'bg-[#2E436E] text-white' : 'text-[#DFE1E5] hover:bg-[#2F3136]'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setBranchFilter(branchFilter === branch.name ? 'ALL' : branch.name);
          }}
          className="flex items-center gap-1.5 min-w-0 flex-1 text-left cursor-pointer"
          title={branch.name}
        >
          <GitBranch
            className={`w-3.5 h-3.5 shrink-0 ${
              isCurrent
                ? 'text-white'
                : branch.kind === 'remote'
                ? 'text-[#9876AA]'
                : 'text-[#548AF7]'
            }`}
          />
          <span className="font-mono text-[11px] truncate">{branch.name}</span>
          {isCurrent && (
            <span className="text-[10px] text-[#9DC0FA] shrink-0">HEAD</span>
          )}
        </button>

        {/* Quick Branch Actions */}
        <div
          className={`${
            isNarrow ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          } flex items-center gap-0.5 shrink-0 transition-opacity`}
        >
          {branch.kind === 'local' && isCurrent && (
            <button
              type="button"
              onClick={onOpenPushModal}
              title="推送当前分支到 Remote (可选新建远程分支)"
              className="px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer"
            >
              Push...
            </button>
          )}
          {branch.kind === 'local' && !isCurrent && (
            <>
              <button
                type="button"
                onClick={() => onCheckoutBranch(branch.name)}
                title="Checkout"
                className="px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer"
              >
                检出
              </button>
              <button
                type="button"
                onClick={() => onMergeBranch(branch.name)}
                title={`Merge '${branch.name}' into '${repo.currentBranch}'`}
                className="p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-white cursor-pointer"
              >
                <GitMerge className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => onRebaseOntoBranch(branch.name)}
                title={`Rebase '${repo.currentBranch}' onto '${branch.name}'`}
                className="p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-[#E0A545] cursor-pointer"
              >
                <Layers className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteBranchTarget(branch.name)}
                title="删除分支"
                className="p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-[#F75464] cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </>
          )}
          {branch.kind === 'remote' && (
            <button
              type="button"
              onClick={() => {
                const localName =
                  branch.remoteName && branch.name.startsWith(`${branch.remoteName}/`)
                    ? branch.name.slice(branch.remoteName.length + 1)
                    : branch.name.replace(/^[^/]+\//, '');
                onCheckoutBranch(localName, branch.name);
              }}
              title="检出为本地跟踪分支"
              className="px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer"
            >
              跟踪
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex min-h-0 bg-[#1E1F22] divide-x divide-[#393B40] overflow-hidden"
    >
      {/* Left Pane: Branches & Tags Tree (Full panel overlay when narrow) */}
      {branchesVisible && (
      <div
        className={
          isNarrow
            ? 'absolute inset-0 z-20 bg-[#2B2D30] flex flex-col min-h-0'
            : 'w-52 lg:w-60 bg-[#2B2D30] flex flex-col min-h-0 shrink-0'
        }
      >
        <div className="p-2 border-b border-[#393B40] flex items-center gap-1.5">
          {isNarrow && (
            <button
              type="button"
              onClick={() => setNarrowSidePanel('none')}
              title="返回提交图"
              className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] flex items-center gap-1 text-[11px] text-[#DFE1E5] cursor-pointer shrink-0"
            >
              <X className="w-3 h-3" />
              <span>关闭</span>
            </button>
          )}
          <div className="relative flex-1 min-w-0">
            <Search className="w-3 h-3 text-[#868A91] absolute left-2 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={branchSearch}
              onChange={(e) => setBranchSearch(e.target.value)}
              placeholder="搜索分支或标签..."
              className="w-full h-6 pl-6 pr-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              setNewBranchPrompt({
                open: true,
                fromHash: selectedCommit?.hash,
                name: '',
              })
            }
            title="新建分支"
            className="h-6 w-6 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] flex items-center justify-center text-[#DFE1E5] cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {newBranchPrompt.open && (
          <div className="p-2 border-b border-[#393B40] bg-[#26282E] space-y-1.5">
            <div className="text-[11px] text-[#9DA0A8]">
              {newBranchPrompt.fromHash
                ? `从提交 ${newBranchPrompt.fromHash.slice(0, 7)} 新建分支`
                : '从当前 HEAD 新建分支'}
            </div>
            <input
              type="text"
              value={newBranchPrompt.name}
              onChange={(e) =>
                setNewBranchPrompt((p) => ({ ...p, name: e.target.value }))
              }
              placeholder="如 feat/new-feature"
              autoFocus
              className="w-full h-6 px-2 rounded bg-[#1E1F22] border border-[#3574F0] text-[11px] font-mono text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
            />
            <div className="flex justify-end gap-1">
              <button
                type="button"
                onClick={() => setNewBranchPrompt({ open: false, name: '' })}
                className="px-2 py-0.5 rounded bg-[#1E1F22] text-[11px] text-[#9DA0A8] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => {
                  if (newBranchPrompt.name.trim()) {
                    onCreateBranch(newBranchPrompt.name.trim(), newBranchPrompt.fromHash);
                  }
                  setNewBranchPrompt({ open: false, name: '' });
                }}
                className="px-2 py-0.5 rounded bg-[#3574F0] text-[11px] text-white cursor-pointer"
              >
                创建
              </button>
            </div>
          </div>
        )}

        {deleteBranchTarget && (
          <div className="p-2 border-b border-[#393B40] bg-[#48272B]/60 space-y-1.5">
            <div className="text-[11px] text-[#DFE1E5] truncate">
              删除分支 <span className="font-mono text-[#F75464]">{deleteBranchTarget}</span>
            </div>
            <div className="flex items-center justify-end gap-1">
              <button
                type="button"
                onClick={() => setDeleteBranchTarget(null)}
                className="px-2 py-0.5 rounded bg-[#1E1F22] text-[10px] text-[#9DA0A8] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteBranch(deleteBranchTarget, false);
                  setDeleteBranchTarget(null);
                }}
                className="px-2 py-0.5 rounded bg-[#3574F0] text-[10px] text-white cursor-pointer"
              >
                安全删除 (-d)
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteBranch(deleteBranchTarget, true);
                  setDeleteBranchTarget(null);
                }}
                className="px-2 py-0.5 rounded bg-[#F75464] text-[10px] text-white cursor-pointer"
              >
                强制 (-D)
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-1.5 space-y-2">
          {/* Local Branches */}
          <div>
            <button
              type="button"
              onClick={() => setLocalExpanded((e) => !e)}
              className="w-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold text-[#9DA0A8] hover:text-white cursor-pointer"
            >
              {localExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              <span>Local ({localBranches.length})</span>
            </button>
            {localExpanded && (
              <div className="mt-0.5 space-y-0.5">{localBranches.map(renderBranchRow)}</div>
            )}
          </div>

          {/* Remote Branches */}
          <div>
            <button
              type="button"
              onClick={() => setRemoteExpanded((e) => !e)}
              className="w-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold text-[#9DA0A8] hover:text-white cursor-pointer"
            >
              {remoteExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              <span>Remote ({remoteBranches.length})</span>
            </button>
            {remoteExpanded && (
              <div className="mt-0.5 space-y-0.5">{remoteBranches.map(renderBranchRow)}</div>
            )}
          </div>

          {/* Tags */}
          <div>
            <button
              type="button"
              onClick={() => setTagsExpanded((e) => !e)}
              className="w-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold text-[#9DA0A8] hover:text-white cursor-pointer"
            >
              {tagsExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              <span>Tags ({filteredTags.length})</span>
            </button>
            {tagsExpanded && (
              <div className="mt-0.5 space-y-0.5">
                {filteredTags.map((tag) => (
                  <button
                    key={tag.name}
                    type="button"
                    onClick={() => onSelectCommit(tag.commitHash)}
                    onContextMenu={(e) => {
                      openContextMenu(
                        e,
                        [
                          {
                            id: 'jump-tag',
                            label: '定位到对应提交',
                            icon: <GitCommitHorizontal className="w-3.5 h-3.5 text-[#548AF7]" />,
                            onSelect: () => onSelectCommit(tag.commitHash),
                          },
                          {
                            id: 'copy-tag',
                            label: '复制标签名',
                            icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            dividerBefore: true,
                            onSelect: () => {
                              void copyTextToClipboard(tag.name).then((ok) => {
                                if (ok) onNotify?.(`已复制标签：${tag.name}`);
                              });
                            },
                          },
                        ],
                        tag.name
                      );
                    }}
                    className="w-full px-3 py-1 flex items-center gap-1.5 text-left text-[11px] font-mono text-[#E0A545] hover:bg-[#2F3136] rounded cursor-pointer"
                  >
                    <Tag className="w-3 h-3 shrink-0" />
                    <span className="truncate">{tag.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      )}

      {/* Center Pane: Filter Bar + Multi-Lane SVG DAG Graph */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        {/* Log Filter Bar + Commit Actions Toolbar */}
        <div className="px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                if (isNarrow) {
                  setNarrowSidePanel((p) => (p === 'branches' ? 'none' : 'branches'));
                } else {
                  setShowBranchesPane((v) => !v);
                }
              }}
              title="显隐分支与标签树"
              className={`h-6 px-2 rounded border text-[11px] cursor-pointer whitespace-nowrap ${
                branchesVisible
                  ? 'bg-[#2E436E] border-[#3574F0] text-white'
                  : 'bg-[#1E1F22] border-[#393B40] text-[#9DA0A8]'
              }`}
            >
              分支树
            </button>
            <div className="relative">
              <Search className="w-3 h-3 text-[#868A91] absolute left-2 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={textFilter}
                onChange={(e) => setTextFilter(e.target.value)}
                placeholder="Text or Hash..."
                className="h-6 pl-6 pr-2 w-32 sm:w-40 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
              />
            </div>

            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="h-6 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] focus:outline-none"
            >
              <option value="ALL">Branch: 全部</option>
              {repo.branches.map((b) => (
                <option key={`${b.kind}-${b.name}`} value={b.name}>
                  {b.kind === 'remote' ? `Remote: ${b.name}` : `Branch: ${b.name}`}
                </option>
              ))}
            </select>

            <select
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
              className="h-6 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] focus:outline-none"
            >
              <option value="ALL">User: 全部</option>
              {authors.map((a) => (
                <option key={a} value={a}>
                  User: {a}
                </option>
              ))}
            </select>
          </div>

          {/* Selected Commit Action Strip */}
          {selectedCommit && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setEditingCommit({
                    hash: selectedCommit.hash,
                    subject: selectedCommit.subject,
                    body: selectedCommit.body ?? '',
                  })
                }
                title="仅修改提交信息 (HEAD 使用 commit --amend --only，历史提交使用 Reword)"
                className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Pencil className="w-3 h-3 text-[#548AF7]" />
                <span>修改信息</span>
              </button>

              <button
                type="button"
                onClick={() => onCherryPick(selectedCommit)}
                title="Cherry-Pick 此提交到当前分支"
                className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <GitCommitHorizontal className="w-3 h-3 text-[#57965C]" />
                <span>Cherry-Pick</span>
              </button>

              <button
                type="button"
                disabled={!canInteractiveRebase}
                onClick={() => onOpenInteractiveRebase(selectedCommit)}
                title={
                  canInteractiveRebase
                    ? '从该提交之后开始 Interactive Rebase (git rebase -i)'
                    : '请选择非最新提交作为变基基线 (Base)'
                }
                className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] disabled:opacity-40 text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Layers className="w-3 h-3 text-[#E0A545]" />
                <span>Interactive Rebase</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setResetMenuOpen((o) => !o)}
                  className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3 text-[#F75464]" />
                  <span>Reset</span>
                  <ChevronDown className="w-3 h-3 text-[#868A91]" />
                </button>
                {resetMenuOpen && (
                  <div
                    className={`absolute top-7 w-44 bg-[#2B2D30] border border-[#393B40] rounded shadow-xl py-1 z-30 text-[11px] ${
                      isNarrow ? 'left-0' : 'right-0'
                    }`}
                  >
                    {(
                      [
                        { mode: 'soft', label: 'Soft (保留暂存区与工作区)' },
                        { mode: 'mixed', label: 'Mixed (保留工作区修改)' },
                        { mode: 'hard', label: 'Hard (丢弃全部本地修改)' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.mode}
                        type="button"
                        onClick={() => {
                          onResetBranch(selectedCommit, item.mode);
                          setResetMenuOpen(false);
                        }}
                        className="w-full px-3 py-1.5 text-left text-[#DFE1E5] hover:bg-[#2E436E] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onRevertCommit(selectedCommit)}
                className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] cursor-pointer whitespace-nowrap"
              >
                Revert
              </button>

              <button
                type="button"
                onClick={() =>
                  setNewTagPrompt({
                    open: true,
                    hash: selectedCommit.hash,
                    name: '',
                  })
                }
                className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Tag className="w-3 h-3 text-[#E0A545]" />
                <span>Tag</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (isNarrow) {
                    setNarrowSidePanel((p) => (p === 'inspector' ? 'none' : 'inspector'));
                  } else {
                    setShowInspectorPane((v) => !v);
                  }
                }}
                title="显隐提交详情与文件列表"
                className={`h-6 px-2 rounded border text-[11px] cursor-pointer whitespace-nowrap ${
                  inspectorVisible
                    ? 'bg-[#2E436E] border-[#3574F0] text-white'
                    : 'bg-[#1E1F22] border-[#393B40] text-[#9DA0A8]'
                }`}
              >
                详情
              </button>
            </div>
          )}
        </div>

        {newTagPrompt.open && (
          <div className="px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex items-center gap-2 text-xs">
            <span className="text-[#9DA0A8]">在 {newTagPrompt.hash.slice(0, 7)} 创建标签:</span>
            <input
              type="text"
              value={newTagPrompt.name}
              onChange={(e) => setNewTagPrompt((p) => ({ ...p, name: e.target.value }))}
              placeholder="如 v1.0.0"
              autoFocus
              className="h-6 px-2 w-36 rounded bg-[#1E1F22] border border-[#3574F0] text-xs font-mono text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (newTagPrompt.name.trim()) {
                  onCreateTag(newTagPrompt.hash, newTagPrompt.name.trim());
                }
                setNewTagPrompt({ open: false, hash: '', name: '' });
              }}
              className="h-6 px-2.5 rounded bg-[#3574F0] text-white text-[11px] cursor-pointer"
            >
              确定
            </button>
            <button
              type="button"
              onClick={() => setNewTagPrompt({ open: false, hash: '', name: '' })}
              className="h-6 px-2 rounded bg-[#1E1F22] text-[#9DA0A8] text-[11px] cursor-pointer"
            >
              取消
            </button>
          </div>
        )}

        {/* Commit DAG Rows */}
        <div className="flex-1 overflow-auto relative">
          <div className={`relative ${isNarrow ? 'min-w-full' : 'min-w-[600px]'}`} style={{ height: svgHeight }}>
            {/* SVG Swimlane Graph Overlay */}
            <svg
              width={svgWidth}
              height={svgHeight}
              className="absolute left-0 top-0 pointer-events-none z-10"
            >
              {/* Draw edges first */}
              {dag.rows.map((row) =>
                row.edgesToParents.map((edge, eIdx) => {
                  const x1 = GRAPH_LEFT_PAD + edge.fromLane * LANE_WIDTH;
                  const y1 = edge.fromRow * ROW_HEIGHT + ROW_HEIGHT / 2;
                  const x2 = GRAPH_LEFT_PAD + edge.toLane * LANE_WIDTH;
                  const y2 = edge.toRow * ROW_HEIGHT + ROW_HEIGHT / 2;
                  const midY = (y1 + y2) / 2;
                  const d =
                    x1 === x2
                      ? `M ${x1} ${y1} L ${x2} ${y2}`
                      : `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
                  return (
                    <path
                      key={`${row.commit.hash}-${eIdx}`}
                      d={d}
                      fill="none"
                      stroke={edge.color}
                      strokeWidth={1.75}
                      strokeOpacity={0.9}
                    />
                  );
                })
              )}
              {/* Draw commit nodes on top */}
              {dag.rows.map((row) => {
                const cx = GRAPH_LEFT_PAD + row.lane * LANE_WIDTH;
                const cy = row.rowIndex * ROW_HEIGHT + ROW_HEIGHT / 2;
                const isSelected = selectedCommit?.hash === row.commit.hash;
                return (
                  <g key={`node-${row.commit.hash}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 5 : 3.8}
                      fill={row.color}
                      stroke="#1E1F22"
                      strokeWidth={1.5}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Rows */}
            {dag.rows.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-[#6F737A]">
                {repo.commits.length === 0
                  ? '当前仓库尚未产生任何提交记录'
                  : '没有匹配筛选条件的提交记录'}
              </div>
            ) : (
              dag.rows.map((row) => {
                const c = row.commit;
                const isSelected = selectedCommit?.hash === c.hash;
                return (
                  <div
                    key={c.hash}
                    onClick={() => {
                      onSelectCommit(c.hash);
                      if (c.files.length === 0) {
                        onLoadCommitDetails?.(c);
                      }
                    }}
                    onContextMenu={(e) => {
                      onSelectCommit(c.hash);
                      if (c.files.length === 0) {
                        onLoadCommitDetails?.(c);
                      }
                      const rebaseAllowed = canRebaseFromCommit(c);
                      openContextMenu(
                        e,
                        [
                          {
                            id: 'inspect-commit',
                            label: '查看提交详情与文件',
                            icon: <FileDiff className="w-3.5 h-3.5 text-[#548AF7]" />,
                            onSelect: () => {
                              if (isNarrow) {
                                setNarrowSidePanel('inspector');
                              } else {
                                setShowInspectorPane(true);
                              }
                            },
                          },
                          {
                            id: 'reword-commit',
                            label: '修改提交信息 (Reword)',
                            icon: <Pencil className="w-3.5 h-3.5 text-[#548AF7]" />,
                            dividerBefore: true,
                            onSelect: () => {
                              setEditingCommit({
                                hash: c.hash,
                                subject: c.subject,
                                body: c.body ?? '',
                              });
                              if (isNarrow) {
                                setNarrowSidePanel('inspector');
                              } else {
                                setShowInspectorPane(true);
                              }
                            },
                          },
                          {
                            id: 'cherry-pick',
                            label: 'Cherry-Pick 到当前分支',
                            icon: <GitCommitHorizontal className="w-3.5 h-3.5 text-[#57965C]" />,
                            onSelect: () => onCherryPick(c),
                          },
                          {
                            id: 'interactive-rebase',
                            label: '从此提交开始 Interactive Rebase',
                            icon: <Layers className="w-3.5 h-3.5 text-[#E0A545]" />,
                            disabled: !rebaseAllowed,
                            onSelect: () => onOpenInteractiveRebase(c),
                          },
                          {
                            id: 'branch-from-commit',
                            label: '从此提交新建分支...',
                            icon: <GitBranch className="w-3.5 h-3.5 text-[#548AF7]" />,
                            dividerBefore: true,
                            onSelect: () => {
                              if (isNarrow) {
                                setNarrowSidePanel('branches');
                              } else {
                                setShowBranchesPane(true);
                              }
                              setNewBranchPrompt({
                                open: true,
                                fromHash: c.hash,
                                name: '',
                              });
                            },
                          },
                          {
                            id: 'tag-commit',
                            label: '在此提交创建标签 (Tag)...',
                            icon: <Tag className="w-3.5 h-3.5 text-[#E0A545]" />,
                            onSelect: () =>
                              setNewTagPrompt({
                                open: true,
                                hash: c.hash,
                                name: '',
                              }),
                          },
                          {
                            id: 'reset-soft',
                            label: 'Reset --soft (保留暂存与工作区)',
                            icon: <RotateCcw className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            dividerBefore: true,
                            onSelect: () => onResetBranch(c, 'soft'),
                          },
                          {
                            id: 'reset-mixed',
                            label: 'Reset --mixed (保留工作区)',
                            icon: <RotateCcw className="w-3.5 h-3.5 text-[#E0A545]" />,
                            onSelect: () => onResetBranch(c, 'mixed'),
                          },
                          {
                            id: 'reset-hard',
                            label: 'Reset --hard (丢弃本地修改)',
                            icon: <RotateCcw className="w-3.5 h-3.5 text-[#F75464]" />,
                            danger: true,
                            onSelect: () => onResetBranch(c, 'hard'),
                          },
                          {
                            id: 'revert-commit',
                            label: 'Revert 撤销此提交',
                            icon: <RotateCcw className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            onSelect: () => onRevertCommit(c),
                          },
                          {
                            id: 'copy-full-hash',
                            label: '复制完整 Revision Hash',
                            icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            dividerBefore: true,
                            onSelect: () => handleCopyHash(c.hash, c.shortHash),
                          },
                          {
                            id: 'copy-short-hash',
                            label: `复制短 Hash (${c.shortHash})`,
                            icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            onSelect: () => handleCopyHash(c.shortHash, c.shortHash),
                          },
                        ],
                        `${c.shortHash} · ${c.subject}`
                      );
                    }}
                    style={{ height: ROW_HEIGHT, paddingLeft: svgWidth + 4 }}
                    className={`pr-3 flex items-center justify-between gap-2 text-xs border-b border-[#26282E] cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#2E436E] text-white'
                        : 'hover:bg-[#26282E] text-[#DFE1E5]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      {/* Git Ref Indicators (Crisp micro-rounded IDE labels) */}
                      {c.refs.map((ref) => (
                        <span
                          key={`${ref.kind}-${ref.name}`}
                          className={`px-1.5 py-0.5 rounded-[3px] text-[10px] font-mono leading-none whitespace-nowrap shrink-0 border ${
                            ref.kind === 'head'
                              ? 'bg-[#3574F0]/25 border-[#3574F0] text-[#9DC0FA]'
                              : ref.kind === 'remote'
                              ? 'bg-[#9876AA]/20 border-[#9876AA]/50 text-[#C6A8D6]'
                              : ref.kind === 'tag'
                              ? 'bg-[#E0A545]/15 border-[#E0A545]/50 text-[#E0A545]'
                              : 'bg-[#57965C]/20 border-[#57965C]/50 text-[#86C78B]'
                          }`}
                        >
                          {ref.kind === 'head' ? `HEAD → ${ref.name}` : ref.name}
                        </span>
                      ))}
                      <span className="truncate font-medium">{c.subject}</span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4 text-[11px] shrink-0 text-[#9DA0A8]">
                      {!isNarrow && <span className="w-16 truncate">{c.author}</span>}
                      {!isNarrow && (
                        <span className="w-28 font-mono tabular-nums text-right">
                          {c.timestamp}
                        </span>
                      )}
                      <span className="w-14 font-mono tabular-nums text-right text-[#6F737A]">
                        {c.shortHash}
                      </span>
                      {isNarrow && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectCommit(c.hash);
                            if (c.files.length === 0) {
                              onLoadCommitDetails?.(c);
                            }
                            setNarrowSidePanel('inspector');
                          }}
                          className="px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer"
                        >
                          详情
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Right Pane: Commit Inspector & Changed Files */}
      {inspectorVisible && (
      <div
        className={
          isNarrow
            ? 'absolute inset-0 z-20 bg-[#2B2D30] flex flex-col min-h-0'
            : 'w-64 lg:w-80 bg-[#2B2D30] flex flex-col min-h-0 shrink-0'
        }
      >
        {isNarrow && (
          <div className="px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between shrink-0">
            <span className="text-xs font-semibold text-[#DFE1E5]">提交详情与变更文件</span>
            <button
              type="button"
              onClick={() => setNarrowSidePanel('none')}
              className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] flex items-center gap-1 text-[11px] text-[#DFE1E5] cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>返回提交图</span>
            </button>
          </div>
        )}
        {selectedCommit ? (
          <>
            <div className="p-3 border-b border-[#393B40] space-y-2 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyHash(selectedCommit.hash)}
                  className="font-mono text-[11px] text-[#548AF7] hover:underline flex items-center gap-1 cursor-pointer"
                  title="复制完整 Revision Hash"
                >
                  <span>{selectedCommit.shortHash}</span>
                  <Copy className="w-3 h-3" />
                  {copiedHash === selectedCommit.hash && (
                    <span className="text-[#57965C] font-sans ml-1">已复制</span>
                  )}
                </button>
                <span className="text-[11px] font-mono tabular-nums text-[#868A91]">
                  {selectedCommit.timestamp}
                </span>
              </div>

              {editingCommit && editingCommit.hash === selectedCommit.hash ? (
                <div className="space-y-2">
                  <div className="text-[11px] text-[#548AF7]">
                    仅修改提交信息 (不动工作区与文件变动)
                  </div>
                  <input
                    type="text"
                    value={editingCommit.subject}
                    onChange={(e) =>
                      setEditingCommit((p) => (p ? { ...p, subject: e.target.value } : p))
                    }
                    placeholder="提交标题..."
                    className="w-full h-7 px-2 rounded bg-[#1E1F22] border border-[#3574F0] text-xs text-[#DFE1E5] focus:outline-none"
                  />
                  <textarea
                    value={editingCommit.body}
                    onChange={(e) =>
                      setEditingCommit((p) => (p ? { ...p, body: e.target.value } : p))
                    }
                    placeholder="提交正文描述 (可选)..."
                    rows={2}
                    className="w-full p-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] focus:outline-none focus:border-[#3574F0] resize-none"
                  />
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditingCommit(null)}
                      className="h-6 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#9DA0A8] cursor-pointer"
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      disabled={!editingCommit.subject.trim()}
                      onClick={() => {
                        onEditCommitMessage(
                          selectedCommit,
                          editingCommit.subject.trim(),
                          editingCommit.body.trim() || undefined
                        );
                        setEditingCommit(null);
                      }}
                      className="h-6 px-2.5 rounded bg-[#3574F0] text-[11px] text-white cursor-pointer"
                    >
                      保存信息
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-semibold text-[#DFE1E5] leading-snug">
                      {selectedCommit.subject}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingCommit({
                          hash: selectedCommit.hash,
                          subject: selectedCommit.subject,
                          body: selectedCommit.body ?? '',
                        })
                      }
                      title="仅修改提交信息"
                      className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] shrink-0 cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                  </div>

                  {selectedCommit.body && (
                    <div className="text-[11px] text-[#9DA0A8] leading-relaxed">
                      {selectedCommit.body}
                    </div>
                  )}
                </>
              )}

              <div className="text-[11px] text-[#868A91] pt-1">
                {selectedCommit.author} &lt;{selectedCommit.email}&gt;
              </div>
            </div>

            <div className="px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] text-[11px] font-medium text-[#9DA0A8] shrink-0">
              变更文件 ({selectedCommit.files.length}) · 点击查看提交 Diff
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#323438]">
              {selectedCommit.files.length === 0 ? (
                <div className="p-4 text-xs text-[#6F737A] text-center">
                  该提交无文件列表详情
                </div>
              ) : (
                selectedCommit.files.map((f) => (
                  <div
                    key={f.path}
                    onClick={() => onSelectCommitFile(selectedCommit, f)}
                    onContextMenu={(e) => {
                      openContextMenu(
                        e,
                        [
                          {
                            id: 'commit-file-diff',
                            label: '查看提交 Diff',
                            icon: <FileDiff className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            onSelect: () => onSelectCommitFile(selectedCommit, f),
                          },
                          {
                            id: 'commit-file-source-wt',
                            label: '查看工作区源文件 (DSH)',
                            icon: <FileCode2 className="w-3.5 h-3.5 text-[#548AF7]" />,
                            disabled: f.type === 'D',
                            onSelect: () => onOpenSourceFile?.(f.path),
                          },
                          {
                            id: 'commit-file-source-rev',
                            label: `查看提交 ${selectedCommit.shortHash} 快照源码`,
                            icon: <FileCode2 className="w-3.5 h-3.5 text-[#E0A545]" />,
                            onSelect: () =>
                              onOpenSourceFile?.(f.path, {
                                ref: selectedCommit.hash,
                                forceModal: true,
                              }),
                          },
                          {
                            id: 'commit-file-copy',
                            label: '复制文件路径',
                            icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            dividerBefore: true,
                            onSelect: () => {
                              void copyTextToClipboard(f.path).then((ok) => {
                                if (ok) onNotify?.(`已复制路径：${f.path}`);
                              });
                            },
                          },
                        ],
                        f.path
                      );
                    }}
                    className="group w-full px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#2F3136] text-xs cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono text-[11px] font-semibold w-4 shrink-0 ${
                          f.type === 'A'
                            ? 'text-[#57965C]'
                            : f.type === 'D'
                            ? 'text-[#F75464]'
                            : 'text-[#548AF7]'
                        }`}
                      >
                        {f.type}
                      </span>
                      <span className="font-mono text-[11px] text-[#DFE1E5] truncate">
                        {f.path}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] font-mono tabular-nums text-[#868A91]">
                        +{f.additions} -{f.deletions}
                      </span>
                      {onOpenSourceFile && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenSourceFile(
                              f.path,
                              f.type === 'D'
                                ? { ref: selectedCommit.hash, forceModal: true }
                                : undefined
                            );
                          }}
                          title={
                            f.type === 'D'
                              ? `查看提交 ${selectedCommit.shortHash} 快照源码`
                              : '查看源文件'
                          }
                          className="p-0.5 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer"
                        >
                          <FileCode2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-xs text-[#6F737A]">
            选择一个提交查看详情
          </div>
        )}
      </div>
      )}
    </div>
  );
};
