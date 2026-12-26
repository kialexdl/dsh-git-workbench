import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { canonicalizePath, type StoredWorkspace, type StoredRepoRef } from './workspaceStore.ts';

export interface SessionLocation {
  cwd: string;
  name?: string;
  identity: string;
  hostWorkspaceId?: string;
  envId?: string;
  roots: string[];
  warning?: string;
  previewOnly: boolean;
}

export function pathKey(p: string): string {
  const canonical = canonicalizePath(p);
  return process.platform === 'win32' ? canonical.toLowerCase() : canonical;
}

function digest(parts: unknown[]): string {
  return createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0, 24);
}

// The workspace owns the configuration. A moved checkout and a second window
// with a different directory selection must not overwrite one another.
export function describeView(location: SessionLocation, include: boolean) {
  const root = canonicalizePath(location.cwd);
  const keys = new Set([pathKey(root)]);
  const extraPaths: string[] = [];
  const unavailable: string[] = [];
  for (const raw of location.roots) {
    if (!path.isAbsolute(raw)) continue;
    const real = canonicalizePath(raw);
    const key = pathKey(real);
    if (keys.has(key)) continue;
    keys.add(key);
    extraPaths.push(real);
    try {
      if (!fs.statSync(real).isDirectory()) throw new Error();
      fs.accessSync(real, fs.constants.R_OK | fs.constants.X_OK);
    } catch {
      unavailable.push(real);
    }
  }
  const included = include && extraPaths.length > 0;
  const id = 'dsh-' + digest([location.identity, pathKey(root), included, location.previewOnly]);
  const revision = digest([id, location.envId, extraPaths, unavailable, location.previewOnly, location.warning]);
  return {id, scope: {
    hostWorkspaceId: location.hostWorkspaceId, revision, included, extraPaths, unavailable,
    primaryRepoIds: [] as string[], previewOnly: location.previewOnly, warning: location.warning,
  }};
}

export function validateScope(ws: StoredWorkspace, location: SessionLocation | null, revision: string | null, write: boolean) {
  if (!ws.scope || !location) throw new Error('找不到会话工作区，请重新打开工作台。');
  const view = describeView(location, ws.scope.included);
  if (ws.id !== view.id || view.scope.revision !== revision || revision !== ws.scope.revision) {
    throw new Error('会话目录或工作区配置已变化，请刷新后重试。');
  }
  if (write && ws.scope.previewOnly) throw new Error('会话目录尚未确认，当前只能预览。请打开会话后刷新。');
  if (!fs.statSync(ws.rootPath).isDirectory()) throw new Error('会话目录不可用。');
}

export function checkedTargets(ws: StoredWorkspace, ids: unknown): StoredRepoRef[] {
  if (!Array.isArray(ids) || !ids.length) throw new Error('请先勾选要操作的仓库。');
  const selected = new Set(ids);
  const targets = ws.repos.filter(r => selected.has(r.id));
  if (targets.length !== selected.size) throw new Error('所选仓库不在当前工作区，已取消操作。');
  for (const repo of targets) {
    const key = process.platform === 'win32' ? repo.path.toLowerCase() : repo.path;
    if (pathKey(repo.path) !== key || !fs.existsSync(path.join(repo.path, '.git'))) {
      throw new Error('仓库路径已变化或不可用，请刷新后重新选择。');
    }
  }
  return targets;
}
