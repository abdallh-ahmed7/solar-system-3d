import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { resolveChrome } from './lib/chrome.mjs';
import { startServer } from './lib/server.mjs';
import { installPageHelpers } from './lib/helpers.mjs';
import { sourceChecks } from './checks/source.mjs';
import { dataChecks } from './checks/data.mjs';
import { desktopChecks, compareChecks, uiChecks } from './checks/desktop.mjs';
import { mobileChecks } from './checks/mobile.mjs';
import { breakpointChecks } from './checks/breakpoint.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ART = path.join(ROOT, 'qa', 'artifacts');

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : def;
};
const MODE = arg('mode', 'dev');
const REPEAT = Math.max(1, Number(arg('repeat', '1')) || 1);
const ONLY = arg('only', '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const PORT = Number(arg('port', '5173'));

const SUITES = [
  { name: 'source', checks: sourceChecks, browser: false },
  { name: 'data', checks: dataChecks, browser: false },
  { name: 'desktop', checks: desktopChecks, browser: true, viewport: { width: 1440, height: 900, deviceScaleFactor: 0.5 } },
  { name: 'compare', checks: compareChecks, browser: true, viewport: { width: 1440, height: 900, deviceScaleFactor: 0.5 } },
  { name: 'ui', checks: uiChecks, browser: true, viewport: { width: 1440, height: 900, deviceScaleFactor: 0.5 } },
  {
    name: 'mobile',
    checks: mobileChecks,
    browser: true,
    viewport: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 0.5 },
  },
  { name: 'breakpoint', checks: breakpointChecks, browser: true, viewport: { width: 860, height: 900, deviceScaleFactor: 0.5 } },
];

const selected = ONLY.length ? SUITES.filter((s) => ONLY.includes(s.name)) : SUITES;
if (!selected.length) {
  console.error(`مفيش سويت بالاسم ده. المتاح: ${SUITES.map((s) => s.name).join(', ')}`);
  process.exit(2);
}

const results = [];
let failures = 0;

const CHROME_ARGS = [
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--autoplay-policy=no-user-gesture-required',
  '--enable-unsafe-swiftshader',
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
];

function line(ok, id, name, ms) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${id.padEnd(4)} ${name}${ms != null ? `  (${ms}ms)` : ''}`);
}

let broken = false;

async function runCheck(suite, check, ctx) {
  const t0 = Date.now();
  try {
    await check.run(ctx);
    results.push({ suite, id: check.id, name: check.name, ok: true, ms: Date.now() - t0 });
    line(true, check.id, check.name, Date.now() - t0);
  } catch (err) {
    failures++;
    const msg = (err && err.message) || String(err);
    if (/detached|Session closed|Target closed|has been closed/i.test(msg)) broken = true;
    results.push({ suite, id: check.id, name: check.name, ok: false, ms: Date.now() - t0, error: msg });
    line(false, check.id, check.name, Date.now() - t0);
    console.log(`      ↳ ${msg.split('\n')[0]}`);
    if (ctx.page) {
      fs.mkdirSync(ART, { recursive: true });
      const file = path.join(ART, `fail-${check.id}.png`);
      try {
        await ctx.page.screenshot({ path: file });
        console.log(`      ↳ صورة: ${path.relative(ROOT, file)}`);
      } catch {
        /* الصفحة نفسها ممكن تكون وقعت */
      }
    }
  }
}

async function runBrowserSuite(suite, url) {
  const chrome = resolveChrome();
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: CHROME_ARGS,
    protocolTimeout: 180000,
  });

  const consoleErrors = [];
  let crashed = false;
  let page = null;

  const open = async () => {
    if (page) await page.close().catch(() => {});
    page = await browser.newPage();
    crashed = false;
    page.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(m.text());
    });
    page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message));
    page.on('error', (e) => {
      crashed = true;
      consoleErrors.push('CRASH: ' + e.message);
    });
    await page.setViewport(suite.viewport);
    await page.evaluateOnNewDocument(installPageHelpers);
    await page.goto(url, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction('window.__ready === true', { timeout: 120000 });
    await page
      .waitForFunction(
        () => {
          const l = document.getElementById('loader');
          if (!l) return true;
          const cs = getComputedStyle(l);
          return cs.opacity === '0' || cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none';
        },
        { timeout: 30000 }
      )
      .catch(() => {});
  };

  const ctx = {
    browser,
    url,
    get page() {
      return page;
    },
    consoleErrors,
    async reload() {
      await open();
    },
  };

  try {
    await open();
    const hasApp = await page.evaluate(() => typeof window.__app === 'object');
    if (!hasApp) {
      throw new Error(
        'window.__app مش موجود، فالسويت ما تقدرش تشتغل. شغّل الوضع الافتراضي (vite dev) أو node qa/run.mjs --mode=qa'
      );
    }
    for (const check of suite.checks) {
      if (crashed || broken) {
        console.log(`      (الصفحة اتقفلت قبل ${check.id}، بنفتح واحدة جديدة)`);
        broken = false;
        await open();
      }
      await runCheck(suite.name, check, ctx);
    }
  } catch (err) {
    failures++;
    const msg = (err && err.message) || String(err);
    results.push({ suite: suite.name, id: 'SETUP', name: 'تجهيز السويت', ok: false, error: msg });
    line(false, 'SETUP', `تجهيز سويت ${suite.name}`, null);
    console.log(`      ↳ ${msg.split('\n')[0]}`);
  } finally {
    await browser.close().catch(() => {});
  }
}

async function runOnce(round) {
  if (REPEAT > 1) console.log(`\n========== دورة ${round}/${REPEAT} ==========`);
  const needsServer = selected.some((s) => s.browser);
  let server = null;
  try {
    if (needsServer) {
      server = await startServer({ cwd: ROOT, mode: MODE, port: PORT });
      console.log(`السيرفر: ${server.url} (${server.label})  |  Chrome: ${resolveChrome()}\n`);
    }
    for (const suite of selected) {
      if (suite.browser) await runBrowserSuite(suite, server.url);
      else for (const check of suite.checks) await runCheck(suite.name, check, {});
    }
  } finally {
    if (server) server.stop();
  }
}

const t0 = Date.now();
try {
  for (let r = 1; r <= REPEAT; r++) await runOnce(r);
} catch (err) {
  console.error('\nالفحص ما كملش:', err.message);
  failures++;
}

const total = results.length;
const passed = results.filter((r) => r.ok).length;
console.log(`\n${'-'.repeat(60)}`);
console.log(
  `النتيجة: ${passed}/${total} ناجح  |  ${failures ? `${failures} فشل` : 'كله تمام'}  |  ${((Date.now() - t0) / 1000).toFixed(1)}s`
);
if (failures) {
  console.log('\nاللي فشل:');
  for (const r of results.filter((x) => !x.ok)) console.log(`- ${r.id} (${r.suite}): ${r.error}`);
}

fs.mkdirSync(ART, { recursive: true });
fs.writeFileSync(
  path.join(ART, 'last-run.json'),
  JSON.stringify({ when: new Date().toISOString(), mode: MODE, repeat: REPEAT, total, passed, failures, results }, null, 2)
);
console.log(`تقرير JSON: ${path.relative(ROOT, path.join(ART, 'last-run.json'))}`);

process.exit(failures ? 1 : 0);
