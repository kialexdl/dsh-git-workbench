import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { realtimeWatcher as watcher } from '../server/realtimeWatcher.ts';

function repositories(t) {
  const base = fs.mkdtempSync(join(tmpdir(), 'workbench-watch-'));
  t.after(() => {
    watcher.stopWatchers();
    fs.rmSync(base, { recursive: true, force: true });
  });
  return ['a', 'b'].map(id => {
    const path = join(base, id);
    execFileSync('git', ['init', '-q', path]);
    fs.mkdirSync(join(path, 'src'));
    return { id, name: id, path };
  });
}

function workspace(id, ...repos) {
  return { id, repos, autoFetchSec: 60 };
}

function subscribe(ws) {
  const stream = new PassThrough();
  const events = [];
  stream.on('data', chunk => {
    const [event, data] = chunk.toString().split('\n');
    assert.equal(event, 'event: repo:changed');
    events.push(JSON.parse(data.slice('data: '.length)));
  });
  watcher.addClient(stream, ws);
  return { stream, events };
}

async function waitUntil(ready) {
  const deadline = Date.now() + 5000;
  while (!ready()) {
    if (Date.now() > deadline) assert.fail('Timed out waiting for filesystem notification');
    await delay(20);
  }
}

test('real edits during Git suppression reach only the workspaces containing each repository', async t => {
  const [a, b] = repositories(t);
  const left = subscribe(workspace('left', a));
  const right = subscribe(workspace('right', b));
  const both = subscribe(workspace('both', a, b));
  watcher.suppressRepo(a.id);
  fs.writeFileSync(join(a.path, 'src', 'nested.ts'), 'edit');
  fs.appendFileSync(join(a.path, 'src', 'nested.ts'), 'again');
  fs.writeFileSync(join(b.path, 'yarn.lock'), 'edit');
  await waitUntil(() => left.events.length && right.events.length && both.events.length >= 2);
  const keys = client => client.events.map(e => e.workspaceId + '/' + e.repoId).sort();
  assert.deepEqual(keys(left), ['left/a']);
  assert.deepEqual(keys(right), ['right/b']);
  assert.deepEqual(keys(both), ['both/a', 'both/b']);
});

test('one worktree watch is shared until the last subscriber disconnects', async t => {
  const [a] = repositories(t);
  const original = fs.watch;
  let opened = 0;
  let closed = 0;
  t.mock.method(fs, 'watch', (path, options, fn) => {
    const handle = original(path, options, fn);
    // Only count the top-level recursive watch, independent of OS-specific sub-watches.
    if (options.recursive) {
      opened++;
      handle.once('close', () => closed++);
    }
    return handle;
  });
  const ws = workspace('left', a);
  watcher.watchWorkspace(ws);
  assert.equal(opened, 0);
  const first = subscribe(ws);
  const second = subscribe(ws);
  const shared = subscribe(workspace('right', { ...a, id: 'alias' }));
  assert.equal(opened, 1);
  first.stream.destroy();
  await once(first.stream, 'close');
  watcher.removeWorkspace('left');
  assert.equal(second.stream.writableEnded, true);
  assert.equal(closed, 0);
  fs.writeFileSync(join(a.path, 'file'), 'still watched');
  await waitUntil(() => shared.events.length > 0);
  assert.equal(shared.events[0].repoId, 'alias');
  shared.stream.destroy();
  await once(shared.stream, 'close');
  await waitUntil(() => closed === 1);
});

test('membership refresh retires a pending old root, and unload closes all streams', async t => {
  const [a, b] = repositories(t);
  const left = subscribe(workspace('left', a));
  const empty = subscribe(workspace('empty'));
  fs.writeFileSync(join(a.path, 'file'), 'obsolete');
  await delay(50);
  watcher.watchWorkspace(workspace('left', b));
  watcher.watchWorkspace(null);
  fs.writeFileSync(join(a.path, 'file'), 'removed');
  fs.writeFileSync(join(b.path, 'file'), 'current');
  await waitUntil(() => left.events.length);
  assert.deepEqual(left.events.map(e => e.repoId), ['b']);
  assert.deepEqual(empty.events, []);
  watcher.stopWatchers();
  assert.equal(left.stream.writableEnded, true);
  assert.equal(empty.stream.writableEnded, true);
});
