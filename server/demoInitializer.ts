import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runGit } from './gitCli.ts';
import type { StoredWorkspace } from './workspaceStore.ts';

/**
 * Creates a real local Git multi-repository workspace (bare remotes + local clones
 * with branches, commits, stashes, and working-tree diffs) so real Git CLI flows
 * can be verified end-to-end on Windows or Linux immediately.
 */
export async function createRealLocalTestWorkspace(): Promise<StoredWorkspace> {
  const baseRoot = path.join(os.tmpdir(), 'dsh-real-git-workspace');
  const remotesDir = path.join(baseRoot, '_remotes');
  const workDir = path.join(baseRoot, 'core-trade');

  if (fs.existsSync(baseRoot)) {
    fs.rmSync(baseRoot, { recursive: true, force: true });
  }
  fs.mkdirSync(remotesDir, { recursive: true });
  fs.mkdirSync(workDir, { recursive: true });

  const repoConfigs = [
    { name: 'dsh-order-core', behindCommits: 2, withDirty: true, withStash: true },
    { name: 'dsh-payment-gateway', behindCommits: 3, withDirty: false, withStash: false },
    { name: 'dsh-risk-engine', behindCommits: 0, withDirty: true, withStash: false },
  ];

  const repos: { id: string; name: string; path: string }[] = [];

  for (let i = 0; i < repoConfigs.length; i++) {
    const cfg = repoConfigs[i];
    const bareRemote = path.join(remotesDir, `${cfg.name}.git`);
    const localRepo = path.join(workDir, cfg.name);
    const seedClone = path.join(baseRoot, `_seed_${cfg.name}`);

    fs.mkdirSync(bareRemote, { recursive: true });
    await runGit(bareRemote, ['init', '--bare']);

    await runGit(baseRoot, ['clone', bareRemote, seedClone]);
    await runGit(seedClone, ['config', 'user.name', 'DSH Developer']);
    await runGit(seedClone, ['config', 'user.email', 'dev@dsh-tech.cn']);
    await runGit(seedClone, ['checkout', '-b', 'main']);

    fs.writeFileSync(
      path.join(seedClone, 'README.md'),
      `# ${cfg.name}\n\nDSH Core Service.\n`,
      'utf-8'
    );
    fs.mkdirSync(path.join(seedClone, 'src'), { recursive: true });
    fs.writeFileSync(
      path.join(seedClone, 'src', 'service.ts'),
      `export const SERVICE_NAME = "${cfg.name}";\nexport const TIMEOUT_MS = 5000;\n`,
      'utf-8'
    );
    await runGit(seedClone, ['add', '.']);
    await runGit(seedClone, ['commit', '-m', `chore: init ${cfg.name} skeleton`]);
    await runGit(seedClone, ['tag', 'v2.4.0']);

    // Create develop branch
    await runGit(seedClone, ['checkout', '-b', 'develop']);
    fs.writeFileSync(
      path.join(seedClone, 'src', 'config.ts'),
      `export const ENV = "staging";\nexport const RETRY_MAX = 3;\n`,
      'utf-8'
    );
    await runGit(seedClone, ['add', '.']);
    await runGit(seedClone, ['commit', '-m', 'feat(config): add staging retry settings']);

    await runGit(seedClone, ['checkout', 'main']);
    await runGit(seedClone, ['merge', '--no-ff', 'develop', '-m', 'Merge branch develop into main']);
    await runGit(seedClone, ['push', '-u', 'origin', 'main']);
    await runGit(seedClone, ['push', 'origin', 'develop']);
    await runGit(seedClone, ['push', 'origin', '--tags']);

    // Clone to user's workspace directory
    await runGit(workDir, ['clone', bareRemote, localRepo]);
    await runGit(localRepo, ['config', 'user.name', 'DSH Developer']);
    await runGit(localRepo, ['config', 'user.email', 'dev@dsh-tech.cn']);
    await runGit(localRepo, ['checkout', '-b', 'develop', 'origin/develop']);
    await runGit(localRepo, ['checkout', 'main']);

    // Add remote-ahead commits via seedClone so localRepo is behind
    if (cfg.behindCommits > 0) {
      for (let k = 1; k <= cfg.behindCommits; k++) {
        fs.appendFileSync(
          path.join(seedClone, 'README.md'),
          `- Upstream update #${k}\n`,
          'utf-8'
        );
        await runGit(seedClone, ['add', 'README.md']);
        await runGit(seedClone, ['commit', '-m', `fix(upstream): remote patch #${k}`]);
      }
      await runGit(seedClone, ['push', 'origin', 'main']);
      await runGit(localRepo, ['fetch', '--all', '--prune']);
    }

    if (cfg.withStash) {
      fs.writeFileSync(
        path.join(localRepo, 'src', 'service.ts'),
        `export const SERVICE_NAME = "${cfg.name}";\nexport const TIMEOUT_MS = 8000;\n`,
        'utf-8'
      );
      await runGit(localRepo, ['stash', 'push', '-m', 'WIP: adjust local timeout']);
    }

    if (cfg.withDirty) {
      fs.writeFileSync(
        path.join(localRepo, 'src', 'service.ts'),
        `export const SERVICE_NAME = "${cfg.name}";\nexport const TIMEOUT_MS = 12000;\nexport const TRACE_ENABLED = true;\n`,
        'utf-8'
      );
      fs.writeFileSync(
        path.join(localRepo, 'notes.local.txt'),
        `Local verification notes for ${cfg.name}\n`,
        'utf-8'
      );
    }

    fs.rmSync(seedClone, { recursive: true, force: true });

    repos.push({
      id: `real-${cfg.name}-${i}`,
      name: cfg.name,
      path: localRepo,
    });
  }

  return {
    id: `ws-real-${Date.now().toString(36)}`,
    name: 'DSH-真实Git测试工作区',
    rootPath: workDir,
    scanDepth: 2,
    autoFetchSec: 60,
    description: '本地真实 Bare Remote + Multi-Repo Git CLI 测试集群',
    repos,
  };
}
