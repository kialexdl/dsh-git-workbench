import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile, mkdtemp, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const manifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));

function loadClient() {
  let entry;
  const events = [];
  const window = {
    __ModuleLoader__: { load(bundle) { entry = bundle; } },
    dispatchEvent(event) { events.push(event); },
  };
  runInNewContext(require('node:fs').readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), {
    window, console, CustomEvent, URLSearchParams, setTimeout, clearTimeout,
  });
  assert.equal(entry.id, manifest.name);
  const react = require('react');
  const module = entry.factory(id => id === 'react' ? {
    ...react, useCallback: callback => callback, useEffect: () => {},
  } : require(id));
  const registrations = new Map();
  const openCalls = [];
  let menu, tab;
  const ctx = {
    effect: cb => cb(),
    inject: (_deps, cb) => cb(ctx),
    locale: { register: () => () => {}, bind: () => key => key },
    slots: {
      inject: (_, cb) => cb(),
      register: (desc, component) => { registrations.set(desc.name, component); return () => {}; },
    },
    sidebarRightTabs: { register: def => { tab = def; return () => {}; } },
    sidebarRight: { openTab: (...args) => openCalls.push(args) },
    contextMenus: { register: contribution => { menu = contribution; return () => {}; } },
  };
  module.apply(ctx);
  return { registrations, openCalls, events, menu, tab };
}

test('alpha.3 client uses current directory projection and workspace title', () => {
  const { registrations, tab } = loadClient();
  assert.equal(tab.kind, manifest.name);
  const body = registrations.get('sidebar.right.pane.tab');
  const sessionId = 'fixture-session';
  const props = body({
    sessionId,
    useProjection: key => { assert.equal(key, 'workingDirectory'); return '/fixture/moved'; },
    useSession: fn => fn({ header: { cwd: '/fixture/old' } }),
    useSessions: fn => fn({ byId: { [sessionId]: { cwd: '/fixture/old', displayTitle: 'Session title' } },
      projectionsBySession: { [sessionId]: { values: { workingDirectory: '/fixture/catalog' } } } }),
    useWorkspaces: fn => fn({ items: [{ title: 'Workspace title', path: '/fixture/original', sessionIds: [sessionId] }] }),
  }).props.children.props;
  assert.equal(props.sessionId, sessionId);
  assert.equal(props.sessionCwd, '/fixture/moved');
  assert.equal(props.sessionWorkspaceName, 'Workspace title');
});

test('alpha.3 file context-menu contribution returns actions and calls openTab(kind, options)', () => {
  const { menu, openCalls, events } = loadClient();
  assert.equal(menu.target, 'file');
  assert.equal(menu.resolve({}).length, 0);
  const actions = menu.resolve({ sessionId: 'fixture-session', path: 'demo.txt' });
  assert.equal(actions.length, 1);
  actions[0].run();
  assert.equal(openCalls.length, 1);
  assert.equal(openCalls[0][0], manifest.name);
  assert.equal(openCalls[0][1].revealIfOpened, true);
  assert.equal(events.at(-1).detail.path, 'demo.txt');
});

test('host resolve uses actual committed cwd versus original header directory', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'dsh-git-workbench-'));
  const original = join(temp, 'original');
  const current = join(temp, 'current');
  await mkdir(original);
  await mkdir(current);
  execFileSync('git', ['init', '-q', current]);
  process.env.DSH_DATA_DIR = join(temp, 'data');
  const { apply } = await import('../lib/index.js');
  const session = { header: { cwd: original } };
  let route;
  const cleanups = [];
  const services = {
    sessions: { get: id => id === 'fixture' ? session : undefined },
    workingDirectory: { get: value => { assert.equal(value, session); return current; } },
    workspaceRegistry: { list: () => [{ title: 'Fixture workspace', path: original, sessionIds: ['fixture'] }] },
  };
  const ctx = {
    get: service => services[service],
    effect: callback => { const disposer = callback(); if (typeof disposer === 'function') cleanups.push(disposer); },
    inject: (_deps, callback) => callback(ctx),
    webServer: { register: value => { route = value; return () => {}; } },
  };
  apply(ctx);
  assert.equal(route.auth, 'required');
  const server = createServer(route.handler);
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const base = 'http://127.0.0.1:' + server.address().port + route.path;
    const res = await fetch(base+'/workspaces/resolve', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: 'fixture' }) });
    assert.equal(res.status, 200);
    const result = await res.json();
    assert.equal(result.resolvedPath, current);
    assert.equal(result.workspace.name, 'Fixture workspace');
    assert.equal(result.hasGitRepos, true);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    for (const cleanup of cleanups.reverse()) cleanup();
    await rm(temp, { recursive: true, force: true });
  }
});

