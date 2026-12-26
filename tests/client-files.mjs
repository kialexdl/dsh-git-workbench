import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { buildDshFileResourceAddresses, workbenchFileCandidates } from '../src/utils/dshFileUri.ts';
import { consumePendingFocusFile, setPendingFocusFile } from '../src/state/workbenchMemoryStore.ts';

test('preview addresses keep the session for secondary POSIX, drive and network roots', () => {
  const addresses = (absPath, sessionCwd) => buildDshFileResourceAddresses({ absPath, sessionCwd, sessionId: 's/1' });
  const prefix = 'dsh-resource://file/session/s%2F1/';
  assert.deepEqual(addresses('/other/a #?.ts', '/work'), [prefix + '/other/a%20%23%3F.ts']);
  assert.deepEqual(addresses('D:\\other\\a.ts', 'C:\\work'), [prefix + 'D:/other/a.ts']);
  assert.deepEqual(addresses('\\\\server\\team\\a.ts', 'C:\\work'), [prefix + '//server/team/a.ts']);
  assert.deepEqual(addresses('C:/WORK/sub/a.ts', 'c:/work'), [prefix + 'sub/a.ts', prefix + 'C:/WORK/sub/a.ts']);
  assert.deepEqual(addresses('/work-other/a.ts', '/work'), [prefix + '/work-other/a.ts']);
  assert.deepEqual(buildDshFileResourceAddresses({ absPath: '/work/a.ts' }), []);
});

test('menu paths resolve by exact root or unique change, never a guessed suffix', () => {
  const repos = [
    { id: 'a', path: 'C:\\work\\a', changes: [{ path: 'README.md' }] },
    { id: 'inner', path: 'C:/work/a/inner', changes: [{ path: 'only.ts' }] },
    { id: 'b', path: 'D:/work/b', changes: [{ path: 'README.md' }] },
  ];
  const match = path => workbenchFileCandidates(repos, path, 'C:/work');
  assert.deepEqual(match('a/inner/only.ts'), [{ repoId: 'inner', relPath: 'only.ts' }]);
  assert.deepEqual(match('d:/WORK/b/README.md'), [{ repoId: 'b', relPath: 'README.md' }]);
  assert.deepEqual(match('only.ts'), [{ repoId: 'inner', relPath: 'only.ts' }]);
  assert.deepEqual(match('README.md'), [{repoId:'a',relPath:'README.md'}, {repoId:'b',relPath:'README.md'}]);
  assert.deepEqual(match('C:/work/a2/README.md'), []);
  assert.deepEqual(match('C:/work/a/../b/README.md'), []);
  assert.deepEqual(workbenchFileCandidates([repos[0]], '/other/README.md'), []);
});

test('pending focus is single-use, session-specific and expires', () => {
  setPendingFocusFile('first', 's1');
  setPendingFocusFile('second', 's2');
  assert.equal(consumePendingFocusFile('s3'), null);
  assert.equal(consumePendingFocusFile('s1'), 'first');
  assert.equal(consumePendingFocusFile('s1'), null);
  assert.equal(consumePendingFocusFile('s2'), 'second');
  setPendingFocusFile('expired', 's2');
  assert.equal(consumePendingFocusFile('s2', -1), null);
});

const require = createRequire(import.meta.url);

// Exercise the packaged client just as DSH's sidebar does. A session-scoped
// slot receives its own hooks in addition to the standard catalog hooks.
function mountClient(workspaces = {}) {
  let entry, menu, renderBody, source;
  const events = [], tabs = [], cleanups = [];
  const window = {
    __ModuleLoader__: { load: value => { entry = value; } },
    dispatchEvent: event => { events.push(event); },
  };
  runInNewContext(readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), {
    window, console, CustomEvent, URLSearchParams, setTimeout, clearTimeout,
  });
  const effect = callback => {
    const cleanup = callback();
    if (typeof cleanup === 'function') cleanups.push(cleanup);
  };
  const client = entry.factory(id => id === 'react'
    ? { ...require(id), useCallback: fn => fn, useEffect: effect }
    : require(id));
  const ctx = {
    workspaces, effect, inject: (_deps, cb) => cb(ctx),
    locale: { register() {}, bind: () => key => key },
    sidebarRightTabs: { register() {} },
    sidebarRight: { openTab: (...args) => tabs.push(args) },
    contextMenus: { register: contribution => { menu = contribution; } },
    slots: {
      inject: (_slot, cb) => cb(),
      register(descriptor, render) {
        if (descriptor.name === 'sidebar.right.pane.tab') {
          renderBody = render;
          source = descriptor.inject('s1').hooks.gitWorkbenchEnvironments;
        }
      },
    },
  };
  client.apply(ctx);
  return {
    source, events, tabs, menu,
    render(workspace, overrides = {}) {
      const other = { ...workspace, sessionIds: ['s2'], workspaceId: 'other' };
      const view = renderBody({
        sessionId: 's1',
        useWorkspaces: select => select({ items: [other, workspace] }),
        useGitWorkbenchEnvironments: select => select(source.getSnapshot()),
        ...overrides,
      });
      return view.props.children.props;
    },
    dispose() { for (const cleanup of cleanups.reverse()) cleanup(); },
  };
}

