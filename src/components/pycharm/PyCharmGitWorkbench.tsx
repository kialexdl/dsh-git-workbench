import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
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
  Search,
  Square,
  Terminal,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import {
  CommitFileEntry,
  CommitNode,
  CommitSelectionPayload,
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
  onToggleHunkStage?: (repoId: string, fileId: string, hunkId: string) => void;
  onRollbackFile: (repoId: string, fileId: string) => void;
  onRollbackHunk: (repoId: string, fileId: string, hunkId: string) => void;
  onCreateChangelist: (repoId: string, name: string) => void;
  onMoveToChangelist: (repoId: string, fileId: string, changelistId: string) => void;
  onCommit: (
    repoId: string,
    message: string,
    amend: boolean,
    pushAfter: boolean,
    filePaths?: string[],
    selection?: CommitSelectionPayload
  ) => Promise<boolean> | boolean | void;
  onShelveChangelist: (
    repoId: string,
    changelistId: string,
    title: string,
    filePaths?: string[]
  ) => void;
  onUnshelve: (repoId: string, shelfId: string, keep?: boolean) => void;
  onDeleteShelf: (repoId: string, shelfId: string) => void;
  onSaveStash: (
    repoId: string,
    message: string,
    includeUntracked: boolean,
    filePaths?: string[]
  ) => void;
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

  const normalizeBottomTab = (raw: unknown): BottomTab => {
    if (raw === 'log' || raw === 'stash' || raw === 'console') return raw;
    if (raw === 'shelf') return 'stash';
    return 'log';
  };
  const normalizeCompactSection = (raw: unknown): CompactSection => {
    if (raw === 'commit' || raw === 'diff' || raw === 'log' || raw === 'stash' || raw === 'console') {
      return raw;
    }
    if (raw === 'shelf') return 'stash';
    return 'commit';
  };

  const isCompact = containerWidth > 0 && containerWidth < 960;
  const [compactSection, setCompactSection] = useState<CompactSection>(() =>
    normalizeCompactSection(savedUi?.compactSection)
  );
  const [compactDiffReturnSection, setCompactDiffReturnSection] = useState<CompactSection>(() =>
    normalizeCompactSection(savedUi?.compactDiffReturnSection)
  );

  const [bottomTab, setBottomTab] = useState<BottomTab>(() =>
    normalizeBottomTab(savedUi?.bottomTab)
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
  const [commitSearchQuery, setCommitSearchQuery] = useState<string>(
    () => savedUi?.commitSearchQuery ?? ''
  );
  const [commitFilterOpen, setCommitFilterOpen] = useState<boolean>(() =>
    Boolean(savedUi?.commitSearchQuery)
  );
  const [commitComposerFocused, setCommitComposerFocused] = useState(false);
  const [commitSidebarWidth, setCommitSidebarWidth] = useState<number>(
    () => savedUi?.commitSidebarWidth ?? 300
  );
  const [diffPanePercent, setDiffPanePercent] = useState<number>(
    () => savedUi?.diffPanePercent ?? 44
  );
  const rightColumnRef = useRef<HTMLDivElement>(null);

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

  const handleStartSidebarResize = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = commitSidebarWidth;
    const onMove = (ev: MouseEvent) => {
      const next = Math.max(220, Math.min(520, startWidth + (ev.clientX - startX)));
      setCommitSidebarWidth(next);
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      document.body.style.cursor = '';
    };
    document.body.style.cursor = 'col-resize';
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleStartDiffResize = (e: React.MouseEvent) => {
    e.preventDefault();
    const colEl = rightColumnRef.current;
    if (!colEl) return;
    const rect = colEl.getBoundingClientRect();
    if (rect.height <= 0) return;
    const onMove = (ev: MouseEvent) => {
      const pct = ((ev.clientY - rect.top) / rect.height) * 100;
      setDiffPanePercent(Math.max(22, Math.min(74, Math.round(pct))));
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      document.body.style.cursor = '';
    };
    document.body.style.cursor = 'row-resize';
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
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
  const [stashPopover, setStashPopover] = useState<{
    open: boolean;
    advOpen: boolean;
    asPatch: boolean;
    targetPaths: string[] | null;
    targetLabel: string | null;
  }>({
    open: false,
    advOpen: false,
    asPatch: false,
    targetPaths: null,
    targetLabel: null,
  });

  // Unified Stash Box state
  const [stashMessage, setStashMessage] = useState<string>(
    () => savedUi?.stashMessage ?? ''
  );
  const [stashUntracked, setStashUntracked] = useState<boolean>(
    () => savedUi?.stashUntracked ?? true
  );
  const [stashBoxAsPatch, setStashBoxAsPatch] = useState<boolean>(false);
  const [selectedStashKey, setSelectedStashKey] = useState<string | null>(() => {
    if (savedUi?.selectedStashKey) return savedUi.selectedStashKey;
    if (repo.stashes[0]) return `stash:${repo.stashes[0].id}`;
    if (repo.shelves[0]) return `shelf:${repo.shelves[0].id}`;
    return null;
  });

  // Log selection & Interactive Rebase Modal
  const [selectedCommitHash, setSelectedCommitHash] = useState<string | null>(
    () => savedUi?.selectedCommitHash ?? repo.commits[0]?.hash ?? null
  );
  const [rebaseTargetBase, setRebaseTargetBase] = useState<CommitNode | null>(null);

  // Plan 2: Pure checkbox selection state (files + per-file excluded hunk IDs)
  const [checkedPaths, setCheckedPaths] = useState<Set<string>>(
    () => new Set(savedUi?.checkedPaths ?? [])
  );
  const [excludedHunksByPath, setExcludedHunksByPath] = useState<Record<string, string[]>>(
    () => savedUi?.excludedHunksByPath ?? {}
  );
  const [confirmRollbackFileId, setConfirmRollbackFileId] = useState<string | null>(null);

  const prevRepoIdRef = useRef(repo.id);
  useEffect(() => {
    if (prevRepoIdRef.current !== repo.id) {
      prevRepoIdRef.current = repo.id;
      setCheckedPaths(new Set());
      setExcludedHunksByPath({});
      setConfirmRollbackFileId(null);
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
      commitSearchQuery,
      commitSidebarWidth,
      diffPanePercent,
      selectedWorkingFileId,
      commitDiffPreview,
      commitMessage,
      amendMode,
      checkedPaths: Array.from(checkedPaths),
      excludedHunksByPath,
      stashMessage,
      stashUntracked,
      selectedShelfId: null,
      selectedStashId: null,
      selectedStashKey,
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
    commitSearchQuery,
    commitSidebarWidth,
    diffPanePercent,
    selectedWorkingFileId,
    commitDiffPreview,
    commitMessage,
    amendMode,
    checkedPaths,
    excludedHunksByPath,
    stashMessage,
    stashUntracked,
    selectedStashKey,
    selectedCommitHash,
  ]);

  // Prune stale checked paths & excluded hunk IDs when working tree changes update
  useEffect(() => {
    const fileMap = new Map(repo.changes.map((c) => [c.path, c]));
    setCheckedPaths((prev) => {
      let changed = false;
      const next = new Set<string>();
      for (const p of prev) {
        if (fileMap.has(p)) {
          next.add(p);
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    setExcludedHunksByPath((prev) => {
      let changed = false;
      const next: Record<string, string[]> = {};
      for (const [p, ids] of Object.entries(prev)) {
        const file = fileMap.get(p);
        if (!file || file.hunks.length <= 1) {
          changed = true;
          continue;
        }
        const validIds = new Set(file.hunks.map((h) => h.id));
        const kept = ids.filter((id) => validIds.has(id));
        if (kept.length !== ids.length) changed = true;
        if (kept.length > 0 && kept.length < file.hunks.length) {
          next[p] = kept;
        } else if (kept.length !== 0) {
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

  const getFileCheckState = (file: GitFileChange): 'none' | 'partial' | 'all' => {
    if (!checkedPaths.has(file.path)) return 'none';
    if (file.hunks.length <= 1) return 'all';
    const excluded = new Set(excludedHunksByPath[file.path] ?? []);
    const includedCount = file.hunks.filter((h) => !excluded.has(h.id)).length;
    if (includedCount <= 0) return 'none';
    if (includedCount >= file.hunks.length) return 'all';
    return 'partial';
  };

  const getFileIncludedHunkCount = (file: GitFileChange): number => {
    if (!checkedPaths.has(file.path)) return 0;
    if (file.hunks.length === 0) return 0;
    const excluded = new Set(excludedHunksByPath[file.path] ?? []);
    return file.hunks.filter((h) => !excluded.has(h.id)).length;
  };

  const getGroupCheckState = (files: GitFileChange[]): 'none' | 'partial' | 'all' => {
    if (files.length === 0) return 'none';
    let allCount = 0;
    let anySelected = false;
    for (const f of files) {
      const st = getFileCheckState(f);
      if (st === 'all') {
        allCount++;
        anySelected = true;
      } else if (st === 'partial') {
        anySelected = true;
      }
    }
    if (allCount === files.length) return 'all';
    if (anySelected) return 'partial';
    return 'none';
  };

  const selectionSummary = useMemo(() => {
    let filesCount = 0;
    let hunksCount = 0;
    let hasPartial = false;
    const selectedFiles: GitFileChange[] = [];
    for (const f of repo.changes ?? []) {
      const st = getFileCheckState(f);
      if (st === 'none') continue;
      filesCount++;
      selectedFiles.push(f);
      if (st === 'partial') hasPartial = true;
      hunksCount += (f.hunks?.length ?? 0) > 0 ? getFileIncludedHunkCount(f) : 1;
    }
    return { filesCount, hunksCount, hasPartial, selectedFiles };
  }, [repo.changes, checkedPaths, excludedHunksByPath]);

  const safeStashes = Array.isArray(repo.stashes) ? repo.stashes : [];
  const safeShelves = Array.isArray(repo.shelves) ? repo.shelves : [];
  const totalStashCount = safeStashes.length + safeShelves.length;

  const unifiedStashItems = useMemo(
    () => [
      ...safeStashes.map((stash) => ({
        key: `stash:${stash.id}`,
        kind: 'stash' as const,
        stash,
      })),
      ...safeShelves.map((shelf) => ({
        key: `shelf:${shelf.id}`,
        kind: 'shelf' as const,
        shelf,
      })),
    ],
    [safeStashes, safeShelves]
  );

  const activeUnifiedStash = useMemo(
    () =>
      unifiedStashItems.find((item) => item.key === selectedStashKey) ??
      unifiedStashItems[0] ??
      null,
    [unifiedStashItems, selectedStashKey]
  );

  const isViewingStashTab = isCompact ? compactSection === 'stash' : bottomTab === 'stash';
  const attemptedStashLoadsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    attemptedStashLoadsRef.current.clear();
  }, [repo.id, safeStashes.length]);

  useEffect(() => {
    if (
      isViewingStashTab &&
      activeUnifiedStash?.kind === 'stash' &&
      (activeUnifiedStash.stash.files?.length ?? 0) === 0
    ) {
      const loadKey = `${repo.id}::${activeUnifiedStash.stash.id}::${activeUnifiedStash.stash.index}`;
      if (attemptedStashLoadsRef.current.has(loadKey)) return;
      attemptedStashLoadsRef.current.add(loadKey);
      onLoadStashFiles?.(repo.id, activeUnifiedStash.stash.index);
    }
  }, [isViewingStashTab, activeUnifiedStash, repo.id]);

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

  const toggleCheckFile = (file: GitFileChange) => {
    const currentState = getFileCheckState(file);
    if (currentState === 'all') {
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.delete(file.path);
        return next;
      });
    } else {
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.add(file.path);
        return next;
      });
    }
    setExcludedHunksByPath((prev) => {
      if (!(file.path in prev)) return prev;
      const next = { ...prev };
      delete next[file.path];
      return next;
    });
  };

  const toggleCheckGroup = (files: GitFileChange[], checked: boolean) => {
    const paths = files.map((f) => f.path);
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
    setExcludedHunksByPath((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const p of paths) {
        if (p in next) {
          delete next[p];
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  };

  const toggleHunkCheck = (file: GitFileChange, hunkId: string) => {
    if (file.hunks.length <= 1) {
      toggleCheckFile(file);
      return;
    }

    if (!checkedPaths.has(file.path)) {
      const others = file.hunks.filter((h) => h.id !== hunkId).map((h) => h.id);
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.add(file.path);
        return next;
      });
      setExcludedHunksByPath((prev) => {
        const next = { ...prev };
        if (others.length > 0) next[file.path] = others;
        else delete next[file.path];
        return next;
      });
      return;
    }

    const currentExcluded = new Set(excludedHunksByPath[file.path] ?? []);
    if (currentExcluded.has(hunkId)) {
      currentExcluded.delete(hunkId);
    } else {
      currentExcluded.add(hunkId);
    }

    const remainingIncluded = file.hunks.filter((h) => !currentExcluded.has(h.id)).length;
    if (remainingIncluded <= 0) {
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.delete(file.path);
        return next;
      });
      setExcludedHunksByPath((prev) => {
        if (!(file.path in prev)) return prev;
        const next = { ...prev };
        delete next[file.path];
        return next;
      });
    } else if (currentExcluded.size === 0) {
      setExcludedHunksByPath((prev) => {
        if (!(file.path in prev)) return prev;
        const next = { ...prev };
        delete next[file.path];
        return next;
      });
    } else {
      setExcludedHunksByPath((prev) => ({
        ...prev,
        [file.path]: Array.from(currentExcluded),
      }));
    }
  };

  const handleSubmitUnifiedStash = (opts: {
    message: string;
    includeUntracked: boolean;
    asPatch: boolean;
    explicitPaths?: string[] | null;
  }) => {
    if (repo.changes.length === 0) return;
    const targetPaths =
      opts.explicitPaths && opts.explicitPaths.length > 0
        ? opts.explicitPaths
        : selectionSummary.filesCount > 0
        ? selectionSummary.selectedFiles.map((f) => f.path)
        : undefined;

    if (opts.asPatch) {
      onShelveChangelist(
        repo.id,
        targetPaths ? '__CHECKED__' : '__ALL__',
        opts.message.trim() || `WIP (${repo.currentBranch})`,
        targetPaths ?? repo.changes.map((c) => c.path)
      );
    } else {
      onSaveStash(repo.id, opts.message.trim(), opts.includeUntracked, targetPaths);
    }

    setStashMessage('');
    setStashPopover({
      open: false,
      advOpen: false,
      asPatch: false,
      targetPaths: null,
      targetLabel: null,
    });
    if (isCompact) {
      setCompactSection('stash');
    } else {
      setBottomTab('stash');
    }
  };

  const handleTriggerCommit = async (pushAfter: boolean) => {
    const msg = commitMessage.trim();
    if (!msg && !amendMode) return;
    if (repo.changes.length === 0 && !amendMode) return;

    let selection: CommitSelectionPayload | undefined;
    if (selectionSummary.filesCount > 0) {
      const fullFilePaths: string[] = [];
      const partialFiles: CommitSelectionPayload['partialFiles'] = [];
      for (const f of selectionSummary.selectedFiles) {
        const st = getFileCheckState(f);
        if (st === 'all' || f.hunks.length <= 1) {
          fullFilePaths.push(f.path);
        } else {
          const excluded = new Set(excludedHunksByPath[f.path] ?? []);
          const hunksToStage = f.hunks.filter((h) => !excluded.has(h.id) && !h.staged);
          const hunksToUnstage = f.hunks.filter((h) => excluded.has(h.id) && h.staged);
          partialFiles.push({
            filePath: f.path,
            hunksToStage,
            hunksToUnstage,
          });
        }
      }
      selection = { fullFilePaths, partialFiles };
    } else if (!amendMode && repo.changes.length > 0) {
      selection = {
        fullFilePaths: repo.changes.map((c) => c.path),
        partialFiles: [],
      };
    }

    const ok = await onCommit(
      repo.id,
      msg || repo.commits[0]?.subject || 'chore: amend commit',
      amendMode,
      pushAfter,
      undefined,
      selection
    );
    if (ok !== false) {
      setCheckedPaths(new Set());
      setExcludedHunksByPath({});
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

  const filteredChanges = useMemo(() => {
    const q = commitSearchQuery.trim().toLowerCase();
    if (!q) return repo.changes;
    return repo.changes.filter((c) => c.path.toLowerCase().includes(q));
  }, [repo.changes, commitSearchQuery]);

  const handleExpandAllDirs = () => {
    setCollapsedDirs({});
    const nextCl: Record<string, boolean> = {};
    for (const cl of repo.changelists) nextCl[cl.id] = true;
    setExpandedChangelists(nextCl);
  };

  const handleCollapseAllDirs = () => {
    const next: Record<string, boolean> = {};
    const collectDirs = (clId: string, nodes: FileTreeDirNode[]) => {
      for (const n of nodes) {
        next[`${clId}::${n.path}`] = true;
        collectDirs(clId, n.dirs);
      }
    };
    for (const cl of repo.changelists) {
      const filesInCl = filteredChanges.filter((f) => f.changelistId === cl.id);
      const { dirs } = buildCompactDirectoryTree(filesInCl);
      collectDirs(cl.id, dirs);
    }
    setCollapsedDirs(next);
  };

  const handleWorkingListKeyDown = (e: React.KeyboardEvent) => {
    if (filteredChanges.length === 0) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = filteredChanges.findIndex((f) => f.id === activeWorkingFile?.id);
      const nextIdx =
        e.key === 'ArrowDown'
          ? (idx + 1 + filteredChanges.length) % filteredChanges.length
          : (idx - 1 + filteredChanges.length) % filteredChanges.length;
      const target = filteredChanges[nextIdx];
      if (target) {
        setCommitDiffPreview(null);
        setSelectedWorkingFileId(target.id);
      }
    } else if (e.key === 'Enter' && isCompact && activeWorkingFile) {
      e.preventDefault();
      setCommitDiffPreview(null);
      openDiffSection('commit');
    }
  };

  const renderCommitPanel = () => (
    <aside
      style={!isCompact ? { width: commitSidebarWidth } : undefined}
      className={
        isCompact
          ? 'flex-1 w-full bg-[#2B2D30] flex flex-col min-h-0'
          : 'bg-[#2B2D30] flex flex-col min-h-0 shrink-0'
      }
    >
          {/* Commit Window Title Bar */}
          <div className="px-2.5 py-1.5 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between gap-1.5 shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <GitCommitHorizontal className="w-3.5 h-3.5 text-[#548AF7] shrink-0" />
              <span className="text-xs font-semibold text-[#DFE1E5] shrink-0">变更</span>
              <span className="text-[11px] font-mono tabular-nums text-[#868A91] truncate">
                {selectionSummary.filesCount > 0
                  ? `已选 ${selectionSummary.filesCount}/${repo.changes.length}`
                  : `${repo.changes.length} 处修改`}
              </span>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                disabled={repo.changes.length === 0}
                onClick={() =>
                  setStashPopover((prev) =>
                    prev.open && !prev.targetPaths
                      ? { ...prev, open: false }
                      : {
                          open: true,
                          advOpen: false,
                          asPatch: false,
                          targetPaths: null,
                          targetLabel: null,
                        }
                  )
                }
                title={
                  selectionSummary.filesCount > 0
                    ? `将已勾选的 ${selectionSummary.filesCount} 个文件保存到储藏箱`
                    : '将当前工作区全部改动保存到储藏箱'
                }
                className={`h-6 px-1.5 rounded disabled:opacity-40 text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors ${
                  stashPopover.open
                    ? 'bg-[#2E436E] text-white'
                    : 'hover:bg-[#323438] text-[#9DA0A8] hover:text-white'
                }`}
              >
                <Archive className="w-3 h-3 text-[#E0A545]" />
                <span>
                  {selectionSummary.filesCount > 0
                    ? `储藏已选 (${selectionSummary.filesCount})`
                    : '储藏全部'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCommitFilterOpen((v) => {
                    if (v) setCommitSearchQuery('');
                    return !v;
                  });
                }}
                title="按文件名过滤变更"
                className={`p-1 rounded cursor-pointer transition-colors ${
                  commitFilterOpen || commitSearchQuery
                    ? 'bg-[#2E436E] text-white'
                    : 'hover:bg-[#323438] text-[#9DA0A8] hover:text-white'
                }`}
              >
                <Search className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleGroupByDirectory}
                title={
                  groupByDirectory
                    ? '当前：按目录分组显示（点击切换为平铺列表）'
                    : '当前：平铺列表显示（点击按目录分组显示）'
                }
                className={`p-1 rounded cursor-pointer transition-colors ${
                  groupByDirectory
                    ? 'bg-[#2E436E] text-white'
                    : 'hover:bg-[#323438] text-[#9DA0A8] hover:text-white'
                }`}
              >
                <FolderTree className="w-3.5 h-3.5" />
              </button>
              {groupByDirectory && (
                <>
                  <button
                    type="button"
                    onClick={handleExpandAllDirs}
                    title="展开全部目录"
                    className="p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors"
                  >
                    <ChevronsUpDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCollapseAllDirs}
                    title="折叠全部目录"
                    className="p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors"
                  >
                    <ChevronsDownUp className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setNewChangelistInput({ open: true, name: '' })}
                title="新建 Changelist"
                className="p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors"
              >
                <FolderPlus className="w-3.5 h-3.5" />
              </button>
              {!isCompact && (
                <button
                  type="button"
                  onClick={() => setCommitSidebarOpen(false)}
                  title="收起 Commit 面板"
                  className="p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors"
                >
                  <PanelLeft className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {commitFilterOpen && (
            <div className="px-2.5 py-1.5 border-b border-[#393B40] bg-[#1E1F22] flex items-center gap-1.5 shrink-0">
              <Search className="w-3 h-3 text-[#868A91] shrink-0" />
              <input
                type="text"
                value={commitSearchQuery}
                onChange={(e) => setCommitSearchQuery(e.target.value)}
                placeholder="过滤变更文件路径..."
                autoFocus
                className="flex-1 bg-transparent text-[11px] text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
              />
              {commitSearchQuery && (
                <button
                  type="button"
                  onClick={() => setCommitSearchQuery('')}
                  className="p-0.5 text-[#868A91] hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          {stashPopover.open && (
            <div className="p-2.5 border-b border-[#393B40] bg-[#1E1F22] space-y-2 shrink-0">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#DFE1E5] font-medium truncate">
                  储藏到储藏箱 ·{' '}
                  <span className="text-[#E0A545] font-mono">
                    {stashPopover.targetPaths && stashPopover.targetPaths.length > 0
                      ? stashPopover.targetLabel || `${stashPopover.targetPaths.length} 个文件`
                      : selectionSummary.filesCount > 0
                      ? `已勾选 ${selectionSummary.filesCount} 个文件`
                      : `全部 ${repo.changes.length} 个变更`}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setStashPopover((p) => ({ ...p, open: false }))}
                  className="p-0.5 text-[#868A91] hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              <input
                type="text"
                value={stashMessage}
                onChange={(e) => setStashMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSubmitUnifiedStash({
                      message: stashMessage,
                      includeUntracked: stashUntracked,
                      asPatch: stashPopover.asPatch,
                      explicitPaths: stashPopover.targetPaths,
                    });
                  } else if (e.key === 'Escape') {
                    setStashPopover((p) => ({ ...p, open: false }));
                  }
                }}
                placeholder="输入储藏说明（可选，默认 WIP）..."
                autoFocus
                className="w-full h-7 px-2 rounded bg-[#2B2D30] border border-[#3574F0] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
              />
              <div>
                <button
                  type="button"
                  onClick={() => setStashPopover((p) => ({ ...p, advOpen: !p.advOpen }))}
                  className="text-[11px] text-[#868A91] hover:text-[#DFE1E5] flex items-center gap-1 cursor-pointer select-none"
                >
                  {stashPopover.advOpen ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                  <span>
                    高级存储选项（{stashPopover.asPatch ? '本地离线补丁' : '默认原生 Git Stash'}）
                  </span>
                </button>
                {stashPopover.advOpen && (
                  <div className="mt-1.5 pl-4 space-y-1.5 text-[11px] text-[#9DA0A8]">
                    {!stashPopover.asPatch && (
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={stashUntracked}
                          onChange={(e) => setStashUntracked(e.target.checked)}
                          className="rounded border-[#4E5157] bg-[#2B2D30] accent-[#3574F0]"
                        />
                        <span>包含未追踪文件 (-u)</span>
                      </label>
                    )}
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={stashPopover.asPatch}
                        onChange={(e) =>
                          setStashPopover((p) => ({ ...p, asPatch: e.target.checked }))
                        }
                        className="rounded border-[#4E5157] bg-[#2B2D30] accent-[#3574F0]"
                      />
                      <span>存为本地离线补丁（不写入 git stash 栈）</span>
                    </label>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => setStashPopover((p) => ({ ...p, open: false }))}
                  className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSubmitUnifiedStash({
                      message: stashMessage,
                      includeUntracked: stashUntracked,
                      asPatch: stashPopover.asPatch,
                      explicitPaths: stashPopover.targetPaths,
                    })
                  }
                  className="h-6 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] font-medium text-white cursor-pointer"
                >
                  确认储藏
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

          {/* Changelists Tree (supports Up/Down keyboard navigation) */}
          <div
            tabIndex={0}
            onKeyDown={handleWorkingListKeyDown}
            className="flex-1 overflow-y-auto py-1.5 space-y-1 focus:outline-none"
          >
            {repo.changelists.map((cl) => {
              const filesInCl = filteredChanges.filter((f) => f.changelistId === cl.id);
              const isExpanded = expandedChangelists[cl.id] ?? true;
              const clCheckState = getGroupCheckState(filesInCl);
              const allChecked = clCheckState === 'all';
              const someChecked = clCheckState === 'partial';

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
                          onSelect: () => toggleCheckGroup(filesInCl, !allChecked),
                        },
                        {
                          id: 'stash-cl',
                          label: '储藏本列表到储藏箱...',
                          icon: <Archive className="w-3.5 h-3.5 text-[#E0A545]" />,
                          disabled: filesInCl.length === 0,
                          dividerBefore: true,
                          onSelect: () => {
                            setStashMessage(cl.comment || `${cl.name}`);
                            setStashPopover({
                              open: true,
                              advOpen: false,
                              asPatch: false,
                              targetPaths: filesInCl.map((f) => f.path),
                              targetLabel: `${cl.name} (${filesInCl.length} 个文件)`,
                            });
                          },
                        },
                        {
                          id: 'stage-cl',
                          label: `Git Add 暂存本组 (${unstagedInCl.length})`,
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
                        onChange={() => toggleCheckGroup(filesInCl, !allChecked)}
                        title={allChecked ? '取消全选' : '勾选此列表纳入本次提交'}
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
                  </div>

                  {isExpanded && (() => {
                    const renderWorkingFileRow = (file: GitFileChange, showDirPath: boolean) => {
                      const isSelected =
                        !commitDiffPreview && activeWorkingFile?.id === file.id;
                      const fileName = file.path.split('/').pop() ?? file.path;
                      const dirPath = file.path.includes('/')
                        ? file.path.slice(0, file.path.lastIndexOf('/'))
                        : '';
                      const checkState = getFileCheckState(file);
                      const includedHunks = getFileIncludedHunkCount(file);
                      const isConfirmingRollback = confirmRollbackFileId === file.id;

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
                            const isChecked = checkState !== 'none';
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
                                id: 'toggle-check',
                                label: isChecked ? '取消勾选本次提交' : '勾选纳入本次提交',
                                icon: isChecked ? (
                                  <Square className="w-3.5 h-3.5 text-[#9DA0A8]" />
                                ) : (
                                  <CheckSquare className="w-3.5 h-3.5 text-[#548AF7]" />
                                ),
                                dividerBefore: true,
                                onSelect: () => toggleCheckFile(file),
                              },
                              {
                                id: 'stash-file',
                                label: '储藏此文件到储藏箱...',
                                icon: <Archive className="w-3.5 h-3.5 text-[#E0A545]" />,
                                onSelect: () => {
                                  setStashMessage(`WIP: ${fileName}`);
                                  setStashPopover({
                                    open: true,
                                    advOpen: false,
                                    asPatch: false,
                                    targetPaths: [file.path],
                                    targetLabel: fileName,
                                  });
                                },
                              },
                              {
                                id: 'stage-file',
                                label: 'Git Add (手动暂存此文件)',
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
                                id: 'rollback-file',
                                label:
                                  file.type === '?'
                                    ? '删除未追踪文件 (Rollback)'
                                    : '撤销文件改动 (Rollback)',
                                icon: <RotateCcw className="w-3.5 h-3.5 text-[#F75464]" />,
                                danger: true,
                                dividerBefore: true,
                                onSelect: () => setConfirmRollbackFileId(file.id),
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
                              ref={(el) => {
                                if (el) el.indeterminate = checkState === 'partial';
                              }}
                              checked={checkState === 'all'}
                              onClick={(e) => e.stopPropagation()}
                              onChange={() => toggleCheckFile(file)}
                              title={
                                checkState === 'all'
                                  ? '已勾选纳入本次提交（点击取消）'
                                  : checkState === 'partial'
                                  ? `已勾选 ${includedHunks}/${file.hunks.length} 个代码块（点击全选）`
                                  : '勾选纳入本次提交'
                              }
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
                                  : file.type === 'D'
                                  ? 'text-[#868A91] line-through'
                                  : file.type === 'R'
                                  ? 'text-[#B388FF]'
                                  : 'text-[#548AF7]'
                              }`}
                              title={file.path}
                            >
                              {fileName}
                            </span>
                            {checkState === 'partial' && (
                              <span
                                title={`已在 Diff 中勾选 ${includedHunks}/${file.hunks.length} 个代码块`}
                                className="text-[10px] font-mono tabular-nums text-[#E0A545] shrink-0"
                              >
                                {includedHunks}/{file.hunks.length} 块
                              </span>
                            )}
                            {showDirPath && dirPath && (
                              <span className="text-[10px] font-mono text-[#6F737A] truncate">
                                {dirPath}
                              </span>
                            )}
                          </div>

                          {/* File Actions: Inline 2-step Rollback, Diff jump (compact), Move Changelist, View Source */}
                          <div
                            className={`${
                              isCompact || isSelected || isConfirmingRollback
                                ? 'opacity-100'
                                : 'opacity-0 group-hover:opacity-100'
                            } flex items-center gap-0.5 shrink-0`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {isConfirmingRollback ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmRollbackFileId(null);
                                    onRollbackFile(repo.id, file.id);
                                  }}
                                  className="h-5 px-1.5 rounded bg-[#F75464] hover:bg-[#ff6978] text-[10px] font-medium text-white cursor-pointer whitespace-nowrap"
                                >
                                  确认撤销
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmRollbackFileId(null)}
                                  className="h-5 px-1.5 rounded bg-[#1E1F22] hover:bg-[#323438] text-[10px] text-[#9DA0A8] hover:text-white cursor-pointer whitespace-nowrap"
                                >
                                  取消
                                </button>
                              </>
                            ) : (
                              <>
                                {isCompact && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setCommitDiffPreview(null);
                                      setSelectedWorkingFileId(file.id);
                                      openDiffSection('commit');
                                    }}
                                    title="查看文件 Diff"
                                    className="px-1.5 py-0.5 rounded hover:bg-[#3574F0] text-[10px] text-[#9DA0A8] hover:text-white flex items-center gap-0.5 cursor-pointer transition-colors"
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
                                  onClick={() => setConfirmRollbackFileId(file.id)}
                                  title="撤销文件改动 (Rollback)"
                                  className="p-0.5 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    };

                    const renderDirNode = (node: FileTreeDirNode): React.ReactNode => {
                      const dirKey = `${cl.id}::${node.path}`;
                      const dirExpanded = !collapsedDirs[dirKey];
                      const dirPaths = node.allFiles.map((f) => f.path);
                      const dirCheckState = getGroupCheckState(node.allFiles);
                      const dirAllChecked = dirCheckState === 'all';
                      const dirSomeChecked = dirCheckState === 'partial';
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
                                    onSelect: () =>
                                      toggleCheckGroup(node.allFiles, !dirAllChecked),
                                  },
                                  {
                                    id: 'dir-stash',
                                    label: '储藏本目录到储藏箱...',
                                    icon: <Archive className="w-3.5 h-3.5 text-[#E0A545]" />,
                                    dividerBefore: true,
                                    onSelect: () => {
                                      setStashMessage(`WIP: ${node.path}`);
                                      setStashPopover({
                                        open: true,
                                        advOpen: false,
                                        asPatch: false,
                                        targetPaths: dirPaths,
                                        targetLabel: `${node.label} (${dirPaths.length} 个文件)`,
                                      });
                                    },
                                  },
                                  {
                                    id: 'dir-stage',
                                    label: `Git Add 暂存本目录 (${unstagedInDir.length})`,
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
                              onChange={() => toggleCheckGroup(node.allFiles, !dirAllChecked)}
                              title={
                                dirAllChecked
                                  ? '取消全选此目录'
                                  : '勾选此目录全部文件纳入本次提交'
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

          {/* Smart Commit Message Composer (Plan 2 Pure Checkbox Flow) */}
          <div className="p-3 border-t border-[#393B40] bg-[#26282E] space-y-2 shrink-0">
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
              onFocus={() => setCommitComposerFocused(true)}
              onBlur={() => setCommitComposerFocused(false)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  void handleTriggerCommit(false);
                }
              }}
              placeholder="输入 Commit Message (Ctrl+Enter 提交)..."
              rows={commitComposerFocused || commitMessage.includes('\n') ? 4 : 2}
              className="w-full p-2 rounded bg-[#1E1F22] border border-[#393B40]/80 text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0] resize-none transition-colors"
            />

            {(() => {
              const canCommit =
                (amendMode || repo.changes.length > 0) &&
                (Boolean(commitMessage.trim()) || amendMode);
              const commitBtnLabel = amendMode
                ? selectionSummary.filesCount > 0
                  ? `Amend (+${selectionSummary.filesCount})`
                  : 'Amend'
                : selectionSummary.filesCount > 0
                ? selectionSummary.hasPartial
                  ? `Commit (${selectionSummary.filesCount} 文件 · ${selectionSummary.hunksCount} 块)`
                  : `Commit 已选 (${selectionSummary.filesCount})`
                : repo.changes.length > 0
                ? `全选并 Commit (${repo.changes.length})`
                : 'Commit';

              return (
                <>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={!canCommit}
                      onClick={() => void handleTriggerCommit(false)}
                      className="flex-1 min-w-0 h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-45 text-xs font-medium text-white cursor-pointer truncate whitespace-nowrap"
                    >
                      {commitBtnLabel}
                    </button>
                    <button
                      type="button"
                      disabled={!canCommit}
                      onClick={() => void handleTriggerCommit(true)}
                      title="提交并立即推送到远端"
                      className="h-7 px-2.5 rounded bg-[#1E1F22] hover:bg-[#323438] disabled:opacity-45 text-xs font-medium text-[#DFE1E5] flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#548AF7]" />
                      <span>&amp; Push</span>
                    </button>
                  </div>
                  {repo.changes.length > 0 && (
                    <div className="text-[10px] text-[#6F737A] leading-tight">
                      {selectionSummary.filesCount > 0
                        ? '提交时自动按勾选精准提交，未勾选改动保留在工作区'
                        : amendMode
                        ? '未勾选新文件时，将仅修改最近一次提交说明'
                        : '未单独勾选时，点击将自动提交全部工作区改动'}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </aside>
  );

  const renderDiffPanel = () => {
    let fileIndex: number | undefined;
    let fileCount: number | undefined;
    let onPrevFile: (() => void) | undefined;
    let onNextFile: (() => void) | undefined;

    if (!commitDiffPreview && filteredChanges.length > 1 && activeWorkingFile) {
      const idx = filteredChanges.findIndex((f) => f.id === activeWorkingFile.id);
      if (idx >= 0) {
        fileIndex = idx;
        fileCount = filteredChanges.length;
        onPrevFile = () => {
          const next = filteredChanges[(idx - 1 + filteredChanges.length) % filteredChanges.length];
          if (next) setSelectedWorkingFileId(next.id);
        };
        onNextFile = () => {
          const next = filteredChanges[(idx + 1) % filteredChanges.length];
          if (next) setSelectedWorkingFileId(next.id);
        };
      }
    } else if (commitDiffPreview && commitDiffPreview.commit.files.length > 1) {
      const commitFiles = commitDiffPreview.commit.files;
      const idx = commitFiles.findIndex((f) => f.path === commitDiffPreview.file.path);
      if (idx >= 0) {
        fileIndex = idx;
        fileCount = commitFiles.length;
        const stepCommitFile = async (targetIdx: number) => {
          const nextFile = commitFiles[targetIdx];
          if (!nextFile) return;
          const commit = commitDiffPreview.commit;
          setCommitDiffPreview({ commit, file: nextFile });
          if (nextFile.hunks.length === 0 && onLoadCommitFileDiff) {
            const hunks = await onLoadCommitFileDiff(repo.id, commit.hash, nextFile.path);
            setCommitDiffPreview((prev) =>
              prev && prev.commit.hash === commit.hash && prev.file.path === nextFile.path
                ? { ...prev, file: { ...prev.file, hunks } }
                : prev
            );
          }
        };
        onPrevFile = () => {
          void stepCommitFile((idx - 1 + commitFiles.length) % commitFiles.length);
        };
        onNextFile = () => {
          void stepCommitFile((idx + 1) % commitFiles.length);
        };
      }
    }

    const activeWorkingFileCheckState =
      !commitDiffPreview && activeWorkingFile
        ? getFileCheckState(activeWorkingFile)
        : undefined;
    const activeWorkingExcludedHunks =
      !commitDiffPreview && activeWorkingFile && excludedHunksByPath[activeWorkingFile.path]
        ? new Set(excludedHunksByPath[activeWorkingFile.path])
        : undefined;

    return (
      <DiffViewer
        title={
          commitDiffPreview
            ? `提交 ${commitDiffPreview.commit.shortHash}`
            : '工作区差异'
        }
        file={commitDiffPreview ? commitDiffPreview.file : activeWorkingFile}
        isWorkingTree={!commitDiffPreview}
        fileIndex={fileIndex}
        fileCount={fileCount}
        onPrevFile={onPrevFile}
        onNextFile={onNextFile}
        fileCheckState={activeWorkingFileCheckState}
        onToggleFileCheck={(fileId) => {
          const target = repo.changes.find((c) => c.id === fileId);
          if (target) toggleCheckFile(target);
        }}
        excludedHunkIds={activeWorkingExcludedHunks}
        onToggleHunkCheck={(fileId, hunkId) => {
          const target = repo.changes.find((c) => c.id === fileId);
          if (target) toggleHunkCheck(target, hunkId);
        }}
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
            : compactDiffReturnSection === 'stash'
            ? '返回储藏箱'
            : '返回变更'
        }
      />
    );
  };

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

    if (tab === 'stash') {
      return (
        <div
          className={`flex-1 flex min-h-0 bg-[#1E1F22] ${
            isCompact
              ? 'flex-col divide-y divide-[#393B40]'
              : 'flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#393B40]'
          }`}
        >
          {/* Left Master List: Unified Git Stash + Local Offline Patches */}
          <div
            className={`bg-[#2B2D30] flex flex-col min-h-0 ${
              isCompact
                ? 'w-full max-h-[52%]'
                : 'w-full md:w-80 lg:w-96 max-h-[48%] md:max-h-none'
            }`}
          >
            {/* Quick Unified Stash Bar */}
            <div className="p-2.5 border-b border-[#393B40] bg-[#26282E] space-y-2 shrink-0">
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={stashMessage}
                  onChange={(e) => setStashMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && repo.changes.length > 0) {
                      e.preventDefault();
                      handleSubmitUnifiedStash({
                        message: stashMessage,
                        includeUntracked: stashUntracked,
                        asPatch: stashBoxAsPatch,
                      });
                    }
                  }}
                  placeholder="储藏说明备注（可选）..."
                  className="flex-1 min-w-0 h-7 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
                />
                <button
                  type="button"
                  disabled={repo.changes.length === 0}
                  onClick={() =>
                    handleSubmitUnifiedStash({
                      message: stashMessage,
                      includeUntracked: stashUntracked,
                      asPatch: stashBoxAsPatch,
                    })
                  }
                  className="h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-40 text-[11px] font-medium text-white whitespace-nowrap cursor-pointer shrink-0"
                >
                  {selectionSummary.filesCount > 0
                    ? `储藏已选 (${selectionSummary.filesCount})`
                    : '储藏全部'}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#9DA0A8]">
                {!stashBoxAsPatch && (
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={stashUntracked}
                      onChange={(e) => setStashUntracked(e.target.checked)}
                      className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                    />
                    <span>包含未追踪文件 (-u)</span>
                  </label>
                )}
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={stashBoxAsPatch}
                    onChange={(e) => setStashBoxAsPatch(e.target.checked)}
                    className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                  />
                  <span>存为离线补丁</span>
                </label>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#323438]">
              {unifiedStashItems.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#6F737A]">
                  储藏箱为空。可在左侧变更面板点击「储藏」暂存当前改动。
                </div>
              ) : (
                unifiedStashItems.map((item) => {
                  const isActive = activeUnifiedStash?.key === item.key;

                  if (item.kind === 'stash') {
                    const st = item.stash;
                    return (
                      <div
                        key={item.key}
                        onClick={() => {
                          setSelectedStashKey(item.key);
                          if (st.files.length === 0) {
                            onLoadStashFiles?.(repo.id, st.index);
                          }
                        }}
                        onContextMenu={(e) => {
                          setSelectedStashKey(item.key);
                          openContextMenu(
                            e,
                            [
                              {
                                id: 'stash-apply',
                                label: '保留恢复 (Apply)',
                                icon: <Archive className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                                onSelect: () => onApplyStash(repo.id, st.id, false),
                              },
                              {
                                id: 'stash-pop',
                                label: '恢复并移出 (Pop)',
                                icon: <Archive className="w-3.5 h-3.5 text-[#548AF7]" />,
                                onSelect: () => onApplyStash(repo.id, st.id, true),
                              },
                              {
                                id: 'stash-drop',
                                label: '删除此储藏 (Drop)',
                                icon: <Trash2 className="w-3.5 h-3.5 text-[#F75464]" />,
                                danger: true,
                                dividerBefore: true,
                                onSelect: () => onDropStash(repo.id, st.id),
                              },
                            ],
                            `${st.ref}: ${st.message}`
                          );
                        }}
                        className={`p-2.5 flex items-center justify-between gap-2 cursor-pointer ${
                          isActive ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2F3136]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[11px] text-[#E0A545] shrink-0">
                              {st.ref}
                            </span>
                            <span className="text-xs font-medium truncate">
                              {st.message}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-[#9DA0A8] mt-0.5 truncate">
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
                            title="应用到工作区并保留此储藏记录 (git stash apply)"
                            className="px-2 py-1 rounded bg-[#1E1F22] hover:bg-[#393B40] text-[11px] text-[#DFE1E5] cursor-pointer whitespace-nowrap"
                          >
                            保留恢复
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onApplyStash(repo.id, st.id, true);
                            }}
                            title="恢复到工作区并从储藏箱移出 (git stash pop)"
                            className="px-2 py-1 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] text-white cursor-pointer whitespace-nowrap"
                          >
                            恢复
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDropStash(repo.id, st.id);
                            }}
                            title="删除此储藏"
                            className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  }

                  const shelf = item.shelf;
                  return (
                    <div
                      key={item.key}
                      onClick={() => setSelectedStashKey(item.key)}
                      onContextMenu={(e) => {
                        setSelectedStashKey(item.key);
                        openContextMenu(
                          e,
                          [
                            {
                              id: 'shelf-apply-keep',
                              label: '保留恢复到工作区',
                              icon: <Package className="w-3.5 h-3.5 text-[#9DA0A8]" />,
                              onSelect: () => onUnshelve(repo.id, shelf.id, true),
                            },
                            {
                              id: 'shelf-pop',
                              label: '恢复并移出补丁',
                              icon: <Package className="w-3.5 h-3.5 text-[#548AF7]" />,
                              onSelect: () => onUnshelve(repo.id, shelf.id, false),
                            },
                            {
                              id: 'shelf-delete',
                              label: '删除离线补丁',
                              icon: <Trash2 className="w-3.5 h-3.5 text-[#F75464]" />,
                              danger: true,
                              dividerBefore: true,
                              onSelect: () => onDeleteShelf(repo.id, shelf.id),
                            },
                          ],
                          shelf.title
                        );
                      }}
                      className={`p-2.5 flex items-center justify-between gap-2 cursor-pointer ${
                        isActive ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2F3136]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11px] text-[#548AF7] shrink-0">
                            离线补丁
                          </span>
                          <span className="text-xs font-medium truncate">{shelf.title}</span>
                        </div>
                        <div className="text-[11px] font-mono text-[#9DA0A8] mt-0.5 truncate">
                          {shelf.files.length} 个文件 · 基线 {shelf.baseCommit} ·{' '}
                          {shelf.timestamp}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onUnshelve(repo.id, shelf.id, true);
                          }}
                          title="应用离线补丁到工作区并保留副本"
                          className="px-2 py-1 rounded bg-[#1E1F22] hover:bg-[#393B40] text-[11px] text-[#DFE1E5] cursor-pointer whitespace-nowrap"
                        >
                          保留恢复
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onUnshelve(repo.id, shelf.id, false);
                          }}
                          title="恢复到工作区并移除此补丁"
                          className="px-2 py-1 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] text-white cursor-pointer whitespace-nowrap"
                        >
                          恢复
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteShelf(repo.id, shelf.id);
                          }}
                          title="删除此离线补丁"
                          className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Detail Pane */}
          <div className="flex-1 p-4 overflow-y-auto">
            {!activeUnifiedStash ? (
              <div className="text-xs text-[#6F737A]">
                选择一条储藏记录以预览变更文件并查看 Diff
              </div>
            ) : activeUnifiedStash.kind === 'stash' ? (
              (() => {
                const activeStash = activeUnifiedStash.stash;
                return (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-[#DFE1E5] truncate">
                        <span className="font-mono text-[#E0A545] mr-1.5">
                          {activeStash.ref}
                        </span>
                        {activeStash.message}
                      </div>
                      <span className="text-[11px] font-mono text-[#6F737A] shrink-0">
                        {activeStash.branch} · {activeStash.timestamp}
                      </span>
                    </div>
                    <div className="border border-[#393B40] rounded divide-y divide-[#323438]">
                      {activeStash.files.length === 0 ? (
                        <div className="px-3 py-4 text-xs text-[#6F737A] text-center">
                          正在加载储藏文件列表或该储藏无文件变更...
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
                                      icon: (
                                        <FileCode2 className="w-3.5 h-3.5 text-[#548AF7]" />
                                      ),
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
                                <span className="font-mono text-[11px] text-[#868A91] tabular-nums">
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
              })()
            ) : (
              (() => {
                const activeShelf = activeUnifiedStash.shelf;
                return (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-[#DFE1E5] truncate">
                        <span className="font-mono text-[#548AF7] mr-1.5">离线补丁</span>
                        {activeShelf.title}
                      </div>
                      <span className="text-[11px] font-mono text-[#6F737A] shrink-0">
                        基线 {activeShelf.baseCommit} · {activeShelf.timestamp}
                      </span>
                    </div>
                    <div className="border border-[#393B40] rounded divide-y divide-[#323438]">
                      {activeShelf.files.map((f) => {
                        const openShelfFileDiff = async () => {
                          const shelfCommit: CommitNode = {
                            hash: activeShelf.baseCommit,
                            shortHash: activeShelf.baseCommit,
                            parents: [],
                            author: '离线补丁',
                            email: '',
                            timestamp: activeShelf.timestamp,
                            subject: activeShelf.title,
                            refs: [],
                            files: [],
                          };
                          setCommitDiffPreview({ commit: shelfCommit, file: f });
                          openDiffSection('stash');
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
                                    icon: (
                                      <FileCode2 className="w-3.5 h-3.5 text-[#548AF7]" />
                                    ),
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
                            <span className="font-mono text-[#548AF7] truncate">{f.path}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-mono text-[11px] text-[#868A91] tabular-nums">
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
              })()
            )}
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
        /* Compact DSH Right-Sidebar Layout: Single-Row Underline Navigation (5 Tabs) */
        <div className="flex-1 flex flex-col min-h-0">
          <div className="px-2 h-8 border-b border-[#393B40] bg-[#26282E] flex items-center gap-0.5 overflow-x-auto shrink-0">
            {(
              [
                {
                  id: 'commit',
                  label: `变更 (${repo.changes.length})`,
                  icon: GitCommitHorizontal,
                },
                { id: 'diff', label: 'Diff', icon: FileDiff },
                { id: 'log', label: `Log (${repo.commits.length})`, icon: Layers },
                { id: 'stash', label: `储藏箱 (${totalStashCount})`, icon: Archive },
                { id: 'console', label: 'Console', icon: Terminal },
              ] as const
            ).map((sec) => {
              const Icon = sec.icon;
              const active = compactSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setCompactSection(sec.id)}
                  className={`h-8 px-2 text-[11px] font-medium flex items-center gap-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#3574F0] text-white'
                      : 'border-transparent text-[#868A91] hover:text-[#DFE1E5]'
                  }`}
                >
                  <Icon className="w-3 h-3 shrink-0" />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            {compactSection === 'commit' && renderCommitPanel()}
            {compactSection === 'diff' && renderDiffPanel()}
            {(compactSection === 'log' ||
              compactSection === 'stash' ||
              compactSection === 'console') &&
              renderToolTabContent(compactSection)}
          </div>
        </div>
      ) : (
        /* Wide Desktop IDE Split with Draggable Splitters */
        <div className="flex-1 flex flex-row min-h-0">
          {commitSidebarOpen && (
            <>
              {renderCommitPanel()}
              <div
                onMouseDown={handleStartSidebarResize}
                title="拖拽调节 Commit 面板宽度"
                className="w-1 bg-[#393B40] hover:bg-[#3574F0] cursor-col-resize shrink-0 transition-colors"
              />
            </>
          )}

          <div ref={rightColumnRef} className="flex-1 flex flex-col min-w-0 min-h-0">
            {/* Upper Diff / Conflict Resolver */}
            <div
              style={{ height: `${diffPanePercent}%` }}
              className="min-h-[140px] flex flex-col shrink-0"
            >
              {renderDiffPanel()}
            </div>

            <div
              onMouseDown={handleStartDiffResize}
              title="拖拽调节 Diff 对比区域高度"
              className="h-1 bg-[#393B40] hover:bg-[#3574F0] cursor-row-resize shrink-0 transition-colors"
            />

            {/* Lower Git Tool Window (3 Unified Tabs: Log / 储藏箱 / Console) */}
            <div className="flex-1 flex flex-col min-h-0 bg-[#2B2D30]">
              {/* Git Tool Window Tabs */}
              <div className="px-3 h-8 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between gap-2 shrink-0 overflow-x-auto">
                <div className="flex items-center gap-1 shrink-0">
                  {!commitSidebarOpen && (
                    <button
                      type="button"
                      onClick={() => setCommitSidebarOpen(true)}
                      title="展开 Commit 面板"
                      className="h-6 px-2 mr-1 rounded hover:bg-[#323438] text-[11px] text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <PanelLeft className="w-3.5 h-3.5 text-[#548AF7]" />
                      <span>
                        变更 (
                        {selectionSummary.filesCount > 0
                          ? `选 ${selectionSummary.filesCount}/${repo.changes.length}`
                          : repo.changes.length}
                        )
                      </span>
                    </button>
                  )}
                  {(
                    [
                      { id: 'log', label: 'Log', icon: Layers },
                      {
                        id: 'stash',
                        label: `储藏箱 (${totalStashCount})`,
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
                        onClick={() => setBottomTab(tab.id)}
                        className={`h-8 px-2.5 text-xs font-medium flex items-center gap-1.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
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
