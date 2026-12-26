import type { SessionLocation } from '../../server/sessionScope.ts';

type Session = { header?: { cwd?: string; title?: string }; cwd?: string };
type Item = { id?: string; title?: string; name?: string; path?: string; defaultEnvironmentId?: string; sessionIds?: readonly string[] };
type Services = {
  sessions: { get(id: string): Session | undefined };
  workingDirectory: { get(session: Session): string; host?(session: Session): unknown };
  workspaceRegistry: {
    list(): Item[];
    resolveBySession?(id: string): Item | undefined;
    environments?: {
      get(id: string): { resources: readonly {kind: string; path: string}[] } | undefined;
      mainDirectory(id: string): string;
    };
  };
  sessionPersistence: { stat(id: string): Promise<Session | undefined> };
  sessionProjections: {
    getProjectionsFromCache(header: object, keys: string[]): {
      values: { workingDirectory?: string; workingDirectoryHost?: unknown };
    } | undefined;
  };
};

export function sessionResolver(context: object) {
  const ctx = context as Partial<Services> & { get?(key: string): unknown };
  function service<K extends keyof Services>(key: K): Services[K] | undefined {
    return (ctx.get ? ctx.get(key) : ctx[key]) as Services[K] | undefined;
  }
  return async (sessionId: string): Promise<SessionLocation | null> => {
    const registry = service('workspaceRegistry');
    const item = registry?.resolveBySession
      ? registry.resolveBySession(sessionId)
      : registry?.list?.().find(w => w.sessionIds?.includes(sessionId));
    const live = service('sessions')?.get(sessionId);
    const wd = service('workingDirectory');
    const saved = live ? undefined : await service('sessionPersistence')?.stat(sessionId);
    const cached = saved?.header && service('sessionProjections')?.getProjectionsFromCache(
      saved.header, ['workingDirectory', 'workingDirectoryHost']
    )?.values;
    if (live ? wd?.host?.(live) : cached?.workingDirectoryHost) {
      throw new Error('当前会话使用其他执行主机，Git 工作台已停用本机仓库操作。');
    }
    const header = (live ?? saved)?.header;
    const confirmed = live && wd?.get?.(live);
    const current = confirmed || cached?.workingDirectory || header?.cwd || live?.cwd;
    const envId = item?.defaultEnvironmentId;
    const envs = registry?.environments;
    const env = envId && envs ? envs.get(envId) : undefined;
    const roots = env?.resources.filter(r => r.kind === 'dir' && r.path).map(r => r.path) ?? [];
    const main = envId ? (env ? envs?.mainDirectory(envId) : undefined) : item?.path;
    const cwd = current || main;
    if (!cwd) return null;
    return {
      cwd,
      name: item?.title || item?.name || header?.title,
      identity: item?.id ? 'workspace:' + item.id : 'session:' + sessionId,
      hostWorkspaceId: item?.id,
      envId,
      roots,
      warning: envId && !env ? '工作区环境不可用，仅显示会话当前目录。' : undefined,
      previewOnly: !confirmed,
    };
  };
}
