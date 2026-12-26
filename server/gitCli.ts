import { randomUUID } from 'node:crypto';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import type {
  CommitFileEntry,
  CommitNode,
  ConflictDetail,
  DiffHunk,
  DiffLine,
  FileChangeType,
  GitBranch,
  GitFileChange,
  GitRefTag,
  GitRemote,
  GitTag,
  PullStrategy,
  RebasePlanItem,
  RepoSyncHealth,
  Repository,
  StashEntry,
} from '../src/types/git.ts';
import { getDataDir, type RepoMetadata } from './workspaceStore.ts';

const execFileAsync = promisify(execFile);

export interface GitCommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  durationMs: number;
  command: string;
}

const REF_REGEX = /^[a-zA-Z0-9._/@\-+]+$/;
const HASH_REGEX = /^[0-9a-fA-F]{4,40}$/;

export function assertSafeRef(ref: string, label = 'ref'): string {
  const trimmed = ref.trim();
  if (
    !trimmed ||
    trimmed.startsWith('-') ||
    trimmed.includes('..') ||
    trimmed.includes('\0') ||
    !REF_REGEX.test(trimmed)
  ) {
    throw new Error(`非法的 Git ${label}: ${ref}`);
  }
  return trimmed;
}

export function assertSafeHash(hash: string): string {
  const trimmed = hash.trim();
  if (!HASH_REGEX.test(trimmed)) {
    throw new Error(`非法的 Commit Hash: ${hash}`);
  }
  return trimmed;
}

export function assertSafeStashRef(stashRef: string): string {
  const trimmed = stashRef.trim();
  if (!/^stash@\{\d+\}$/.test(trimmed)) {
    throw new Error(`非法的 Git stashRef: ${stashRef}`);
  }
  return trimmed;
}

function isPathInsideBase(base: string, target: string): boolean {
  const normBase = process.platform === 'win32' ? base.toLowerCase() : base;
  const normTarget = process.platform === 'win32' ? target.toLowerCase() : target;
  const sep = base.endsWith(path.sep) ? '' : path.sep;
  return normTarget === normBase || normTarget.startsWith(normBase + sep);
}

export function assertWithinRepo(repoPath: string, relPath: string): string {
  if (!relPath || relPath.includes('\0')) {
    throw new Error(`非法文件路径: ${relPath}`);
  }
  const base = path.resolve(repoPath);
  const resolved = path.resolve(base, relPath);
  if (!isPathInsideBase(base, resolved)) {
    throw new Error(`路径越界访问被拦截: ${relPath}`);
  }
  return resolved;
}

export function assertWithinRepoReal(repoPath: string, relPath: string): string {
  const resolved = assertWithinRepo(repoPath, relPath);
  let realBase: string;
  try {
    realBase = fs.realpathSync(path.resolve(repoPath));
  } catch {
    realBase = path.resolve(repoPath);
  }
  if (fs.existsSync(resolved)) {
    const realTarget = fs.realpathSync(resolved);
    if (!isPathInsideBase(realBase, realTarget)) {
      throw new Error(`符号链接越界访问被拦截: ${relPath}`);
    }
    return realTarget;
  }
  return resolved;
}

export function resolveGitDir(repoPath: string): string {
  const dotGit = path.join(repoPath, '.git');
  try {
    const stat = fs.statSync(dotGit);
    if (stat.isFile()) {
      const content = fs.readFileSync(dotGit, 'utf-8');
      const m = /^gitdir:\s*(.+)$/im.exec(content);
      if (m?.[1]) {
        return path.resolve(repoPath, m[1].trim());
      }
    }
  } catch {
    // fallback to default .git directory
  }
  return dotGit;
}

