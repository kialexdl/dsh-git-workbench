import type {
  CommitFileEntry,
  CommitSelectionPayload,
  DiffHunk,
  EnvironmentInfo,
  PullStrategy,
  RebasePlanItem,
  Repository,
  Workspace,
} from '../types/git';

export interface GitCommandResultDTO {
  stdout: string;
  stderr: string;
  exitCode: number;
  durationMs: number;
  command: string;
}

export interface RepoActionResponse {
  repo: Repository;
  cmdResult: GitCommandResultDTO;
}

export interface RepoFileContentResponse {
  path: string;
  absPath: string;
  exists: boolean;
  content: string;
  size: number;
  lineCount: number;
  isBinary: boolean;
  truncated: boolean;
  ref?: string;
}

export interface ScannedRepoCandidate {
  name: string;
  path: string;
  branch: string;
  selected: boolean;
}

export interface FsBrowseEntry {
  name: string;
  path: string;
  isGitRepo: boolean;
}

export interface FsBrowseResponse {
  currentDir: string;
  parentDir: string | null;
  homeDir: string;
  cwd: string;
  platform: string;
  isGitRepo: boolean;
  hasChildGitRepos: boolean;
  roots: string[];
  entries: FsBrowseEntry[];
}

interface DshTransportLike {
  fetch?: typeof fetch;
  ownsHost?: boolean;
}

function getDshTransport(): DshTransportLike | undefined {
  return (globalThis as unknown as { __DSH_TRANSPORT__?: DshTransportLike }).__DSH_TRANSPORT__;
}

