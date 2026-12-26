export type RepoSyncHealth = 'CLEAN' | 'DIRTY' | 'BEHIND' | 'AHEAD' | 'DIVERGED' | 'CONFLICT' | 'REBASING';

export type PullStrategy = 'merge' | 'rebase' | 'ff-only';

export type FileChangeType = 'M' | 'A' | 'D' | 'R' | '?' | 'U';

export interface DiffLine {
  type: 'context' | 'add' | 'del';
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface DiffHunk {
  id: string;
  header: string;
  oldStart: number;
  oldCount: number;
  newStart: number;
  newCount: number;
  staged: boolean;
  lines: DiffLine[];
}

export interface ConflictDetail {
  localLabel: string;
  remoteLabel: string;
  localLines: string[];
  baseLines: string[];
  remoteLines: string[];
  resultLines: string[];
  resolved: boolean;
}

export interface GitFileChange {
  id: string;
  path: string;
  type: FileChangeType;
  staged: boolean;
  partiallyStaged?: boolean;
  changelistId: string;
  additions: number;
  deletions: number;
  hunks: DiffHunk[];
  conflict?: ConflictDetail;
}

export interface Changelist {
  id: string;
  name: string;
  isDefault: boolean;
  isSystemUnversioned?: boolean;
  comment?: string;
}

export interface CommitFileEntry {
  path: string;
  type: FileChangeType;
  additions: number;
  deletions: number;
  hunks: DiffHunk[];
}

export interface CommitSelectionPayload {
  fullFilePaths: string[];
  partialFiles: {
    filePath: string;
    hunksToStage: DiffHunk[];
    hunksToUnstage: DiffHunk[];
  }[];
}

export interface CommitNode {
  hash: string;
  shortHash: string;
  parents: string[];
  author: string;
  email: string;
  timestamp: string;
  subject: string;
  body?: string;
  refs: GitRefTag[];
  files: CommitFileEntry[];
}

export interface GitRefTag {
  name: string;
  kind: 'head' | 'local' | 'remote' | 'tag';
}

export interface GitBranch {
  name: string;
  kind: 'local' | 'remote';
  remoteName?: string;
  commitHash: string;
  isCurrent?: boolean;
  upstream?: string;
  ahead?: number;
  behind?: number;
}

export interface GitRemote {
  name: string;
  url: string;
}

export interface GitTag {
  name: string;
  commitHash: string;
  message?: string;
}

export interface StashEntry {
  id: string;
  index: number;
  ref: string;
  branch: string;
  message: string;
  timestamp: string;
  files: CommitFileEntry[];
}

export interface ShelfEntry {
  id: string;
  title: string;
  changelistName: string;
  timestamp: string;
  baseCommit: string;
  files: GitFileChange[];
  hasSplitPatches?: boolean;
}

export interface GitConsoleEntry {
  id: string;
  timestamp: string;
  repoName: string;
  cwd: string;
  command: string;
  exitCode: number;
  durationMs: number;
  output: string;
}

export interface Repository {
  id: string;
  name: string;
  path: string;
  remoteUrl: string;
  remotes: GitRemote[];
  currentBranch: string;
  upstreamBranch: string;
  ahead: number;
  behind: number;
  health: RepoSyncHealth;
  eolMode: 'CRLF' | 'LF';
  lastSyncAt: string;
  branches: GitBranch[];
  tags: GitTag[];
  commits: CommitNode[];
  changelists: Changelist[];
  changes: GitFileChange[];
  stashes: StashEntry[];
  shelves: ShelfEntry[];
  commitHistory: string[];
  isRebasing?: boolean;
  isMerging?: boolean;
  isCherryPicking?: boolean;
  rebaseBaseHash?: string;
}

export interface WorkspaceScope {
  hostWorkspaceId?: string;
  revision: string;
  included: boolean;
  extraPaths: string[];
  unavailable: string[];
  primaryRepoIds: string[];
  previewOnly: boolean;
  warning?: string;
}

export interface Workspace {
  scope?: WorkspaceScope;
  id: string;
  name: string;
  rootPath: string;
  scanDepth: number;
  autoFetchSec: number;
  description: string;
  repos: Repository[];
}

export interface EnvironmentInfo {
  cwd: string;
  homeDir: string;
  platform: string;
  gitVersion: string;
  cwdIsGitRepo: boolean;
  cwdHasGitRepos: boolean;
}

export type RebaseAction = 'pick' | 'reword' | 'edit' | 'squash' | 'fixup' | 'drop';

export interface RebasePlanItem {
  hash: string;
  shortHash: string;
  subject: string;
  author: string;
  action: RebaseAction;
  newMessage?: string;
}

export type BatchTaskStatus = 'queued' | 'running' | 'updated' | 'up-to-date' | 'conflict' | 'error';

export interface BatchRepoTask {
  repoId: string;
  repoName: string;
  branch: string;
  status: BatchTaskStatus;
  progress: number;
  summary: string;
  cliOutput: string;
}
