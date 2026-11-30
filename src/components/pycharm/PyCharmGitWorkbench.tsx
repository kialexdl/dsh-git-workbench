import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Copy,
  FileCode2,
  FileDiff,
  Folder,
  FolderOpen,
  FolderPlus,
  FolderTree,
  GitCommitHorizontal,
  History,
  Layers,
  List,
  Minus,
  Package,
  PanelLeft,
  Plus,
  RotateCcw,
  Square,
  Terminal,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import {
  CommitFileEntry,
  CommitNode,
  DiffHunk,
  GitConsoleEntry,
  GitFileChange,
  RebasePlanItem,
  Repository,
} from '../../types/git';
import { copyTextToClipboard, joinRepoPath } from '../../utils/dshFileUri';
import { buildCompactDirectoryTree, FileTreeDirNode } from '../../utils/fileTree';
import {
  getCachedLayoutWidth,
  getRepoWorkbenchUiState,
  setCachedLayoutWidth,
  setRepoWorkbenchUiState,
  WorkbenchBottomTab,
  WorkbenchCompactSection,
} from '../../state/workbenchMemoryStore';
import { ContextMenuItem, useWorkbenchContextMenu } from '../ContextMenu';
import { DiffViewer } from './DiffViewer';
import { GitLogTab } from './GitLogTab';
import { InteractiveRebaseModal } from './InteractiveRebaseModal';

interface PyCharmGitWorkbenchProps {
  repo: Repository;
  consoleLogs: GitConsoleEntry[];
  onStageFiles: (repoId: string, filePaths: string[], staged: boolean) => void;
  onToggleHunkStage: (repoId: string, fileId: string, hunkId: string) => void;
  onRollbackFile: (repoId: string, fileId: string) => void;
  onRollbackHunk: (repoId: string, fileId: string, hunkId: string) => void;
  onCreateChangelist: (repoId: string, name: string) => void;
  onMoveToChangelist: (repoId: string, fileId: string, changelistId: string) => void;
  onCommit: (
    repoId: string,
    message: string,
    amend: boolean,
    pushAfter: boolean,
    filePaths?: string[]
  ) => Promise<boolean> | boolean | void;
  onShelveChangelist: (
    repoId: string,
    changelistId: string,
    title: string,
    filePaths?: string[]
  ) => void;
  onUnshelve: (repoId: string, shelfId: string) => void;
  onDeleteShelf: (repoId: string, shelfId: string) => void;
  onSaveStash: (repoId: string, message: string, includeUntracked: boolean) => void;
  onApplyStash: (repoId: string, stashId: string, pop: boolean) => void;
  onDropStash: (repoId: string, stashId: string) => void;
  onResolveConflict: (repoId: string, fileId: string, resolvedLines: string[]) => void;
  onCompleteMergeOrRebase: (repoId: string) => void;
  onAbortMergeOrRebase?: (repoId: string) => void;
  onCheckoutBranch: (repoId: string, branchName: string, remoteBranch?: string) => void;
  onCreateBranch: (repoId: string, name: string, fromCommitHash?: string) => void;
  onDeleteBranch: (repoId: string, branchName: string, force?: boolean) => void;
  onMergeBranch: (repoId: string, sourceBranch: string) => void;
  onRebaseOntoBranch: (repoId: string, targetBranch: string) => void;
  onCherryPick: (repoId: string, commit: CommitNode) => void;
  onExecuteInteractiveRebase: (repoId: string, baseHash: string, items: RebasePlanItem[]) => void;
  onResetBranch: (repoId: string, commit: CommitNode, mode: 'soft' | 'mixed' | 'hard') => void;
  onRevertCommit: (repoId: string, commit: CommitNode) => void;
  onCreateTag: (repoId: string, commitHash: string, tagName: string) => void;
  onEditCommitMessage: (
    repoId: string,
    commit: CommitNode,
    newSubject: string,
    newBody?: string
  ) => void;
  onOpenPushModal: (repoId: string) => void;
  onLoadCommitDetails?: (repoId: string, commitHash: string) => void;
  onLoadCommitFileDiff?: (
    repoId: string,
    commitHash: string,
    filePath: string
  ) => Promise<DiffHunk[]>;
  onLoadStashFiles?: (repoId: string, stashIndex: number) => void;
  onLoadStashFileDiff?: (
    repoId: string,
    stashIndex: number,
    filePath: string
  ) => Promise<DiffHunk[]>;
  onLoadShelfFileDiff?: (
    repoId: string,
    shelfId: string,
    filePath: string
  ) => Promise<DiffHunk[]>;
  onOpenSourceFile?: (
    repoId: string,
    filePath: string,
    opts?: { line?: number; ref?: string; forceModal?: boolean }
  ) => void;
  onNotify?: (msg: string) => void;
  focusFileRequest?: { relPath: string; nonce: number } | null;
  persistKey?: string;
}

type BottomTab = WorkbenchBottomTab;
type CompactSection = WorkbenchCompactSection;