function unquoteGitPath(rawPath: string): string {
  const trimmed = rawPath.trim();
  if (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) {
    try {
      const inner = trimmed.slice(1, -1);
      const bytes: number[] = [];
      for (let i = 0; i < inner.length; i++) {
        if (inner[i] === '\\' && i + 1 < inner.length) {
          const next = inner[i + 1];
          if (/^[0-7]{3}$/.test(inner.slice(i + 1, i + 4))) {
            bytes.push(parseInt(inner.slice(i + 1, i + 4), 8));
            i += 3;
            continue;
          }
          const escMap: Record<string, number> = {
            n: 10,
            r: 13,
            t: 9,
            b: 8,
            f: 12,
            a: 7,
            v: 11,
            '\\': 92,
            '"': 34,
          };
          if (escMap[next] !== undefined) {
            bytes.push(escMap[next]);
            i += 1;
            continue;
          }
        }
        const utf8 = Buffer.from(inner[i], 'utf8');
        for (const b of utf8) bytes.push(b);
      }
      return Buffer.from(bytes).toString('utf8');
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  return rawPath;
}

async function runWithConcurrency<T, R>(
  items: readonly T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  if (items.length === 0) return [];
  const limit = Math.max(1, Math.min(items.length, Math.floor(concurrency) || 1));
  const results = new Array<R>(items.length);
  let cursor = 0;

  const runners = Array.from({ length: limit }, async () => {
    while (cursor < items.length) {
      const currentIndex = cursor++;
      results[currentIndex] = await worker(items[currentIndex], currentIndex);
    }
  });

  await Promise.all(runners);
  return results;
}

export async function runGit(
  cwd: string,
  args: string[],
  extraEnv?: Record<string, string>
): Promise<GitCommandResult> {
  const start = Date.now();
  const cmdDisplay = `git ${args
    .map((a) => (a.includes(' ') ? `"${a}"` : a))
    .join(' ')}`;
  const gitArgs = ['-c', 'core.quotepath=false', ...args];

  try {
    const { stdout, stderr } = await execFileAsync('git', gitArgs, {
      cwd,
      windowsHide: true,
      maxBuffer: 20 * 1024 * 1024,
      encoding: 'utf8',
      env: {
        ...process.env,
        GIT_TERMINAL_PROMPT: '0',
        LC_ALL: 'C',
        ...extraEnv,
      },
    });
    return {
      stdout: stdout ?? '',
      stderr: stderr ?? '',
      exitCode: 0,
      durationMs: Date.now() - start,
      command: cmdDisplay,
    };
  } catch (err: unknown) {
    const e = err as {
      stdout?: string;
      stderr?: string;
      code?: number | string;
      message?: string;
    };
    return {
      stdout: e.stdout ?? '',
      stderr: e.stderr ?? e.message ?? 'Git execution failed',
      exitCode: typeof e.code === 'number' ? e.code : 1,
      durationMs: Date.now() - start,
      command: cmdDisplay,
    };
  }
}

export async function hasHeadCommit(repoPath: string): Promise<boolean> {
  const res = await runGit(repoPath, ['rev-parse', '--verify', 'HEAD']);
  return res.exitCode === 0;
}

export function parseUnifiedDiff(
  diffText: string,
  defaultStaged: boolean,
  idPrefix = 'hunk'
): DiffHunk[] {
  const hunks: DiffHunk[] = [];
  if (!diffText.trim()) return hunks;

  const lines = diffText.split(/\r?\n/);
  let current: DiffHunk | null = null;
  let oldLn = 0;
  let newLn = 0;
  let hunkIdx = 0;

  for (const line of lines) {
    const hunkMatch = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(line);
    if (hunkMatch) {
      if (current) hunks.push(current);
      const oldStart = Number(hunkMatch[1]);
      const oldCount = hunkMatch[2] ? Number(hunkMatch[2]) : 1;
      const newStart = Number(hunkMatch[3]);
      const newCount = hunkMatch[4] ? Number(hunkMatch[4]) : 1;
      oldLn = oldStart;
      newLn = newStart;
      hunkIdx += 1;
      current = {
        id: `${idPrefix}-${hunkIdx}-${oldStart}-${newStart}`,
        header: line,
        oldStart,
        oldCount,
        newStart,
        newCount,
        staged: defaultStaged,
        lines: [],
      };
      continue;
    }

    if (!current) continue;
    if (line.startsWith('\\ No newline at end of file')) continue;

    if (line.startsWith('+')) {
      current.lines.push({
        type: 'add',
        newLine: newLn,
        content: line.slice(1),
      });
      newLn += 1;
    } else if (line.startsWith('-')) {
      current.lines.push({
        type: 'del',
        oldLine: oldLn,
        content: line.slice(1),
      });
      oldLn += 1;
    } else if (line.startsWith(' ')) {
      current.lines.push({
        type: 'context',
        oldLine: oldLn,
        newLine: newLn,
        content: line.slice(1),
      });
      oldLn += 1;
      newLn += 1;
    }
  }

  if (current) hunks.push(current);
  return hunks;
}

export async function getFileDiffHunks(
  repoPath: string,
  relPath: string,
  type: FileChangeType,
  stagedFlag: boolean,
  unstagedFlag: boolean
): Promise<{ hunks: DiffHunk[]; additions: number; deletions: number }> {
  assertWithinRepo(repoPath, relPath);

  if (type === '?') {
    const absPath = assertWithinRepo(repoPath, relPath);
    try {
      const buf = fs.readFileSync(absPath);
      if (buf.includes(0)) {
        return { hunks: [], additions: 0, deletions: 0 };
      }
      const content = buf.toString('utf-8');
      const lines = content.split(/\r?\n/).slice(0, 200);
      const diffLines: DiffLine[] = lines.map((l, i) => ({
        type: 'add',
        newLine: i + 1,
        content: l,
      }));
      return {
        additions: diffLines.length,
        deletions: 0,
        hunks: [
          {
            id: 'hunk-untracked-1',
            header: `@@ -0,0 +1,${diffLines.length} @@ 新建未追踪文件`,
            oldStart: 0,
            oldCount: 0,
            newStart: 1,
            newCount: diffLines.length,
            staged: false,
            lines: diffLines,
          },
        ],
      };
    } catch {
      return { hunks: [], additions: 0, deletions: 0 };
    }
  }

  const hunks: DiffHunk[] = [];

  if (unstagedFlag || (!stagedFlag && !unstagedFlag)) {
    const res = await runGit(repoPath, [
      'diff',
      '--no-color',
      '--unified=3',
      '--',
      relPath,
    ]);
    hunks.push(...parseUnifiedDiff(res.stdout, false, 'unstaged'));
  }

  if (stagedFlag) {
    const res = await runGit(repoPath, [
      'diff',
      '--cached',
      '--no-color',
      '--unified=3',
      '--',
      relPath,
    ]);
    hunks.push(...parseUnifiedDiff(res.stdout, true, 'staged'));
  }

  let additions = 0;
  let deletions = 0;
  for (const h of hunks) {
    for (const l of h.lines) {
      if (l.type === 'add') additions += 1;
      if (l.type === 'del') deletions += 1;
    }
  }
  return { hunks, additions, deletions };
}

export async function getConflictDetail(
  repoPath: string,
  relPath: string,
  branchLabel: string
): Promise<ConflictDetail | undefined> {
  const absPath = assertWithinRepo(repoPath, relPath);
  const [baseRes, localRes, remoteRes] = await Promise.all([
    runGit(repoPath, ['show', `:1:${relPath}`]),
    runGit(repoPath, ['show', `:2:${relPath}`]),
    runGit(repoPath, ['show', `:3:${relPath}`]),
  ]);

  let resultLines: string[] = [];
  try {
    resultLines = fs.readFileSync(absPath, 'utf-8').split(/\r?\n/);
  } catch {
    resultLines = [];
  }

  return {
    localLabel: `HEAD (${branchLabel})`,
    remoteLabel: 'Incoming (Remote/Merge)',
    baseLines: baseRes.exitCode === 0 ? baseRes.stdout.split(/\r?\n/) : [],
    localLines: localRes.exitCode === 0 ? localRes.stdout.split(/\r?\n/) : [],
    remoteLines: remoteRes.exitCode === 0 ? remoteRes.stdout.split(/\r?\n/) : [],
    resultLines,
    resolved: false,
  };
}

function parseRefsDecoration(rawDeco: string, currentBranch: string): GitRefTag[] {
  const trimmed = rawDeco.trim();
  if (!trimmed) return [];
  const refs: GitRefTag[] = [];
  const parts = trimmed.split(',').map((p) => p.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.startsWith('HEAD -> ')) {
      refs.push({ name: part.slice('HEAD -> '.length).trim(), kind: 'head' });
    } else if (part === 'HEAD') {
      refs.push({ name: currentBranch || 'HEAD', kind: 'head' });
    } else if (part.startsWith('tag: ')) {
      refs.push({ name: part.slice('tag: '.length).trim(), kind: 'tag' });
    } else if (part.includes('/')) {
      refs.push({ name: part, kind: 'remote' });
    } else {
      refs.push({ name: part, kind: 'local' });
    }
  }
  return refs;
}

export async function getCommitFiles(
  repoPath: string,
  commitHash: string
): Promise<CommitFileEntry[]> {
  assertSafeHash(commitHash);
  const [numstatRes, statusRes] = await Promise.all([
    runGit(repoPath, ['show', '--numstat', '-M', '--format=', commitHash]),
    runGit(repoPath, ['show', '--name-status', '-M', '--format=', commitHash]),
  ]);
  if (numstatRes.exitCode !== 0 && statusRes.exitCode !== 0) return [];

  const statusOrder: { path: string; type: FileChangeType }[] = [];
  if (statusRes.exitCode === 0) {
    for (const line of statusRes.stdout.split(/\r?\n/).filter(Boolean)) {
      const parts = line.split('\t');
      if (parts.length < 2) continue;
      const code = parts[0].trim();
      const firstChar = code[0];
      const mappedType: FileChangeType =
        firstChar === 'A'
          ? 'A'
          : firstChar === 'D'
          ? 'D'
          : firstChar === 'R' || firstChar === 'C'
          ? 'R'
          : 'M';
      const filePath =
        (firstChar === 'R' || firstChar === 'C') && parts.length >= 3
          ? unquoteGitPath(parts[2])
          : unquoteGitPath(parts[1]);
      statusOrder.push({ path: filePath, type: mappedType });
    }
  }

  const numstatLines =
    numstatRes.exitCode === 0
      ? numstatRes.stdout.split(/\r?\n/).filter(Boolean)
      : [];

  const entries: CommitFileEntry[] = [];
  const count = Math.min(35, Math.max(statusOrder.length, numstatLines.length));
  for (let i = 0; i < count; i++) {
    const statLine = numstatLines[i];
    let add = 0;
    let del = 0;
    let fallbackPath = '';
    if (statLine) {
      const parts = statLine.split('\t');
      if (parts.length >= 3) {
        add = parts[0] === '-' ? 0 : Number(parts[0]) || 0;
        del = parts[1] === '-' ? 0 : Number(parts[1]) || 0;
        fallbackPath = unquoteGitPath(parts.slice(2).join('\t'));
      }
    }
    const statusInfo = statusOrder[i];
    const filePath = statusInfo?.path || fallbackPath;
    if (!filePath) continue;
    const fileType: FileChangeType =
      statusInfo?.type ?? (add > 0 && del === 0 ? 'A' : del > 0 && add === 0 ? 'D' : 'M');
    entries.push({
      path: filePath,
      type: fileType,
      additions: add,
      deletions: del,
      hunks: [],
    });
  }
  return entries;
}

export async function getCommitFileDiff(
  repoPath: string,
  commitHash: string,
  relPath: string
): Promise<DiffHunk[]> {
  assertSafeHash(commitHash);
  assertWithinRepo(repoPath, relPath);
  const res = await runGit(repoPath, [
    'show',
    '--format=',
    '--no-color',
    '--unified=3',
    commitHash,
    '--',
    relPath,
  ]);
  if (res.exitCode !== 0) return [];
  return parseUnifiedDiff(res.stdout, true);
}

export async function getStashFiles(
  repoPath: string,
  stashRef: string
): Promise<CommitFileEntry[]> {
  const safeRef = assertSafeStashRef(stashRef);
  const res = await runGit(repoPath, [
    'stash',
    'show',
    '--numstat',
    '--format=',
    safeRef,
  ]);
  const entries: CommitFileEntry[] = [];
  const seen = new Set<string>();

  if (res.exitCode === 0) {
    for (const line of res.stdout.split(/\r?\n/).filter(Boolean)) {
      const parts = line.split('\t');
      if (parts.length < 3) continue;
      const add = parts[0] === '-' ? 0 : Number(parts[0]) || 0;
      const del = parts[1] === '-' ? 0 : Number(parts[1]) || 0;
      const filePath = parts.slice(2).join('\t');
      seen.add(filePath);
      entries.push({
        path: filePath,
        type: add > 0 && del === 0 ? 'A' : del > 0 && add === 0 ? 'D' : 'M',
        additions: add,
        deletions: del,
        hunks: [],
      });
    }
  }

  // Also check 3rd parent (^3) where git stash -u stores untracked files
  const untrackedTree = await runGit(repoPath, [
    'ls-tree',
    '-r',
    '--name-only',
    `${safeRef}^3`,
  ]);
  if (untrackedTree.exitCode === 0) {
    for (const filePath of untrackedTree.stdout.split(/\r?\n/).filter(Boolean)) {
      if (seen.has(filePath)) continue;
      entries.push({
        path: filePath,
        type: '?',
        additions: 1,
        deletions: 0,
        hunks: [],
      });
    }
  }

  return entries;
}

export async function getStashFileDiff(
  repoPath: string,
  stashRef: string,
  relPath: string
): Promise<DiffHunk[]> {
  const safeRef = assertSafeStashRef(stashRef);
  assertWithinRepo(repoPath, relPath);

  const res = await runGit(repoPath, [
    'stash',
    'show',
    '-p',
    '--no-color',
    '--unified=3',
    safeRef,
    '--',
    relPath,
  ]);
  if (res.exitCode === 0 && res.stdout.trim()) {
    return parseUnifiedDiff(res.stdout, false, 'stash');
  }

  // Check if file was untracked in ^3
  const showUntracked = await runGit(repoPath, ['show', `${safeRef}^3:${relPath}`]);
  if (showUntracked.exitCode === 0) {
    const lines = showUntracked.stdout.split(/\r?\n/).slice(0, 200);
    return [
      {
        id: 'stash-untracked-1',
        header: `@@ -0,0 +1,${lines.length} @@ Stash 中的未追踪文件`,
        oldStart: 0,
        oldCount: 0,
        newStart: 1,
        newCount: lines.length,
        staged: false,
        lines: lines.map((content, idx) => ({
          type: 'add' as const,
          newLine: idx + 1,
          content,
        })),
      },
    ];
  }

  return [];
}

export async function buildRepositorySnapshot(
  repoId: string,
  name: string,
  repoPath: string,
  meta: RepoMetadata
): Promise<Repository> {
  const [statusRes, remotesRes, eolRes, branchRes, tagRes, logRes, stashRes] =
    await Promise.all([
      runGit(repoPath, ['status', '--porcelain=v2', '--branch', '-uall']),
      runGit(repoPath, ['remote', '-v']),
      runGit(repoPath, ['config', '--get', 'core.autocrlf']),
      runGit(repoPath, [
        'for-each-ref',
        '--format=%(refname)%09%(objectname:short=16)%09%(HEAD)%09%(upstream:short)%09%(upstream:track)',
        'refs/heads',
        'refs/remotes',
      ]),
      runGit(repoPath, [
        'for-each-ref',
        '--sort=-creatordate',
        '--format=%(refname:short)%09%(objectname:short=16)%09%(contents:subject)',
        'refs/tags',
      ]),
      runGit(repoPath, [
        'log',
        '-n',
        '60',
        '--all',
        '--topo-order',
        '--date=format:%Y-%m-%d %H:%M',
        '--format=%H%x1f%h%x1f%P%x1f%an%x1f%ae%x1f%ad%x1f%s%x1f%D%x1f%b%x1e',
      ]),
      runGit(repoPath, [
        'stash',
        'list',
        '--date=format:%Y-%m-%d %H:%M',
        '--format=%gd%x1f%gs%x1f%ad%x1e',
      ]),
    ]);

  // Parse Remotes
  const remoteMap = new Map<string, string>();
  if (remotesRes.exitCode === 0) {
    for (const line of remotesRes.stdout.split(/\r?\n/).filter(Boolean)) {
      const m = /^(\S+)\s+(\S+)\s+\((fetch|push)\)$/.exec(line.trim());
      if (!m) continue;
      const [, rName, rUrl, kind] = m;
      if (!remoteMap.has(rName) || kind === 'push') {
        remoteMap.set(rName, rUrl);
      }
    }
  }
  const remotes: GitRemote[] = Array.from(remoteMap.entries()).map(([rName, url]) => ({
    name: rName,
    url,
  }));
  const primaryRemoteUrl =
    remoteMap.get('origin') ?? remotes[0]?.url ?? '本地仓库 (未配置 Remote)';

  let currentBranch = 'HEAD';
  let upstreamBranch = '';
  let ahead = 0;
  let behind = 0;
  const rawFiles: {
    path: string;
    type: FileChangeType;
    stagedFlag: boolean;
    unstagedFlag: boolean;
  }[] = [];

  for (const line of statusRes.stdout.split(/\r?\n/)) {
    if (!line) continue;
    if (line.startsWith('# branch.head ')) {
      const rawHead = line.slice('# branch.head '.length).trim();
      currentBranch = rawHead === '(detached)' ? 'DETACHED HEAD' : rawHead;
    } else if (line.startsWith('# branch.upstream ')) {
      upstreamBranch = line.slice('# branch.upstream '.length).trim();
    } else if (line.startsWith('# branch.ab ')) {
      const m = /\+(\d+) -(\d+)/.exec(line);
      if (m) {
        ahead = Number(m[1]);
        behind = Number(m[2]);
      }
    } else if (line.startsWith('1 ') || line.startsWith('2 ')) {
      const cols = line.split(' ');
      const xy = cols[1];
      const rawFilePath =
        line.startsWith('2 ')
          ? line.split('\t')[0].split(' ').slice(9).join(' ')
          : cols.slice(8).join(' ');
      const filePath = unquoteGitPath(rawFilePath);
      const stagedFlag = xy[0] !== '.';
      const unstagedFlag = xy[1] !== '.';
      const char = xy[0] !== '.' ? xy[0] : xy[1];
      const mappedType: FileChangeType =
        char === 'A' ? 'A' : char === 'D' ? 'D' : char === 'R' ? 'R' : 'M';
      rawFiles.push({
        path: filePath,
        type: mappedType,
        stagedFlag,
        unstagedFlag,
      });
    } else if (line.startsWith('u ')) {
      const cols = line.split(' ');
      const filePath = unquoteGitPath(cols.slice(10).join(' '));
      rawFiles.push({
        path: filePath,
        type: 'U',
        stagedFlag: false,
        unstagedFlag: true,
      });
    } else if (line.startsWith('? ')) {
      const filePath = unquoteGitPath(line.slice(2));
      rawFiles.push({
        path: filePath,
        type: '?',
        stagedFlag: false,
        unstagedFlag: true,
      });
    }
  }

  const changes: GitFileChange[] = await runWithConcurrency(
    rawFiles.slice(0, 120),
    6,
    async (rf, idx) => {
      const isUnversioned = rf.type === '?';
      const assignedCl = isUnversioned
        ? 'cl-unversioned'
        : meta.fileChangelistMap[rf.path] &&
          meta.changelists.some((cl) => cl.id === meta.fileChangelistMap[rf.path])
        ? meta.fileChangelistMap[rf.path]
        : 'cl-default';

      if (rf.type === 'U') {
        const conflict = await getConflictDetail(repoPath, rf.path, currentBranch);
        return {
          id: `chg-${rf.path}`,
          path: rf.path,
          type: 'U',
          staged: false,
          changelistId: assignedCl,
          additions: conflict?.localLines.length ?? 0,
          deletions: conflict?.remoteLines.length ?? 0,
          hunks: [],
          conflict,
        };
      }

      const diffInfo = await getFileDiffHunks(
        repoPath,
        rf.path,
        rf.type,
        rf.stagedFlag,
        rf.unstagedFlag
      );
      return {
        id: `chg-${rf.path}`,
        path: rf.path,
        type: rf.type,
        staged: rf.stagedFlag && !rf.unstagedFlag,
        partiallyStaged: rf.stagedFlag && rf.unstagedFlag,
        changelistId: assignedCl,
        additions: diffInfo.additions,
        deletions: diffInfo.deletions,
        hunks: diffInfo.hunks,
      };
    }
  );

  // Parse Branches
  const branches: GitBranch[] = [];
  for (const line of branchRes.stdout.split(/\r?\n/).filter(Boolean)) {
    const [fullRef, oid, headMark, upstream, track] = line.split('\t');
    if (fullRef.startsWith('refs/heads/')) {
      const bName = fullRef.slice('refs/heads/'.length);
      const aMatch = /ahead (\d+)/.exec(track || '');
      const bMatch = /behind (\d+)/.exec(track || '');
      branches.push({
        name: bName,
        kind: 'local',
        commitHash: oid,
        isCurrent: headMark === '*',
        upstream: upstream || undefined,
        ahead: aMatch ? Number(aMatch[1]) : 0,
        behind: bMatch ? Number(bMatch[1]) : 0,
      });
    } else if (fullRef.startsWith('refs/remotes/')) {
      const rName = fullRef.slice('refs/remotes/'.length);
      if (rName.endsWith('/HEAD')) continue;
      branches.push({
        name: rName,
        kind: 'remote',
        remoteName: rName.split('/')[0],
        commitHash: oid,
      });
    }
  }

  // Parse Tags
  const tags: GitTag[] = [];
  for (const line of tagRes.stdout.split(/\r?\n/).filter(Boolean)) {
    const [tName, oid, msg] = line.split('\t');
    if (tName) {
      tags.push({ name: tName, commitHash: oid, message: msg || undefined });
    }
  }

  // Parse Commits (gracefully handles 0-commit / unborn HEAD repos)
  const commits: CommitNode[] = [];
  if (logRes.exitCode === 0) {
    const commitRecords = logRes.stdout.split('\x1e').filter((r) => r.trim());
    for (const rec of commitRecords) {
      const [hash, shortHash, parentsStr, author, email, timestamp, subject, deco, body] =
        rec.trim().split('\x1f');
      if (!hash) continue;
      commits.push({
        hash,
        shortHash,
        parents: parentsStr ? parentsStr.split(' ').filter(Boolean) : [],
        author: author || 'Unknown',
        email: email || '',
        timestamp: timestamp || '',
        subject: subject || '',
        body: body?.trim() || undefined,
        refs: parseRefsDecoration(deco || '', currentBranch),
        files: [], // Lazy loaded on click via /repos/:id/commits/:hash
      });
    }
  }

  // Eagerly populate first commit's changed files for instant inspector preview
  if (commits[0]) {
    commits[0].files = await getCommitFiles(repoPath, commits[0].hash);
  }

  // Parse Stashes (and eagerly populate top stash files)
  const stashes: StashEntry[] = [];
  if (stashRes.exitCode === 0) {
    const stashRecords = stashRes.stdout.split('\x1e').filter((r) => r.trim());
    stashRecords.forEach((rec, idx) => {
      const [rawRef, msg, ts] = rec.trim().split('\x1f');
      if (!rawRef) return;
      const canonicalRef = `stash@{${idx}}`;
      const branchMatch = /\bOn ([^:]+):/.exec(msg || '');
      stashes.push({
        id: `stash-${idx}`,
        index: idx,
        ref: canonicalRef,
        branch: branchMatch ? branchMatch[1] : currentBranch,
        message: msg || canonicalRef,
        timestamp: ts || '',
        files: [],
      });
    });
    if (stashes[0]) {
      stashes[0].files = await getStashFiles(repoPath, stashes[0].ref);
    }
  }

  const gitDir = resolveGitDir(repoPath);
  const isRebasing =
    fs.existsSync(path.join(gitDir, 'rebase-merge')) ||
    fs.existsSync(path.join(gitDir, 'rebase-apply'));
  const isMerging = fs.existsSync(path.join(gitDir, 'MERGE_HEAD'));
  const isCherryPicking = fs.existsSync(path.join(gitDir, 'CHERRY_PICK_HEAD'));

  const hasConflict = changes.some((c) => c.type === 'U');
  let health: RepoSyncHealth = 'CLEAN';
  if (hasConflict) health = 'CONFLICT';
  else if (isRebasing) health = 'REBASING';
  else if (ahead > 0 && behind > 0) health = 'DIVERGED';
  else if (behind > 0) health = 'BEHIND';
  else if (ahead > 0) health = 'AHEAD';
  else if (changes.length > 0) health = 'DIRTY';

  // Merge user commit history with recent real commit subjects
  const mergedHistory = Array.from(
    new Set([
      ...meta.commitHistory,
      ...commits.slice(0, 10).map((c) => c.subject).filter(Boolean),
    ])
  ).slice(0, 12);

  return {
    id: repoId,
    name,
    path: repoPath,
    remoteUrl: primaryRemoteUrl,
    remotes,
    currentBranch,
    upstreamBranch,
    ahead,
    behind,
    health,
    eolMode: eolRes.stdout.trim() === 'true' ? 'CRLF' : 'LF',
    lastSyncAt: '刚刚',
    branches,
    tags,
    commits,
    changelists: meta.changelists,
    changes,
    stashes,
    shelves: meta.shelves,
    commitHistory: mergedHistory,
    isRebasing,
    isMerging,
    isCherryPicking,
  };
}

export async function applyHunkPatch(
  repoPath: string,
  relPath: string,
  hunk: DiffHunk,
  mode: 'stage' | 'unstage' | 'rollback'
): Promise<GitCommandResult> {
  assertWithinRepo(repoPath, relPath);
  const normalizedPath = relPath.replace(/\\/g, '/');
  const patchLines = [
    `diff --git a/${normalizedPath} b/${normalizedPath}`,
    `--- a/${normalizedPath}`,
    `+++ b/${normalizedPath}`,
    hunk.header,
    ...hunk.lines.map((l) =>
      l.type === 'add' ? `+${l.content}` : l.type === 'del' ? `-${l.content}` : ` ${l.content}`
    ),
    '',
  ];
  const patchText = patchLines.join('\n');
  const tmpPatch = path.join(
    getDataDir(),
    `hunk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.patch`
  );
  fs.writeFileSync(tmpPatch, patchText, 'utf-8');

  try {
    const args = ['apply'];
    if (mode === 'stage') args.push('--cached');
    if (mode === 'unstage') args.push('--cached', '--reverse');
    if (mode === 'rollback') args.push('--reverse');
    args.push('--unidiff-zero', tmpPatch);
    return await runGit(repoPath, args);
  } finally {
    if (fs.existsSync(tmpPatch)) fs.unlinkSync(tmpPatch);
  }
}

export async function applyMultiHunkPatch(
  repoPath: string,
  relPath: string,
  hunks: DiffHunk[],
  mode: 'stage' | 'unstage'
): Promise<GitCommandResult> {
  assertWithinRepo(repoPath, relPath);
  if (hunks.length === 0) {
    return {
      command: `git apply --cached (${relPath}: 0 hunks)`,
      stdout: '',
      stderr: '',
      exitCode: 0,
      durationMs: 0,
    };
  }
  const normalizedPath = relPath.replace(/\\/g, '/');
  const sorted = [...hunks].sort((a, b) => a.oldStart - b.oldStart);
  const patchLines = [
    `diff --git a/${normalizedPath} b/${normalizedPath}`,
    `--- a/${normalizedPath}`,
    `+++ b/${normalizedPath}`,
  ];
  for (const hunk of sorted) {
    patchLines.push(hunk.header);
    for (const l of hunk.lines) {
      patchLines.push(
        l.type === 'add' ? `+${l.content}` : l.type === 'del' ? `-${l.content}` : ` ${l.content}`
      );
    }
  }
  patchLines.push('');

  const tmpPatch = path.join(
    getDataDir(),
    `hunks-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.patch`
  );
  fs.writeFileSync(tmpPatch, patchLines.join('\n'), 'utf-8');

  try {
    const baseArgs = mode === 'stage' ? ['apply', '--cached'] : ['apply', '--cached', '--reverse'];
    const primaryRes = await runGit(repoPath, [...baseArgs, tmpPatch]);
    if (primaryRes.exitCode === 0) return primaryRes;
    return await runGit(repoPath, [...baseArgs, '--unidiff-zero', tmpPatch]);
  } finally {
    if (fs.existsSync(tmpPatch)) fs.unlinkSync(tmpPatch);
  }
}

function toPosixShellSingleQuoted(value: string): string {
  const forward = value.replace(/\\/g, '/');
  return `'${forward.replace(/'/g, "'\\''")}'`;
}

export async function executeNonInteractiveRebase(
  repoPath: string,
  upstreamArg: string,
  items: RebasePlanItem[]
): Promise<GitCommandResult> {
  const safeUpstream = upstreamArg === '--root' ? '--root' : assertSafeHash(upstreamArg);
  const dataDir = getDataDir();
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const seqEditorScript = path.join(dataDir, 'dsh-seq-editor.cjs');
  const msgEditorScript = path.join(dataDir, 'dsh-msg-editor.cjs');
  const planFile = path.join(dataDir, `rebase-plan-${uniqueSuffix}.json`);

  fs.writeFileSync(
    seqEditorScript,
    `const fs = require('fs');
const todoPath = process.argv[2];
const plan = JSON.parse(fs.readFileSync(process.env.DSH_REBASE_PLAN, 'utf8'));
const lines = plan.map(item => item.action + ' ' + item.shortHash + ' ' + String(item.subject || '').replace(/[\\r\\n]+/g, ' '));
fs.writeFileSync(todoPath, lines.join('\\n') + '\\n', 'utf8');
`,
    'utf-8'
  );

  fs.writeFileSync(
    msgEditorScript,
    `const fs = require('fs');
const msgPath = process.argv[2];
const rewordQueuePath = process.env.DSH_REWORD_QUEUE;
const queue = JSON.parse(fs.readFileSync(rewordQueuePath, 'utf8'));
if (queue.length > 0) {
  const nextMsg = queue.shift();
  fs.writeFileSync(rewordQueuePath, JSON.stringify(queue), 'utf8');
  if (typeof nextMsg === 'string' && nextMsg.trim()) {
    fs.writeFileSync(msgPath, nextMsg + '\\n', 'utf-8');
  }
}
`,
    'utf-8'
  );

  const rewordQueueFile = path.join(dataDir, `reword-queue-${uniqueSuffix}.json`);
  const rewordMessages = items
    .filter((i) => i.action === 'reword' || i.action === 'squash')
    .map((i) => i.newMessage || i.subject);

  fs.writeFileSync(planFile, JSON.stringify(items), 'utf-8');
  fs.writeFileSync(rewordQueueFile, JSON.stringify(rewordMessages), 'utf-8');

  const nodeBinQuoted = toPosixShellSingleQuoted(process.execPath);
  const seqEditorCmd = `${nodeBinQuoted} ${toPosixShellSingleQuoted(seqEditorScript)}`;
  const msgEditorCmd = `${nodeBinQuoted} ${toPosixShellSingleQuoted(msgEditorScript)}`;

  try {
    return await runGit(repoPath, ['rebase', '--autostash', '-i', safeUpstream], {
      GIT_SEQUENCE_EDITOR: seqEditorCmd,
      GIT_EDITOR: msgEditorCmd,
      DSH_REBASE_PLAN: planFile,
      DSH_REWORD_QUEUE: rewordQueueFile,
    });
  } finally {
    if (fs.existsSync(planFile)) fs.unlinkSync(planFile);
    if (fs.existsSync(rewordQueueFile)) fs.unlinkSync(rewordQueueFile);
  }
}

const LOCAL_CHANGES_BLOCK_RE =
  /local changes to the following files would be overwritten|Please commit your changes or stash them|Your index contains uncommitted changes|cannot pull with rebase|You have unstaged changes|cannot pull.*uncommitted|overwritten by merge/i;

const MERGE_CONFLICT_RE =
  /CONFLICT|could not apply|Automatic merge failed|fix conflicts|unmerged files/i;

function isRepoInMergeOrRebase(repoPath: string): boolean {
  const gitDir = resolveGitDir(repoPath);
  if (!gitDir) return false;
  return (
    fs.existsSync(path.join(gitDir, 'MERGE_HEAD')) ||
    fs.existsSync(path.join(gitDir, 'rebase-merge')) ||
    fs.existsSync(path.join(gitDir, 'rebase-apply')) ||
    fs.existsSync(path.join(gitDir, 'CHERRY_PICK_HEAD'))
  );
}

function parsePorcelainStatusFlags(stdout: string): {
  hasTrackedChanges: boolean;
  hasUnmerged: boolean;
} {
  let hasTrackedChanges = false;
  let hasUnmerged = false;
  for (const line of stdout.split(/\r?\n/)) {
    if (line.length < 3) continue;
    const xy = line.slice(0, 2);
    if (xy === '??' || xy === '!!') continue;
    hasTrackedChanges = true;
    if (xy.includes('U') || xy === 'AA' || xy === 'DD') {
      hasUnmerged = true;
    }
  }
  return { hasTrackedChanges, hasUnmerged };
}

async function findStashRefByOid(repoPath: string, targetOid: string): Promise<string | null> {
  if (!targetOid) return null;
  const listRes = await runGit(repoPath, ['stash', 'list', '--format=%H\t%gd']);
  if (listRes.exitCode !== 0) return null;
  for (const line of listRes.stdout.split(/\r?\n/)) {
    const [oid, ref] = line.split('\t');
    if (oid === targetOid && ref && /^stash@\{\d+\}$/.test(ref.trim())) {
      return ref.trim();
    }
  }
  return null;
}

/**
 * Smart pull that allows pulling when the working tree has uncommitted changes
 * (both staged and unstaged) without blocking on non-conflicting local edits.
 *
 * - For `merge` / `ff-only`, tries `git pull` directly first so non-overlapping
 *   local edits and staged state are never touched. If Git reports local-change
 *   overlap, falls back to auto-stashing and restoring with `--index`.
 * - For `rebase`, automatically stashes tracked uncommitted changes, runs
 *   `git pull --rebase`, and restores them with `git stash apply --index` so
 *   both working tree edits and `git add` staged state are preserved.
 * - Only reports a conflict when remote commits genuinely conflict with local
 *   commits or local uncommitted changes; on conflict the temporary stash is
 *   kept safely in `git stash list` as backup.
 */
export async function smartPullRepo(
  repoPath: string,
  strategy: PullStrategy = 'rebase'
): Promise<GitCommandResult> {
  const pullFlag =
    strategy === 'rebase'
      ? '--rebase'
      : strategy === 'ff-only'
      ? '--ff-only'
      : '--no-rebase';

  const startedAt = Date.now();
  const [headExists, statusRes] = await Promise.all([
    hasHeadCommit(repoPath),
    runGit(repoPath, ['status', '--porcelain=v1']),
  ]);

  const { hasTrackedChanges, hasUnmerged } = parsePorcelainStatusFlags(statusRes.stdout);
  const inProgress = isRepoInMergeOrRebase(repoPath) || hasUnmerged;

  // Clean working tree (or untracked-only), unborn HEAD, or already in conflict/merge/rebase:
  // execute git pull directly.
  if (!headExists || inProgress || !hasTrackedChanges) {
    return await runGit(repoPath, ['pull', pullFlag]);
  }

  // For merge / ff-only, try direct pull first: if local uncommitted files do not overlap
  // with incoming remote changes, Git succeeds natively without touching index or stash.
  if (strategy === 'merge' || strategy === 'ff-only') {
    const directRes = await runGit(repoPath, ['pull', pullFlag]);
    if (directRes.exitCode === 0) {
      return directRes;
    }
    const directOut = `${directRes.stdout}\n${directRes.stderr}`;
    if (!LOCAL_CHANGES_BLOCK_RE.test(directOut)) {
      return directRes;
    }
    // Fall through to smart autostash when local edits overlap incoming files.
  }

  const stashMsg = `dsh-autostash: git pull ${pullFlag} ${randomUUID()}`;
  const stashPushRes = await runGit(repoPath, ['stash', 'push', '-m', stashMsg]);
  if (stashPushRes.exitCode !== 0) {
    // If stash push itself fails (e.g. broken index), fall back to direct pull so user sees exact git error.
    return await runGit(repoPath, ['pull', pullFlag]);
  }

  // An external Git process can push to the same stash stack at any time.
  // Identify our own entry, apply its immutable object id, and only drop a
  // freshly resolved entry. Never substitute the current stash top.
  const entries = await runGit(repoPath, ['stash', 'list', '--format=%H%x09%gs']);
  const oid = entries.stdout.split(/\r?\n/).find(line => line.endsWith(stashMsg))?.split('\t')[0];
  if (!oid || entries.exitCode !== 0) {
    return {
      ...stashPushRes, exitCode: 1, durationMs: Date.now() - startedAt,
      stderr: `未能确认本次自动储藏记录，已停止拉取。请在储藏列表中核对 ${stashMsg}。`,
    };
  }
  const dropOwnStash = async () => {
    const ref = await findStashRefByOid(repoPath, oid);
    if (ref) await runGit(repoPath, ['stash', 'drop', ref]);
  };
  const pullRes = await runGit(repoPath, ['pull', pullFlag]);
  const stashRef = (await findStashRefByOid(repoPath, oid)) ?? oid;

  // Pull failed
  if (pullRes.exitCode !== 0) {
    const postStatus = await runGit(repoPath, ['status', '--porcelain=v1']);
    const postFlags = parsePorcelainStatusFlags(postStatus.stdout);
    const pullOut = `${pullRes.stdout}\n${pullRes.stderr}`;
    const enteredConflict =
      isRepoInMergeOrRebase(repoPath) ||
      postFlags.hasUnmerged ||
      MERGE_CONFLICT_RE.test(pullOut);

    if (enteredConflict) {
      const note = `[自动暂存提示] 拉取合并发生冲突，原有的本地未提交变更已安全保留在 Stash (${stashRef}) 中，解决冲突后可在 Stash 面板恢复。`;
      return {
        command: `git pull ${pullFlag} (smart-autostash)`,
        stdout: pullRes.stdout,
        stderr: [pullRes.stderr, note].filter(Boolean).join('\n'),
        exitCode: pullRes.exitCode,
        durationMs: Date.now() - startedAt,
      };
    }

    // Non-conflict pull failure (network/auth/no-upstream/non-ff): immediately restore local edits + index.
    let restored = false;
    const restoreIdx = await runGit(repoPath, ['stash', 'apply', '--index', oid]);
    if (restoreIdx.exitCode === 0) {
      restored = true;
    } else {
      const restoreWt = await runGit(repoPath, ['stash', 'apply', oid]);
      if (restoreWt.exitCode === 0) restored = true;
    }
    if (restored) {
      await dropOwnStash();
    }
    const note = restored
      ? '[自动暂存提示] 拉取未完成，已自动恢复原有的本地未提交变更与暂存状态。'
      : `[自动暂存提示] 拉取未完成，原有本地变更保存在 Stash (${stashRef}) 中，请手动恢复。`;
    return {
      command: `git pull ${pullFlag} (smart-autostash)`,
      stdout: pullRes.stdout,
      stderr: [pullRes.stderr, note].filter(Boolean).join('\n'),
      exitCode: pullRes.exitCode,
      durationMs: Date.now() - startedAt,
    };
  }

  // Pull succeeded -> restore stashed changes while preserving staged (--index) state.
  const applyIdx = await runGit(repoPath, ['stash', 'apply', '--index', oid]);
  if (applyIdx.exitCode === 0) {
    await dropOwnStash();
    const note = '[自动暂存] 已自动暂存并完整恢复本地未提交变更（含 git add 暂存状态）。';
    return {
      command: `git pull ${pullFlag} (smart-autostash)`,
      stdout: [pullRes.stdout, note].filter(Boolean).join('\n'),
      stderr: pullRes.stderr,
      exitCode: 0,
      durationMs: Date.now() - startedAt,
    };
  }

  // Check if `--index` already wrote conflict markers or aborted cleanly before modifying files.
  const midStatus = await runGit(repoPath, ['status', '--porcelain=v1']);
  const midFlags = parsePorcelainStatusFlags(midStatus.stdout);

  if (!midFlags.hasUnmerged) {
    const applyWt = await runGit(repoPath, ['stash', 'apply', oid]);
    if (applyWt.exitCode === 0) {
      await dropOwnStash();
      const note =
        '[自动暂存] 已拉取远程提交并恢复本地未提交变更（部分暂存区与远程变更重叠，已合并到工作区）。';
      return {
        command: `git pull ${pullFlag} (smart-autostash)`,
        stdout: [pullRes.stdout, note].filter(Boolean).join('\n'),
        stderr: pullRes.stderr,
        exitCode: 0,
        durationMs: Date.now() - startedAt,
      };
    }

    const conflictDetail = [applyWt.stdout, applyWt.stderr].filter(Boolean).join('\n');
    const note = `CONFLICT: 远程提交拉取成功，但自动恢复本地未提交变更时与远程提交产生冲突。请解决工作区冲突（原始本地变更已安全保留在 Stash ${stashRef} 中）。`;
    return {
      command: `git pull ${pullFlag} (smart-autostash)`,
      stdout: pullRes.stdout,
      stderr: [pullRes.stderr, conflictDetail, note].filter(Boolean).join('\n'),
      exitCode: applyWt.exitCode || 1,
      durationMs: Date.now() - startedAt,
    };
  }

  const conflictDetail = [applyIdx.stdout, applyIdx.stderr].filter(Boolean).join('\n');
  const note = `CONFLICT: 远程提交拉取成功，但自动恢复本地未提交变更时发生冲突。请解决工作区冲突（原始本地变更已安全保留在 Stash ${stashRef} 中）。`;
  return {
    command: `git pull ${pullFlag} (smart-autostash)`,
    stdout: pullRes.stdout,
    stderr: [pullRes.stderr, conflictDetail, note].filter(Boolean).join('\n'),
    exitCode: applyIdx.exitCode || 1,
    durationMs: Date.now() - startedAt,
  };
}

/**
 * Resolves original paths for any renamed (`R`) entries among `targetPaths`
 * using `git status --porcelain=v2`.
 */
export async function getRenamedOrigPaths(
  repoPath: string,
  targetPaths: string[]
): Promise<Map<string, string>> {
  const result = new Map<string, string>();
  if (targetPaths.length === 0) return result;
  const targetSet = new Set(targetPaths.map((p) => p.replace(/\\/g, '/')));
  const res = await runGit(repoPath, ['status', '--porcelain=v2']);
  if (res.exitCode !== 0) return result;
  for (const line of res.stdout.split(/\r?\n/)) {
    if (!line.startsWith('2 ')) continue;
    const tabIdx = line.indexOf('\t');
    if (tabIdx < 0) continue;
    const leftPart = line.slice(0, tabIdx);
    const origRaw = line.slice(tabIdx + 1);
    const newRaw = leftPart.split(' ').slice(9).join(' ');
    const newPath = unquoteGitPath(newRaw).replace(/\\/g, '/');
    const origPath = unquoteGitPath(origRaw).replace(/\\/g, '/');
    if (targetSet.has(newPath) && origPath) {
      result.set(newPath, origPath);
    }
  }
  return result;
}


