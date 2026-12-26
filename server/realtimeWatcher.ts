import fs from 'node:fs';
import path from 'node:path';
import type { ServerResponse } from 'node:http';
import { canonicalizePath, type StoredRepoRef, type StoredWorkspace } from './workspaceStore.ts';
import { resolveGitDir } from './gitCli.ts';

const MIN_INTERVAL_SEC = 60;
const MAX_INTERVAL_SEC = 300;
const DEFAULT_INTERVAL_SEC = 120;
const BURST_DEBOUNCE_MS = 350;
const IGNORED_TREE = /(?:^|[\\/])(?:\.git|node_modules|dist)(?:[\\/]|$)/;

export function clampWatchIntervalSec(sec?: number): number {
  const n = Number(sec);
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_INTERVAL_SEC;
  return Math.min(MAX_INTERVAL_SEC, Math.max(MIN_INTERVAL_SEC, Math.round(n)));
}

function isIgnoredWatchFilename(filename: string | Buffer | null, isGitDir: boolean): boolean {
  if (!filename) return false;
  const name = filename.toString().replace(/\\/g, '/');
  const base = path.posix.basename(name);
  if (IGNORED_TREE.test(name) || /(?:\.tmp|\.swp|~)$/.test(base) || base === '.DS_Store' || base === 'Thumbs.db') {
    return true;
  }
  // Only Git's own locks are transient. Files such as yarn.lock are real working tree changes.
  return isGitDir && (
    base.endsWith('.lock') || base === 'FETCH_HEAD' || base === 'ORIG_HEAD' ||
    base === 'COMMIT_EDITMSG' || base === 'AUTO_MERGE' || base === 'gc.pid' ||
    base === 'index' || /^(logs|objects)(\/|$)/.test(name)
  );
}

interface WorkspaceChannel {
  id: string;
  clients: Set<ServerResponse>;
  repos: Map<string, Subscription>;
  intervalMs: number;
}

// Physical watcher lifetime follows workspace memberships, independently of client count.
interface WorktreeWatch {
  key: string;
  handles: Map<string, fs.FSWatcher>;
  subscriptions: Set<Subscription>;
  suppressedUntil: number;
}

interface Subscription {
  channel: WorkspaceChannel;
  repo: StoredRepoRef;
  watch: WorktreeWatch;
  timer?: NodeJS.Timeout;
  lastSentAt?: number;
}

class RealtimeWatcher {
  private channels = new Map<string, WorkspaceChannel>();
  private worktrees = new Map<string, WorktreeWatch>();
  private disconnect = new WeakMap<ServerResponse, () => void>();

  addClient(res: ServerResponse, workspace: StoredWorkspace): void {
    if (res.destroyed || res.writableEnded) return;
    this.disconnect.get(res)?.();
    let channel = this.channels.get(workspace.id);
    if (!channel) {
      channel = { id: workspace.id, clients: new Set(), repos: new Map(), intervalMs: 0 };
      this.channels.set(workspace.id, channel);
    }
    channel.clients.add(res);
    const unsubscribe = () => {
      res.off('close', unsubscribe);
      res.off('finish', unsubscribe);
      res.off('error', unsubscribe);
      this.disconnect.delete(res);
      channel.clients.delete(res);
      if (!channel.clients.size) {
        this.channels.delete(channel.id);
        for (const sub of channel.repos.values()) this.detach(sub);
      }
    };
    this.disconnect.set(res, unsubscribe);
    res.once('close', unsubscribe);
    res.once('finish', unsubscribe);
    res.once('error', unsubscribe);
    this.watchWorkspace(workspace);
  }

  suppressRepo(repoId: string, durationMs = 8000): void {
    const until = Date.now() + durationMs;
    for (const channel of this.channels.values()) {
      const watch = channel.repos.get(repoId)?.watch;
      if (watch) watch.suppressedUntil = Math.max(watch.suppressedUntil, until);
    }
  }

  setMinIntervalSec(sec: number, workspaceId?: string): void {
    const intervalMs = clampWatchIntervalSec(sec) * 1000;
    for (const channel of this.channels.values()) {
      if (workspaceId !== undefined && channel.id !== workspaceId) continue;
      if (channel.intervalMs === intervalMs) continue;
      channel.intervalMs = intervalMs;
      for (const sub of channel.repos.values()) {
        if (sub.timer) this.schedule(sub);
      }
    }
  }

