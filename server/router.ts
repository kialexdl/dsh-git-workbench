import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  applyHunkPatch,
  applyMultiHunkPatch,
  assertSafeHash,
  assertSafeRef,
  assertSafeStashRef,
  assertWithinRepo,
  assertWithinRepoReal,
  buildRepositorySnapshot,
  executeNonInteractiveRebase,
  getCommitFileDiff,
  getCommitFiles,
  getRenamedOrigPaths,
  getStashFileDiff,
  getStashFiles,
  hasHeadCommit,
  parseUnifiedDiff,
  resolveGitDir,
  runGit,
  smartPullRepo,
} from './gitCli.ts';
import { createRealLocalTestWorkspace } from './demoInitializer.ts';
import { clampWatchIntervalSec, realtimeWatcher } from './realtimeWatcher.ts';
import {
  canonicalizePath,
  getOrInitRepoMeta,
  getShelvesDir,
  loadStore,
  saveStore,
  scanGitRepositories,
  stableRepoId,
  stableWorkspaceId,
  type StoredRepoRef,
  type StoredWorkspace,
} from './workspaceStore.ts';
import type {
  CommitSelectionPayload,
  DiffHunk,
  EnvironmentInfo,
  PullStrategy,
  RebasePlanItem,
  Workspace,
} from '../src/types/git.ts';

import { withRepoLock } from './repoQueue.ts';
import { checkedTargets, describeView, pathKey, validateScope, type SessionLocation } from './sessionScope.ts';

export interface GitWorkbenchHandlerOptions {
  resolveSession?: (sessionId: string) => Promise<SessionLocation | null>;
}

async function discoverWorkspaceRepositories(
  canonicalRoot: string,
  scanDepth = 2
): Promise<{ name: string; path: string }[]> {
  const discovered = scanGitRepositories(canonicalRoot, scanDepth).map((r) => ({
    name: r.name,
    path: canonicalizePath(r.path),
  }));

  const seen = new Set(discovered.map((r) => pathKey(r.path)));

  // If the session cwd is a subdirectory inside an enclosing git repo, resolve the repo top-level too
  if (discovered.length === 0 || !seen.has(pathKey(canonicalRoot))) {
    try {
      const topRes = await runGit(canonicalRoot, ['rev-parse', '--show-toplevel']);
      if (topRes.exitCode === 0 && topRes.stdout.trim()) {
        const topPath = canonicalizePath(topRes.stdout.trim());
        if (fs.existsSync(path.join(topPath, '.git')) && !seen.has(pathKey(topPath))) {
          seen.add(pathKey(topPath));
          discovered.unshift({
            name: path.basename(topPath) || topPath,
            path: topPath,
          });
        }
      }
    } catch {
      // ignore if directory is outside any git repository
    }
  }

  return discovered;
}

async function resolveOrCreateWorkspaceForPath(
  rawRootPath: string,
  opts?: { name?: string; scanDepth?: number; session?: SessionLocation; include?: boolean }
): Promise<{
  workspace: Workspace;
  resolvedPath: string;
  hasGitRepos: boolean;
}> {
  const canonicalRoot = canonicalizePath(rawRootPath);
  if (!fs.existsSync(canonicalRoot) || !fs.statSync(canonicalRoot).isDirectory()) {
    throw new Error(`会话目录不存在或无法访问: ${canonicalRoot}`);
  }

  const scanDepth = Math.min(4, Math.max(1, Number(opts?.scanDepth) || 2));
  const view = opts?.session && describeView(opts.session, !!opts.include);
  const primary = await discoverWorkspaceRepositories(canonicalRoot, scanDepth);
  const found = new Map(primary.map(r => [pathKey(r.path), r]));
  if (view?.scope.included) {
    for (const extra of view.scope.extraPaths) {
      if (view.scope.unavailable.includes(extra)) continue;
      for (const repo of await discoverWorkspaceRepositories(extra, scanDepth)) {
        found.set(pathKey(repo.path), repo);
      }
    }
  }
  // Finish asynchronous discovery before taking a fresh, synchronous store snapshot.
  const store = loadStore();
  const previous = new Map<string, string>();
  for (const ws of store.workspaces) {
    for (const repo of ws.repos) {
      const key = pathKey(repo.path);
      if (!previous.has(key) || store.repoMeta[repo.id]) previous.set(key, repo.id);
    }
  }
  const repos = [...found].map(([key, repo]) => ({
    ...repo, id: previous.get(key) ?? stableRepoId(repo.path),
  }));
  if (view) view.scope.primaryRepoIds = repos.slice(0, primary.length).map(r => r.id);
  const existing = store.workspaces.find(w => view ? w.id === view.id :
    !w.scope && pathKey(w.rootPath) === pathKey(canonicalRoot));
  const targetWs: StoredWorkspace = {
    id: view?.id ?? existing?.id ?? stableWorkspaceId(canonicalRoot),
    name: opts?.name?.trim() || existing?.name || path.basename(canonicalRoot) || canonicalRoot,
    rootPath: canonicalRoot,
    scanDepth,
    autoFetchSec: clampWatchIntervalSec(existing?.autoFetchSec),
    description: existing?.description ?? `会话工作区 (${canonicalRoot})`,
    scope: view?.scope,
    repos,
  };
  if (existing) Object.assign(existing, targetWs);
  else store.workspaces.push(targetWs);
  if (!view) store.activeWorkspaceId = targetWs.id;
  saveStore(store);
  realtimeWatcher.watchWorkspace(targetWs);

  const hydrated = await hydrateWorkspace(targetWs);
  return {
    workspace: hydrated,
    resolvedPath: canonicalRoot,
    hasGitRepos: hydrated.repos.length > 0,
  };
}

const MAX_JSON_BODY_BYTES = 5 * 1024 * 1024;
const KNOWN_PREFIXES = ['/api/dsh-git-workbench', '/api'];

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
      const item = items[currentIndex];
      results[currentIndex] = await worker(item, currentIndex);
    }
  });

  await Promise.all(runners);
  return results;
}

async function hydrateWorkspace(ws: StoredWorkspace): Promise<Workspace> {
  const store = loadStore();
  const validRepos = ws.repos.filter((r) => fs.existsSync(path.join(r.path, '.git')));
  const hydratedRepos = await runWithConcurrency(validRepos, 6, async (r) => {
    const meta = getOrInitRepoMeta(store, r.id);
    const snap = await buildRepositorySnapshot(r.id, r.name, r.path, meta);
    return snap;
  });

  return {
    id: ws.id,
    scope: ws.scope,
    name: ws.name,
    rootPath: ws.rootPath,
    scanDepth: ws.scanDepth,
    autoFetchSec: clampWatchIntervalSec(ws.autoFetchSec),
    description: ws.description,
    repos: hydratedRepos,
  };
}

function lookupRepo(repoId: string, scope?: StoredWorkspace): {
  workspace: StoredWorkspace;
  repo: StoredRepoRef;
} | null {
  for (const ws of scope ? [scope] : loadStore().workspaces.filter(w => !w.scope)) {
    const repo = ws.repos.find((r) => r.id === repoId);
    if (repo) return { workspace: ws, repo };
  }
  return null;
}

async function runRepoCommand(
  found: ReturnType<typeof lookupRepo>,
  fn: (repo: StoredRepoRef) => Promise<{
    cmdResult: { command: string; stdout: string; stderr: string; exitCode: number; durationMs: number };
  }>
) {
  if (!found) throw new Error('仓库不存在');
  realtimeWatcher.suppressRepo(found.repo.id);
  const { cmdResult } = await fn(found.repo);
  const store = loadStore();
  const meta = getOrInitRepoMeta(store, found.repo.id);
  const snapshot = await buildRepositorySnapshot(
    found.repo.id,
    found.repo.name,
    found.repo.path,
    meta
  );
  realtimeWatcher.suppressRepo(found.repo.id);
  return { repo: snapshot, cmdResult };
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  if (res.writableEnded) return;
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

async function readJsonBody<T = Record<string, unknown>>(req: IncomingMessage): Promise<T> {
  const preParsed = (req as IncomingMessage & { body?: unknown }).body;
  if (preParsed !== undefined) {
    if (Buffer.isBuffer(preParsed)) {
      const raw = preParsed.toString('utf-8').trim();
      return raw ? (JSON.parse(raw) as T) : ({} as T);
    }
    if (typeof preParsed === 'string') {
      const raw = preParsed.trim();
      return raw ? (JSON.parse(raw) as T) : ({} as T);
    }
    if (typeof preParsed === 'object' && preParsed !== null) {
      return preParsed as T;
    }
  }

  if (req.readableEnded) {
    return {} as T;
  }

  return new Promise<T>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    const finishResolve = (val: T) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };

    const finishReject = (err: Error) => {
      if (settled) return;
      settled = true;
      reject(err);
    };

    req.on('data', (chunk: Buffer | string) => {
      if (settled) return;
      const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
      totalBytes += buf.length;
      if (totalBytes > MAX_JSON_BODY_BYTES) {
        req.destroy();
        finishReject(new Error('请求体超过 5MB 限制'));
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf-8').trim();
      if (!raw) {
        finishResolve({} as T);
        return;
      }
      try {
        finishResolve(JSON.parse(raw) as T);
      } catch {
        finishReject(new Error('无效的 JSON 请求体'));
      }
    });

    req.on('aborted', () => {
      finishReject(new Error('请求连接已中断'));
    });

    req.on('error', (err) => finishReject(err));
  });
}