// Requests are scoped to this particular tab, never to the last mounted tab.
export function createGitBridge(base = '/api', sessionId?: string | null, viewId?: string | null, revision?: string) {
  const prefix = base.trim().replace(/\/+$/, '') || '/api';

  function apiUrl(routePath: string) {
    const url = prefix + routePath;
    if (!viewId || routePath === '/workspaces/resolve') return url;
    const query = new URLSearchParams({ view: viewId });
    if (sessionId) query.set('sid', sessionId);
    if (revision) query.set('revision', revision);
    return url + (routePath.includes('?') ? '&' : '?') + query.toString();
  }

  async function transportFetch(routePath: string, init?: RequestInit): Promise<Response> {
    const url = apiUrl(routePath);
    const transport = getDshTransport();
    const fetcher = transport?.fetch ? transport.fetch.bind(transport) : fetch;
    try {
      return await fetcher(url, {
        credentials: 'include',
        ...init,
      });
    } catch (err) {
      const msg = (err as Error)?.message || String(err);
      if (/failed to fetch|networkerror|fetch failed/i.test(msg)) {
        throw new Error(`请求服务失败 (${url}): ${msg}`);
      }
      throw err;
    }
  }

  async function apiJson<T>(routePath: string, options?: RequestInit): Promise<T> {
    const res = await transportFetch(routePath, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options?.headers ?? {}) },
    });
    const rawText = await res.text().catch(() => '');
    let parsed: (T & { error?: string }) | null = null;
    if (rawText.trim()) {
      try {
        const candidate = JSON.parse(rawText);
        if (candidate && typeof candidate === 'object') {
          parsed = candidate as T & { error?: string };
        }
      } catch {
        parsed = null;
      }
    }
    if (!res.ok) {
      throw new Error(parsed?.error || `请求失败 (${res.status})`);
    }
    if (!parsed) {
      const contentType = res.headers.get('content-type') || 'unknown';
      throw new Error(
        `后端接口返回了非 JSON 响应 (${routePath}, HTTP ${res.status}, ${contentType})，请确认 DSH 插件服务端路由已正常加载`
      );
    }
    return parsed;
  }

  return {
    getHealth: () =>
      apiJson<{ ok: boolean; platform: string; gitVersion: string }>('/health'),

    browseFs: (dir?: string) =>
      apiJson<FsBrowseResponse>(
        dir ? `/fs/browse?dir=${encodeURIComponent(dir)}` : '/fs/browse'
      ),

    getWorkspaces: () =>
      apiJson<{
        workspaces: Workspace[];
        activeWorkspaceId: string | null;
        environment?: EnvironmentInfo;
      }>('/workspaces'),

    scanWorkspace: (rootPath: string, scanDepth: number) =>
      apiJson<{ repos: ScannedRepoCandidate[] }>('/workspaces/scan', {
        method: 'POST',
        body: JSON.stringify({ rootPath, scanDepth }),
      }),

    resolveSessionWorkspace: (payload: {
      rootPath?: string;
      sessionId?: string;
      includeExtraRoots?: boolean;
      name?: string;
      scanDepth?: number;
    }) =>
      apiJson<{
        workspace: Workspace | null;
        resolvedPath: string | null;
        hasGitRepos: boolean;
        needsPath?: boolean;
      }>('/workspaces/resolve', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    initGitInWorkspace: (wsId: string) =>
      apiJson<{ workspace: Workspace; cmdResult: GitCommandResultDTO }>(
        `/workspaces/${encodeURIComponent(wsId)}/init-git`,
        { method: 'POST' }
      ),

    initDemoWorkspace: () =>
      apiJson<{ workspace: Workspace }>('/workspaces/demo-init', {
        method: 'POST',
      }),

    bindWorkspace: (payload: {
      name: string;
      rootPath: string;
      scanDepth: number;
      autoFetchSec: number;
      description: string;
      repos: { name: string; path: string }[];
    }) =>
      apiJson<{ workspace: Workspace }>('/workspaces', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    activateWorkspace: (wsId: string) =>
      apiJson<{ workspace: Workspace }>(`/workspaces/${encodeURIComponent(wsId)}/activate`, {
        method: 'POST',
      }),

    deleteWorkspace: (wsId: string) =>
      apiJson<{ ok: boolean; activeWorkspaceId: string | null }>(
        `/workspaces/${encodeURIComponent(wsId)}`,
        { method: 'DELETE' }
      ),

    syncWorkspace: (wsId: string, repoIds?: string[]) =>
      apiJson<{ workspace: Workspace; failures: string[] }>(`/workspaces/${encodeURIComponent(wsId)}/sync`, {
        method: 'POST',
        body: JSON.stringify({ repoIds }),
      }),

    updateWorkspaceSettings: (wsId: string, autoFetchSec: number) =>
      apiJson<{ workspace: Workspace }>(`/workspaces/${encodeURIComponent(wsId)}/settings`, {
        method: 'POST',
        body: JSON.stringify({ autoFetchSec }),
      }),

    batchPullStream: async (
      wsId: string,
      payload: { repoIds: string[]; strategy: PullStrategy; concurrency: number },
      onEvent: (
        event:
          | { type: 'start'; repoId: string }
          | {
              type: 'done';
              repo: Repository;
              cmdResult: GitCommandResultDTO;
              status: 'updated' | 'up-to-date' | 'conflict' | 'error';
              summary: string;
              output: string;
            }
          | { type: 'error'; repoId: string; error: string }
          | { type: 'complete'; total: number; durationMs: number }
      ) => void
    ): Promise<void> => {
      const res = await transportFetch(
        `/workspaces/${encodeURIComponent(wsId)}/batch-pull`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, stream: true }),
        }
      );
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || `批量拉取请求失败 (${res.status})`);
      }
      if (!res.body) {
        throw new Error('浏览器不支持流式响应读取');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          try {
            onEvent(JSON.parse(trimmed));
          } catch {
            // ignore malformed line
          }
        }
      }

      if (buffer.trim()) {
        try {
          onEvent(JSON.parse(buffer.trim()));
        } catch {
          // ignore trailing partial chunk
        }
      }
    },

    batchCheckout: (
      wsId: string,
      payload: { repoIds: string[]; branchName: string; createNew: boolean }
    ) =>
      apiJson<{
        logs: (GitCommandResultDTO & { repoName: string; cwd: string })[];
        workspace: Workspace;
      }>(`/workspaces/${encodeURIComponent(wsId)}/batch-checkout`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    readRepoFile: (repoId: string, filePath: string, ref?: string) => {
      const qs = new URLSearchParams({ path: filePath });
      if (ref) qs.set('ref', ref);
      return apiJson<RepoFileContentResponse>(
        `/repos/${encodeURIComponent(repoId)}/file?${qs.toString()}`
      );
    },

    fetchCommitFiles: (repoId: string, hash: string) =>
      apiJson<{ files: CommitFileEntry[] }>(
        `/repos/${encodeURIComponent(repoId)}/commits/${encodeURIComponent(hash)}`
      ),

    fetchCommitFileDiff: (repoId: string, hash: string, filePath: string) =>
      apiJson<{ hunks: DiffHunk[] }>(
        `/repos/${encodeURIComponent(repoId)}/commits/${encodeURIComponent(hash)}/diff?path=${encodeURIComponent(
          filePath
        )}`
      ),

    fetchStashFiles: (repoId: string, index: number) =>
      apiJson<{ files: CommitFileEntry[] }>(
        `/repos/${encodeURIComponent(repoId)}/stashes/${index}`
      ),

    fetchStashFileDiff: (repoId: string, index: number, filePath: string) =>
      apiJson<{ hunks: DiffHunk[] }>(
        `/repos/${encodeURIComponent(repoId)}/stashes/${index}/diff?path=${encodeURIComponent(
          filePath
        )}`
      ),

    fetchShelfFileDiff: (repoId: string, shelfId: string, filePath: string) =>
      apiJson<{ hunks: DiffHunk[] }>(
        `/repos/${encodeURIComponent(repoId)}/shelves/${encodeURIComponent(shelfId)}/diff?path=${encodeURIComponent(
          filePath
        )}`
      ),

    fetchRepo: (repoId: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/fetch`, {
        method: 'POST',
      }),

    pullRepo: (repoId: string, strategy: PullStrategy) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/pull`, {
        method: 'POST',
        body: JSON.stringify({ strategy }),
      }),

    pushRepo: (
      repoId: string,
      payload: {
        remoteName: string;
        targetBranch: string;
        setUpstream: boolean;
        forceWithLease: boolean;
      }
    ) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/push`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    stageFile: (repoId: string, filePath: string, staged: boolean) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/stage`, {
        method: 'POST',
        body: JSON.stringify({ filePath, staged }),
      }),

    stageAll: (repoId: string, paths: string[], staged: boolean) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/stage-all`, {
        method: 'POST',
        body: JSON.stringify({ paths, staged }),
      }),

    applyHunk: (
      repoId: string,
      filePath: string,
      hunk: DiffHunk,
      mode: 'stage' | 'unstage' | 'rollback'
    ) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/hunk`, {
        method: 'POST',
        body: JSON.stringify({ filePath, hunk, mode }),
      }),

    rollbackFile: (repoId: string, filePath: string, isUntracked: boolean) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/rollback`, {
        method: 'POST',
        body: JSON.stringify({ filePath, isUntracked }),
      }),

    commit: (
      repoId: string,
      message: string,
      amend: boolean,
      filePaths?: string[],
      selection?: CommitSelectionPayload
    ) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/commit`, {
        method: 'POST',
        body: JSON.stringify({ message, amend, filePaths, selection }),
      }),

    reword: (
      repoId: string,
      payload: { commitHash: string; isHead: boolean; subject: string; body?: string }
    ) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/reword`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    checkout: (
      repoId: string,
      payload: { branchName: string; createNew?: boolean; fromHash?: string; remoteBranch?: string }
    ) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/checkout`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    deleteBranch: (repoId: string, branchName: string, force = false) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/delete-branch`, {
        method: 'POST',
        body: JSON.stringify({ branchName, force }),
      }),

    addRemote: (repoId: string, name: string, url: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/remotes`, {
        method: 'POST',
        body: JSON.stringify({ name, url }),
      }),

    mergeBranch: (repoId: string, sourceBranch: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/merge`, {
        method: 'POST',
        body: JSON.stringify({ sourceBranch }),
      }),

    rebaseBranch: (repoId: string, targetBranch: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/rebase`, {
        method: 'POST',
        body: JSON.stringify({ targetBranch }),
      }),

    cherryPick: (repoId: string, commitHash: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/cherry-pick`, {
        method: 'POST',
        body: JSON.stringify({ commitHash }),
      }),

    interactiveRebase: (repoId: string, baseHash: string, items: RebasePlanItem[]) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/interactive-rebase`, {
        method: 'POST',
        body: JSON.stringify({ baseHash, items }),
      }),

    resetBranch: (repoId: string, commitHash: string, mode: 'soft' | 'mixed' | 'hard') =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/reset`, {
        method: 'POST',
        body: JSON.stringify({ commitHash, mode }),
      }),

    revertCommit: (repoId: string, commitHash: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/revert`, {
        method: 'POST',
        body: JSON.stringify({ commitHash }),
      }),

    createTag: (repoId: string, commitHash: string, tagName: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/tag`, {
        method: 'POST',
        body: JSON.stringify({ commitHash, tagName }),
      }),

    updateChangelist: (
      repoId: string,
      payload: { action: 'create' | 'move'; name?: string; filePath?: string; changelistId?: string }
    ) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/changelists`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    shelve: (repoId: string, payload: { title: string; changelistName: string; filePaths: string[] }) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/shelve`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    unshelve: (repoId: string, shelfId: string, keep = false) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/unshelve`, {
        method: 'POST',
        body: JSON.stringify({ shelfId, keep }),
      }),

    deleteShelf: (repoId: string, shelfId: string) =>
      apiJson<RepoActionResponse>(
        `/repos/${encodeURIComponent(repoId)}/shelves/${encodeURIComponent(shelfId)}`,
        { method: 'DELETE' }
      ),

    saveStash: (
      repoId: string,
      message: string,
      includeUntracked: boolean,
      filePaths?: string[]
    ) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/stash`, {
        method: 'POST',
        body: JSON.stringify({ message, includeUntracked, filePaths }),
      }),

    applyStash: (repoId: string, stashRef: string, pop: boolean) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/stash/apply`, {
        method: 'POST',
        body: JSON.stringify({ stashRef, pop }),
      }),

    dropStash: (repoId: string, stashRef: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/stash/drop`, {
        method: 'POST',
        body: JSON.stringify({ stashRef }),
      }),

    resolveConflict: (repoId: string, filePath: string, resolvedLines: string[]) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/resolve-conflict`, {
        method: 'POST',
        body: JSON.stringify({ filePath, resolvedLines }),
      }),

    continueMergeOrRebase: (repoId: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/continue`, {
        method: 'POST',
      }),

    abortMergeOrRebase: (repoId: string) =>
      apiJson<RepoActionResponse>(`/repos/${encodeURIComponent(repoId)}/abort`, {
        method: 'POST',
      }),

    subscribeEvents: (onRepoChanged: (payload: { workspaceId: string; repoId: string }) => void) => {
      const controller = new AbortController();
      let retry: ReturnType<typeof setTimeout> | undefined;
      let retryMs = 1000;
      const listen = async () => {
        try {
          const res = await transportFetch('/events', {
            headers: { Accept: 'text/event-stream' },
            signal: controller.signal,
            cache: 'no-store',
          });
          if (!res.ok || !res.body) throw new Error('事件订阅不可用');
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          while (!controller.signal.aborted) {
            const { value, done } = await reader.read();
            if (done) break;
            retryMs = 1000;
            buffer += decoder.decode(value, { stream: true });
            const frames = buffer.split(/\r?\n\r?\n/);
            buffer = frames.pop() || '';
            for (const frame of frames) {
              if (!/^event: repo:changed\r?$/m.test(frame)) continue;
              const data = frame.match(/^data: (.+)$/m)?.[1];
              if (!data) continue;
              const event = JSON.parse(data);
              if (event.workspaceId === viewId && typeof event.repoId === 'string') onRepoChanged(event);
            }
          }
        } catch {
          // A host restart closes the stream. Periodic synchronisation remains independent.
        }
        if (!controller.signal.aborted) {
          retry = setTimeout(listen, retryMs);
          retryMs = Math.min(30000, retryMs * 2);
        }
      };
      void listen();
      return () => { controller.abort(); clearTimeout(retry); };
    },
  };
}

export const gitBridge = createGitBridge();