  // Resolving another tab must never switch or stop this tab's watches.
  watchWorkspace(workspace: StoredWorkspace | null): void {
    if (!workspace) return;
    const channel = this.channels.get(workspace.id);
    if (!channel) return;
    this.setMinIntervalSec(workspace.autoFetchSec, workspace.id);

    const roots = new Set<string>();
    const ids = new Set<string>();
    for (const repo of workspace.repos) {
      const root = canonicalizePath(repo.path);
      const key = process.platform === 'win32' ? root.toLowerCase() : root;
      if (roots.has(key) || ids.has(repo.id)) continue;
      roots.add(key);
      ids.add(repo.id);
      const previous = channel.repos.get(repo.id);
      if (previous && previous.watch.key !== key) this.detach(previous);

      let watch = this.worktrees.get(key);
      if (!watch) {
        watch = { key, handles: new Map(), subscriptions: new Set(), suppressedUntil: 0 };
        this.worktrees.set(key, watch);
      }
      const sub = channel.repos.get(repo.id) ?? { channel, repo, watch };
      sub.repo = repo;
      channel.repos.set(repo.id, sub);
      watch.subscriptions.add(sub);
      this.ensureHandle(watch, root, false);
      this.ensureHandle(watch, resolveGitDir(root), true);
    }
    for (const [id, sub] of channel.repos) {
      if (!ids.has(id)) this.detach(sub);
    }
  }

  private ensureHandle(watch: WorktreeWatch, target: string, isGitDir: boolean): void {
    if (watch.handles.has(target)) return;
    try {
      if (!fs.statSync(target, { throwIfNoEntry: false })?.isDirectory()) return;
      const options = {
        persistent: false,
        recursive: !isGitDir,
        ignore: isGitDir ? undefined : IGNORED_TREE,
      };
      const handle = fs.watch(target, options, (_eventType, filename) => {
        // Background Git commands may modify metadata. Never discard a user's file edit
        // or cancel an already queued refresh when another command starts.
        if (isGitDir && Date.now() < watch.suppressedUntil) return;
        if (isIgnoredWatchFilename(filename, isGitDir)) return;
        for (const sub of watch.subscriptions) this.schedule(sub);
      });
      watch.handles.set(target, handle);
      handle.once('error', () => {
        handle.close();
        watch.handles.delete(target);
      });
    } catch {
      // A deleted or unsupported path can be retried on the next resolution.
    }
  }

  private schedule(sub: Subscription): void {
    clearTimeout(sub.timer);
    const remaining = sub.lastSentAt === undefined ? 0 : sub.lastSentAt + sub.channel.intervalMs - Date.now();
    sub.timer = setTimeout(() => {
      sub.timer = undefined;
      sub.lastSentAt = Date.now();
      const { channel, repo } = sub;
      const data = JSON.stringify({
        workspaceId: channel.id,
        repoId: repo.id,
        repoName: repo.name,
        timestamp: new Date(sub.lastSentAt).toISOString(),
      });
      for (const client of channel.clients) {
        try {
          if (!client.destroyed && !client.writableEnded) {
            client.write(`event: repo:changed\ndata: ${data}\n\n`);
            continue;
          }
        } catch {
          client.destroy();
        }
        this.disconnect.get(client)?.();
      }
    }, Math.max(BURST_DEBOUNCE_MS, remaining));
    sub.timer.unref();
  }

  private detach(sub: Subscription): void {
    clearTimeout(sub.timer);
    sub.channel.repos.delete(sub.repo.id);
    const { watch } = sub;
    watch.subscriptions.delete(sub);
    if (watch.subscriptions.size) return;
    this.worktrees.delete(watch.key);
    for (const handle of watch.handles.values()) handle.close();
    watch.handles.clear();
  }

  removeWorkspace(id: string): void {
    const channel = this.channels.get(id);
    if (!channel) return;
    for (const client of channel.clients) {
      this.disconnect.get(client)?.();
      if (!client.destroyed && !client.writableEnded) client.end();
    }
  }

  stopWatchers(): void {
    for (const id of this.channels.keys()) this.removeWorkspace(id);
  }
}

export const realtimeWatcher = new RealtimeWatcher();
