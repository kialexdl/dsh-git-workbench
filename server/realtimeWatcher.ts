import fs from 'node:fs';
import path from 'node:path';
import type { ServerResponse } from 'node:http';
import type { StoredWorkspace } from './workspaceStore.ts';
import { resolveGitDir } from './gitCli.ts';

const MIN_INTERVAL_SEC = 60;
const MAX_INTERVAL_SEC = 300;
const DEFAULT_INTERVAL_SEC = 120;
const BURST_DEBOUNCE_MS = 3000;

export function clampWatchIntervalSec(sec?: number): number {
  const n = Number(sec);
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_INTERVAL_SEC;
  return Math.min(MAX_INTERVAL_SEC, Math.max(MIN_INTERVAL_SEC, Math.round(n)));
}

function isIgnoredWatchFilename(filename: string | Buffer | null | undefined, isGitDir: boolean): boolean {
  if (!filename) return false;
  const name = filename.toString().replace(/\\/g, '/');
  const base = path.posix.basename(name);

  if (
    base.endsWith('.lock') ||
    base.endsWith('.tmp') ||
    base.endsWith('.swp') ||
    base.endsWith('~') ||
    base === '.DS_Store' ||
    base === 'Thumbs.db'
  ) {
    return true;
  }

  if (
    name === 'node_modules' ||
    name.startsWith('node_modules/') ||
    name === 'dist' ||
    name.startsWith('dist/') ||
    name === '.git' ||
    name.startsWith('.git/')
  ) {
    return true;
  }

  if (isGitDir) {
    // Ignore transient files written by git status / git fetch / gc so background checks never self-trigger
    if (
      base === 'FETCH_HEAD' ||
      base === 'ORIG_HEAD' ||
      base === 'COMMIT_EDITMSG' ||
      base === 'AUTO_MERGE' ||
      base === 'gc.pid' ||
      base === 'index' ||
      name.startsWith('logs/') ||
      name.startsWith('objects/')
    ) {
      return true;
    }
  }

  return false;
}

class RealtimeWatcher {
  private clients = new Set<ServerResponse>();
  private watchers: fs.FSWatcher[] = [];
  private debounceTimers = new Map<string, NodeJS.Timeout>();
  private lastBroadcastAt = new Map<string, number>();
  private suppressedUntil = new Map<string, number>();
  private watchedWorkspaceId: string | null = null;
  private watchedSignature = '';
  private minIntervalMs = DEFAULT_INTERVAL_SEC * 1000;

  addClient(res: ServerResponse): void {
    this.clients.add(res);
    res.on('close', () => {
      this.clients.delete(res);
    });
  }

  broadcast(event: string, payload: unknown): void {
    const data = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
    for (const client of this.clients) {
      try {
        client.write(data);
      } catch {
        this.clients.delete(client);
      }
    }
  }

  suppressRepo(repoId: string, durationMs = 8000): void {
    const until = Date.now() + durationMs;
    const prev = this.suppressedUntil.get(repoId) ?? 0;
    if (until > prev) {
      this.suppressedUntil.set(repoId, until);
    }
  }

  setMinIntervalSec(sec: number): void {
    this.minIntervalMs = clampWatchIntervalSec(sec) * 1000;
  }

  watchWorkspace(workspace: StoredWorkspace | null): void {
    if (workspace) {
      this.minIntervalMs = clampWatchIntervalSec(workspace.autoFetchSec) * 1000;
    }

    const nextSignature = workspace
      ? `${workspace.id}:${workspace.repos.map((r) => `${r.id}@${r.path}`).join('|')}`
      : '';

    if (
      this.watchedWorkspaceId === (workspace?.id ?? null) &&
      this.watchedSignature === nextSignature &&
      (this.watchers.length > 0 || (workspace?.repos.length ?? 0) === 0)
    ) {
      return;
    }

    this.stopWatchers();
    this.watchedWorkspaceId = workspace?.id ?? null;
    this.watchedSignature = nextSignature;

    if (!workspace) return;

    for (const repo of workspace.repos) {
      if (!fs.existsSync(repo.path)) continue;

      const scheduleBroadcast = () => {
        const now = Date.now();
        if (now < (this.suppressedUntil.get(repo.id) ?? 0)) {
          return;
        }

        const prev = this.debounceTimers.get(repo.id);
        if (prev) clearTimeout(prev);

        const lastAt = this.lastBroadcastAt.get(repo.id) ?? 0;
        const remainingCooldown = Math.max(0, lastAt + this.minIntervalMs - now);
        const delayMs = Math.max(BURST_DEBOUNCE_MS, remainingCooldown);

        const timer = setTimeout(() => {
          this.debounceTimers.delete(repo.id);
          if (Date.now() < (this.suppressedUntil.get(repo.id) ?? 0)) {
            return;
          }
          this.lastBroadcastAt.set(repo.id, Date.now());
          this.broadcast('repo:changed', {
            workspaceId: workspace.id,
            repoId: repo.id,
            repoName: repo.name,
            timestamp: new Date().toISOString(),
          });
        }, delayMs);

        this.debounceTimers.set(repo.id, timer);
      };

      const gitDir = resolveGitDir(repo.path);
      for (const [target, isGitDir] of [
        [repo.path, false],
        [gitDir, true],
      ] as const) {
        if (!fs.existsSync(target) || !fs.statSync(target).isDirectory()) continue;
        try {
          const w = fs.watch(target, { persistent: false }, (_eventType, filename) => {
            if (isIgnoredWatchFilename(filename, isGitDir)) return;
            scheduleBroadcast();
          });
          w.on('error', () => {});
          this.watchers.push(w);
        } catch {
          // Ignore watch errors on unsupported paths
        }
      }
    }
  }

  stopWatchers(): void {
    for (const w of this.watchers) {
      try {
        w.close();
      } catch {
        // ignore
      }
    }
    this.watchers = [];
    for (const t of this.debounceTimers.values()) {
      clearTimeout(t);
    }
    this.debounceTimers.clear();
  }
}

export const realtimeWatcher = new RealtimeWatcher();
