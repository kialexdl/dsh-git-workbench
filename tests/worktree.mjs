import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { withRepoLock } from '../server/repoQueue.ts';
import { smartPullRepo } from '../server/gitCli.ts';

function git(dir, ...args) {
  return execFileSync('git', ['-C', dir, ...args], { encoding:'utf8' }).trim();
}
function init(t) {
  const root = mkdtempSync(join(tmpdir(),'git-workbench-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const main = join(root,'main');
  git(root,'init','-q','-b','main',main);
  git(main,'config','user.name','Tester');
  git(main,'config','user.email','test@example.invalid');
  git(main,'config','commit.gpgsign','false');
  writeFileSync(join(main,'one'),'base');
  git(main,'add','one');
  git(main,'commit','-qm','initial');
  return {root,main};
}

test('linked worktrees serialize after rejection but independent repositories progress', async t => {
  const {root,main} = init(t);
  const tree=join(root,'linked');
  git(main,'worktree','add','-q','-b','linked',tree);
  const other=join(root,'other');
  git(root,'init','-q','-b','main',other);
  const calls=[];
  const gate=Promise.withResolvers();
  const a=withRepoLock(main,async()=>{calls.push('main');await gate.promise;throw Error('fail');});
  const b=withRepoLock(tree,async()=>{calls.push('linked');});
  await withRepoLock(other,async()=>{calls.push('other');});
  assert.deepEqual(calls,['main','other']);
  gate.resolve();
  await assert.rejects(a,/fail/);
  await b;
  assert.deepEqual(calls,['main','other','linked']);
});

for (const online of [true,false]) test('pull preserves staged + unstaged content and previous stash, remote available = '+online, async t => {
  const {root,main} = init(t);
  const f=join(main,'one');
  if(online) {
    const bare=join(root,'bare.git');
    git(root,'init','--bare','-q','-b','main',bare);
    git(main,'remote','add','origin',bare);
    git(main,'push','-qu','origin','main');
  }
  writeFileSync(f,'retained stash');
  git(main,'stash','push','-qm','user changes');
  const stash=git(main,'rev-parse','refs/stash');
  writeFileSync(f,'staged');
  git(main,'add','one');
  writeFileSync(f,'unstaged');
  const result=await smartPullRepo(main,'rebase');
  assert.equal(result.exitCode===0,online,result.stderr);
  assert.match(result.stdout+' '+result.stderr,/自动暂存/);
  assert.equal(git(main,'show',':one'),'staged');
  assert.equal(readFileSync(f,'utf8'),'unstaged');
  assert.equal(git(main,'rev-parse','refs/stash'),stash);
});