export const PyCharmGitWorkbench: React.FC<PyCharmGitWorkbenchProps> = ({
  repo,
  consoleLogs,
  onStageFiles,
  onToggleHunkStage,
  onRollbackFile,
  onRollbackHunk,
  onCreateChangelist,
  onMoveToChangelist,
  onCommit,
  onShelveChangelist,
  onUnshelve,
  onDeleteShelf,
  onSaveStash,
  onApplyStash,
  onDropStash,
  onResolveConflict,
  onCompleteMergeOrRebase,
  onAbortMergeOrRebase,
  onCheckoutBranch,
  onCreateBranch,
  onDeleteBranch,
  onMergeBranch,
  onRebaseOntoBranch,
  onCherryPick,
  onExecuteInteractiveRebase,
  onResetBranch,
  onRevertCommit,
  onCreateTag,
  onEditCommitMessage,
  onOpenPushModal,
  onLoadCommitDetails,
  onLoadCommitFileDiff,
  onLoadStashFiles,
  onLoadStashFileDiff,
  onLoadShelfFileDiff,
  onOpenSourceFile,
  onNotify,
  focusFileRequest,
  persistKey,
}) => {
  const { openContextMenu } = useWorkbenchContextMenu();
  const effectivePersistKey = persistKey || `repo::${repo.id}`;
  const layoutKey = 'workbench::layoutWidth';
  const savedUi = useMemo(() => getRepoWorkbenchUiState(effectivePersistKey), []);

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

  const isCompact = containerWidth > 0 && containerWidth < 960;
  const [compactSection, setCompactSection] = useState<CompactSection>(
    () => savedUi?.compactSection ?? 'commit'
  );
  const [compactDiffReturnSection, setCompactDiffReturnSection] = useState<CompactSection>(
    () => savedUi?.compactDiffReturnSection ?? 'commit'
  );

  const [bottomTab, setBottomTab] = useState<BottomTab>(
    () => savedUi?.bottomTab ?? 'log'
  );
  const [commitSidebarOpen, setCommitSidebarOpen] = useState<boolean>(
    () => savedUi?.commitSidebarOpen ?? true
  );
  const [expandedChangelists, setExpandedChangelists] = useState<Record<string, boolean>>(
    () =>
      savedUi?.expandedChangelists ?? {
        'cl-default': true,
        'cl-hotfix': true,
        'cl-unversioned': true,
      }
  );
  const [groupByDirectory, setGroupByDirectory] = useState<boolean>(() => {
    if (typeof savedUi?.groupByDirectory === 'boolean') return savedUi.groupByDirectory;
    try {
      const stored = window.localStorage.getItem('dsh-git-workbench:group-by-directory');
      if (stored === '0') return false;
      if (stored === '1') return true;
    } catch {
      // Ignore storage restrictions
    }
    return true;
  });
  const [collapsedDirs, setCollapsedDirs] = useState<Record<string, boolean>>(
    () => savedUi?.collapsedDirs ?? {}
  );

  const toggleGroupByDirectory = () => {
    setGroupByDirectory((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('dsh-git-workbench:group-by-directory', next ? '1' : '0');
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  // Diff Target: either working tree file OR commit file from Git Log
  const [selectedWorkingFileId, setSelectedWorkingFileId] = useState<string | null>(
    () => savedUi?.selectedWorkingFileId ?? repo.changes[0]?.id ?? null
  );
  const [commitDiffPreview, setCommitDiffPreview] = useState<{
    commit: CommitNode;
    file: CommitFileEntry;
  } | null>(() => savedUi?.commitDiffPreview ?? null);

  // Commit Composer State
  const [commitMessage, setCommitMessage] = useState<string>(
    () => savedUi?.commitMessage ?? ''
  );
  const [amendMode, setAmendMode] = useState<boolean>(() => savedUi?.amendMode ?? false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [newChangelistInput, setNewChangelistInput] = useState<{ open: boolean; name: string }>({
    open: false,
    name: '',
  });
  const [shelvePrompt, setShelvePrompt] = useState<{
    open: boolean;
    title: string;
    targetId: string;
    filePaths?: string[];
  }>({ open: false, title: '', targetId: '__STAGED__' });

  // Stash & Shelf inputs
  const [stashMessage, setStashMessage] = useState<string>(
    () => savedUi?.stashMessage ?? ''
  );
  const [stashUntracked, setStashUntracked] = useState<boolean>(
    () => savedUi?.stashUntracked ?? true
  );
  const [selectedShelfId, setSelectedShelfId] = useState<string | null>(
    () => savedUi?.selectedShelfId ?? repo.shelves[0]?.id ?? null
  );
  const [selectedStashId, setSelectedStashId] = useState<string | null>(
    () => savedUi?.selectedStashId ?? repo.stashes[0]?.id ?? null
  );

  // Log selection & Interactive Rebase Modal
  const [selectedCommitHash, setSelectedCommitHash] = useState<string | null>(
    () => savedUi?.selectedCommitHash ?? repo.commits[0]?.hash ?? null
  );
  const [rebaseTargetBase, setRebaseTargetBase] = useState<CommitNode | null>(null);

  const [checkedPaths, setCheckedPaths] = useState<Set<string>>(
    () => new Set(savedUi?.checkedPaths ?? [])
  );

  const prevRepoIdRef = useRef(repo.id);
  useEffect(() => {
    if (prevRepoIdRef.current !== repo.id) {
      prevRepoIdRef.current = repo.id;
      setCheckedPaths(new Set());
    }
  }, [repo.id]);

  // Persist workbench UI state so switching to a DSH source file and returning restores exact view
  useEffect(() => {
    setRepoWorkbenchUiState(effectivePersistKey, {
      compactSection,
      compactDiffReturnSection,
      bottomTab,
      commitSidebarOpen,
      expandedChangelists,
      groupByDirectory,
      collapsedDirs,
      selectedWorkingFileId,
      commitDiffPreview,
      commitMessage,
      amendMode,
      checkedPaths: Array.from(checkedPaths),
      stashMessage,
      stashUntracked,
      selectedShelfId,
      selectedStashId,
      selectedCommitHash,
    });
  }, [
    effectivePersistKey,
    compactSection,
    compactDiffReturnSection,
    bottomTab,
    commitSidebarOpen,
    expandedChangelists,
    groupByDirectory,
    collapsedDirs,
    selectedWorkingFileId,
    commitDiffPreview,
    commitMessage,
    amendMode,
    checkedPaths,
    stashMessage,
    stashUntracked,
    selectedShelfId,
    selectedStashId,
    selectedCommitHash,
  ]);

  useEffect(() => {
    const valid = new Set(repo.changes.map((c) => c.path));
    setCheckedPaths((prev) => {
      let changed = false;
      const next = new Set<string>();
      for (const p of prev) {
        if (valid.has(p)) {
          next.add(p);
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [repo.changes]);

  useEffect(() => {
    if (!focusFileRequest?.relPath) return;
    const norm = (p: string) => p.replace(/\\/g, '/').replace(/^\/+/, '').toLowerCase();
    const target = norm(focusFileRequest.relPath);
    const matched = repo.changes.find(
      (c) => norm(c.path) === target || norm(c.path).endsWith(`/${target}`)
    );
    if (matched) {
      setCommitDiffPreview(null);
      setSelectedWorkingFileId(matched.id);
      if (isCompact) {
        setCompactSection('diff');
        setCompactDiffReturnSection('commit');
      }
      onNotify?.(`已定位到工作区变更：${matched.path}`);
    } else {
      onNotify?.(`文件 ${focusFileRequest.relPath} 当前无未提交修改`);
    }
  }, [focusFileRequest?.nonce]);

  const activeWorkingFile = useMemo(
    () => repo.changes.find((c) => c.id === selectedWorkingFileId) ?? repo.changes[0] ?? null,
    [repo.changes, selectedWorkingFileId]
  );

  const unresolvedConflicts = repo.changes.filter(
    (c) => c.type === 'U' && !c.conflict?.resolved
  );
  const resolvedConflictsPendingContinue = repo.changes.some(
    (c) => c.type === 'U' && c.conflict?.resolved
  );

  const stagedCount = repo.changes.filter((c) => c.staged || c.partiallyStaged).length;
  const checkedChanges = useMemo(
    () => repo.changes.filter((c) => checkedPaths.has(c.path)),
    [repo.changes, checkedPaths]
  );
  const checkedCount = checkedChanges.length;
  const checkedUnstagedPaths = useMemo(
    () => checkedChanges.filter((c) => !c.staged || c.partiallyStaged).map((c) => c.path),
    [checkedChanges]
  );
  const checkedStagedPaths = useMemo(
    () => checkedChanges.filter((c) => c.staged || c.partiallyStaged).map((c) => c.path),
    [checkedChanges]
  );
  const firstLineLength = commitMessage.split('\n')[0]?.length ?? 0;

  const commitsAboveRebaseBase = useMemo(() => {
    if (!rebaseTargetBase) return [];
    const byHash = new Map(repo.commits.map((c) => [c.hash, c]));
    const headCommit =
      repo.commits.find((c) => c.refs.some((r) => r.kind === 'head')) ?? repo.commits[0];
    if (!headCommit || headCommit.hash === rebaseTargetBase.hash) return [];

    const collectAncestors = (startHash: string): Set<string> => {
      const visited = new Set<string>();
      const queue = [startHash];
      while (queue.length > 0) {
        const h = queue.shift()!;
        if (visited.has(h)) continue;
        visited.add(h);
        const node = byHash.get(h);
        if (node) {
          for (const p of node.parents) {
            if (!visited.has(p) && byHash.has(p)) queue.push(p);
          }
        }
      }
      return visited;
    };

    const headAncestors = collectAncestors(headCommit.hash);
    if (!headAncestors.has(rebaseTargetBase.hash)) return [];
    const baseAncestors = collectAncestors(rebaseTargetBase.hash);

    return repo.commits.filter(
      (c) => headAncestors.has(c.hash) && !baseAncestors.has(c.hash)
    );
  }, [rebaseTargetBase, repo.commits]);

  const repoConsoleLogs = useMemo(
    () =>
      consoleLogs.filter(
        (l) =>
          l.repoName === repo.name ||
          l.repoName === 'Workspace' ||
          l.repoName === 'Session'
      ),
    [consoleLogs, repo.name]
  );

  const toggleCheckFile = (filePath: string) => {
    setCheckedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(filePath)) {
        next.delete(filePath);
      } else {
        next.add(filePath);
      }
      return next;
    });
  };

  const toggleCheckGroup = (paths: string[], checked: boolean) => {
    setCheckedPaths((prev) => {
      const next = new Set(prev);
      for (const p of paths) {
        if (checked) {
          next.add(p);
        } else {
          next.delete(p);
        }
      }
      return next;
    });
  };

  const handleTriggerCommit = async (pushAfter: boolean) => {
    const msg = commitMessage.trim();
    if (!msg && !amendMode) return;
    if (stagedCount === 0 && checkedCount === 0 && !amendMode) return;
    const pathsToStageBeforeCommit =
      checkedUnstagedPaths.length > 0 ? checkedUnstagedPaths : undefined;
    const ok = await onCommit(
      repo.id,
      msg || repo.commits[0]?.subject || 'chore: amend commit',
      amendMode,
      pushAfter,
      pathsToStageBeforeCommit
    );
    if (ok !== false) {
      setCheckedPaths(new Set());
      setCommitMessage('');
      setAmendMode(false);
    }
  };

  const inProgressState =
    unresolvedConflicts.length > 0 ||
    resolvedConflictsPendingContinue ||
    Boolean(repo.isRebasing) ||
    Boolean(repo.isMerging) ||
    Boolean(repo.isCherryPicking);

  const inProgressLabel = repo.isRebasing
    ? '变基 (Rebase)'
    : repo.isCherryPicking
    ? 'Cherry-Pick'
    : '合并 (Merge)';

  const openDiffSection = (returnTo: CompactSection = 'commit') => {
    setCompactDiffReturnSection(returnTo);
    if (isCompact) {
      setCompactSection('diff');
    }
  };

  const renderCommitPanel = () => (
    <aside
      className={
        isCompact
          ? 'flex-1 w-full bg-[#2B2D30] flex flex-col min-h-0'
          : 'w-full lg:w-72 xl:w-80 bg-[#2B2D30] flex flex-col min-h-0 shrink-0'
      }
    >
          {/* Commit Window Title Bar */}
          <div className="px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <GitCommitHorizontal className="w-3.5 h-3.5 text-[#3574F0]" />
              <span className="text-xs font-semibold text-[#DFE1E5]">Commit</span>
              <span className="text-[11px] font-mono tabular-nums text-[#868A91]">
                已选 {checkedCount} · 已暂存 {stagedCount}/{repo.changes.length}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={repo.changes.length === 0}
                onClick={() =>
                  setShelvePrompt({
                    open: true,
                    title: commitMessage.trim() || `WIP-${repo.currentBranch}`,
                    targetId:
                      checkedCount > 0
                        ? '__CHECKED__'
                        : stagedCount > 0
                        ? '__STAGED__'
                        : 'cl-default',
                  })
                }
                title="Shelve Changes (将已勾选或当前变更搁置到 Shelf)"
                className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] disabled:opacity-40 text-[11px] text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <Package className="w-3 h-3" />
                <span>Shelve</span>
              </button>
              <button
                type="button"
                onClick={toggleGroupByDirectory}
                title={
                  groupByDirectory
                    ? '当前：按目录分组显示（点击切换为平铺列表）'
                    : '当前：平铺列表显示（点击按目录分组显示）'
                }
                className={`p-1 rounded border cursor-pointer transition-colors ${
                  groupByDirectory
                    ? 'bg-[#2E436E] border-[#3574F0] text-white'
                    : 'border-transparent hover:bg-[#393B40] text-[#9DA0A8] hover:text-white'
                }`}
              >
                <FolderTree className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setNewChangelistInput({ open: true, name: '' })}
                title="新建 Changelist"
                className="p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-white cursor-pointer"
              >
                <FolderPlus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (isCompact) {
                    setCompactSection('stash');
                  } else {
                    setBottomTab('stash');
                  }
                  if (repo.stashes[0] && repo.stashes[0].files.length === 0) {
                    onLoadStashFiles?.(repo.id, repo.stashes[0].index);
                  }
                }}
                title="查看 Stash"
                className="p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-white cursor-pointer"
              >
                <Archive className="w-3.5 h-3.5" />
              </button>
              {!isCompact && (
                <button
                  type="button"
                  onClick={() => setCommitSidebarOpen(false)}
                  title="收起 Commit 面板"
                  className="p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-white cursor-pointer"
                >
                  <PanelLeft className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {shelvePrompt.open && (
            <div className="p-2.5 border-b border-[#393B40] bg-[#1E1F22] space-y-2">
              <div className="text-[11px] text-[#9DA0A8]">
                搁置变更到 Shelf (
                {shelvePrompt.filePaths && shelvePrompt.filePaths.length > 0
                  ? `所选 ${shelvePrompt.filePaths.length} 个文件`
                  : shelvePrompt.targetId === '__CHECKED__'
                  ? `已勾选 ${checkedCount} 个文件`
                  : shelvePrompt.targetId === '__STAGED__'
                  ? `已暂存 ${stagedCount} 个文件`
                  : '整个变更列表'}
                )
              </div>
              <input
                type="text"
                value={shelvePrompt.title}
                onChange={(e) => setShelvePrompt((p) => ({ ...p, title: e.target.value }))}
                placeholder="输入 Shelf 搁置标题..."
                autoFocus
                className="w-full h-6 px-2 rounded bg-[#2B2D30] border border-[#3574F0] text-xs text-[#DFE1E5] focus:outline-none"
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setShelvePrompt({ open: false, title: '', targetId: '__STAGED__' })}
                  className="h-6 px-2 rounded bg-[#2B2D30] text-[11px] text-[#9DA0A8] cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const explicitPaths =
                      shelvePrompt.filePaths && shelvePrompt.filePaths.length > 0
                        ? shelvePrompt.filePaths
                        : shelvePrompt.targetId === '__CHECKED__'
                        ? checkedChanges.map((c) => c.path)
                        : undefined;
                    onShelveChangelist(
                      repo.id,
                      shelvePrompt.targetId,
                      shelvePrompt.title.trim() || `搁置补丁 (${repo.currentBranch})`,
                      explicitPaths
                    );
                    setShelvePrompt({ open: false, title: '', targetId: '__STAGED__' });
                    if (isCompact) {
                      setCompactSection('shelf');
                    } else {
                      setBottomTab('shelf');
                    }
                  }}
                  className="h-6 px-2.5 rounded bg-[#3574F0] text-[11px] text-white cursor-pointer"
                >
                  确认搁置
                </button>
              </div>
            </div>
          )}

          {newChangelistInput.open && (
            <div className="p-2 border-b border-[#393B40] bg-[#1E1F22] flex items-center gap-1.5">
              <input
                type="text"
                value={newChangelistInput.name}
                onChange={(e) => setNewChangelistInput({ open: true, name: e.target.value })}
                placeholder="新 Changelist 名称..."
                autoFocus
                className="flex-1 h-6 px-2 rounded bg-[#2B2D30] border border-[#3574F0] text-xs text-[#DFE1E5] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (newChangelistInput.name.trim()) {
                    onCreateChangelist(repo.id, newChangelistInput.name.trim());
                  }
                  setNewChangelistInput({ open: false, name: '' });
                }}
                className="h-6 px-2 rounded bg-[#3574F0] text-[11px] text-white cursor-pointer"
              >
                创建
              </button>
            </div>
          )}

          {/* Changelists Tree */}
          <div className="flex-1 overflow-y-auto py-1.5 space-y-1">
            {repo.changelists.map((cl) => {
              const filesInCl = repo.changes.filter((f) => f.changelistId === cl.id);
              const isExpanded = expandedChangelists[cl.id] ?? true;
              const allChecked =
                filesInCl.length > 0 && filesInCl.every((f) => checkedPaths.has(f.path));
              const someChecked =
                filesInCl.some((f) => checkedPaths.has(f.path)) && !allChecked;

              if (cl.isSystemUnversioned && filesInCl.length === 0) return null;

              return (
                <div key={cl.id} className="text-xs">
                  <div
                    onContextMenu={(e) => {
                      const unstagedInCl = filesInCl
                        .filter((f) => !f.staged || f.partiallyStaged)
                        .map((f) => f.path);
                      const stagedInCl = filesInCl
                        .filter((f) => f.staged || f.partiallyStaged)
                        .map((f) => f.path);
                      const items: ContextMenuItem[] = [
                        {
                          id: 'toggle-select-cl',
                          label: allChecked ? '取消全选本组' : '全选本组文件',
                          icon: allChecked ? (
                            <Square className="w-3.5 h-3.5 text-[#9DA0A8]" />
                          ) : (
                            <CheckSquare className="w-3.5 h-3.5 text-[#548AF7]" />
                          ),
                          disabled: filesInCl.length === 0,
                          onSelect: () =>
                            toggleCheckGroup(
                              filesInCl.map((f) => f.path),
                              !allChecked
                            ),
                        },
                        {
                          id: 'stage-cl',
                          label: `对本组执行 Git Add (${unstagedInCl.length})`,
                          icon: <Plus className="w-3.5 h-3.5 text-[#57965C]" />,
                          disabled: unstagedInCl.length === 0,
                          dividerBefore: true,
                          onSelect: () => onStageFiles(repo.id, unstagedInCl, true),
                        },
                        {
                          id: 'unstage-cl',
                          label: `取消本组暂存 (${stagedInCl.length})`,
                          icon: <Minus className="w-3.5 h-3.5 text-[#E0A545]" />,
                          disabled: stagedInCl.length === 0,
                          onSelect: () => onStageFiles(repo.id, stagedInCl, false),
                        },
                        {
                          id: 'shelve-cl',
                          label: 'Shelve 本变更列表...',
                          icon: <Package className="w-3.5 h-3.5 text-[#548AF7]" />,
                          disabled: filesInCl.length === 0 || Boolean(cl.isSystemUnversioned),
                          dividerBefore: true,
                          onSelect: () =>
                            setShelvePrompt({
                              open: true,
                              title: cl.comment || `${cl.name} 搁置补丁`,
                              targetId: cl.id,
                            }),
                        },
                        {
                          id: 'new-cl',
                          label: '新建 Changelist...',
                          icon: <FolderPlus className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                          dividerBefore: true,
                          onSelect: () => setNewChangelistInput({ open: true, name: '' }),
                        },
                        {
                          id: 'toggle-group-dir',
                          label: groupByDirectory ? '切换为平铺显示' : '按目录分组显示',
                          icon: groupByDirectory ? (
                            <List className="w-3.5 h-3.5 text-[#9DA0A8]" />
                          ) : (
                            <FolderTree className="w-3.5 h-3.5 text-[#548AF7]" />
                          ),
                          onSelect: toggleGroupByDirectory,
                        },
                      ];
                      openContextMenu(e, items, `${cl.name} (${filesInCl.length})`);
                    }}
                    className="group px-2 py-1 flex items-center justify-between gap-1 hover:bg-[#2F3136]"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedChangelists((prev) => ({
                            ...prev,
                            [cl.id]: !isExpanded,
                          }))
                        }
                        className="text-[#868A91] hover:text-white cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <input
                        type="checkbox"
                        ref={(el) => {
                          if (el) el.indeterminate = someChecked;
                        }}
                        checked={allChecked}
                        disabled={filesInCl.length === 0}
                        onChange={() =>
                          toggleCheckGroup(
                            filesInCl.map((f) => f.path),
                            !allChecked
                          )
                        }
                        title={allChecked ? '取消全选' : '全选此列表 (仅勾选，不触发 git 命令)'}
                        className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
                      />

                      <span
                        className={`font-medium truncate ${
                          cl.isDefault
                            ? 'text-[#DFE1E5]'
                            : cl.isSystemUnversioned
                            ? 'text-[#D16969]'
                            : 'text-[#548AF7]'
                        }`}
                      >
                        {cl.name}
                      </span>
                      <span className="text-[11px] font-mono tabular-nums text-[#6F737A]">
                        ({filesInCl.length})
                      </span>
                    </div>

                    {filesInCl.length > 0 && !cl.isSystemUnversioned && (
                      <button
                        type="button"
                        onClick={() =>
                          setShelvePrompt({
                            open: true,
                            title: cl.comment || `${cl.name} 搁置补丁`,
                            targetId: cl.id,
                          })
                        }
                        title="Shelve Changes (搁置当前变更列表)"
                        className="px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] text-[10px] text-[#9DA0A8] hover:text-white cursor-pointer shrink-0"
                      >
                        Shelve
                      </button>
                    )}
                  </div>

                  {isExpanded && (() => {
                    const renderWorkingFileRow = (file: GitFileChange, showDirPath: boolean) => {
                      const isSelected =
                        !commitDiffPreview && activeWorkingFile?.id === file.id;
                      const fileName = file.path.split('/').pop() ?? file.path;
                      const dirPath = file.path.includes('/')
                        ? file.path.slice(0, file.path.lastIndexOf('/'))
                        : '';
                      return (
                        <div
                          key={file.id}
                          onClick={() => {
                            setCommitDiffPreview(null);
                            setSelectedWorkingFileId(file.id);
                          }}
                          onDoubleClick={() => {
                            setCommitDiffPreview(null);
                            setSelectedWorkingFileId(file.id);
                            openDiffSection('commit');
                          }}
                          onContextMenu={(e) => {
                            setCommitDiffPreview(null);
                            setSelectedWorkingFileId(file.id);
                            const isChecked = checkedPaths.has(file.path);
                            const otherChangelists = repo.changelists.filter(
                              (c) => !c.isSystemUnversioned && c.id !== file.changelistId
                            );
                            const items: ContextMenuItem[] = [
                              {
                                id: 'open-source',
                                label:
                                  file.type === 'D'
                                    ? '查看 HEAD 版本源码'
                                    : '查看源文件 (DSH)',
                                icon: <FileCode2 className="w-3.5 h-3.5 text-[#548AF7]" />,
                                onSelect: () =>
                                  onOpenSourceFile?.(
                                    repo.id,
                                    file.path,
                                    file.type === 'D'
                                      ? { ref: 'HEAD', forceModal: true }
                                      : undefined
                                  ),
                              },
                              {
                                id: 'open-diff',
                                label: '查看 Diff 对比',
                                icon: <FileDiff className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                onSelect: () => {
                                  setCommitDiffPreview(null);
                                  setSelectedWorkingFileId(file.id);
                                  openDiffSection('commit');
                                },
                              },
                              {
                                id: 'stage-file',
                                label: 'Git Add (暂存此文件)',
                                icon: <Plus className="w-3.5 h-3.5 text-[#57965C]" />,
                                disabled: file.staged && !file.partiallyStaged,
                                dividerBefore: true,
                                onSelect: () => onStageFiles(repo.id, [file.path], true),
                              },
                              {
                                id: 'unstage-file',
                                label: '取消暂存 (Unstage)',
                                icon: <Minus className="w-3.5 h-3.5 text-[#E0A545]" />,
                                disabled: !file.staged && !file.partiallyStaged,
                                onSelect: () => onStageFiles(repo.id, [file.path], false),
                              },
                              {
                                id: 'toggle-check',
                                label: isChecked ? '取消勾选' : '勾选此文件',
                                icon: isChecked ? (
                                  <Square className="w-3.5 h-3.5 text-[#9DA0A8]" />
                                ) : (
                                  <CheckSquare className="w-3.5 h-3.5 text-[#548AF7]" />
                                ),
                                onSelect: () => toggleCheckFile(file.path),
                              },
                            ];

                            if (file.type !== '?' && otherChangelists.length > 0) {
                              otherChangelists.forEach((targetCl, idx) => {
                                items.push({
                                  id: `move-cl-${targetCl.id}`,
                                  label: `移至列表：${targetCl.name}`,
                                  icon: <FolderPlus className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                  dividerBefore: idx === 0,
                                  onSelect: () =>
                                    onMoveToChangelist(repo.id, file.id, targetCl.id),
                                });
                              });
                            }

                            items.push(
                              {
                                id: 'shelve-file',
                                label: '搁置此文件到 Shelf...',
                                icon: <Package className="w-3.5 h-3.5 text-[#548AF7]" />,
                                dividerBefore: true,
                                onSelect: () =>
                                  setShelvePrompt({
                                    open: true,
                                    title: `WIP: ${fileName}`,
                                    targetId: '__CHECKED__',
                                    filePaths: [file.path],
                                  }),
                              },
                              {
                                id: 'rollback-file',
                                label:
                                  file.type === '?'
                                    ? '删除未追踪文件 (Rollback)'
                                    : '回滚文件变更 (Rollback)',
                                icon: <RotateCcw className="w-3.5 h-3.5 text-[#F75464]" />,
                                danger: true,
                                onSelect: () => onRollbackFile(repo.id, file.id),
                              },
                              {
                                id: 'copy-rel-path',
                                label: '复制相对路径',
                                icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                dividerBefore: true,
                                onSelect: () => {
                                  void copyTextToClipboard(file.path).then((ok) => {
                                    if (ok) onNotify?.(`已复制路径：${file.path}`);
                                  });
                                },
                              },
                              {
                                id: 'copy-abs-path',
                                label: '复制绝对路径',
                                icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                onSelect: () => {
                                  const abs = joinRepoPath(repo.path, file.path);
                                  void copyTextToClipboard(abs).then((ok) => {
                                    if (ok) onNotify?.(`已复制绝对路径：${abs}`);
                                  });
                                },
                              }
                            );

                            openContextMenu(e, items, file.path);
                          }}
                          className={`group pr-2 pl-2 py-1 rounded flex items-center justify-between gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-[#2E436E] text-white'
                              : 'hover:bg-[#2F3136]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0 flex-1">
                            <input
                              type="checkbox"
                              checked={checkedPaths.has(file.path)}
                              onClick={(e) => e.stopPropagation()}
                              onChange={() => toggleCheckFile(file.path)}
                              title="勾选文件 (仅选中，不自动执行 git add)"
                              className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                            />
                            <span
                              className={`font-mono text-[11px] truncate ${
                                file.type === 'U'
                                  ? 'text-[#F75464] font-semibold'
                                  : file.type === '?'
                                  ? 'text-[#D16969]'
                                  : file.type === 'A'
                                  ? 'text-[#57965C]'
                                  : 'text-[#548AF7]'
                              }`}
                              title={file.path}
                            >
                              {fileName}
                            </span>
                            {file.staged && !file.partiallyStaged && (
                              <span className="px-1 py-0.5 rounded bg-[#57965C]/15 border border-[#57965C]/40 text-[9px] text-[#57965C] shrink-0">
                                已暂存
                              </span>
                            )}
                            {file.partiallyStaged && (
                              <span className="px-1 py-0.5 rounded bg-[#E0A545]/15 border border-[#E0A545]/40 text-[9px] text-[#E0A545] shrink-0">
                                部分暂存
                              </span>
                            )}
                            {showDirPath && dirPath && (
                              <span className="text-[10px] font-mono text-[#6F737A] truncate">
                                {dirPath}
                              </span>
                            )}
                          </div>

                          {/* File Actions: Diff jump (compact), Move Changelist, View Source & Rollback */}
                          <div
                            className={`${
                              isCompact || isSelected
                                ? 'opacity-100'
                                : 'opacity-0 group-hover:opacity-100'
                            } flex items-center gap-1 shrink-0`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {isCompact && (
                              <button
                                type="button"
                                onClick={() => {
                                  setCommitDiffPreview(null);
                                  setSelectedWorkingFileId(file.id);
                                  openDiffSection('commit');
                                }}
                                title="查看文件 Diff"
                                className="px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] text-[10px] text-[#DFE1E5] hover:text-white flex items-center gap-0.5 cursor-pointer"
                              >
                                <FileDiff className="w-3 h-3" />
                                <span>Diff</span>
                              </button>
                            )}
                            {repo.changelists.filter((c) => !c.isSystemUnversioned)
                              .length > 1 &&
                              file.type !== '?' && (
                                <select
                                  value={file.changelistId}
                                  onChange={(e) =>
                                    onMoveToChangelist(
                                      repo.id,
                                      file.id,
                                      e.target.value
                                    )
                                  }
                                  title="移动到其他 Changelist"
                                  className="h-5 max-w-[70px] bg-[#1E1F22] border border-[#393B40] rounded text-[10px] text-[#9DA0A8] focus:outline-none"
                                >
                                  {repo.changelists
                                    .filter((c) => !c.isSystemUnversioned)
                                    .map((targetCl) => (
                                      <option key={targetCl.id} value={targetCl.id}>
                                        {targetCl.name}
                                      </option>
                                    ))}
                                </select>
                              )}
                            {onOpenSourceFile && (
                              <button
                                type="button"
                                onClick={() =>
                                  onOpenSourceFile(
                                    repo.id,
                                    file.path,
                                    file.type === 'D'
                                      ? { ref: 'HEAD', forceModal: true }
                                      : undefined
                                  )
                                }
                                title={
                                  file.type === 'D'
                                    ? '查看 HEAD 版本源文件'
                                    : '在 DSH 文件查看器中打开源文件'
                                }
                                className="p-0.5 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer"
                              >
                                <FileCode2 className="w-3 h-3" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onRollbackFile(repo.id, file.id)}
                              title="Rollback 文件变更"
                              className="p-0.5 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    };

                    const renderDirNode = (node: FileTreeDirNode): React.ReactNode => {
                      const dirKey = `${cl.id}::${node.path}`;
                      const dirExpanded = !collapsedDirs[dirKey];
                      const dirPaths = node.allFiles.map((f) => f.path);
                      const dirAllChecked =
                        dirPaths.length > 0 && dirPaths.every((p) => checkedPaths.has(p));
                      const dirSomeChecked =
                        dirPaths.some((p) => checkedPaths.has(p)) && !dirAllChecked;
                      const unstagedInDir = node.allFiles
                        .filter((f) => !f.staged || f.partiallyStaged)
                        .map((f) => f.path);
                      const stagedInDir = node.allFiles
                        .filter((f) => f.staged || f.partiallyStaged)
                        .map((f) => f.path);

                      return (
                        <div key={dirKey} className="space-y-0.5">
                          <div
                            onClick={() =>
                              setCollapsedDirs((prev) => ({
                                ...prev,
                                [dirKey]: dirExpanded,
                              }))
                            }
                            onContextMenu={(e) => {
                              openContextMenu(
                                e,
                                [
                                  {
                                    id: 'dir-toggle-select',
                                    label: dirAllChecked ? '取消全选本目录' : '全选本目录文件',
                                    icon: dirAllChecked ? (
                                      <Square className="w-3.5 h-3.5 text-[#9DA0A8]" />
                                    ) : (
                                      <CheckSquare className="w-3.5 h-3.5 text-[#548AF7]" />
                                    ),
                                    onSelect: () => toggleCheckGroup(dirPaths, !dirAllChecked),
                                  },
                                  {
                                    id: 'dir-stage',
                                    label: `对本目录执行 Git Add (${unstagedInDir.length})`,
                                    icon: <Plus className="w-3.5 h-3.5 text-[#57965C]" />,
                                    disabled: unstagedInDir.length === 0,
                                    dividerBefore: true,
                                    onSelect: () => onStageFiles(repo.id, unstagedInDir, true),
                                  },
                                  {
                                    id: 'dir-unstage',
                                    label: `取消本目录暂存 (${stagedInDir.length})`,
                                    icon: <Minus className="w-3.5 h-3.5 text-[#E0A545]" />,
                                    disabled: stagedInDir.length === 0,
                                    onSelect: () => onStageFiles(repo.id, stagedInDir, false),
                                  },
                                  {
                                    id: 'dir-shelve',
                                    label: 'Shelve 本目录变更...',
                                    icon: <Package className="w-3.5 h-3.5 text-[#548AF7]" />,
                                    disabled: Boolean(cl.isSystemUnversioned),
                                    dividerBefore: true,
                                    onSelect: () =>
                                      setShelvePrompt({
                                        open: true,
                                        title: `WIP: ${node.path}`,
                                        targetId: '__CHECKED__',
                                        filePaths: dirPaths,
                                      }),
                                  },
                                  {
                                    id: 'dir-copy-path',
                                    label: '复制目录路径',
                                    icon: <Copy className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                    dividerBefore: true,
                                    onSelect: () => {
                                      void copyTextToClipboard(node.path).then((ok) => {
                                        if (ok) onNotify?.(`已复制目录路径：${node.path}`);
                                      });
                                    },
                                  },
                                  {
                                    id: 'dir-flat-mode',
                                    label: '切换为平铺显示',
                                    icon: <List className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                    onSelect: toggleGroupByDirectory,
                                  },
                                ],
                                `${node.path} (${node.allFiles.length})`
                              );
                            }}
                            className="px-1.5 py-1 rounded flex items-center gap-1.5 hover:bg-[#2F3136] cursor-pointer select-none"
                            title={node.path}
                          >
                            <span className="text-[#868A91] shrink-0">
                              {dirExpanded ? (
                                <ChevronDown className="w-3 h-3" />
                              ) : (
                                <ChevronRight className="w-3 h-3" />
                              )}
                            </span>
                            <input
                              type="checkbox"
                              ref={(el) => {
                                if (el) el.indeterminate = dirSomeChecked;
                              }}
                              checked={dirAllChecked}
                              onClick={(e) => e.stopPropagation()}
                              onChange={() => toggleCheckGroup(dirPaths, !dirAllChecked)}
                              title={
                                dirAllChecked
                                  ? '取消全选此目录'
                                  : '全选此目录文件 (仅勾选，不触发 git 命令)'
                              }
                              className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                            />
                            {dirExpanded ? (
                              <FolderOpen className="w-3.5 h-3.5 text-[#C4A56B] shrink-0" />
                            ) : (
                              <Folder className="w-3.5 h-3.5 text-[#C4A56B] shrink-0" />
                            )}
                            <span className="font-mono text-[11px] text-[#C8CCD4] truncate">
                              {node.label}
                            </span>
                            <span className="text-[10px] font-mono tabular-nums text-[#6F737A] shrink-0">
                              ({node.allFiles.length})
                            </span>
                          </div>
                          {dirExpanded && (
                            <div className="pl-4 space-y-0.5">
                              {node.dirs.map(renderDirNode)}
                              {node.files.map((f) => renderWorkingFileRow(f, false))}
                            </div>
                          )}
                        </div>
                      );
                    };

                    if (filesInCl.length === 0) {
                      return (
                        <div className="pl-5">
                          <div className="px-3 py-1 text-[11px] text-[#6F737A]">
                            无变更文件
                          </div>
                        </div>
                      );
                    }

                    if (!groupByDirectory) {
                      return (
                        <div className="pl-5 space-y-0.5">
                          {filesInCl.map((file) => renderWorkingFileRow(file, true))}
                        </div>
                      );
                    }

                    const { dirs, rootFiles } = buildCompactDirectoryTree(filesInCl);
                    return (
                      <div className="pl-3.5 space-y-0.5">
                        {dirs.map(renderDirNode)}
                        {rootFiles.map((file) => renderWorkingFileRow(file, false))}
                      </div>
                    );
                  })()}
                </div>
              );
            })}
          </div>

          {/* Explicit Staging Action Bar for Checked Files */}
          {repo.changes.length > 0 && (
            <div className="px-3 py-2 border-t border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="text-[11px] text-[#868A91] tabular-nums">
                {checkedCount > 0 ? `已勾选 ${checkedCount} 项` : '勾选文件后主动操作'}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={checkedUnstagedPaths.length === 0}
                  onClick={() => onStageFiles(repo.id, checkedUnstagedPaths, true)}
                  title="对已勾选文件主动执行 git add"
                  className="h-6 px-2.5 rounded bg-[#57965C]/20 hover:bg-[#57965C] border border-[#57965C]/50 disabled:opacity-40 text-[11px] font-medium text-[#57965C] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3 h-3" />
                  <span>
                    Git Add
                    {checkedUnstagedPaths.length > 0 ? ` (${checkedUnstagedPaths.length})` : ''}
                  </span>
                </button>
                {(checkedStagedPaths.length > 0 || (checkedCount === 0 && stagedCount > 0)) && (
                  <button
                    type="button"
                    onClick={() => {
                      const targets =
                        checkedStagedPaths.length > 0
                          ? checkedStagedPaths
                          : repo.changes
                              .filter((c) => c.staged || c.partiallyStaged)
                              .map((c) => c.path);
                      onStageFiles(repo.id, targets, false);
                    }}
                    title="取消暂存 (git reset HEAD / git rm --cached)"
                    className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <Minus className="w-3 h-3 text-[#E0A545]" />
                    <span>
                      取消暂存 (
                      {checkedStagedPaths.length > 0 ? checkedStagedPaths.length : stagedCount})
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Commit Message Composer */}
          <div className="p-3 border-t border-[#393B40] bg-[#26282E] space-y-2.5 shrink-0">
            <div className="flex items-center justify-between text-[11px] text-[#868A91]">
              <label className="flex items-center gap-1.5 cursor-pointer text-[#DFE1E5]">
                <input
                  type="checkbox"
                  checked={amendMode}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setAmendMode(checked);
                    if (checked && !commitMessage.trim() && repo.commits[0]) {
                      const top = repo.commits[0];
                      setCommitMessage(
                        top.body ? `${top.subject}\n\n${top.body}` : top.subject
                      );
                    }
                  }}
                  className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                />
                <span>Amend</span>
              </label>

              <div className="flex items-center gap-2">
                <span
                  className={`font-mono tabular-nums ${
                    firstLineLength > 72 ? 'text-[#E0A545]' : 'text-[#6F737A]'
                  }`}
                >
                  {firstLineLength}/72
                </span>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setHistoryOpen((o) => !o)}
                    title="Commit History (历史提交消息)"
                    className="p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-white cursor-pointer"
                  >
                    <History className="w-3.5 h-3.5" />
                  </button>
                  {historyOpen && (
                    <div className="absolute right-0 bottom-7 w-64 bg-[#2B2D30] border border-[#393B40] rounded shadow-xl py-1 z-30">
                      <div className="px-2.5 py-1 text-[10px] text-[#868A91] border-b border-[#393B40]">
                        最近提交消息
                      </div>
                      {repo.commitHistory.map((msg, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            setCommitMessage(msg);
                            setHistoryOpen(false);
                          }}
                          className="w-full px-2.5 py-1.5 text-left text-[11px] text-[#DFE1E5] hover:bg-[#2E436E] truncate cursor-pointer"
                        >
                          {msg}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <textarea
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              placeholder="输入 Commit Message (首行建议 ≤ 50 字符)..."
              rows={3}
              className="w-full p-2 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0] resize-none"
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={
                  (stagedCount === 0 && checkedCount === 0 && !amendMode) ||
                  (!commitMessage.trim() && !amendMode)
                }
                onClick={() => void handleTriggerCommit(false)}
                className="h-8 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-45 text-xs font-medium text-white cursor-pointer"
              >
                Commit
              </button>
              <button
                type="button"
                disabled={
                  (stagedCount === 0 && checkedCount === 0 && !amendMode) ||
                  (!commitMessage.trim() && !amendMode)
                }
                onClick={() => void handleTriggerCommit(true)}
                className="h-8 px-2 rounded bg-[#1E1F22] hover:bg-[#2F3136] border border-[#393B40] disabled:opacity-45 text-xs font-medium text-[#DFE1E5] flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5 text-[#548AF7]" />
                <span>Commit & Push</span>
              </button>
            </div>
          </div>
        </aside>
  );

  const renderDiffPanel = () => (
    <DiffViewer
      title={
        commitDiffPreview
          ? `提交 ${commitDiffPreview.commit.shortHash}`
          : '工作区差异'
      }
      file={commitDiffPreview ? commitDiffPreview.file : activeWorkingFile}
      isWorkingTree={!commitDiffPreview}
      onToggleHunkStage={(fileId, hunkId) =>
        onToggleHunkStage(repo.id, fileId, hunkId)
      }
      onRollbackHunk={(fileId, hunkId) =>
        onRollbackHunk(repo.id, fileId, hunkId)
      }
      onResolveConflict={(fileId, lines) =>
        onResolveConflict(repo.id, fileId, lines)
      }
      onOpenSourceFile={
        onOpenSourceFile
          ? (filePath, line) => {
              if (!commitDiffPreview && activeWorkingFile?.type === 'D') {
                onOpenSourceFile(repo.id, filePath, { ref: 'HEAD', forceModal: true, line });
                return;
              }
              onOpenSourceFile(repo.id, filePath, { line });
            }
          : undefined
      }
      onBack={isCompact ? () => setCompactSection(compactDiffReturnSection) : undefined}
      backLabel={
        compactDiffReturnSection === 'log'
          ? '返回 Log'
          : compactDiffReturnSection === 'shelf'
          ? '返回 Shelf'
          : compactDiffReturnSection === 'stash'
          ? '返回 Stash'
          : '返回变更'
      }
    />
  );

  const renderToolTabContent = (tab: BottomTab) => {
    if (tab === 'log') {
      return (
        <GitLogTab
          repo={repo}
          selectedCommitHash={selectedCommitHash}
          onSelectCommit={async (hash) => setSelectedCommitHash(hash)}
          onSelectCommitFile={async (commit, file) => {
            setCommitDiffPreview({ commit, file });
            openDiffSection('log');
            if (file.hunks.length === 0 && onLoadCommitFileDiff) {
              const hunks = await onLoadCommitFileDiff(repo.id, commit.hash, file.path);
              setCommitDiffPreview((prev) =>
                prev && prev.commit.hash === commit.hash && prev.file.path === file.path
                  ? { ...prev, file: { ...prev.file, hunks } }
                  : prev
              );
            }
          }}
          onCheckoutBranch={(branchName, remoteBranch) =>
            onCheckoutBranch(repo.id, branchName, remoteBranch)
          }
          onCreateBranch={(name, fromHash) => onCreateBranch(repo.id, name, fromHash)}
          onDeleteBranch={(branchName, force) =>
            onDeleteBranch(repo.id, branchName, force)
          }
          onMergeBranch={(source) => onMergeBranch(repo.id, source)}
          onRebaseOntoBranch={(target) => onRebaseOntoBranch(repo.id, target)}
          onCherryPick={(commit) => onCherryPick(repo.id, commit)}
          onOpenInteractiveRebase={(baseCommit) => setRebaseTargetBase(baseCommit)}
          onResetBranch={(commit, mode) => onResetBranch(repo.id, commit, mode)}
          onRevertCommit={(commit) => onRevertCommit(repo.id, commit)}
          onCreateTag={(hash, tagName) => onCreateTag(repo.id, hash, tagName)}
          onEditCommitMessage={(commit, subject, body) =>
            onEditCommitMessage(repo.id, commit, subject, body)
          }
          onOpenPushModal={() => onOpenPushModal(repo.id)}
          onLoadCommitDetails={(commit) => onLoadCommitDetails?.(repo.id, commit.hash)}
          onOpenSourceFile={
            onOpenSourceFile
              ? (filePath, opts) => onOpenSourceFile(repo.id, filePath, opts)
              : undefined
          }
          onNotify={onNotify}
          persistKey={`${effectivePersistKey}::log`}
        />
      );
    }

    if (tab === 'shelf') {
      return (
        <div
          className={`flex-1 flex min-h-0 bg-[#1E1F22] ${
            isCompact
              ? 'flex-col divide-y divide-[#393B40]'
              : 'flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#393B40]'
          }`}
        >
          <div
            className={`bg-[#2B2D30] flex flex-col min-h-0 ${
              isCompact
                ? 'w-full max-h-[48%]'
                : 'w-full md:w-80 lg:w-96 max-h-[45%] md:max-h-none'
            }`}
          >
            <div className="px-3 py-2 border-b border-[#393B40] text-xs font-medium text-[#9DA0A8]">
              Shelf 搁置区
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-[#323438]">
              {repo.shelves.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#6F737A]">
                  暂无搁置补丁。可在 Commit 列表点击 Shelve。
                </div>
              ) : (
                repo.shelves.map((shelf) => (
                  <div
                    key={shelf.id}
                    onClick={() => setSelectedShelfId(shelf.id)}
                    onContextMenu={(e) => {
                      setSelectedShelfId(shelf.id);
                      openContextMenu(
                        e,
                        [
                          {
                            id: 'unshelve',
                            label: 'Unshelve 恢复到工作区（保留暂存状态）',
                            icon: <Package className="w-3.5 h-3.5 text-[#548AF7]" />,
                            onSelect: () => onUnshelve(repo.id, shelf.id),
                          },
                          {
                            id: 'delete-shelf',
                            label: '删除 Shelf 补丁',
                            icon: <Trash2 className="w-3.5 h-3.5 text-[#F75464]" />,
                            danger: true,
                            dividerBefore: true,
                            onSelect: () => onDeleteShelf(repo.id, shelf.id),
                          },
                        ],
                        shelf.title
                      );
                    }}
                    className={`p-3 flex items-center justify-between gap-2 cursor-pointer ${
                      selectedShelfId === shelf.id
                        ? 'bg-[#2E436E] text-white'
                        : 'hover:bg-[#2F3136]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate">{shelf.title}</div>
                      <div className="text-[11px] font-mono text-[#9DA0A8] mt-0.5">
                        {shelf.files.length} 个文件 · 基线 {shelf.baseCommit} ·{' '}
                        {shelf.timestamp}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUnshelve(repo.id, shelf.id);
                        }}
                        className="px-2 py-1 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] text-white cursor-pointer"
                      >
                        Unshelve
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteShelf(repo.id, shelf.id);
                        }}
                        className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            {(() => {
              const activeShelf =
                repo.shelves.find((s) => s.id === selectedShelfId) ?? repo.shelves[0];
              if (!activeShelf) {
                return (
                  <div className="text-xs text-[#6F737A]">
                    选择一个 Shelf 补丁以查看包含的文件清单
                  </div>
                );
              }
              return (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#DFE1E5]">
                    搁置补丁详情: {activeShelf.title}
                  </div>
                  <div className="border border-[#393B40] rounded divide-y divide-[#323438]">
                    {activeShelf.files.map((f) => {
                      const openShelfFileDiff = async () => {
                        const shelfCommit: CommitNode = {
                          hash: activeShelf.baseCommit,
                          shortHash: activeShelf.baseCommit,
                          parents: [],
                          author: 'Shelf Patch',
                          email: '',
                          timestamp: activeShelf.timestamp,
                          subject: activeShelf.title,
                          refs: [],
                          files: [],
                        };
                        setCommitDiffPreview({ commit: shelfCommit, file: f });
                        openDiffSection('shelf');
                        if (f.hunks.length === 0 && onLoadShelfFileDiff) {
                          const hunks = await onLoadShelfFileDiff(
                            repo.id,
                            activeShelf.id,
                            f.path
                          );
                          setCommitDiffPreview((prev) =>
                            prev &&
                            prev.commit.hash === shelfCommit.hash &&
                            prev.file.path === f.path
                              ? { ...prev, file: { ...prev.file, hunks } }
                              : prev
                          );
                        }
                      };
                      return (
                      <div
                        key={f.id}
                        onClick={() => void openShelfFileDiff()}
                        onContextMenu={(e) => {
                          openContextMenu(
                            e,
                            [
                              {
                                id: 'shelf-diff',
                                label: '预览补丁 Diff',
                                icon: <FileDiff className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                onSelect: () => void openShelfFileDiff(),
                              },
                              {
                                id: 'shelf-source',
                                label: '查看当前源文件 (DSH)',
                                icon: <FileCode2 className="w-3.5 h-3.5 text-[#548AF7]" />,
                                onSelect: () => onOpenSourceFile?.(repo.id, f.path),
                              },
                              {
                                id: 'shelf-copy',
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
                        className="px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-[#26282E] cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[#548AF7] truncate">{f.path}</span>
                          {f.staged && (
                            <span
                              title="Unshelve 时将自动恢复 git add 暂存状态"
                              className="px-1.5 py-0.5 rounded bg-[#57965C]/15 border border-[#57965C]/35 text-[10px] font-medium text-[#57965C] shrink-0"
                            >
                              Staged
                            </span>
                          )}
                          {f.partiallyStaged && (
                            <span
                              title="Unshelve 时将按原样恢复部分暂存与未暂存变更"
                              className="px-1.5 py-0.5 rounded bg-[#E0A545]/15 border border-[#E0A545]/35 text-[10px] font-medium text-[#E0A545] shrink-0"
                            >
                              部分暂存
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[11px] text-[#868A91]">
                            +{f.additions} -{f.deletions}
                          </span>
                          {onOpenSourceFile && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenSourceFile(repo.id, f.path);
                              }}
                              title="查看源文件"
                              className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer"
                            >
                              <FileCode2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      );
    }

    if (tab === 'stash') {
      return (
        <div
          className={`flex-1 flex min-h-0 bg-[#1E1F22] ${
            isCompact
              ? 'flex-col divide-y divide-[#393B40]'
              : 'flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#393B40]'
          }`}
        >
          <div
            className={`bg-[#2B2D30] flex flex-col min-h-0 ${
              isCompact
                ? 'w-full max-h-[52%]'
                : 'w-full md:w-80 lg:w-96 max-h-[48%] md:max-h-none'
            }`}
          >
            {/* Save Stash Bar */}
            <div className="p-2.5 border-b border-[#393B40] bg-[#26282E] space-y-2">
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={stashMessage}
                  onChange={(e) => setStashMessage(e.target.value)}
                  placeholder="Stash 说明消息 (可选)..."
                  className="flex-1 min-w-0 h-7 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
                />
                <button
                  type="button"
                  disabled={repo.changes.length === 0}
                  onClick={() => {
                    onSaveStash(repo.id, stashMessage.trim(), stashUntracked);
                    setStashMessage('');
                  }}
                  className="h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-40 text-[11px] font-medium text-white whitespace-nowrap cursor-pointer shrink-0"
                >
                  Stash Changes
                </button>
              </div>
              <label className="flex items-center gap-1.5 text-[11px] text-[#9DA0A8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={stashUntracked}
                  onChange={(e) => setStashUntracked(e.target.checked)}
                  className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                />
                <span>包含未追踪文件 (--include-untracked)</span>
              </label>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#323438]">
              {repo.stashes.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#6F737A]">
                  当前仓库没有 Git Stash 记录
                </div>
              ) : (
                repo.stashes.map((st) => (
                  <div
                    key={st.id}
                    onClick={() => {
                      setSelectedStashId(st.id);
                      if (st.files.length === 0) {
                        onLoadStashFiles?.(repo.id, st.index);
                      }
                    }}
                    onContextMenu={(e) => {
                      setSelectedStashId(st.id);
                      openContextMenu(
                        e,
                        [
                          {
                            id: 'stash-apply',
                            label: 'Apply (保留 Stash 记录)',
                            icon: <Archive className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                            onSelect: () => onApplyStash(repo.id, st.id, false),
                          },
                          {
                            id: 'stash-pop',
                            label: 'Pop (应用并弹出 Stash)',
                            icon: <Archive className="w-3.5 h-3.5 text-[#548AF7]" />,
                            onSelect: () => onApplyStash(repo.id, st.id, true),
                          },
                          {
                            id: 'stash-drop',
                            label: 'Drop (丢弃此 Stash)',
                            icon: <Trash2 className="w-3.5 h-3.5 text-[#F75464]" />,
                            danger: true,
                            dividerBefore: true,
                            onSelect: () => onDropStash(repo.id, st.id),
                          },
                        ],
                        `${st.ref}: ${st.message}`
                      );
                    }}
                    className={`p-3 flex items-center justify-between gap-2 cursor-pointer ${
                      selectedStashId === st.id
                        ? 'bg-[#2E436E] text-white'
                        : 'hover:bg-[#2F3136]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-[#E0A545]">
                          {st.ref}
                        </span>
                        <span className="text-xs font-medium truncate">
                          {st.message}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-[#9DA0A8] mt-0.5">
                        {st.branch} · {st.timestamp}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onApplyStash(repo.id, st.id, false);
                        }}
                        className="px-2 py-1 rounded bg-[#1E1F22] hover:bg-[#393B40] text-[11px] text-[#DFE1E5] cursor-pointer"
                      >
                        Apply
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onApplyStash(repo.id, st.id, true);
                        }}
                        className="px-2 py-1 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] text-white cursor-pointer"
                      >
                        Pop
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDropStash(repo.id, st.id);
                        }}
                        className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            {(() => {
              const activeStash =
                repo.stashes.find((s) => s.id === selectedStashId) ?? repo.stashes[0];
              if (!activeStash) {
                return (
                  <div className="text-xs text-[#6F737A]">
                    选择一个 Stash 条目以预览储藏的变更文件
                  </div>
                );
              }
              return (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#DFE1E5]">
                    {activeStash.ref}: {activeStash.message}
                  </div>
                  <div className="border border-[#393B40] rounded divide-y divide-[#323438]">
                    {activeStash.files.length === 0 ? (
                      <div className="px-3 py-4 text-xs text-[#6F737A] text-center">
                        正在加载储藏文件列表或该 Stash 无文件变更...
                      </div>
                    ) : (
                      activeStash.files.map((f) => {
                        const openStashFileDiff = async () => {
                          const stashCommit: CommitNode = {
                            hash: activeStash.ref,
                            shortHash: activeStash.ref,
                            parents: [],
                            author: 'Git Stash',
                            email: '',
                            timestamp: activeStash.timestamp,
                            subject: activeStash.message,
                            refs: [],
                            files: [],
                          };
                          setCommitDiffPreview({ commit: stashCommit, file: f });
                          openDiffSection('stash');
                          if (f.hunks.length === 0 && onLoadStashFileDiff) {
                            const hunks = await onLoadStashFileDiff(
                              repo.id,
                              activeStash.index,
                              f.path
                            );
                            setCommitDiffPreview((prev) =>
                              prev &&
                              prev.commit.hash === stashCommit.hash &&
                              prev.file.path === f.path
                                ? { ...prev, file: { ...prev.file, hunks } }
                                : prev
                            );
                          }
                        };
                        return (
                        <div
                          key={f.path}
                          onClick={() => void openStashFileDiff()}
                          onContextMenu={(e) => {
                            openContextMenu(
                              e,
                              [
                                {
                                  id: 'stash-file-diff',
                                  label: '预览储藏 Diff',
                                  icon: <FileDiff className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                  onSelect: () => void openStashFileDiff(),
                                },
                                {
                                  id: 'stash-file-source',
                                  label: '查看当前源文件 (DSH)',
                                  icon: <FileCode2 className="w-3.5 h-3.5 text-[#548AF7]" />,
                                  onSelect: () => onOpenSourceFile?.(repo.id, f.path),
                                },
                                {
                                  id: 'stash-file-copy',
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
                          className="px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-[#26282E] cursor-pointer"
                        >
                          <span className="font-mono text-[#548AF7] truncate">{f.path}</span>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-[11px] text-[#868A91]">
                              +{f.additions} -{f.deletions}
                            </span>
                            {onOpenSourceFile && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenSourceFile(repo.id, f.path);
                                }}
                                title="查看源文件"
                                className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer"
                              >
                                <FileCode2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 overflow-y-auto bg-[#1E1F22] p-3 font-mono text-[12px] space-y-2.5">
        {repoConsoleLogs.length === 0 ? (
          <div className="text-[#6F737A] text-xs">暂无 Git CLI 执行日志</div>
        ) : (
          repoConsoleLogs.map((entry) => (
            <div
              key={entry.id}
              className="border border-[#323438] rounded bg-[#26282E] p-2.5 space-y-1"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="text-[#548AF7] break-all">
                  [{entry.timestamp}] {entry.cwd}&gt; {entry.command}
                </span>
                <span
                  className={`tabular-nums shrink-0 ${
                    entry.exitCode === 0 ? 'text-[#57965C]' : 'text-[#F75464]'
                  }`}
                >
                  exit {entry.exitCode} · {entry.durationMs}ms
                </span>
              </div>
              {entry.output && (
                <pre className="text-[11px] text-[#9DA0A8] whitespace-pre-wrap break-words">
                  {entry.output}
                </pre>
              )}
            </div>
          ))
        )}
      </div>
    );
  };

  return (
    <div ref={containerRef} className="flex-1 flex flex-col min-h-0 bg-[#1E1F22]">
      {/* Active Conflict / Merge / Rebase Banner if present */}
      {inProgressState && (
        <div className="px-4 py-2 bg-[#48272B]/70 border-b border-[#F75464]/40 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#DFE1E5]">
            <AlertTriangle className="w-4 h-4 text-[#F75464] shrink-0" />
            <span>
              {unresolvedConflicts.length > 0
                ? `${inProgressLabel}进行中：检测到 ${unresolvedConflicts.length} 个未解决合并冲突，请在 Diff 区域使用三方合并器处理。`
                : `${inProgressLabel}状态就绪：所有冲突已解决，可继续完成或中止操作。`}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {unresolvedConflicts.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setCommitDiffPreview(null);
                  setSelectedWorkingFileId(unresolvedConflicts[0].id);
                  openDiffSection('commit');
                }}
                className="h-7 px-3 rounded bg-[#F75464] hover:bg-[#ff6978] text-xs font-medium text-white cursor-pointer"
              >
                定位冲突文件
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onCompleteMergeOrRebase(repo.id)}
                className="h-7 px-3 rounded bg-[#57965C] hover:bg-[#66ad6c] text-xs font-medium text-white flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>完成并继续</span>
              </button>
            )}
            {onAbortMergeOrRebase && (
              <button
                type="button"
                onClick={() => onAbortMergeOrRebase(repo.id)}
                className="h-7 px-2.5 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#F75464]/40 text-xs text-[#F75464] flex items-center gap-1 cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>中止 (Abort)</span>
              </button>
            )}
          </div>
        </div>
      )}

      {isCompact ? (
        /* Compact DSH Right-Sidebar Layout: Full-width / Full-height switched sections */
        <div className="flex-1 flex flex-col min-h-0">
          <div className="px-2 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center gap-1 shrink-0">
            {(
              [
                {
                  id: 'commit',
                  label: `变更与提交 (${stagedCount}/${repo.changes.length})`,
                  icon: GitCommitHorizontal,
                },
                { id: 'diff', label: 'Diff 对比', icon: FileDiff },
                { id: 'log', label: `Log (${repo.commits.length})`, icon: Layers },
                { id: 'shelf', label: `Shelf (${repo.shelves.length})`, icon: Package },
                { id: 'stash', label: `Stash (${repo.stashes.length})`, icon: Archive },
                { id: 'console', label: `Console (${repoConsoleLogs.length})`, icon: Terminal },
              ] as const
            ).map((sec) => {
              const Icon = sec.icon;
              const active = compactSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setCompactSection(sec.id);
                    if (sec.id === 'stash') {
                      const targetStash =
                        repo.stashes.find((s) => s.id === selectedStashId) ?? repo.stashes[0];
                      if (targetStash && targetStash.files.length === 0) {
                        onLoadStashFiles?.(repo.id, targetStash.index);
                      }
                    }
                  }}
                  className={`h-7 px-2.5 rounded text-[11px] font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#3574F0] text-white'
                      : 'bg-[#1E1F22] hover:bg-[#2F3136] border border-[#393B40] text-[#9DA0A8] hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            {compactSection === 'commit' && renderCommitPanel()}
            {compactSection === 'diff' && renderDiffPanel()}
            {(compactSection === 'log' ||
              compactSection === 'shelf' ||
              compactSection === 'stash' ||
              compactSection === 'console') &&
              renderToolTabContent(compactSection)}
          </div>
        </div>
      ) : (
        /* Wide Desktop IDE Split: Left Commit Panel + Right Diff & Bottom Git Tool Window */
        <div className="flex-1 flex flex-row min-h-0 divide-x divide-[#393B40]">
          {commitSidebarOpen && renderCommitPanel()}

          <div className="flex-1 flex flex-col min-w-0 min-h-0 divide-y divide-[#393B40]">
            {/* Upper Diff / Conflict Resolver */}
            <div className="h-[42%] min-h-[180px] flex flex-col">
              {renderDiffPanel()}
            </div>

            {/* Lower Git Tool Window */}
            <div className="flex-1 flex flex-col min-h-0 bg-[#2B2D30]">
              {/* Git Tool Window Tabs */}
              <div className="px-3 h-9 border-b border-[#393B40] bg-[#2B2D30] flex items-center justify-between gap-2 shrink-0 overflow-x-auto">
                <div className="flex items-center gap-1 shrink-0">
                  {!commitSidebarOpen && (
                    <button
                      type="button"
                      onClick={() => setCommitSidebarOpen(true)}
                      title="展开 Commit 面板"
                      className="h-7 px-2 mr-1 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] text-[11px] text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <PanelLeft className="w-3.5 h-3.5" />
                      <span>Commit ({stagedCount}/{repo.changes.length})</span>
                    </button>
                  )}
                  {(
                    [
                      { id: 'log', label: 'Log', icon: Layers },
                      {
                        id: 'shelf',
                        label: `Shelf (${repo.shelves.length})`,
                        icon: Package,
                      },
                      {
                        id: 'stash',
                        label: `Stash (${repo.stashes.length})`,
                        icon: Archive,
                      },
                      {
                        id: 'console',
                        label: `Console (${repoConsoleLogs.length})`,
                        icon: Terminal,
                      },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = bottomTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setBottomTab(tab.id);
                          if (tab.id === 'stash') {
                            const targetStash =
                              repo.stashes.find((s) => s.id === selectedStashId) ??
                              repo.stashes[0];
                            if (targetStash && targetStash.files.length === 0) {
                              onLoadStashFiles?.(repo.id, targetStash.index);
                            }
                          }
                        }}
                        className={`h-8 px-2.5 sm:px-3 text-xs font-medium flex items-center gap-1.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'border-[#3574F0] text-white'
                            : 'border-transparent text-[#868A91] hover:text-[#DFE1E5]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="text-[11px] font-mono text-[#6F737A] truncate max-w-[360px] hidden md:block">
                  {repo.remoteUrl}
                </div>
              </div>

              {renderToolTabContent(bottomTab)}
            </div>
          </div>
        </div>
      )}



      {/* Interactive Rebase Visual Editor */}
      <InteractiveRebaseModal
        isOpen={!!rebaseTargetBase}
        repoName={repo.name}
        baseCommit={rebaseTargetBase}
        commitsToRebase={commitsAboveRebaseBase}
        onClose={() => setRebaseTargetBase(null)}
        onExecuteRebase={(items) => {
          if (rebaseTargetBase) {
            onExecuteInteractiveRebase(repo.id, rebaseTargetBase.hash, items);
          }
          setRebaseTargetBase(null);
        }}
      />
    </div>
  );
};
