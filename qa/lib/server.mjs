import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';

const viteBin = (cwd) => path.join(cwd, 'node_modules', 'vite', 'bin', 'vite.js');

async function waitForHttp(url, timeoutMs, proc, getLog) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    if (proc && proc.exitCode !== null) {
      throw new Error(`السيرفر قفل قبل ما يجهز (exit ${proc.exitCode})\n${getLog()}`);
    }
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
      if (res.ok) return;
    } catch {
      /* لسه بيقلع */
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`السيرفر ما جاش على ${url} خلال ${timeoutMs}ms\n${getLog ? getLog() : ''}`);
}

/**
 * بيشغّل السيرفر اللي الاختبارات هتشتغل عليه.
 * mode='dev'  → vite dev (window.__app موجود لأن DEV=true)
 * mode='qa'   → build --mode qa وبعدها preview (نسخة مبنية فيها الـhooks)
 */
export async function startServer({ cwd, mode = 'dev', port = 5173 }) {
  const bin = viteBin(cwd);
  let args;
  let label;

  if (mode === 'qa') {
    const built = spawnSync(process.execPath, [bin, 'build', '--mode', 'qa'], {
      cwd,
      stdio: 'inherit',
    });
    if (built.status !== 0) throw new Error('build --mode qa فشل');
    args = [bin, 'preview', '--port', String(port), '--strictPort'];
    label = 'preview (mode=qa)';
  } else {
    args = [bin, '--port', String(port), '--strictPort'];
    label = 'dev';
  }

  const proc = spawn(process.execPath, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  proc.stdout.on('data', (d) => (log += d));
  proc.stderr.on('data', (d) => (log += d));

  const url = `http://localhost:${port}/`;
  await waitForHttp(url, 60000, proc, () => log);

  return {
    url,
    label,
    stop() {
      try {
        proc.kill('SIGTERM');
      } catch {
        /* اتقفل خلاص */
      }
    },
  };
}