test('client bundle only requires react + react/jsx-runtime without react-dom or React.default interop', async () => {
  const clientSource = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8');
  const reqs = [...new Set([...clientSource.matchAll(/require\((["'])([^"']+)\1\)/g)].map(m => m[2]))];
  assert.deepEqual(reqs.sort(), ['react', 'react/jsx-runtime']);
  assert.equal(clientSource.includes('__toESM(require("react")'), false);
});

test('client tab title and body survive hostile DSH Desktop hook return types under React 19', () => {
  const react = require('react');
  const { renderToString } = require('react-dom/server');
  let entry;
  const window = {
    __ModuleLoader__: { load(bundle) { entry = bundle; } },
    dispatchEvent() {},
    addEventListener() {},
    removeEventListener() {},
  };
  runInNewContext(require('node:fs').readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), {
    window, console, CustomEvent, URLSearchParams, setTimeout, clearTimeout,
  });
  const module = entry.factory(id => require(id));
  const registrations = new Map();
  const ctx = {
    effect: cb => cb(),
    inject: (_deps, cb) => cb(ctx),
    locale: { register: () => () => {}, bind: () => key => key },
    slots: {
      inject: (_, cb) => cb(),
      register: (desc, component) => { registrations.set(desc.name, component); return () => {}; },
    },
    sidebarRightTabs: { register: () => () => {} },
    sidebarRight: {},
  };
  module.apply(ctx);

  const Title = registrations.get('sidebar.right.pane.tab.title');
  const Body = registrations.get('sidebar.right.pane.tab');

  // Hostile title: function & non-string object & throwing hook
  const titleFromFn = renderToString(
    react.createElement(Title, { useTabInfo: () => ({ tab: { title: () => '自定义标题' } }) })
  );
  assert.ok(titleFromFn.includes('自定义标题'));

  const titleFromObj = renderToString(
    react.createElement(Title, { useTabInfo: () => ({ tab: { title: { broken: true } } }) })
  );
  assert.ok(titleFromObj.includes('Git 工作台'));

  const titleFromThrow = renderToString(
    react.createElement(Title, { useTabInfo: () => { throw new Error('boom'); } })
  );
  assert.ok(titleFromThrow.includes('Git 工作台'));

  // Hostile body: projection returns object, useWorkspaces ignores selector, useSessions throws
  const bodyHtml = renderToString(
    react.createElement(Body, {
      sessionId: 'sess-1',
      useTabInfo: () => ({
        tab: {
          visible: true,
          actions: { bindCommands: () => ({ notAFunction: true }) },
        },
      }),
      useProjection: () => ({ invalidObject: true }),
      useSession: () => ({ id: 'sess-1', ignoredSelector: true }),
      useSessions: () => { throw new Error('store unavailable'); },
      useWorkspaces: () => ({ items: { notAnArray: true } }),
    })
  );
  assert.ok(bodyHtml.includes('dsh-git-workbench-root'));
});

test('client runtime mounts strictly scoped CSS into document.head without leaking global rules', () => {
  let entry;
  const appended = [];
  let removed = false;
  const fakeDocument = {
    head: {
      appendChild(el) {
        appended.push(el);
        return el;
      },
    },
    getElementById(id) {
      return appended.find(el => el.id === id) ?? null;
    },
    createElement(tag) {
      return {
        tagName: tag.toUpperCase(),
        id: '',
        textContent: '',
        attrs: {},
        setAttribute(k, v) { this.attrs[k] = v; },
        remove() {
          removed = true;
          const idx = appended.indexOf(this);
          if (idx >= 0) appended.splice(idx, 1);
        },
      };
    },
  };
  const window = {
    __ModuleLoader__: { load(bundle) { entry = bundle; } },
    dispatchEvent() {},
    addEventListener() {},
    removeEventListener() {},
  };
  runInNewContext(require('node:fs').readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), {
    window, document: fakeDocument, console, CustomEvent, URLSearchParams, setTimeout, clearTimeout,
  });

  const cleanups = [];
  const module = entry.factory(id => require(id));
  const ctx = {
    effect: cb => {
      const dispose = cb();
      if (typeof dispose === 'function') cleanups.push(dispose);
    },
    inject: (_deps, cb) => cb(ctx),
    locale: { register: () => () => {}, bind: () => key => key },
    slots: { inject: (_, cb) => cb(), register: () => () => {} },
    sidebarRightTabs: { register: () => () => {} },
    sidebarRight: {},
  };
  module.apply(ctx);

  assert.equal(appended.length, 1);
  assert.equal(appended[0].id, 'dsh-git-workbench-runtime-styles');
  const css = appended[0].textContent;
  assert.ok(css.length > 10000, 'scoped CSS should be non-empty');
  assert.ok(css.includes('.dsh-git-workbench-root.flex,.dsh-git-workbench-root .flex{display:flex}'));
  assert.ok(css.includes('--spacing:.25rem') || css.includes('--spacing: .25rem'));
  // Ensure zero global leakage to DSH host
  assert.equal(css.includes(':root'), false, 'must not leak :root variables to DSH host');
  assert.equal(css.includes('@layer'), false, 'must not emit @layer statements');
  assert.equal(/(^|[},])\.flex\{/.test(css), false, 'must not emit unscoped global .flex rule');

  for (const cleanup of cleanups.reverse()) cleanup();
  assert.equal(removed, true);
  assert.equal(appended.length, 0);
});


