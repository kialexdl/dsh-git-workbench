import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Changelist, ShelfEntry, WorkspaceScope } from '../src/types/git.ts';

export function canonicalizePath(targetPath: string): string {
  const resolved = path.resolve(targetPath);
  try {
    return fs.realpathSync.native ? fs.realpathSync.native(resolved) : fs.realpathSync(resolved);
  } catch {
    return resolved;
  }
}

export function stableWorkspaceId(canonicalRootPath: string): string {
  const key = process.platform === 'win32' ? canonicalRootPath.toLowerCase() : canonicalRootPath;
  const hash = createHash('sha1').update(key).digest('hex').slice(0, 12);
  return `ws-${hash}`;
}

export function stableRepoId(canonicalRepoPath: string): string {
  const key = process.platform === 'win32' ? canonicalRepoPath.toLowerCase() : canonicalRepoPath;
  const hash = createHash('sha1').update(key).digest('hex').slice(0, 12);
  return `repo-${hash}`;
}

export interface StoredRepoRef {
  id: string;
  name: string;
  path: string;
}

export interface StoredWorkspace {
  scope?: WorkspaceScope;
  id: string;
  name: string;
  rootPath: string;
  scanDepth: number;
  autoFetchSec: number;
  description: string;
  repos: StoredRepoRef[];
}

export interface RepoMetadata {
  changelists: Changelist[];
  fileChangelistMap: Record<string, string>; // relPath -> changelistId
  shelves: ShelfEntry[];
  commitHistory: string[];
}

export interface StoreData {
  workspaces: StoredWorkspace[];
  activeWorkspaceId: string | null;
  repoMeta: Record<string, RepoMetadata>;
}

const DEFAULT_DATA_DIR =
  process.env.DSH_DATA_DIR || path.join(os.homedir(), '.dsh-git-workbench');

export function getDataDir(): string {
  if (!fs.existsSync(DEFAULT_DATA_DIR)) {
    fs.mkdirSync(DEFAULT_DATA_DIR, { recursive: true });
  }
  return DEFAULT_DATA_DIR;
}

function getStoreFilePath(): string {
  return path.join(getDataDir(), 'store.json');
}

export function getShelvesDir(): string {
  const dir = path.join(getDataDir(), 'shelves');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

export function loadStore(): StoreData {
  const filePath = getStoreFilePath();
  if (!fs.existsSync(filePath)) {
    return {
      workspaces: [],
      activeWorkspaceId: null,
      repoMeta: {},
    };
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as StoreData;
    return {
      workspaces: Array.isArray(parsed.workspaces) ? parsed.workspaces : [],
      activeWorkspaceId: parsed.activeWorkspaceId ?? null,
      repoMeta: parsed.repoMeta ?? {},
    };
  } catch {
    throw new Error('无法读取工作台存储文件，已停止写入，请检查 ' + filePath);
  }
}

export function saveStore(data: StoreData): void {
  const filePath = getStoreFilePath();
  const payload = JSON.stringify(data, null, 2);
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}-${Math.random().toString(36).slice(2, 6)}.tmp`;
  try {
    fs.writeFileSync(tmpPath, payload, 'utf-8');
    fs.renameSync(tmpPath, filePath);
  } catch {
    // Windows AV/watcher lock fallback: write target directly
    fs.writeFileSync(filePath, payload, 'utf-8');
  } finally {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {
      // ignore cleanup failure
    }
  }
}

export function getOrInitRepoMeta(store: StoreData, repoId: string): RepoMetadata {
  if (!store.repoMeta[repoId]) {
    store.repoMeta[repoId] = {
      changelists: [
        { id: 'cl-default', name: 'Changes', isDefault: true },
        {
          id: 'cl-unversioned',
          name: 'Unversioned Files',
          isDefault: false,
          isSystemUnversioned: true,
        },
      ],
      fileChangelistMap: {},
      shelves: [],
      commitHistory: [],
    };
  }
  return store.repoMeta[repoId];
}

export function scanGitRepositories(
  rootPath: string,
  maxDepth = 2
): { name: string; path: string }[] {
  const resolvedRoot = path.resolve(rootPath);
  if (!fs.existsSync(resolvedRoot) || !fs.statSync(resolvedRoot).isDirectory()) {
    throw new Error(`目录不存在或无法访问: ${resolvedRoot}`);
  }

  const results: { name: string; path: string }[] = [];
  const skipDirs = new Set([
    'node_modules',
    '.git',
    'dist',
    'build',
    'target',
    '.venv',
    'venv',
    '__pycache__',
  ]);

  function walk(currentDir: string, depth: number) {
    const gitMarker = path.join(currentDir, '.git');
    if (fs.existsSync(gitMarker)) {
      results.push({
        name: path.basename(currentDir),
        path: currentDir,
      });
      return; // Do not recurse inside a git repo unless submodules are separate
    }

    if (depth >= maxDepth) return;

    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(currentDir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (skipDirs.has(entry.name)) continue;
      walk(path.join(currentDir, entry.name), depth + 1);
    }
  }

  walk(resolvedRoot, 0);
  return results.sort((a, b) => a.name.localeCompare(b.name));
}
