import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * فحص الحزمة المبنية: بتتأكد إن hooks الاختبار (__app/__ready) مش واصلة للـproduction.
 *
 *   npm run build && npm run qa:bundle          → لازم يكونوا غايبين
 *   npm run build:qa && node qa/check-bundle.mjs --expect-app  → لازم يكونوا موجودين
 */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const expectApp = process.argv.includes('--expect-app');

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('مفيش dist. شغّل npm run build الأول (أو npm run build:qa).');
  process.exit(2);
}

const assetsDir = path.join(DIST, 'assets');
const jsFiles = fs.existsSync(assetsDir)
  ? fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js')).map((f) => path.join(assetsDir, f))
  : [];

if (!jsFiles.length) {
  console.error('مفيش ملفات JS في dist/assets.');
  process.exit(2);
}

const bundle = jsFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const hasApp = bundle.includes('__app');
const hasReady = bundle.includes('__ready');

let failed = 0;
const check = (ok, msg) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!ok) failed++;
};

console.log(`الحزمة: ${jsFiles.map((f) => path.basename(f)).join(', ')}  (${(bundle.length / 1024).toFixed(0)} KB)\n`);

if (expectApp) {
  check(hasApp, 'window.__app موجود في حزمة mode=qa (الـharness محتاجه)');
  check(hasReady, 'window.__ready موجود في حزمة mode=qa');
} else {
  check(!hasApp, '__app مش موجود في حزمة الـproduction');
  check(!hasReady, '__ready مش موجود في حزمة الـproduction');
}

check(!html.includes('PHASE 04'), 'index.html المبني مفيهوش PHASE 04');
check(html.includes('PHASE 06'), 'index.html المبني فيه PHASE 06');

process.exit(failed ? 1 : 0);
