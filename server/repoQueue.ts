import fs from 'node:fs';
import path from 'node:path';
import { resolveGitDir } from './gitCli.ts';
import { pathKey } from './sessionScope.ts';

// Linked worktrees have separate indexes but share branches, refs and stash.
// Serialize writes within this plugin process while allowing independent repos to proceed.
const tails = new Map<string, Promise<void>>();

function sharedGitDir(repoPath: string): string {
  const dir = resolveGitDir(repoPath);
  const marker = path.join(dir, 'commondir');
  return pathKey(fs.existsSync(marker) ? path.resolve(dir, fs.readFileSync(marker, 'utf8').trim()) : dir);
}

export async function withRepoLock<T>(repoPath: string, task: () => Promise<T>): Promise<T> {
  const key = sharedGitDir(repoPath);
  const previous = tails.get(key) ?? Promise.resolve();
  let release!: () => void;
  const turn = new Promise<void>(resolve => { release = resolve; });
  tails.set(key, turn);
  await previous;
  try {
    return await task();
  } finally {
    release();
    if (tails.get(key) === turn) tails.delete(key);
  }
}
