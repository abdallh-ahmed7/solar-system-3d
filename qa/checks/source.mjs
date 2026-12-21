import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { eq, includes, assert } from '../lib/helpers.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(js|css)$/.test(entry.name)) out.push(full);
  }
  return out;
};

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const srcFiles = walk(path.join(ROOT, 'src'));

/**
 * فحوصات على الكود نفسه (مش على المتصفح): بتحمي القرارات اللي اتاخدت
 * في 2 (الـbreakpoint)، 7 (الـcatch)، 9 (بوابة __app)، و4 (نص البطاقة).
 */
export const sourceChecks = [
  {
    id: 'S01',
    name: 'الـbreakpoint 860 مش مكتوب رقم صريح في أي ملف JS غير layout.js',
    async run() {
      const offenders = [];
      for (const f of srcFiles.filter((f) => f.endsWith('.js'))) {
        if (f.endsWith(path.join('data', 'layout.js'))) continue;
        const text = fs.readFileSync(f, 'utf8');
        if (/(^|[^\d.])860([^\d]|$)/.test(text)) offenders.push(path.relative(ROOT, f));
      }
      eq(offenders.join(','), '', 'ملفات فيها 860 صريح (المفروض MOBILE_MAX من layout.js)');
    },
  },
  {
    id: 'S02',
    name: 'MOBILE_MAX = 860 والـCSS فيه media query بنفس الرقم',
    async run() {
      const layout = read('src/data/layout.js');
      includes(layout, 'export const MOBILE_MAX = 860', 'تعريف MOBILE_MAX');
      const css = read('src/style.css');
      includes(css, '@media (max-width: 860px)', 'media query الموبايل في style.css');
    },
  },
  {
    id: 'S03',
    name: 'window.__app جوه بوابة DEV/MODE=qa ومش مكشوف في أي مكان تاني',
    async run() {
      const main = read('src/main.js');
      const gateIdx = main.indexOf("if (import.meta.env.DEV || import.meta.env.MODE === 'qa')");
      const appIdx = main.indexOf('window.__app =');
      assert(gateIdx > -1, 'بوابة __app مش موجودة في main.js');
      assert(appIdx > gateIdx, 'window.__app بيتحط قبل البوابة');
      for (const f of srcFiles) {
        if (f.endsWith(path.join('src', 'main.js'))) continue;
        const text = fs.readFileSync(f, 'utf8');
        assert(!text.includes('window.__app ='), `window.__app مكتوب كمان في ${path.relative(ROOT, f)}`);
      }
    },
  },
  {
    id: 'S04',
    name: 'sound.js بيمسك rejection بتاع play() ومش معتمد على try/catch',
    async run() {
      const snd = read('src/ui/sound.js');
      includes(snd, 'el.play()', 'نداء play()');
      includes(snd, '.catch(', 'مسك الـrejection');
    },
  },
  {
    id: 'S05',
    name: 'مفيش PHASE 04 ولا جملة ميزات قادمة في index.html',
    async run() {
      const html = read('index.html');
      assert(!html.includes('PHASE 04'), 'PHASE 04 لسه في index.html');
      assert(!html.includes('الميزات المتقدمة'), 'جملة "الميزات المتقدمة" لسه موجودة');
      includes(html, 'PHASE 06', 'كارت الحالة بقى PHASE 06');
    },
  },
  {
    id: 'S06',
    name: 'أرقام توهج الشمس مجمّعة في CAMERA_FADE ومفيش نسخة عريانة في step()',
    async run() {
      const main = read('src/main.js');
      includes(main, 'const CAMERA_FADE = {', 'تعريف CAMERA_FADE');
      assert(!main.includes('(distSun - 10) / 95'), 'لسه فيه clamp عريان للبلوم');
      assert(!main.includes('(camDist - 22) / 110'), 'لسه فيه clamp عريان لتلاشي المدارات');
    },
  },
];
