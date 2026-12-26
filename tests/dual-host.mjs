import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import semver from 'semver';
import { createGitBridge } from '../src/api/gitBridge.ts';

const temp = fs.mkdtempSync(join(tmpdir(), 'workbench-双版-'));
process.env.DSH_DATA_DIR = join(temp, 'state');
after(() => fs.rmSync(temp, { recursive: true, force: true }));
const plugin = await import('../lib/index.js');
const manifest = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url)));
function git(dir, ...args) {
  return execFileSync('git', ['-C', dir, '-c', 'user.name=Workbench', '-c', 'user.email=test@example.invalid',
    '-c', 'commit.gpgsign=false', ...args], { encoding: 'utf8' }).trim();
}

for (const [version, framework] of [['0.3.0-rc.5','cordis-rc'], ['0.4.0-alpha.1','cordis-alpha']]) {
  test('packaged plugin + Cordis + local Git / ' + version, async t => {
    assert.equal(semver.satisfies(version, manifest.engines.dsh, {includePrerelease:true}), true);
    const modern = framework === 'cordis-alpha';
    const { Context } = await import(framework);
    const root = join(temp, version);
    const [a, b, c] = ['one/main', 'two/工具', 'three/工具'].map(n => {
      const path = join(root,n);
      fs.mkdirSync(path, {recursive:true});
      git(path,'init','-q','-b','main');
      fs.writeFileSync(join(path,'sample.txt'), n);
      git(path, 'add', 'sample.txt');
      git(path, 'commit', '-q', '-m', 'initial');
      return fs.realpathSync.native(path);
    });
    const missing = join(root,'missing');
    let current = a, remote = false;
    const sessions = new Map(['first','second'].map(id => [id,{id,header:{cwd:a}}]));
    const first = {id:'w1', title:'First', sessionIds:['first','preview','cold','otherHost'],
      ...(modern ? {defaultEnvironmentId:'e1'} : {path:a})};
    const second = {id:'w2', title:'Second', sessionIds:['second'],
      ...(modern ? {defaultEnvironmentId:'e2'} : {path:b})};
    const env = new Map([['e1',[a,b,b,join(b,'nested'),missing]],['e2',[a,c]]]);
    fs.mkdirSync(join(b,'nested'));
    const registry = {
      list:()=>[first,second],
      ...(modern ? {
        resolveBySession:id=>[first,second].find(w=>w.sessionIds.includes(id)),
        environments:{
          get:id=>env.has(id)?{resources:env.get(id).map(path=>({kind:'dir',path}))}:undefined,
          mainDirectory:id=>env.get(id)[0],
        },
      } : {}),
    };
    let route;
    const ctx = new Context();
    const services = {
      sessions:{get:id=>sessions.get(id)},
      workingDirectory:{get:s=>s.id==='first'?current:(modern?a:b),host:()=>remote?{id:'remote',cwd:a}:undefined},
      sessionPersistence:{stat:async id=>['cold','otherHost'].includes(id)?{header:{id,cwd:c}}:undefined},
      sessionProjections:{getProjectionsFromCache:h=>({values:{
        workingDirectory:a, workingDirectoryHost:h.id==='otherHost'?{id:'remote',cwd:c}:null,
      }})},
      workspaceRegistry:registry,
      webServer:{register(r){route=r;return()=>{route=undefined;}}},
    };
    for(const [key,value] of Object.entries(services)) ctx.provide(key,value);
    const fiber = await ctx.plugin(plugin);
    for(let i=0;i<60 && !route;i++) await delay(15);
    assert.equal(route.auth,'required');
    const server=createServer(route.handler);
    await new Promise(r=>server.listen(0,'127.0.0.1',r));
    t.after(async()=>{
      server.closeAllConnections();
      await new Promise(r=>server.close(r));
      await fiber.dispose();
      assert.equal(route,undefined);
    });
    const base='http://127.0.0.1:'+server.address().port+route.path;
    const resolve=async(sessionId,includeExtraRoots=false)=> (await createGitBridge(base).resolveSessionWorkspace({
      sessionId,includeExtraRoots,name:'stale',rootPath:c,
    })).workspace;
    const bridge=(w,sid='first')=>createGitBridge(base,sid,w.id,w.scope.revision);
    const primary=await resolve('first');
    const repoA=primary.repos[0].id;
    await t.test('server overrides stale path and title, follows moved checkout', async()=>{
      assert.equal(primary.name,'First');
      assert.deepEqual(primary.repos.map(r=>r.path),[a]);
      current=c;
      await assert.rejects(bridge(primary).syncWorkspace(primary.id),/变化/);
      const moved=await resolve('first');
      assert.notEqual(primary.id,moved.id);
      assert.equal(moved.rootPath,c);
      current=a;
      assert.equal((await resolve('first')).id,primary.id);
    });
    await t.test('cold projections, read-only workspace fallback, remote and unknown sessions',async()=>{
      const cold=await resolve('cold');
      assert.equal(cold.rootPath,a);
      assert.equal(cold.scope.previewOnly,true);
      await assert.rejects(bridge(cold,'cold').syncWorkspace(cold.id),/预览/);
      const preview=await resolve('preview');
      assert.equal(preview.rootPath,a);
      assert.equal(preview.scope.previewOnly,true);
      await assert.rejects(bridge(preview,'preview').syncWorkspace(preview.id),/预览/);
      assert.notEqual(preview.id,primary.id);
      assert.equal((await bridge(primary).readRepoFile(repoA,'sample.txt')).content,'one/main');
      await assert.rejects(resolve('otherHost'),/执行主机/);
      remote=true;
      await assert.rejects(resolve('first'),/执行主机/);
      remote=false;
      assert.equal(await resolve('unknown'),null);
      await resolve('first');
    });
    const combined=await resolve('first',true);
    const other=await resolve('second',true);
    await t.test('independent workspace identity, opt-in roots, missing/overlapping roots and stable repo IDs',()=>{
      assert.notEqual(combined.id,other.id);
      assert.deepEqual(combined.repos.map(r=>r.path),modern?[a,b]:[a]);
      assert.deepEqual(other.repos.map(r=>r.path),modern?[a,c]:[b]);
      assert.equal(combined.repos[0].id,repoA);
      assert.deepEqual(combined.scope.primaryRepoIds,[repoA]);
      assert.deepEqual(combined.scope.unavailable,modern?[missing]:[]);
      assert.equal(combined.scope.included,modern);
      const stored=JSON.parse(fs.readFileSync(join(temp,'state','store.json')));
      assert.equal(stored.workspaces.find(w=>w.id===combined.id).name,'First');
    });
    const client=bridge(combined);
    const foreign=other.repos.at(-1).id;
    await t.test('empty, mixed and foreign requests cannot act on another view',async()=>{
      for(const repoIds of [[],[repoA,foreign]]) {
        await assert.rejects(client.batchCheckout(combined.id,{repoIds,branchName:'unexpected',createNew:true}),/勾选|不在/);
        await assert.rejects(client.batchPullStream(combined.id,{repoIds,strategy:'rebase',concurrency:2},()=>{}),/勾选|不在/);
      }
      await assert.rejects(client.fetchRepo(foreign),/不在/);
      await assert.rejects(bridge(combined,'second').fetchRepo(repoA),/变化/);
      assert.equal(git(a,'branch','--show-current'),'main');
    });
    await t.test('read and stage in one selected repository, then change only its branch',async()=>{
      const target=combined.repos.at(-1);
      assert.equal((await client.readRepoFile(target.id,'sample.txt')).content,fs.readFileSync(join(target.path,'sample.txt'),'utf8'));
      fs.writeFileSync(join(target.path,'new.txt'),'pending');
      assert.equal((await client.stageFile(target.id,'new.txt',true)).cmdResult.exitCode,0);
      assert.equal(git(target.path,'diff','--cached','--name-only'),'new.txt');
      const result=await client.batchCheckout(combined.id,{repoIds:[target.id],branchName:'chosen',createNew:true});
      assert.equal(result.logs.length,1);
      assert.equal(git(target.path,'branch','--show-current'),'chosen');
      assert.equal(git(modern?a:b,'branch','--show-current'),'main');
    });
    await t.test('failed checkout and fetch identify the affected repository', async()=>{
      const target=combined.repos.at(-1);
      const result=await client.batchCheckout(combined.id,{repoIds:[target.id],branchName:'missing',createNew:false});
      assert.equal(result.logs[0].exitCode,1);
      assert.equal(result.logs[0].cwd,target.path);
      assert.equal(git(target.path,'branch','--show-current'),'chosen');
      git(target.path,'remote','add','broken',join(root,'nonexistent.git'));
      try {
        const synced=await client.syncWorkspace(combined.id,combined.repos.map(r=>r.id));
        assert.deepEqual(synced.failures,[target.path]);
      } finally { git(target.path,'remote','remove','broken'); }
    });
    if (modern) {
      await t.test('default sync excludes extra directories, explicit sync opts in',async()=>{
        const bare=join(root,'remote.git');
        git(a,'init','--bare','-q',bare);
        git(a,'push','-q',bare,'main:refs/heads/sync-test');
        git(a,'remote','add','test',bare);
        git(b,'remote','add','test',bare);
        const seen=dir=>git(dir,'branch','-r','--list','test/sync-test');
        await client.syncWorkspace(combined.id);
        assert.ok(seen(a));
        assert.equal(seen(b),'');
        await client.syncWorkspace(combined.id,[combined.repos[1].id]);
        assert.ok(seen(b));
      });
      await t.test('environment edits invalidate old views and remove stale members',async()=>{
        env.set('e1',[a,c]);
        await assert.rejects(client.fetchRepo(combined.repos[1].id),/变化/);
        const changed=await resolve('first',true);
        assert.deepEqual(changed.repos.map(r=>r.path),[a,c]);
        assert.notEqual(changed.scope.revision,combined.scope.revision);
        env.delete('e1');
        const noEnv=await resolve('first',true);
        assert.equal(noEnv.repos.length,1);
        assert.match(noEnv.scope.warning,/不可用/);
      });
    }
  });
}