const workspace = {
  sessionIds: ['s1'], workspaceId: 'w1', title: 'Project', path: '/main', updatedAt: 'v1',
};

test('rc.5 uses workspace identity even when two rows have identical titles and paths', () => {
  const client = mountClient();
  const props = client.render(workspace, {
    useSessions: select => select({ projectionsBySession: { s1: { values: { workingDirectory: '/moved' } } } }),
  });
  assert.equal(props.sessionWorkspaceId, 'w1');
  assert.equal(props.sessionCwd, '/moved');
  assert.equal(props.sessionRemote, false);
  assert.notEqual(client.render({ ...workspace, updatedAt: 'v2' }).sessionWorkspaceRevision, props.sessionWorkspaceRevision);
  client.dispose();
});

test('alpha.1 follows environment edits even if the main path stays unchanged, then unsubscribes', () => {
  const project = { ...workspace, defaultEnvironmentId: 'env' };
  let rows = [{ environmentId: 'env', updatedAt: 'v1', resources: [{ kind: 'dir', path: '/main' }] }];
  const listeners = new Set();
  const client = mountClient({ environments: {
    getSnapshot: () => rows,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  } });
  const before = client.render(project);
  let changes = 0;
  const release = client.source.subscribe(() => { changes++; });
  rows = [{ ...rows[0], resources: [...rows[0].resources, { kind: 'dir', path: '/second' }] }];
  for (const fn of listeners) fn();
  const after = client.render(project);
  assert.equal(changes, 1);
  assert.equal(before.sessionCwd, '/main');
  assert.equal(after.sessionCwd, before.sessionCwd);
  assert.notEqual(after.sessionWorkspaceRevision, before.sessionWorkspaceRevision);
  release();
  client.dispose();
  assert.equal(listeners.size, 0);
});

test('remote execution does not expose the fallback local directory or file action', async () => {
  const client = mountClient();
  let opened = false;
  const props = client.render(workspace, {
    useProjection: key => key === 'workingDirectoryHost' ? { id: 'ssh-a', cwd: '/srv' } : '/local',
    useTabInfo: () => ({ tab: { actions: { openResource() { opened = true; } } } }),
  });
  assert.equal(props.sessionRemote, true);
  assert.equal(props.sessionCwd, null);
  assert.equal(await props.onOpenSourceFile('/local/file'), false);
  assert.equal(opened, false);
  client.dispose();
});

test('tab, menu and refresh keep session and pane identity, including line navigation', async () => {
  const client = mountClient();
  let opened, refresh;
  const actions = {
    bindCommands(commands) { refresh = commands.refresh; },
    openResource(address, options) { opened = { address, options }; },
  };
  const props = client.render(workspace, {
    useTabInfo: () => ({ tab: { actions }, panel: { id: 'p1' } }),
  });
  assert.equal(await props.onOpenSourceFile('/second/code.ts', 12), true);
  assert.equal(opened.address, 'dsh-resource://file/session/s1//second/code.ts');
  assert.equal(opened.options.params.line, 12);
  assert.equal(opened.options.paneId, 'p1');
  refresh();
  assert.equal(client.events.at(-1).detail.sessionId, 's1');
  assert.equal(client.menu.resolve({ path: 'a.ts' }).length, 0);
  client.menu.resolve({ sessionId: 's1', path: 'a.ts', paneId: 'p1' })[0].run();
  assert.equal(client.tabs.at(-1)[1].paneId, 'p1');
  assert.equal(client.events.at(-1).detail.path, 'a.ts');
  assert.equal(client.events.at(-1).detail.sessionId, 's1');
  client.dispose();
});
