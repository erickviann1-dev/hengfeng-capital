import { spawnSync } from 'node:child_process';
import process from 'node:process';

const args = process.argv.slice(2);
const messageIndex = args.indexOf('-m');
const commitMessage =
  (messageIndex >= 0 && args[messageIndex + 1]) ||
  args.find(a => !a.startsWith('-')) ||
  `Release website update (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`;
const dryRun = args.includes('--dry-run');

function run(cmd, cmdArgs, label) {
  console.log(`\n==> ${label}`);
  const result = spawnSync(cmd, cmdArgs, { stdio: 'inherit', shell: false });
  if (result.status !== 0) {
    console.error(`\n[ABORTED] ${label} failed with exit code ${result.status}. Release stopped.`);
    process.exit(result.status ?? 1);
  }
}

function capture(cmd, cmdArgs) {
  const result = spawnSync(cmd, cmdArgs, { encoding: 'utf8', shell: false });
  if (result.status !== 0) {
    console.error(result.stderr || `Command failed: ${cmd} ${cmdArgs.join(' ')}`);
    process.exit(result.status ?? 1);
  }
  return (result.stdout || '').trim();
}

const repoDir = process.cwd().replace(/\\/g, '/');
const gitBase = ['-c', `safe.directory=${repoDir}`];

// 1. Verify current branch is main
const branch = capture('git', [...gitBase, 'branch', '--show-current']);
if (branch !== 'main') {
  console.error(`[ABORTED] Current branch is "${branch}". Switch to "main" before releasing.`);
  process.exit(1);
}

// 2. Build public production output
run(process.execPath, ['scripts/build.mjs', '--public'], 'Build public site (npm run build:public)');

// 3. Run strict production verification gate (stops immediately on failure)
run(process.execPath, ['scripts/verify-production.mjs'], 'Verify built output (npm run verify)');

if (dryRun) {
  console.log('\n[DRY RUN] Build and verification passed. Skipping git commit and push.');
  process.exit(0);
}

// 4. Commit any pending source changes
const status = capture('git', [...gitBase, 'status', '--porcelain']);
if (status) {
  run('git', [...gitBase, 'add', '-A'], 'Stage source changes');
  run('git', [...gitBase, 'commit', '-m', commitMessage], `Commit: ${commitMessage}`);
} else {
  console.log('\n==> Working tree clean; pushing existing main commits.');
}

// 5. Push to origin main (triggers GitHub Actions Pages deployment)
run('git', [...gitBase, 'push', 'origin', 'main'], 'Push main to GitHub (triggers auto-deploy)');

console.log('\n[OK] Push complete. GitHub Actions will build, verify, and deploy https://hengfengcap.com.');
console.log('     Monitor: https://github.com/erickviann1-dev/hengfeng-capital/actions');
