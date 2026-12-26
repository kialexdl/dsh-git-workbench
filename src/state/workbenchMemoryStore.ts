import type {
  CommitFileEntry,
  CommitNode,
  EnvironmentInfo,
  GitConsoleEntry,
  PullStrategy,
  Workspace,
} from '../types/git';

export interface AppMemorySnapshot {
  workspaces: Workspace[];
  environment: EnvironmentInfo | null;
  activeWorkspaceId: string | null;
  activeRepoId: string | null;
  selectedRepoIds: string[];
  consoleLogs: GitConsoleEntry[];
  pullStrategy: PullStrategy;
  batchConcurrency: number;
  autoSyncEnabled: boolean;
  lastResolvedKey: string;
  lastFetchedAt: number;
}

export type WorkbenchBottomTab = 'log' | 'stash' | 'console';
export type WorkbenchCompactSection = 'commit' | 'diff' | WorkbenchBottomTab;

export interface RepoWorkbenchUiState {
  compactSection: WorkbenchCompactSection;
  compactDiffReturnSection: WorkbenchCompactSection;
  bottomTab: WorkbenchBottomTab;
  commitSidebarOpen: boolean;
  expandedChangelists: Record<string, boolean>;
  groupByDirectory?: boolean;
  collapsedDirs?: Record<string, boolean>;
  commitSearchQuery?: string;
  commitSidebarWidth?: number;
  diffPanePercent?: number;
  selectedWorkingFileId: string | null;
  commitDiffPreview: { commit: CommitNode; file: CommitFileEntry } | null;
  commitMessage: string;
  amendMode: boolean;
  checkedPaths: string[];
  excludedHunksByPath?: Record<string, string[]>;
  stashMessage: string;
  stashUntracked: boolean;
  selectedShelfId: string | null;
  selectedStashId: string | null;
  selectedStashKey?: string | null;
  selectedCommitHash: string | null;
}

export interface GitLogUiState {
  narrowSidePanel: 'none' | 'branches' | 'inspector';
  branchSearch: string;
  textFilter: string;
  branchFilter: string;
  userFilter: string;
  localExpanded: boolean;
  remoteExpanded: boolean;
  tagsExpanded: boolean;
  showBranchesPane: boolean;
  showInspectorPane: boolean;
}

export interface MultiRepoBoardUiState {
  subView: 'repos' | 'branch-matrix';
  searchQuery: string;
  statusFilter: 'all' | 'behind' | 'ahead' | 'dirty' | 'conflict';
  batchBranchName: string;
  createIfMissing: boolean;
}

const MAX_APP_ENTRIES = 20;
const MAX_UI_ENTRIES = 40;

const appMemory = new Map<string, AppMemorySnapshot>();
const repoUiMemory = new Map<string, RepoWorkbenchUiState>();
const gitLogUiMemory = new Map<string, GitLogUiState>();
const boardUiMemory = new Map<string, MultiRepoBoardUiState>();
const layoutWidthMemory = new Map<string, number>();

// A menu action may precede mounting the target tab. Never hand it to a different session.
const pendingFocusFiles = new Map<string, { path: string; at: number }>();

function setBounded<T>(map: Map<string, T>, key: string, value: T, limit: number): void {
  if (map.has(key)) {
    map.delete(key);
  }
  map.set(key, value);
  while (map.size > limit) {
    const oldest = map.keys().next().value;
    if (oldest === undefined) break;
    map.delete(oldest);
  }
}

export function getAppMemory(scopeKey: string): AppMemorySnapshot | undefined {
  return appMemory.get(scopeKey);
}

export function setAppMemory(scopeKey: string, snapshot: AppMemorySnapshot): void {
  setBounded(appMemory, scopeKey, snapshot, MAX_APP_ENTRIES);
}

export function getRepoWorkbenchUiState(key: string): RepoWorkbenchUiState | undefined {
  return repoUiMemory.get(key);
}

export function setRepoWorkbenchUiState(key: string, state: RepoWorkbenchUiState): void {
  setBounded(repoUiMemory, key, state, MAX_UI_ENTRIES);
}

export function getGitLogUiState(key: string): GitLogUiState | undefined {
  return gitLogUiMemory.get(key);
}

export function setGitLogUiState(key: string, state: GitLogUiState): void {
  setBounded(gitLogUiMemory, key, state, MAX_UI_ENTRIES);
}

export function getMultiRepoBoardUiState(key: string): MultiRepoBoardUiState | undefined {
  return boardUiMemory.get(key);
}

export function setMultiRepoBoardUiState(key: string, state: MultiRepoBoardUiState): void {
  setBounded(boardUiMemory, key, state, MAX_UI_ENTRIES);
}

export function getCachedLayoutWidth(key: string): number {
  return layoutWidthMemory.get(key) ?? 0;
}

export function setCachedLayoutWidth(key: string, width: number): void {
  if (width > 0) {
    setBounded(layoutWidthMemory, key, width, MAX_UI_ENTRIES);
  }
}

export function setPendingFocusFile(filePath: string, sessionId?: string | null): void {
  const trimmed = filePath.trim();
  if (!trimmed) return;
  setBounded(pendingFocusFiles, sessionId ?? '', { path: trimmed, at: Date.now() }, MAX_APP_ENTRIES);
}

export function consumePendingFocusFile(sessionId?: string | null, maxAgeMs = 15000): string | null {
  const key = sessionId ?? '';
  const current = pendingFocusFiles.get(key);
  if (!current) return null;
  pendingFocusFiles.delete(key);
  if (Date.now() - current.at > maxAgeMs) return null;
  return current.path;
}
