import { FACTS, ORDER } from '../../src/data/stationFacts.js';
import { INTERIOR } from '../../src/data/interiorData.js';
import { assert, eq, includes, truthy, touchDrag } from '../lib/helpers.mjs';

const goStation = async (page, i) => {
  await page.evaluate((idx) => window.__app.setProgress(window.__app.cam.progressOfStation(idx)), i);
  await page.waitForFunction((k) => document.body.dataset.cardKey === k, { timeout: 20000 }, ORDER[i]);
};

const noOverflow = async (page, where) => {
  const m = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));
  assert(m.scrollW <= m.clientW + 1, `في تمرير أفقي زايد ${where}: ${m.scrollW} > ${m.clientW}`);
};

export const mobileChecks = [
  {
    id: 'M01',
    name: 'موبايل 390×844: التحميل سليم، الـHUD في صف، أسماء المخفيّة، مفيش تمرير أفقي',
    async run({ page }) {
      const s = await page.evaluate(() => ({
        ready: window.__ready === true,
        hud: document.querySelectorAll('#hud-list .hud-item').length,
        namesHidden: window.__qa.hudNameHidden(),
        canvas: [document.getElementById('scene').clientWidth, document.getElementById('scene').clientHeight],
        errs: window.__qa.errs.slice(),
      }));
      eq(s.ready, true, 'window.__ready');
      eq(s.hud, 9, 'عناصر الـHUD');
      eq(s.namesHidden, true, 'أسماء المحطات في الـHUD لازم تتخبى على الموبايل');
      eq(s.canvas.join('x'), '390x844', 'مقاس الـcanvas بالـCSS');
      eq(s.errs.length, 0, 'أخطاء عند التحميل: ' + s.errs.join(' | '));
      await noOverflow(page, 'عند التحميل');
    },
  },
  {
    id: 'M02',
    name: 'موبايل: بطاقة الحالة مطوية، والزرار بيفتحها ويقفلها',
    async run({ page }) {
      const before = await page.evaluate(() => ({
        collapsed: document.getElementById('status-card').classList.contains('collapsed'),
        toggle: document.getElementById('sc-toggle').textContent.trim(),
      }));
      eq(before.collapsed, true, 'البطاقة مطوية في البداية');
      eq(before.toggle, '+', 'علامة الزرار');
      await page.click('#sc-toggle');
      const open = await page.evaluate(() => ({
        collapsed: document.getElementById('status-card').classList.contains('collapsed'),
        toggle: document.getElementById('sc-toggle').textContent.trim(),
        height: document.getElementById('status-card').offsetHeight,
      }));
      eq(open.collapsed, false, 'البطاقة اتفتحت');
      eq(open.toggle, '−', 'علامة الزرار بعد الفتح');
      assert(open.height > 40, `ارتفاع البطاقة بعد الفتح ${open.height}`);
      await page.click('#sc-toggle');
      await noOverflow(page, 'بعد فتح بطاقة الحالة');
    },
  },
  {
    id: 'M03',
    name: 'موبايل: كارت المحطة مضغوط (مش واخد الشاشة) وزرار التفاصيل ظاهر',
    async run({ page }) {
      await goStation(page, ORDER.indexOf('earth'));
      const s = await page.evaluate(() => {
        const card = document.getElementById('station-card');
        const more = document.getElementById('card-more');
        return {
          h: card.offsetHeight,
          viewH: window.innerHeight,
          moreVisible: !!more && more.offsetParent !== null,
          open: document.body.classList.contains('card-open'),
        };
      });
      assert(s.h < s.viewH * 0.45, `كارت المحطة واخد ${s.h}px من ${s.viewH}px، المفروض يبقى مضغوط`);
      eq(s.moreVisible, true, 'زرار "التفاصيل الكاملة" ظاهر');
      eq(s.open, false, 'الكارت مطوي في البداية');
    },
  },
  {
    id: 'M04',
    name: 'موبايل: "التفاصيل الكاملة" بتفتح الكارت وبتغيّر النص لأقل',
    async run({ page }) {
      const before = await page.evaluate(() => document.getElementById('station-card').offsetHeight);
      await page.click('#card-more');
      const s = await page.evaluate(() => ({
        open: document.body.classList.contains('card-open'),
        label: document.querySelector('#card-more span').textContent.trim(),
        h: document.getElementById('station-card').offsetHeight,
        factsVisible: [...document.querySelectorAll('#card-facts .fact-row')].filter(
          (el) => el.getBoundingClientRect().height > 0
        ).length,
      }));
      eq(s.open, true, 'كلاس card-open');
      eq(s.label, 'أقل', 'نص الزرار');
      assert(s.h > before, `الكارت ما كبرش (${before} → ${s.h})`);
      assert(s.factsVisible >= 6, `أرقام ظاهرة بعد الفتح: ${s.factsVisible}`);
      await page.click('#card-more');
      await noOverflow(page, 'بعد فتح التفاصيل');
    },
  },
  {
    id: 'M05',
    name: 'موبايل: الـ9 محطات بيفتحوا، ونص العنوان بيبان بعد قفزة سريعة (باج الـfade القديم)',
    async run({ page }) {
      for (const i of [0, 3, 8]) {
        await goStation(page, i);
        const got = await page.evaluate(() => ({
          title: document.getElementById('card-title').textContent.trim(),
          facts: document.querySelectorAll('#card-facts .fact-row').length,
        }));
        eq(got.title, FACTS[ORDER[i]].name, `عنوان محطة ${ORDER[i]} على الموبايل`);
        eq(got.facts, FACTS[ORDER[i]].rows.length, `أرقام محطة ${ORDER[i]} على الموبايل`);
      }
      // قفزة سريعة أرض → نبتون: العنوان لازم يوصل لشفافية كاملة
      await goStation(page, ORDER.indexOf('earth'));
      await page.evaluate(() => window.__app.setProgress(window.__app.cam.progressOfStation(8)));
      await page.waitForFunction(() => document.body.dataset.cardKey === 'neptune', { timeout: 20000 });
      try {
        await page.waitForFunction(() => window.__qa.titleOpacity() > 0.95, { timeout: 15000 });
      } catch {
        const op = await page.evaluate(() => window.__qa.titleOpacity());
        throw new Error(`عنوان البطاقة فضل شفاف بعد القفزة السريعة (opacity=${op})`);
      }
      await noOverflow(page, 'على محطة نبتون');
    },
  },
  {
    id: 'M06',
    name: 'موبايل: اللمس بيلف الكوكب جوّه التركيز',
    async run({ page }) {
      await page.evaluate(() => window.__app.focusKey('earth'));
      await page.waitForFunction(() => window.__app.cam.state.flying === false, { timeout: 20000 });
      const pt = await page.evaluate(() => window.__qa.freePoint());
      truthy(pt, 'مفيش نقطة فاضية على الـcanvas للمس');
      const before = await page.evaluate(() => window.__qa.body('earth').manual.y);
      await touchDrag(page, pt.x, pt.y, 80, 40);
      const after = await page.evaluate(() => window.__qa.body('earth').manual.y);
      assert(Math.abs(after - before) > 0.05, `اللمس ما لفّش الكوكب (${before} → ${after})`);
    },
  },
  {
    id: 'M07',
    name: 'موبايل: زرار الرجوع بيرجّع من التركيز',
    async run({ page }) {
      await page.click('#back-btn');
      await page.waitForFunction(
        () => !document.body.classList.contains('focus-mode') && !window.__app.cam.state.focused,
        { timeout: 12000 }
      );
    },
  },
  {
    id: 'M08',
    name: 'موبايل: مقارنة الأحجام بتفتح، الليبلات 9 مع الشمس، السحب باللمس شغال، والقفل بيرجّع',
    async run({ page }) {
      await page.click('#cmp-open');
      await page.waitForFunction(() => window.__app.compare.state.active === true, { timeout: 8000 });
      await page.click('#cmp-sun');
      await page.waitForFunction(() => document.querySelectorAll('.cmp-label').length === 9, { timeout: 8000 });
      const pt = await page.evaluate(() => window.__qa.overlayPoint());
      truthy(pt, 'مفيش نقطة سحب فاضية جوه المقارنة');
      const before = await page.evaluate(() => window.__app.compare.state.panX);
      await touchDrag(page, pt.x, pt.y, -100, 0);
      const after = await page.evaluate(() => window.__app.compare.state.panX);
      assert(Math.abs(after - before) > 1, `السحب باللمس ما حرّكش الصف (${before} → ${after})`);
      await noOverflow(page, 'جوه المقارنة');
      await page.click('#cmp-close');
      await page.waitForFunction(() => window.__app.compare.state.active === false, { timeout: 8000 });
      await noOverflow(page, 'بعد قفل المقارنة');
    },
  },
  {
    id: 'M09',
    name: 'موبايل: التشريح بيفتح من الكارت واللوحة بتظهر بطبقاتها',
    async run({ page }) {
      await goStation(page, ORDER.indexOf('mars'));
      // على الموبايل الكارت مطوي، فبنتوسّع الأول زي المستخدم ما بيعمل
      await page.click('#card-more');
      await page.evaluate(() => document.getElementById('core-btn').click());
      await page.waitForFunction(() => document.body.classList.contains('core-on'), { timeout: 15000 });
      const s = await page.evaluate(() => ({
        active: window.__app.interior.active && window.__app.interior.active.key,
        panelHidden: document.getElementById('core-panel').hidden,
        layers: document.querySelectorAll('#core-layers .core-layer').length,
        cutaway: window.__qa.body('mars').cutaway,
        side: !!window.__app.cam.state.side,
      }));
      eq(s.active, 'mars', 'الجرم النشط');
      eq(s.panelHidden, false, 'لوحة التشريح ظاهرة');
      eq(s.layers, INTERIOR.mars.layers.length, 'عدد الطبقات');
      eq(s.cutaway, true, 'body.cutaway');
      eq(s.side, true, 'عرض جانبي');
      await noOverflow(page, 'جوه التشريح');
      await page.click('#core-close');
      await page.waitForFunction(() => !document.body.classList.contains('core-on'), { timeout: 10000 });
    },
  },
];
