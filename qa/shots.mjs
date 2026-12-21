import path from 'node:path';
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
import { resolveChrome } from './lib/chrome.mjs';
import { startServer } from './lib/server.mjs';
import { installPageHelpers } from './lib/helpers.mjs';

const OUT = path.resolve('qa/artifacts/shots');
fs.mkdirSync(OUT, { recursive: true });
const server = await startServer({ cwd: process.cwd(), mode: 'dev', port: 5174 });
const browser = await puppeteer.launch({ executablePath: resolveChrome(), headless: true, protocolTimeout: 180000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--hide-scrollbars','--force-device-scale-factor=1'] });

const shot = async (name, vp, steps) => {
  const page = await browser.newPage();
  await page.setViewport(vp);
  await page.evaluateOnNewDocument(installPageHelpers);
  await page.goto(server.url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction('window.__ready===true', { timeout: 120000 });
  await page.waitForFunction(() => { const l=document.getElementById('loader'); const cs=getComputedStyle(l); return cs.opacity==='0'||cs.pointerEvents==='none'; }, {timeout:30000}).catch(()=>{});
  await steps(page);
  await new Promise(r => setTimeout(r, 1200));
  const file = path.join(OUT, name + '.png');
  await page.screenshot({ path: file });
  console.log('shot', path.relative(process.cwd(), file));
  await page.close();
};

const DESK = { width: 1440, height: 900, deviceScaleFactor: 1 };
const MOB = { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 };

await shot('desk-status', DESK, async (p) => {
  await p.evaluate(() => { const c=document.getElementById('status-card'); if (c.classList.contains('collapsed')) document.getElementById('sc-toggle').click(); });
});
await shot('desk-earth', DESK, async (p) => {
  await p.evaluate(() => window.__app.setProgress(window.__app.cam.progressOfStation(3)));
  await p.waitForFunction(() => document.body.dataset.cardKey === 'earth', { timeout: 30000 });
});
await shot('desk-cutaway', DESK, async (p) => {
  await p.evaluate(() => window.__app.setProgress(window.__app.cam.progressOfStation(3)));
  await p.waitForFunction(() => document.body.dataset.cardKey === 'earth', { timeout: 30000 });
  await p.evaluate(() => document.getElementById('core-btn').click());
  await p.waitForFunction(() => document.body.classList.contains('core-on'), { timeout: 30000 });
});
await shot('desk-compare', DESK, async (p) => {
  await p.click('#cmp-open');
  await p.waitForFunction(() => window.__app.compare.state.active === true, { timeout: 20000 });
});
await shot('mob-status', MOB, async (p) => {
  await p.evaluate(() => { const c=document.getElementById('status-card'); if (c.classList.contains('collapsed')) document.getElementById('sc-toggle').click(); });
});
await shot('mob-earth', MOB, async (p) => {
  await p.evaluate(() => window.__app.setProgress(window.__app.cam.progressOfStation(3)));
  await p.waitForFunction(() => document.body.dataset.cardKey === 'earth', { timeout: 30000 });
  await p.click('#card-more');
});

await browser.close();
server.stop();