function listSystemRoots(): string[] {
  const roots: string[] = [];
  if (process.platform === 'win32') {
    for (let code = 67; code <= 90; code++) {
      const drive = `${String.fromCharCode(code)}:\\`;
      try {
        if (fs.existsSync(drive)) roots.push(drive);
      } catch {
        // ignore inaccessible drive
      }
    }
  } else {
    roots.push('/');
  }
  const home = os.homedir();
  const cwd = process.cwd();
  for (const candidate of [cwd, home]) {
    if (candidate && !roots.includes(candidate) && fs.existsSync(candidate)) {
      roots.unshift(candidate);
    }
  }
  return roots;
}

function browseDirectory(rawDir?: string) {
  const cwd = process.cwd();
  const homeDir = os.homedir();
  let targetDir = rawDir?.trim() ? path.resolve(rawDir.trim()) : cwd;
  if (!fs.existsSync(targetDir) || !fs.statSync(targetDir).isDirectory()) {
    targetDir = fs.existsSync(cwd) ? cwd : homeDir;
  }

  const parsed = path.parse(targetDir);
  const parentDir = parsed.root === targetDir ? null : path.dirname(targetDir);
  const isGitRepo = fs.existsSync(path.join(targetDir, '.git'));
  const skip = new Set([
    '.git',
    'node_modules',
    '$RECYCLE.BIN',
    'System Volume Information',
    '__pycache__',
  ]);

  const entries: { name: string; path: string; isGitRepo: boolean }[] = [];
  let hasChildGitRepos = false;
  try {
    const dirEntries = fs.readdirSync(targetDir, { withFileTypes: true });
    for (const d of dirEntries) {
      if (!d.isDirectory()) continue;
      if (skip.has(d.name)) continue;
      const fullPath = path.join(targetDir, d.name);
      let childIsGit = false;
      try {
        childIsGit = fs.existsSync(path.join(fullPath, '.git'));
      } catch {
        childIsGit = false;
      }
      if (childIsGit) hasChildGitRepos = true;
      entries.push({ name: d.name, path: fullPath, isGitRepo: childIsGit });
    }
  } catch {
    // ignore permission errors on restricted dirs
  }

  entries.sort((a, b) => {
    if (a.isGitRepo !== b.isGitRepo) return a.isGitRepo ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  return {
    currentDir: targetDir,
    parentDir,
    homeDir,
    cwd,
    platform: process.platform,
    isGitRepo,
    hasChildGitRepos,
    roots: listSystemRoots(),
    entries: entries.slice(0, 150),
  };
}

async function getEnvironmentInfo(): Promise<EnvironmentInfo> {
  const cwd = process.cwd();
  const homeDir = os.homedir();
  const gitVer = await runGit(cwd, ['--version']);
  let cwdHasGitRepos = false;
  try {
    cwdHasGitRepos = scanGitRepositories(cwd, 2).length > 0;
  } catch {
    cwdHasGitRepos = false;
  }
  return {
    cwd,
    homeDir,
    platform: process.platform,
    gitVersion: gitVer.stdout.trim() || 'unavailable',
    cwdIsGitRepo: fs.existsSync(path.join(cwd, '.git')),
    cwdHasGitRepos,
  };
}

function normalizeRoutePathname(rawUrl: string | undefined): {
  pathname: string;
  searchParams: URLSearchParams;
} {
  const url = new URL(rawUrl ?? '/', 'http://localhost');
  let pathname = url.pathname;
  for (const prefix of KNOWN_PREFIXES) {
    if (pathname === prefix) {
      pathname = '/';
      break;
    }
    if (pathname.startsWith(`${prefix}/`)) {
      pathname = pathname.slice(prefix.length);
      break;
    }
  }
  return { pathname, searchParams: url.searchParams };
}

export function createGitWorkbenchHandler(
  options?: GitWorkbenchHandlerOptions
): (
  req: IncomingMessage,
  res: ServerResponse
) => Promise<boolean> {
  return async (req: IncomingMessage, res: ServerResponse): Promise<boolean> => {
    const method = (req.method ?? 'GET').toUpperCase();
    const { pathname, searchParams } = normalizeRoutePathname(req.url);

    // Health Check
    if (method === 'GET' && pathname === '/health') {
      const gitVer = await runGit(process.cwd(), ['--version']);
      sendJson(res, 200, {
        ok: true,
        platform: process.platform,
        gitVersion: gitVer.stdout.trim() || 'unavailable',
      });
      return true;
    }

    // Every embedded request is bound to the view shown in this tab. Never
    // fall back to the global list when a session moves or loses a directory.
    const embedded = !!options?.resolveSession;
    const viewId = searchParams.get('view');
    let scope: StoredWorkspace | undefined;
    let location: SessionLocation | null = null;
    if (embedded && pathname !== '/workspaces/resolve') {
      try {
        const sessionId = searchParams.get('sid');
        scope = loadStore().workspaces.find(w => w.id === viewId && w.scope);
        if (!sessionId || !scope) throw new Error('请先打开当前会话工作区。');
        location = await options!.resolveSession!(sessionId);
        validateScope(scope, location, searchParams.get('revision'), method !== 'GET');
        const repoMatch = /^\/repos\/([^/]+)\//.exec(pathname);
        if (repoMatch) {
          checkedTargets(scope, [decodeURIComponent(repoMatch[1])]);
        } else if (pathname !== '/events' && !pathname.startsWith('/workspaces/' + scope.id + '/')) {
          throw new Error('该操作不属于当前会话工作区。');
        }
      } catch (err) {
        sendJson(res, 409, { error: (err as Error).message });
        return true;
      }
    }
    const findRepoRef = (id: string) => lookupRepo(id, scope);
    const writeRepo = <T>(repo: StoredRepoRef, task: () => Promise<T>) =>
      withRepoLock(repo.path, async () => {
        // A queued operation must still belong to the session when its turn comes.
        if (scope && options?.resolveSession) {
          const live = await options.resolveSession(searchParams.get('sid')!);
          validateScope(scope, live, searchParams.get('revision'), true);
          checkedTargets(scope, [repo.id]);
        }
        return task();
      });
    const execRepoCommand = (id: string, fn: Parameters<typeof runRepoCommand>[1]) =>
      runRepoCommand(findRepoRef(id), r => writeRepo(r, () => fn(r)));

    // SSE Realtime Sync Stream
    if (method === 'GET' && pathname === '/events') {
      const subscription = scope ?? loadStore().workspaces.find(w => !w.scope && w.id === viewId);
      if (!subscription) {
        sendJson(res, 404, { error: '当前工作区已关闭。' });
        return true;
      }
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      res.flushHeaders?.();
      res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);
      realtimeWatcher.addClient(res, subscription);

      const heartbeat = setInterval(() => {
        if (res.writableEnded) {
          clearInterval(heartbeat);
          return;
        }
        try {
          res.write(': keep-alive\n\n');
        } catch {
          clearInterval(heartbeat);
        }
      }, 20000);

      const cleanup = () => {
        clearInterval(heartbeat);
        if (!res.writableEnded) res.end();
      };
      req.on('aborted', cleanup);
      res.on('close', cleanup);
      return true;
    }

    // Local Directory Browser
    if (method === 'GET' && pathname === '/fs/browse') {
      try {
        const dir = searchParams.get('dir') ?? undefined;
        sendJson(res, 200, browseDirectory(dir));
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // List & Hydrate Bound Workspaces
    if (method === 'GET' && pathname === '/workspaces') {
      try {
        const store = loadStore();
        store.workspaces = store.workspaces.filter(w => !w.scope);
        const [hydrated, environment] = await Promise.all([
          Promise.all(store.workspaces.map(hydrateWorkspace)),
          getEnvironmentInfo(),
        ]);
        const activeWs =
          store.workspaces.find((w) => w.id === store.activeWorkspaceId) ??
          store.workspaces[0] ??
          null;
        realtimeWatcher.watchWorkspace(activeWs);
        sendJson(res, 200, {
          workspaces: hydrated,
          activeWorkspaceId: activeWs?.id ?? null,
          environment,
        });
      } catch (err) {
        sendJson(res, 500, { error: (err as Error).message });
      }
      return true;
    }

    // Scan Local Directory for .git Repositories
    if (method === 'POST' && pathname === '/workspaces/scan') {
      try {
        const { rootPath, scanDepth = 2 } = await readJsonBody<{
          rootPath?: string;
          scanDepth?: number;
        }>(req);
        if (!rootPath?.trim()) {
          sendJson(res, 400, { error: '请提供有效的本地根目录路径' });
          return true;
        }
        const found = scanGitRepositories(
          rootPath.trim(),
          Math.min(4, Math.max(1, Number(scanDepth)))
        );
        const enriched = await Promise.all(
          found.map(async (item) => {
            const branchRes = await runGit(item.path, ['rev-parse', '--abbrev-ref', 'HEAD']);
            return {
              name: item.name,
              path: item.path,
              branch: branchRes.exitCode === 0 ? branchRes.stdout.trim() : 'main',
              selected: true,
            };
          })
        );
        sendJson(res, 200, { repos: enriched });
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Auto-resolve Session Workspace by cwd or sessionId (supports git repo, subdir of git repo, multi-repo folder, or empty folder)
    if (method === 'POST' && pathname === '/workspaces/resolve') {
      try {
        const { rootPath, sessionId, name, scanDepth = 2, includeExtraRoots } = await readJsonBody<{
          rootPath?: string; sessionId?: string; name?: string; scanDepth?: number; includeExtraRoots?: boolean;
        }>(req);
        const session = sessionId?.trim() && options?.resolveSession
          ? await options.resolveSession(sessionId.trim()) : undefined;
        const root = embedded ? session?.cwd : rootPath?.trim();
        if (!root || !path.isAbsolute(root)) {
          sendJson(res, 200, { workspace: null, resolvedPath: null, hasGitRepos: false, needsPath: true });
          return true;
        }
        const resolved = await resolveOrCreateWorkspaceForPath(root, {
          name: session?.name || name, scanDepth, session: session ?? undefined,
          include: includeExtraRoots === true,
        });
        sendJson(res, 200, resolved);
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Initialize Real Local Multi-Repo Git Test Workspace (with Bare Remotes)
    if (method === 'POST' && pathname === '/workspaces/demo-init') {
      try {
        const demoWs = await createRealLocalTestWorkspace();
        const store = loadStore();
        store.workspaces = [
          ...store.workspaces.filter((w) => !w.name.includes('DSH-真实Git测试工作区')),
          demoWs,
        ];
        store.activeWorkspaceId = demoWs.id;
        saveStore(store);
        realtimeWatcher.watchWorkspace(demoWs);
        const hydrated = await hydrateWorkspace(demoWs);
        sendJson(res, 200, { workspace: hydrated });
      } catch (err) {
        sendJson(res, 500, { error: (err as Error).message });
      }
      return true;
    }

    // Bind New Workspace
    if (method === 'POST' && pathname === '/workspaces') {
      try {
        const { name, rootPath, scanDepth = 2, autoFetchSec = 120, description = '', repos } =
          await readJsonBody<{
            name?: string;
            rootPath?: string;
            scanDepth?: number;
            autoFetchSec?: number;
            description?: string;
            repos?: { name: string; path: string }[];
          }>(req);

        if (!name?.trim() || !rootPath?.trim()) {
          sendJson(res, 400, { error: '工作区名称与路径不能为空' });
          return true;
        }

        const resolvedRoot = path.resolve(rootPath.trim());
        const scanned =
          Array.isArray(repos) && repos.length > 0
            ? repos
            : scanGitRepositories(resolvedRoot, scanDepth);

        const wsId = `ws-${Date.now().toString(36)}`;
        const newWs: StoredWorkspace = {
          id: wsId,
          name: name.trim(),
          rootPath: resolvedRoot,
          scanDepth: Number(scanDepth) || 2,
          autoFetchSec: clampWatchIntervalSec(autoFetchSec),
          description: description.trim() || `${resolvedRoot} 本地工作区`,
          repos: scanned.map((r, i) => ({
            id: `repo-${wsId}-${i}`,
            name: r.name,
            path: path.resolve(r.path),
          })),
        };

        const store = loadStore();
        store.workspaces.push(newWs);
        store.activeWorkspaceId = wsId;
        saveStore(store);
        realtimeWatcher.watchWorkspace(newWs);

        const hydrated = await hydrateWorkspace(newWs);
        sendJson(res, 200, { workspace: hydrated });
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Workspace item routes: /workspaces/:id[/action]
    const wsMatch = /^\/workspaces\/([^/]+)(?:\/([^/]+))?$/.exec(pathname);
    if (wsMatch) {
      let wsId = wsMatch[1];
      const wsAction = wsMatch[2];
      try {
        wsId = decodeURIComponent(wsMatch[1]);
      } catch {
        sendJson(res, 400, { error: '无效的工作区 ID' });
        return true;
      }

      if (!embedded && loadStore().workspaces.some(w => w.id === wsId && w.scope)) {
        sendJson(res, 404, { error: '工作区不存在' });
        return true;
      }
      if (method === 'DELETE' && !wsAction) {
        try {
          const store = loadStore();
          store.workspaces = store.workspaces.filter((w) => w.id !== wsId);
          if (store.activeWorkspaceId === wsId) {
            store.activeWorkspaceId = store.workspaces.find(w => !w.scope)?.id ?? null;
          }
          saveStore(store);
          realtimeWatcher.removeWorkspace(wsId);
          const nextWs = store.workspaces.find((w) => w.id === store.activeWorkspaceId) ?? null;
          realtimeWatcher.watchWorkspace(nextWs);
          sendJson(res, 200, { ok: true, activeWorkspaceId: store.activeWorkspaceId });
        } catch (err) {
          sendJson(res, 500, { error: (err as Error).message });
        }
        return true;
      }

      if (method === 'POST' && wsAction === 'activate') {
        try {
          const store = loadStore();
          const target = store.workspaces.find((w) => w.id === wsId);
          if (!target) {
            sendJson(res, 404, { error: '工作区不存在' });
            return true;
          }
          store.activeWorkspaceId = target.id;
          saveStore(store);
          realtimeWatcher.watchWorkspace(target);
          const hydrated = await hydrateWorkspace(target);
          sendJson(res, 200, { workspace: hydrated });
        } catch (err) {
          sendJson(res, 500, { error: (err as Error).message });
        }
        return true;
      }

      if (method === 'POST' && wsAction === 'sync') {
        try {
          const store = loadStore();
          const target = store.workspaces.find((w) => w.id === wsId);
          if (!target) {
            sendJson(res, 404, { error: '工作区不存在' });
            return true;
          }
          const { repoIds } = await readJsonBody<{repoIds?: string[]}>(req);
          const ids = repoIds ?? target.scope?.primaryRepoIds ?? target.repos.map(r => r.id);
          const targets = Array.isArray(ids) && ids.length === 0 ? [] : checkedTargets(target, ids);
          const results = await runWithConcurrency(targets, 6, async (r) => {
            realtimeWatcher.suppressRepo(r.id);
            const resFetch = await writeRepo(r, () => runGit(r.path, ['fetch', '--all', '--prune']));
            realtimeWatcher.suppressRepo(r.id);
            return { path: r.path, exitCode: resFetch.exitCode };
          });
          const failures = results.filter(r => r.exitCode !== 0).map(r => r.path);
          const hydrated = await hydrateWorkspace(target);
          sendJson(res, 200, { workspace: hydrated, failures });
        } catch (err) {
          sendJson(res, 500, { error: (err as Error).message });
        }
        return true;
      }

      if (method === 'POST' && wsAction === 'settings') {
        try {
          const { autoFetchSec } = await readJsonBody<{ autoFetchSec?: number }>(req);
          const store = loadStore();
          const target = store.workspaces.find((w) => w.id === wsId);
          if (!target) {
            sendJson(res, 404, { error: '工作区不存在' });
            return true;
          }
          target.autoFetchSec = clampWatchIntervalSec(autoFetchSec);
          saveStore(store);
          realtimeWatcher.setMinIntervalSec(target.autoFetchSec, target.id);
          const hydrated = await hydrateWorkspace(target);
          sendJson(res, 200, { workspace: hydrated });
        } catch (err) {
          sendJson(res, 400, { error: (err as Error).message });
        }
        return true;
      }

      if (method === 'POST' && wsAction === 'init-git') {
        try {
          const store = loadStore();
          const target = store.workspaces.find((w) => w.id === wsId);
          if (!target) {
            sendJson(res, 404, { error: '工作区不存在' });
            return true;
          }
          const canonicalRoot = canonicalizePath(target.rootPath);
          const initRes = await runGit(canonicalRoot, ['init']);
          if (initRes.exitCode !== 0) {
            sendJson(res, 400, { error: initRes.stderr.trim() || 'git init 失败' });
            return true;
          }
          const resolved = await resolveOrCreateWorkspaceForPath(canonicalRoot, {
            name: target.name,
            scanDepth: target.scanDepth,
            session: location ?? undefined, include: target.scope?.included,
          });
          sendJson(res, 200, {
            workspace: resolved.workspace,
            cmdResult: initRes,
          });
        } catch (err) {
          sendJson(res, 400, { error: (err as Error).message });
        }
        return true;
      }

      if (method === 'POST' && wsAction === 'batch-pull') {
        try {
          const store = loadStore();
          const ws = store.workspaces.find((w) => w.id === wsId);
          if (!ws) {
            sendJson(res, 404, { error: '工作区不存在' });
            return true;
          }

          const {
            repoIds,
            strategy = 'rebase',
            concurrency = 6,
            stream = false,
          } = await readJsonBody<{
            repoIds?: string[];
            strategy?: PullStrategy;
            concurrency?: number;
            stream?: boolean;
          }>(req);

          const targets = checkedTargets(ws, repoIds);

          const limit = Math.max(1, Math.min(16, Math.floor(Number(concurrency)) || 6));

          if (stream) {
            const startedAt = Date.now();
            let clientClosed = false;
            res.on('close', () => {
              if (!res.writableEnded) clientClosed = true;
            });

            res.writeHead(200, {
              'Content-Type': 'application/x-ndjson; charset=utf-8',
              'Cache-Control': 'no-cache, no-transform',
              'X-Accel-Buffering': 'no',
            });
            res.flushHeaders?.();

            const emitLine = (payload: unknown) => {
              if (clientClosed || res.writableEnded) return;
              res.write(`${JSON.stringify(payload)}\n`);
            };

            await runWithConcurrency(targets, limit, async (r) => {
              if (clientClosed) return;
              emitLine({ type: 'start', repoId: r.id });
              try {
                realtimeWatcher.suppressRepo(r.id);
                const resGit = await writeRepo(r, () => smartPullRepo(r.path, strategy));
                const freshStore = loadStore();
                const meta = getOrInitRepoMeta(freshStore, r.id);
                const snapshot = await buildRepositorySnapshot(r.id, r.name, r.path, meta);
                realtimeWatcher.suppressRepo(r.id);
                const out =
                  [resGit.stdout, resGit.stderr].filter(Boolean).join('\n').trim() ||
                  'Already up to date.';
                const isConflict =
                  snapshot.health === 'CONFLICT' ||
                  /CONFLICT|could not apply|Automatic merge failed/i.test(out);
                const isUpToDate = resGit.exitCode === 0 && /Already up to date/i.test(out);
                const usedAutostash = out.includes('[自动暂存]');
                const status =
                  resGit.exitCode === 0
                    ? isUpToDate
                      ? 'up-to-date'
                      : 'updated'
                    : isConflict
                    ? 'conflict'
                    : 'error';
                const summary =
                  resGit.exitCode === 0
                    ? isUpToDate
                      ? usedAutostash
                        ? '已是最新版本（已保留本地变更）'
                        : '已是最新版本'
                      : usedAutostash
                      ? '已拉取最新提交并恢复本地变更'
                      : '已成功拉取最新提交'
                    : isConflict
                    ? '合并发生冲突，需在 Git 视图解决'
                    : '拉取失败，请查看 CLI 输出';

                emitLine({
                  type: 'done',
                  repo: snapshot,
                  cmdResult: resGit,
                  status,
                  summary,
                  output: out,
                });
              } catch (err) {
                emitLine({
                  type: 'error',
                  repoId: r.id,
                  error: (err as Error).message || '拉取失败',
                });
              }
            });

            if (!clientClosed && !res.writableEnded) {
              emitLine({
                type: 'complete',
                total: targets.length,
                durationMs: Date.now() - startedAt,
              });
              res.end();
            }
            return true;
          }

          const results = await runWithConcurrency(targets, limit, async (r) => {
            realtimeWatcher.suppressRepo(r.id);
            const resGit = await writeRepo(r, () => smartPullRepo(r.path, strategy));
            realtimeWatcher.suppressRepo(r.id);
            const out = [resGit.stdout, resGit.stderr].filter(Boolean).join('\n').trim();
            const isConflict = /CONFLICT|could not apply|Automatic merge failed/i.test(out);
            return {
              repoId: r.id,
              repoName: r.name,
              exitCode: resGit.exitCode,
              command: resGit.command,
              output: out || 'Already up to date.',
              status:
                resGit.exitCode === 0
                  ? /Already up to date/i.test(out)
                    ? 'up-to-date'
                    : 'updated'
                  : isConflict
                  ? 'conflict'
                  : 'error',
            };
          });

          const hydrated = await hydrateWorkspace(ws);
          sendJson(res, 200, { results, workspace: hydrated });
        } catch (err) {
          if (!res.headersSent) {
            sendJson(res, 400, { error: (err as Error).message });
          } else if (!res.writableEnded) {
            res.end();
          }
        }
        return true;
      }

      if (method === 'POST' && wsAction === 'batch-checkout') {
        try {
          const store = loadStore();
          const ws = store.workspaces.find((w) => w.id === wsId);
          if (!ws) {
            sendJson(res, 404, { error: '工作区不存在' });
            return true;
          }

          const { repoIds, branchName, createNew } = await readJsonBody<{
            repoIds?: string[];
            branchName: string;
            createNew?: boolean;
          }>(req);
          const safeBranch = assertSafeRef(branchName, 'branch');
          const targets = checkedTargets(ws, repoIds);

          const logs = await runWithConcurrency(targets, 6, (r) => writeRepo(r, async () => {
            realtimeWatcher.suppressRepo(r.id);
            const check = await runGit(r.path, [
              'show-ref',
              '--verify',
              `refs/heads/${safeBranch}`,
            ]);
            if (check.exitCode === 0) {
              const resOut = await runGit(r.path, ['checkout', safeBranch]);
              realtimeWatcher.suppressRepo(r.id);
              return {
                repoName: r.name,
                cwd: r.path,
                ...resOut,
              };
            }
            if (createNew) {
              const resOut = await runGit(r.path, ['checkout', '-b', safeBranch]);
              realtimeWatcher.suppressRepo(r.id);
              return {
                repoName: r.name,
                cwd: r.path,
                ...resOut,
              };
            }
            realtimeWatcher.suppressRepo(r.id);
            return {
              repoName: r.name,
              cwd: r.path,
              command: `git checkout ${safeBranch}`,
              exitCode: 1,
              durationMs: 0,
              stdout: '',
              stderr: `分支 ${safeBranch} 不存在且未勾选自动创建`,
            };
          }));

          const hydrated = await hydrateWorkspace(ws);
          sendJson(res, 200, { logs, workspace: hydrated });
        } catch (err) {
          sendJson(res, 400, { error: (err as Error).message });
        }
        return true;
      }
    }

    // Source File Preview: GET /repos/:repoId/file?path=...&ref=...
    const repoFileMatch = /^\/repos\/([^/]+)\/file$/.exec(pathname);
    if (repoFileMatch && method === 'GET') {
      try {
        const repoId = decodeURIComponent(repoFileMatch[1]);
        const relPath = searchParams.get('path') ?? '';
        const rawRef = searchParams.get('ref')?.trim() || '';
        const found = findRepoRef(repoId);
        if (!found) {
          sendJson(res, 404, { error: '仓库不存在' });
          return true;
        }
        const absPath = assertWithinRepoReal(found.repo.path, relPath);
        const MAX_PREVIEW_BYTES = 2 * 1024 * 1024;

        if (rawRef) {
          const safeRef = rawRef === 'HEAD' ? 'HEAD' : assertSafeHash(rawRef);
          const posixPath = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
          const showRes = await runGit(found.repo.path, ['show', `${safeRef}:${posixPath}`]);
          if (showRes.exitCode !== 0) {
            sendJson(res, 200, {
              path: relPath,
              absPath,
              exists: false,
              content: '',
              size: 0,
              lineCount: 0,
              isBinary: false,
              truncated: false,
              ref: safeRef,
            });
            return true;
          }
          const rawBuf = Buffer.from(showRes.stdout, 'utf-8');
          const isBinary = rawBuf.subarray(0, 8192).includes(0);
          const truncated = rawBuf.length > MAX_PREVIEW_BYTES;
          const content = isBinary
            ? ''
            : rawBuf.subarray(0, MAX_PREVIEW_BYTES).toString('utf-8');
          sendJson(res, 200, {
            path: relPath,
            absPath,
            exists: true,
            content,
            size: rawBuf.length,
            lineCount: isBinary ? 0 : content.split(/\r?\n/).length,
            isBinary,
            truncated,
            ref: safeRef,
          });
          return true;
        }

        if (!fs.existsSync(absPath)) {
          sendJson(res, 200, {
            path: relPath,
            absPath,
            exists: false,
            content: '',
            size: 0,
            lineCount: 0,
            isBinary: false,
            truncated: false,
          });
          return true;
        }

        const stat = fs.statSync(absPath);
        if (!stat.isFile()) {
          sendJson(res, 400, { error: '目标路径不是普通文件' });
          return true;
        }

        const readBytes = Math.min(stat.size, MAX_PREVIEW_BYTES);
        const buf = Buffer.alloc(readBytes);
        const fd = fs.openSync(absPath, 'r');
        try {
          fs.readSync(fd, buf, 0, readBytes, 0);
        } finally {
          fs.closeSync(fd);
        }
        const isBinary = buf.subarray(0, 8192).includes(0);
        const content = isBinary ? '' : buf.toString('utf-8');
        sendJson(res, 200, {
          path: relPath,
          absPath,
          exists: true,
          content,
          size: stat.size,
          lineCount: isBinary ? 0 : content.split(/\r?\n/).length,
          isBinary,
          truncated: stat.size > MAX_PREVIEW_BYTES,
        });
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Commit Details & Commit File Diff: /repos/:repoId/commits/:hash[/diff]
    const commitMatch = /^\/repos\/([^/]+)\/commits\/([^/]+)(?:\/(diff))?$/.exec(pathname);
    if (commitMatch && method === 'GET') {
      try {
        const repoId = decodeURIComponent(commitMatch[1]);
        const hash = decodeURIComponent(commitMatch[2]);
        const isDiff = commitMatch[3] === 'diff';
        const found = findRepoRef(repoId);
        if (!found) {
          sendJson(res, 404, { error: '仓库不存在' });
          return true;
        }
        if (isDiff) {
          const relPath = searchParams.get('path') ?? '';
          const hunks = await getCommitFileDiff(found.repo.path, hash, relPath);
          sendJson(res, 200, { hunks });
        } else {
          const files = await getCommitFiles(found.repo.path, hash);
          sendJson(res, 200, { files });
        }
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Stash Details & Stash File Diff: /repos/:repoId/stashes/:index[/diff]
    const stashMatch = /^\/repos\/([^/]+)\/stashes\/(\d+)(?:\/(diff))?$/.exec(pathname);
    if (stashMatch && method === 'GET') {
      try {
        const repoId = decodeURIComponent(stashMatch[1]);
        const stashRef = `stash@{${stashMatch[2]}}`;
        const isDiff = stashMatch[3] === 'diff';
        const found = findRepoRef(repoId);
        if (!found) {
          sendJson(res, 404, { error: '仓库不存在' });
          return true;
        }
        if (isDiff) {
          const relPath = searchParams.get('path') ?? '';
          const hunks = await getStashFileDiff(found.repo.path, stashRef, relPath);
          sendJson(res, 200, { hunks });
        } else {
          const files = await getStashFiles(found.repo.path, stashRef);
          sendJson(res, 200, { files });
        }
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Shelf File Diff fallback: GET /repos/:repoId/shelves/:shelfId/diff?path=...
    const shelfDiffMatch = /^\/repos\/([^/]+)\/shelves\/([^/]+)\/diff$/.exec(pathname);
    if (shelfDiffMatch && method === 'GET') {
      try {
        const repoId = decodeURIComponent(shelfDiffMatch[1]);
        const shelfId = decodeURIComponent(shelfDiffMatch[2]);
        const relPath = searchParams.get('path') ?? '';
        const found = findRepoRef(repoId);
        if (!found) {
          sendJson(res, 404, { error: '仓库不存在' });
          return true;
        }
        assertWithinRepo(found.repo.path, relPath);
        const patchFile = path.join(getShelvesDir(), `${path.basename(shelfId)}.patch`);
        if (!fs.existsSync(patchFile)) {
          sendJson(res, 200, { hunks: [] });
          return true;
        }
        const rawPatch = fs.readFileSync(patchFile, 'utf-8');
        const sections = rawPatch.split(/(?=^diff --git )/m);
        const normalized = relPath.replace(/\\/g, '/');
        const matchSection =
          sections.find((s) => {
            const firstLine = s.split(/\r?\n/, 1)[0] ?? '';
            return (
              firstLine === `diff --git a/${normalized} b/${normalized}` ||
              firstLine === `diff --git "a/${normalized}" "b/${normalized}"` ||
              firstLine.endsWith(` b/${normalized}`) ||
              firstLine.endsWith(` "b/${normalized}"`)
            );
          }) ?? '';
        const hunks = parseUnifiedDiff(matchSection, false, 'shelf');
        sendJson(res, 200, { hunks });
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Delete Shelf: DELETE /repos/:repoId/shelves/:shelfId
    const deleteShelfMatch = /^\/repos\/([^/]+)\/shelves\/([^/]+)$/.exec(pathname);
    if (deleteShelfMatch && method === 'DELETE') {
      try {
        const repoId = decodeURIComponent(deleteShelfMatch[1]);
        const shelfId = decodeURIComponent(deleteShelfMatch[2]);
        const data = await execRepoCommand(repoId, async (r) => {
          const baseName = path.basename(shelfId);
          for (const suffix of ['.patch', '.index.patch', '.worktree.patch']) {
            const p = path.join(getShelvesDir(), `${baseName}${suffix}`);
            if (fs.existsSync(p)) fs.unlinkSync(p);
          }
          const store = loadStore();
          const meta = getOrInitRepoMeta(store, r.id);
          meta.shelves = meta.shelves.filter((s) => s.id !== shelfId);
          saveStore(store);
          return {
            cmdResult: {
              command: `dsh-shelf delete ${shelfId}`,
              stdout: 'Shelf entry deleted.',
              stderr: '',
              exitCode: 0,
              durationMs: 2,
            },
          };
        });
        sendJson(res, 200, data);
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
      }
      return true;
    }

    // Repo action routes: POST /repos/:repoId/<action>
    const repoActionMatch = /^\/repos\/([^/]+)\/(.+)$/.exec(pathname);
    if (repoActionMatch && method === 'POST') {
      try {
        const repoId = decodeURIComponent(repoActionMatch[1]);
        const action = repoActionMatch[2];
        if (action === 'fetch') {
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['fetch', '--all', '--prune']),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'pull') {
          const { strategy = 'rebase' } = await readJsonBody<{ strategy?: PullStrategy }>(req);
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await smartPullRepo(r.path, strategy),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'push') {
          const { remoteName, targetBranch, setUpstream, forceWithLease } = await readJsonBody<{
            remoteName: string;
            targetBranch: string;
            setUpstream?: boolean;
            forceWithLease?: boolean;
          }>(req);
          const safeRemote = assertSafeRef(remoteName, 'remote');
          const safeTarget = assertSafeRef(targetBranch, 'targetBranch');
          const data = await execRepoCommand(repoId, async (r) => {
            const headRes = await runGit(r.path, ['rev-parse', '--abbrev-ref', 'HEAD']);
            const localBranch = assertSafeRef(headRes.stdout.trim() || 'HEAD', 'localBranch');
            const refspec =
              safeTarget !== localBranch ? `${localBranch}:${safeTarget}` : localBranch;
            const args = ['push'];
            if (setUpstream) args.push('-u');
            if (forceWithLease) args.push('--force-with-lease');
            args.push(safeRemote, refspec);
            return { cmdResult: await runGit(r.path, args) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'stage') {
          const { filePath, staged } = await readJsonBody<{ filePath: string; staged: boolean }>(
            req
          );
          const data = await execRepoCommand(repoId, async (r) => {
            assertWithinRepo(r.path, filePath);
            if (staged) {
              return { cmdResult: await runGit(r.path, ['add', '--', filePath]) };
            }
            const hasHead = await hasHeadCommit(r.path);
            const args = hasHead
              ? ['reset', 'HEAD', '--', filePath]
              : ['rm', '--cached', '--', filePath];
            return { cmdResult: await runGit(r.path, args) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'stage-all') {
          const { paths, staged } = await readJsonBody<{ paths: string[]; staged: boolean }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            for (const p of paths) assertWithinRepo(r.path, p);
            if (paths.length === 0) {
              return {
                cmdResult: {
                  command: 'git status',
                  stdout: '',
                  stderr: '',
                  exitCode: 0,
                  durationMs: 0,
                },
              };
            }
            if (staged) {
              return { cmdResult: await runGit(r.path, ['add', '--', ...paths]) };
            }
            const hasHead = await hasHeadCommit(r.path);
            const args = hasHead
              ? ['reset', 'HEAD', '--', ...paths]
              : ['rm', '--cached', '--', ...paths];
            return { cmdResult: await runGit(r.path, args) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'hunk') {
          const { filePath, hunk, mode } = await readJsonBody<{
            filePath: string;
            hunk: DiffHunk;
            mode: 'stage' | 'unstage' | 'rollback';
          }>(req);
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await applyHunkPatch(r.path, filePath, hunk, mode),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'rollback') {
          const { filePath, isUntracked } = await readJsonBody<{
            filePath: string;
            isUntracked?: boolean;
          }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            const abs = assertWithinRepo(r.path, filePath);
            if (isUntracked) {
              if (fs.existsSync(abs)) fs.unlinkSync(abs);
              return {
                cmdResult: {
                  command: `rm "${filePath}"`,
                  stdout: `Removed untracked file ${filePath}`,
                  stderr: '',
                  exitCode: 0,
                  durationMs: 5,
                },
              };
            }
            const hasHead = await hasHeadCommit(r.path);
            if (!hasHead) {
              await runGit(r.path, ['rm', '--cached', '--', filePath]);
              return {
                cmdResult: {
                  command: `git rm --cached -- "${filePath}"`,
                  stdout: `Unstaged new file ${filePath}`,
                  stderr: '',
                  exitCode: 0,
                  durationMs: 5,
                },
              };
            }
            await runGit(r.path, ['reset', 'HEAD', '--', filePath]);
            const trackedInHead = await runGit(r.path, ['cat-file', '-e', `HEAD:${filePath}`]);
            if (trackedInHead.exitCode !== 0) {
              if (fs.existsSync(abs)) fs.unlinkSync(abs);
              return {
                cmdResult: {
                  command: `git reset HEAD -- "${filePath}" && rm "${filePath}"`,
                  stdout: `Removed newly added file ${filePath}`,
                  stderr: '',
                  exitCode: 0,
                  durationMs: 5,
                },
              };
            }
            return { cmdResult: await runGit(r.path, ['checkout', '--', filePath]) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'commit') {
          const { message, amend, filePaths, selection } = await readJsonBody<{
            message: string;
            amend?: boolean;
            filePaths?: string[];
            selection?: CommitSelectionPayload;
          }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            const startedAt = Date.now();
            const orchestrationNotes: string[] = [];

            if (selection) {
              const fullPaths = Array.isArray(selection.fullFilePaths)
                ? selection.fullFilePaths
                : [];
              const partialFiles = Array.isArray(selection.partialFiles)
                ? selection.partialFiles
                : [];
              for (const fp of fullPaths) assertWithinRepo(r.path, fp);
              for (const pf of partialFiles) assertWithinRepo(r.path, pf.filePath);

              const selectedSet = new Set<string>([
                ...fullPaths,
                ...partialFiles.map((pf) => pf.filePath),
              ]);

              // Ensure previously staged files NOT in the user's checkbox selection are unstaged first
              // so unchecked changes stay safely in the working tree instead of leaking into the commit.
              const hasHead = await hasHeadCommit(r.path);
              const cachedNamesRes = await runGit(r.path, ['diff', '--cached', '--name-only']);
              const currentlyStagedPaths =
                cachedNamesRes.exitCode === 0
                  ? cachedNamesRes.stdout
                      .split(/\r?\n/)
                      .map((l) => l.trim())
                      .filter(Boolean)
                  : [];
              const uncheckedStaged = currentlyStagedPaths.filter((p) => !selectedSet.has(p));
              if (uncheckedStaged.length > 0) {
                for (const fp of uncheckedStaged) assertWithinRepo(r.path, fp);
                const resetRes = hasHead
                  ? await runGit(r.path, ['reset', 'HEAD', '--', ...uncheckedStaged])
                  : await runGit(r.path, [
                      'rm',
                      '--cached',
                      '-f',
                      '--ignore-unmatch',
                      '--',
                      ...uncheckedStaged,
                    ]);
                if (resetRes.exitCode !== 0) {
                  return { cmdResult: resetRes };
                }
                orchestrationNotes.push(
                  `已暂离未勾选的已暂存文件 (${uncheckedStaged.length})，保留在工作区`
                );
              }

              if (fullPaths.length > 0) {
                const addRes = await runGit(r.path, ['add', '-A', '--', ...fullPaths]);
                if (addRes.exitCode !== 0) {
                  return { cmdResult: addRes };
                }
                orchestrationNotes.push(`自动暂存完整勾选文件 (${fullPaths.length})`);
              }

              for (const pf of partialFiles) {
                if (Array.isArray(pf.hunksToStage) && pf.hunksToStage.length > 0) {
                  const stageRes = await applyMultiHunkPatch(
                    r.path,
                    pf.filePath,
                    pf.hunksToStage,
                    'stage'
                  );
                  if (stageRes.exitCode !== 0) {
                    return { cmdResult: stageRes };
                  }
                  orchestrationNotes.push(
                    `按块暂存 ${pf.filePath} (${pf.hunksToStage.length} 块)`
                  );
                }
                if (Array.isArray(pf.hunksToUnstage) && pf.hunksToUnstage.length > 0) {
                  const unstageRes = await applyMultiHunkPatch(
                    r.path,
                    pf.filePath,
                    pf.hunksToUnstage,
                    'unstage'
                  );
                  if (unstageRes.exitCode !== 0) {
                    return { cmdResult: unstageRes };
                  }
                  orchestrationNotes.push(
                    `按块移除未勾选改动 ${pf.filePath} (${pf.hunksToUnstage.length} 块)`
                  );
                }
              }
            } else if (Array.isArray(filePaths) && filePaths.length > 0) {
              for (const fp of filePaths) assertWithinRepo(r.path, fp);
              const addRes = await runGit(r.path, ['add', '-A', '--', ...filePaths]);
              if (addRes.exitCode !== 0) {
                return { cmdResult: addRes };
              }
            }

            const args = ['commit'];
            if (amend) {
              const stagedDiff = await runGit(r.path, ['diff', '--cached', '--quiet']);
              args.push('--amend');
              // If nothing is staged during amend, --only edits the commit message cleanly without requiring staged edits
              if (stagedDiff.exitCode === 0) {
                args.push('--only');
              }
            }
            args.push('-m', message);
            const cmdResult = await runGit(r.path, args);
            if (cmdResult.exitCode === 0) {
              const store = loadStore();
              const meta = getOrInitRepoMeta(store, r.id);
              meta.commitHistory = [
                message,
                ...meta.commitHistory.filter((m) => m !== message),
              ].slice(0, 12);
              saveStore(store);
            }
            const enrichedStdout = [
              ...orchestrationNotes,
              cmdResult.stdout.trim(),
            ]
              .filter(Boolean)
              .join('\n');
            return {
              cmdResult: {
                ...cmdResult,
                stdout: enrichedStdout,
                durationMs: Date.now() - startedAt,
              },
            };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'reword') {
          const { commitHash, isHead, subject, body } = await readJsonBody<{
            commitHash: string;
            isHead?: boolean;
            subject: string;
            body?: string;
          }>(req);
          const safeHash = assertSafeHash(commitHash);
          const data = await execRepoCommand(repoId, async (r) => {
            const headHashRes = await runGit(r.path, ['rev-parse', 'HEAD']);
            const headHash = headHashRes.stdout.trim();
            const isActualHead = headHash === safeHash || headHash.startsWith(safeHash);

            if (isActualHead) {
              const args = ['commit', '--amend', '--only', '-m', subject];
              if (body?.trim()) args.push('-m', body.trim());
              return { cmdResult: await runGit(r.path, args) };
            }

            const ancestorCheck = await runGit(r.path, [
              'merge-base',
              '--is-ancestor',
              safeHash,
              'HEAD',
            ]);
            if (ancestorCheck.exitCode !== 0) {
              throw new Error(
                '该提交不在当前分支 HEAD 祖先路径上，请先检出对应分支后再修改提交信息'
              );
            }

            const parentCheck = await runGit(r.path, ['rev-parse', '--verify', `${safeHash}^`]);
            const upstreamArg = parentCheck.exitCode === 0 ? parentCheck.stdout.trim() : '--root';
            const rangeArg = parentCheck.exitCode === 0 ? `${safeHash}^..HEAD` : 'HEAD';
            const logRes = await runGit(r.path, [
              'log',
              rangeArg,
              '--reverse',
              '--format=%H%x1f%h%x1f%an%x1f%s',
            ]);
            const lines = logRes.stdout.split(/\r?\n/).filter(Boolean);
            const items: RebasePlanItem[] = lines.map((l) => {
              const [h, sh, author, subj] = l.split('\x1f');
              const matchTarget = h.startsWith(safeHash) || safeHash.startsWith(sh);
              return {
                hash: h,
                shortHash: sh,
                author,
                subject: subj,
                action: matchTarget ? 'reword' : 'pick',
                newMessage: matchTarget
                  ? body?.trim()
                    ? `${subject}\n\n${body.trim()}`
                    : subject
                  : undefined,
              };
            });
            return {
              cmdResult: await executeNonInteractiveRebase(r.path, upstreamArg, items),
            };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'checkout') {
          const { branchName, createNew, fromHash, remoteBranch } = await readJsonBody<{
            branchName: string;
            createNew?: boolean;
            fromHash?: string;
            remoteBranch?: string;
          }>(req);
          const safeBranch = assertSafeRef(branchName, 'branch');
          const data = await execRepoCommand(repoId, async (r) => {
            if (remoteBranch) {
              const safeRemoteBranch = assertSafeRef(remoteBranch, 'remoteBranch');
              const localCheck = await runGit(r.path, [
                'show-ref',
                '--verify',
                `refs/heads/${safeBranch}`,
              ]);
              if (localCheck.exitCode === 0) {
                return { cmdResult: await runGit(r.path, ['checkout', safeBranch]) };
              }
              return {
                cmdResult: await runGit(r.path, [
                  'checkout',
                  '-b',
                  safeBranch,
                  '--track',
                  safeRemoteBranch,
                ]),
              };
            }
            const args = createNew ? ['checkout', '-b', safeBranch] : ['checkout', safeBranch];
            if (createNew && fromHash) args.push(assertSafeHash(fromHash));
            return { cmdResult: await runGit(r.path, args) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'delete-branch') {
          const { branchName, force } = await readJsonBody<{
            branchName: string;
            force?: boolean;
          }>(req);
          const safeBranch = assertSafeRef(branchName, 'branch');
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['branch', force ? '-D' : '-d', safeBranch]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'remotes') {
          const { name, url } = await readJsonBody<{ name: string; url: string }>(req);
          const safeRemote = assertSafeRef(name, 'remote');
          const trimmedUrl = (url ?? '').trim();
          if (!trimmedUrl) throw new Error('Remote URL 不能为空');
          const data = await execRepoCommand(repoId, async (r) => {
            const exists = await runGit(r.path, ['remote', 'get-url', safeRemote]);
            const args =
              exists.exitCode === 0
                ? ['remote', 'set-url', safeRemote, trimmedUrl]
                : ['remote', 'add', safeRemote, trimmedUrl];
            return { cmdResult: await runGit(r.path, args) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'merge') {
          const { sourceBranch } = await readJsonBody<{ sourceBranch: string }>(req);
          const safeBranch = assertSafeRef(sourceBranch, 'branch');
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['merge', safeBranch]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'rebase') {
          const { targetBranch } = await readJsonBody<{ targetBranch: string }>(req);
          const safeBranch = assertSafeRef(targetBranch, 'branch');
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['rebase', safeBranch]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'cherry-pick') {
          const { commitHash } = await readJsonBody<{ commitHash: string }>(req);
          const safeHash = assertSafeHash(commitHash);
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['cherry-pick', safeHash]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'interactive-rebase') {
          const { baseHash, items } = await readJsonBody<{
            baseHash: string;
            items: RebasePlanItem[];
          }>(req);
          const safeBase = assertSafeHash(baseHash);
          const data = await execRepoCommand(repoId, async (r) => {
            const ancestorCheck = await runGit(r.path, [
              'merge-base',
              '--is-ancestor',
              safeBase,
              'HEAD',
            ]);
            if (ancestorCheck.exitCode !== 0) {
              throw new Error(
                '基线提交不在当前分支 HEAD 祖先路径上，请先切换到目标分支'
              );
            }
            return {
              cmdResult: await executeNonInteractiveRebase(r.path, safeBase, items),
            };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'reset') {
          const { commitHash, mode } = await readJsonBody<{
            commitHash: string;
            mode: 'soft' | 'mixed' | 'hard';
          }>(req);
          const safeHash = assertSafeHash(commitHash);
          const safeMode = mode === 'soft' || mode === 'hard' ? mode : 'mixed';
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['reset', `--${safeMode}`, safeHash]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'revert') {
          const { commitHash } = await readJsonBody<{ commitHash: string }>(req);
          const safeHash = assertSafeHash(commitHash);
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['revert', '--no-edit', safeHash]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'tag') {
          const { commitHash, tagName } = await readJsonBody<{
            commitHash: string;
            tagName: string;
          }>(req);
          const safeHash = assertSafeHash(commitHash);
          const safeTag = assertSafeRef(tagName, 'tag');
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['tag', safeTag, safeHash]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'changelists') {
          const { action: clAction, name, filePath, changelistId } = await readJsonBody<{
            action: 'create' | 'move';
            name?: string;
            filePath?: string;
            changelistId?: string;
          }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            const store = loadStore();
            const meta = getOrInitRepoMeta(store, r.id);
            if (clAction === 'create' && name?.trim()) {
              const newCl = { id: `cl-${Date.now()}`, name: name.trim(), isDefault: false };
              meta.changelists = [
                ...meta.changelists.filter((c) => !c.isSystemUnversioned),
                newCl,
                ...meta.changelists.filter((c) => c.isSystemUnversioned),
              ];
            } else if (clAction === 'move' && filePath && changelistId) {
              meta.fileChangelistMap[filePath] = changelistId;
            }
            saveStore(store);
            return {
              cmdResult: {
                command: `dsh-changelist ${clAction}`,
                stdout: 'Updated changelist metadata.',
                stderr: '',
                exitCode: 0,
                durationMs: 4,
              },
            };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'shelve') {
          const { title, changelistName, filePaths } = await readJsonBody<{
            title: string;
            changelistName: string;
            filePaths: string[];
          }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            for (const fp of filePaths) assertWithinRepo(r.path, fp);
            if (filePaths.length === 0) throw new Error('没有可搁置的文件');

            const store = loadStore();
            const meta = getOrInitRepoMeta(store, r.id);
            const snapBefore = await buildRepositorySnapshot(r.id, r.name, r.path, meta);
            const shelvedFiles = snapBefore.changes.filter((c) => filePaths.includes(c.path));
            const renameOrigMap = await getRenamedOrigPaths(r.path, filePaths);
            const allDiffPaths = Array.from(
              new Set([...filePaths, ...Array.from(renameOrigMap.values())])
            );
            const newOnlyPaths = new Set(
              shelvedFiles
                .filter((f) => f.type === '?' || f.type === 'A' || f.type === 'R')
                .map((f) => f.path)
            );

            const hasHead = await hasHeadCommit(r.path);
            const startedAt = Date.now();

            // 1. Capture staged (index vs HEAD) patch BEFORE intent-to-add on untracked files.
            const indexDiffRes = await runGit(r.path, [
              'diff',
              '--cached',
              '--binary',
              '--',
              ...allDiffPaths,
            ]);
            if (indexDiffRes.exitCode !== 0) {
              return { cmdResult: indexDiffRes };
            }

            // 2. Mark untracked files with intent-to-add (`git add -N`) so `git diff` captures
            //    them in the worktree patch without staging their content into the index.
            const onlyUntracked = shelvedFiles
              .filter((f) => f.type === '?')
              .map((f) => f.path);
            if (onlyUntracked.length > 0) {
              await runGit(r.path, ['add', '-N', '--', ...onlyUntracked]);
            }

            // 3. Capture unstaged (worktree vs index) patch.
            const worktreeDiffRes = await runGit(r.path, [
              'diff',
              '--binary',
              '--',
              ...allDiffPaths,
            ]);
            if (worktreeDiffRes.exitCode !== 0) {
              return { cmdResult: worktreeDiffRes };
            }

            // 4. Capture combined patch (for Shelf diff preview & backward compatibility).
            let combinedPatch = '';
            if (hasHead) {
              const combinedDiffRes = await runGit(r.path, [
                'diff',
                'HEAD',
                '--binary',
                '--',
                ...allDiffPaths,
              ]);
              if (combinedDiffRes.exitCode !== 0) {
                return { cmdResult: combinedDiffRes };
              }
              combinedPatch = combinedDiffRes.stdout;
            } else {
              combinedPatch = [indexDiffRes.stdout, worktreeDiffRes.stdout]
                .filter(Boolean)
                .join('\n');
            }

            const shelfId = `shelf-${Date.now()}`;
            const shelvesDir = getShelvesDir();
            const patchFile = path.join(shelvesDir, `${shelfId}.patch`);
            const indexPatchFile = path.join(shelvesDir, `${shelfId}.index.patch`);
            const worktreePatchFile = path.join(shelvesDir, `${shelfId}.worktree.patch`);

            fs.writeFileSync(patchFile, combinedPatch, 'utf-8');
            fs.writeFileSync(indexPatchFile, indexDiffRes.stdout, 'utf-8');
            fs.writeFileSync(worktreePatchFile, worktreeDiffRes.stdout, 'utf-8');

            const headRes = hasHead
              ? await runGit(r.path, ['rev-parse', '--short', 'HEAD'])
              : { stdout: 'UNBORN' };

            meta.shelves.unshift({
              id: shelfId,
              title: title || `Shelf (${changelistName})`,
              changelistName,
              timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
              baseCommit: headRes.stdout.trim() || 'HEAD',
              files: shelvedFiles,
              hasSplitPatches: true,
            });
            saveStore(store);

            // 5. Clean index and working tree for all shelved paths (including rename origins).
            if (hasHead) {
              await runGit(r.path, ['reset', 'HEAD', '--', ...allDiffPaths]);
            } else {
              await runGit(r.path, ['rm', '--cached', '-f', '--ignore-unmatch', '--', ...allDiffPaths]);
            }

            const trackedToRestore: string[] = [];
            for (const fp of allDiffPaths) {
              if (newOnlyPaths.has(fp)) {
                const abs = assertWithinRepo(r.path, fp);
                if (fs.existsSync(abs)) fs.unlinkSync(abs);
              } else {
                trackedToRestore.push(fp);
              }
            }
            if (trackedToRestore.length > 0 && hasHead) {
              await runGit(r.path, ['checkout', '--', ...trackedToRestore]);
            }

            const stagedCount = shelvedFiles.filter((f) => f.staged || f.partiallyStaged).length;
            return {
              cmdResult: {
                command: `dsh-shelf create "${title}" (${filePaths.length} files)`,
                stdout: `Saved shelf patch (${filePaths.length} files, ${stagedCount} with staged state) and restored working tree.`,
                stderr: '',
                exitCode: 0,
                durationMs: Date.now() - startedAt,
              },
            };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'unshelve') {
          const { shelfId, keep } = await readJsonBody<{ shelfId: string; keep?: boolean }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            const startedAt = Date.now();
            const baseName = path.basename(shelfId);
            const shelvesDir = getShelvesDir();
            const patchFile = path.join(shelvesDir, `${baseName}.patch`);
            const indexPatchFile = path.join(shelvesDir, `${baseName}.index.patch`);
            const worktreePatchFile = path.join(shelvesDir, `${baseName}.worktree.patch`);

            const store = loadStore();
            const meta = getOrInitRepoMeta(store, r.id);
            const shelfEntry = meta.shelves.find((s) => s.id === shelfId);

            const isSplitShelf =
              Boolean(shelfEntry?.hasSplitPatches) ||
              fs.existsSync(indexPatchFile) ||
              fs.existsSync(worktreePatchFile);

            const cleanupShelf = () => {
              if (keep) return;
              for (const p of [patchFile, indexPatchFile, worktreePatchFile]) {
                if (fs.existsSync(p)) fs.unlinkSync(p);
              }
              const freshStore = loadStore();
              const freshMeta = getOrInitRepoMeta(freshStore, r.id);
              freshMeta.shelves = freshMeta.shelves.filter((s) => s.id !== shelfId);
              saveStore(freshStore);
            };

            if (isSplitShelf) {
              const hasIndexPatch =
                fs.existsSync(indexPatchFile) &&
                fs.readFileSync(indexPatchFile, 'utf-8').trim().length > 0;
              const hasWorktreePatch =
                fs.existsSync(worktreePatchFile) &&
                fs.readFileSync(worktreePatchFile, 'utf-8').trim().length > 0;

              let appliedIndex = false;
              const outputs: string[] = [];

              if (hasIndexPatch) {
                const indexApplyRes = await runGit(r.path, ['apply', '--index', indexPatchFile]);
                if (indexApplyRes.exitCode !== 0) {
                  return { cmdResult: indexApplyRes };
                }
                appliedIndex = true;
                if (indexApplyRes.stdout.trim()) outputs.push(indexApplyRes.stdout.trim());
              }

              if (hasWorktreePatch) {
                const wtApplyRes = await runGit(r.path, ['apply', worktreePatchFile]);
                if (wtApplyRes.exitCode !== 0) {
                  // Roll back the index patch so the repo is not left in a half-unshelved state.
                  if (appliedIndex) {
                    await runGit(r.path, ['apply', '-R', '--index', indexPatchFile]);
                  }
                  return { cmdResult: wtApplyRes };
                }
                if (wtApplyRes.stdout.trim()) outputs.push(wtApplyRes.stdout.trim());
              }

              cleanupShelf();
              return {
                cmdResult: {
                  command: `dsh-patch ${keep ? 'apply' : 'pop'} ${shelfId}${hasIndexPatch ? ' (--index)' : ''}`,
                  stdout:
                    outputs.join('\n') ||
                    (keep
                      ? '已应用离线补丁到工作区（储藏箱内保留副本）。'
                      : '已恢复离线补丁到工作区。'),
                  stderr: '',
                  exitCode: 0,
                  durationMs: Date.now() - startedAt,
                },
              };
            }

            // Legacy v1 shelf fallback: apply combined patch, then restore git add state from shelf metadata.
            if (!fs.existsSync(patchFile)) throw new Error('离线补丁文件不存在');
            const applyRes = await runGit(r.path, ['apply', patchFile]);
            if (applyRes.exitCode === 0) {
              const stagedPaths = (shelfEntry?.files ?? [])
                .filter((f) => f.staged || f.partiallyStaged)
                .map((f) => f.path);
              if (stagedPaths.length > 0) {
                await runGit(r.path, ['add', '-A', '--', ...stagedPaths]);
              }
              cleanupShelf();
              return {
                cmdResult: {
                  ...applyRes,
                  stdout:
                    [
                      applyRes.stdout,
                      keep ? '已应用离线补丁（储藏箱内保留副本）。' : '已恢复离线补丁。',
                    ]
                      .filter(Boolean)
                      .join('\n'),
                  durationMs: Date.now() - startedAt,
                },
              };
            }
            return { cmdResult: applyRes };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'stash') {
          const { message, includeUntracked, filePaths } = await readJsonBody<{
            message?: string;
            includeUntracked?: boolean;
            filePaths?: string[];
          }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            const args = ['stash', 'push'];
            if (includeUntracked) args.push('-u');
            if (message?.trim()) args.push('-m', message.trim());
            if (Array.isArray(filePaths) && filePaths.length > 0) {
              for (const fp of filePaths) assertWithinRepo(r.path, fp);
              args.push('--', ...filePaths);
            }
            return { cmdResult: await runGit(r.path, args) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'stash/apply') {
          const { stashRef, pop } = await readJsonBody<{ stashRef: string; pop?: boolean }>(req);
          const safeRef = assertSafeStashRef(stashRef);
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['stash', pop ? 'pop' : 'apply', safeRef]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'stash/drop') {
          const { stashRef } = await readJsonBody<{ stashRef: string }>(req);
          const safeRef = assertSafeStashRef(stashRef);
          const data = await execRepoCommand(repoId, async (r) => ({
            cmdResult: await runGit(r.path, ['stash', 'drop', safeRef]),
          }));
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'resolve-conflict') {
          const { filePath, resolvedLines } = await readJsonBody<{
            filePath: string;
            resolvedLines: string[];
          }>(req);
          const data = await execRepoCommand(repoId, async (r) => {
            const abs = assertWithinRepo(r.path, filePath);
            fs.writeFileSync(abs, resolvedLines.join('\n'), 'utf-8');
            return { cmdResult: await runGit(r.path, ['add', '--', filePath]) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'continue') {
          const data = await execRepoCommand(repoId, async (r) => {
            const gitDir = resolveGitDir(r.path);
            if (
              fs.existsSync(path.join(gitDir, 'rebase-merge')) ||
              fs.existsSync(path.join(gitDir, 'rebase-apply'))
            ) {
              return {
                cmdResult: await runGit(r.path, ['rebase', '--continue'], {
                  GIT_EDITOR: 'true',
                }),
              };
            }
            if (fs.existsSync(path.join(gitDir, 'CHERRY_PICK_HEAD'))) {
              return {
                cmdResult: await runGit(r.path, ['cherry-pick', '--continue'], {
                  GIT_EDITOR: 'true',
                }),
              };
            }
            return { cmdResult: await runGit(r.path, ['commit', '--no-edit']) };
          });
          sendJson(res, 200, data);
          return true;
        }

        if (action === 'abort') {
          const data = await execRepoCommand(repoId, async (r) => {
            const gitDir = resolveGitDir(r.path);
            if (
              fs.existsSync(path.join(gitDir, 'rebase-merge')) ||
              fs.existsSync(path.join(gitDir, 'rebase-apply'))
            ) {
              return { cmdResult: await runGit(r.path, ['rebase', '--abort']) };
            }
            if (fs.existsSync(path.join(gitDir, 'MERGE_HEAD'))) {
              return { cmdResult: await runGit(r.path, ['merge', '--abort']) };
            }
            if (fs.existsSync(path.join(gitDir, 'CHERRY_PICK_HEAD'))) {
              return { cmdResult: await runGit(r.path, ['cherry-pick', '--abort']) };
            }
            if (fs.existsSync(path.join(gitDir, 'REVERT_HEAD'))) {
              return { cmdResult: await runGit(r.path, ['revert', '--abort']) };
            }
            return {
              cmdResult: {
                command: 'git status',
                stdout: '当前无进行中的合并或变基操作。',
                stderr: '',
                exitCode: 0,
                durationMs: 1,
              },
            };
          });
          sendJson(res, 200, data);
          return true;
        }

        sendJson(res, 404, { error: `未知仓库操作: ${action}` });
        return true;
      } catch (err) {
        sendJson(res, 400, { error: (err as Error).message });
        return true;
      }
    }

    return false;
  };
}
