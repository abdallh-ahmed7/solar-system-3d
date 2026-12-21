import { FACTS, ORDER } from '../../src/data/stationFacts.js';
import { INTERIOR } from '../../src/data/interiorData.js';
import { TRUE_RADII } from '../../src/data/solarData.js';
import { assert, eq, includes, near, notIncludes, truthy } from '../lib/helpers.mjs';

const TRUE_UNIT = 0.128;

/**
 * ملاحظة مهمة: المشهد بيقفل dt على 0.06 في كل فريم، والرندر هنا على SwiftShader
 * (من غير كارت شاشة) فالفريم ممكن ياخد نص ثانية. عشان كده الرحلات بنقدّمها
 * بـ__app.advance() (خطوات ثابتة) بدل ما نستنى الوقت الحقيقي.
 */
const settle = (page, frames = 18, dt = 0.1) =>
  page.evaluate((n, d) => window.__qa.settle(n, d), frames, dt);

const goStation = async (page, i) => {
  await page.evaluate((idx) => window.__app.setProgress(window.__app.cam.progressOfStation(idx)), i);
  await page.waitForFunction((k) => document.body.dataset.cardKey === k, { timeout: 30000 }, ORDER[i]);
};

const focusKey = async (page, key, { fly = true } = {}) => {
  const ok = await page.evaluate((k) => window.__app.focusKey(k), key);
  assert(ok, `focusKey("${key}") رجّع false`);
  if (fly) await settle(page);
};

const ALL = [
  {
    id: 'D01',
    name: 'التحميل: __ready، الـloader اتقفل، الـHUD فيه 9، الـcanvas بالمقاس الصح',
    async run({ page }) {
      const s = await page.evaluate(() => ({
        ready: window.__ready === true,
        app: typeof window.__app,
        loaderDone: document.getElementById('loader').classList.contains('done'),
        fatalHidden: document.getElementById('fatal').hidden,
        hud: document.querySelectorAll('#hud-list .hud-item').length,
        canvas: [document.getElementById('scene').clientWidth, document.getElementById('scene').clientHeight],
        dpr: window.devicePixelRatio,
        errs: window.__qa.errs.slice(),
      }));
      eq(s.ready, true, 'window.__ready');
      eq(s.app, 'object', 'window.__app في وضع dev');
      eq(s.loaderDone, true, 'شاشة التحميل اتقفلت');
      eq(s.fatalHidden, true, 'رسالة WebGL مخفية');
      eq(s.hud, 9, 'عناصر الـHUD');
      eq(s.canvas.join('x'), '1440x900', 'مقاس الـcanvas بالـCSS');
      eq(s.errs.length, 0, 'أخطاء الصفحة عند التحميل: ' + s.errs.join(' | '));
    },
  },
  {
    id: 'D02',
    name: 'الجولة: الـ9 محطات بترتيبها، وبطاقة كل محطة بأرقامها ومصدرها وتليمتري صح',
    async run({ page }) {
      for (let i = 0; i < ORDER.length; i++) {
        await goStation(page, i);
        const got = await page.evaluate(() => ({
          title: document.getElementById('card-title').textContent.trim(),
          kicker: document.getElementById('card-kicker').textContent.trim(),
          facts: document.querySelectorAll('#card-facts .fact-row').length,
          src: document.getElementById('card-src').textContent.trim(),
          srcHref: document.querySelector('#card-src a')?.getAttribute('href') || '',
          tel: document.getElementById('tel-name').textContent.trim(),
          label: document.getElementById('station-label').textContent.trim(),
        }));
        const key = ORDER[i];
        eq(got.title, FACTS[key].name, `عنوان محطة ${key}`);
        eq(got.kicker, `المحطة ${i + 1} من 9`, `kicker محطة ${key}`);
        eq(got.facts, FACTS[key].rows.length, `عدد أرقام محطة ${key}`);
        eq(got.tel, FACTS[key].name, `تليمتري محطة ${key}`);
        eq(got.label, FACTS[key].name, `اسم المحطة تحت ${key}`);
        includes(got.src, 'NASA NSSDCA', `مصدر محطة ${key}`);
        includes(got.srcHref, 'nssdc.gsfc.nasa.gov', `رابط مصدر ${key}`);
      }
    },
  },
  {
    id: 'D03',
    name: 'الـHUD: الضغط على آخر عنصر بيوصل لمحطة نبتون',
    async run({ page }) {
      const target = await page.evaluate(() => window.__app.cam.progressOfStation(8));
      await page.click('#hud-list .hud-item:last-child button');
      await page.waitForFunction((t) => Math.abs(window.__app.cam.state.target - t) < 0.02, { timeout: 40000 }, target);
      await page.waitForFunction(() => document.body.dataset.cardKey === 'neptune', { timeout: 40000 });
    },
  },
  {
    id: 'D04',
    name: 'التركيز: الـ9 كواكب + القمر بيدخلوا وضع focus والرجوع متاح',
    async run({ page }) {
      const keys = [...ORDER.filter((k) => k !== 'sun'), 'earth-moon-0'];
      for (const key of keys) {
        await focusKey(page, key, { fly: false });
        const s = await page.evaluate(() => ({
          focused: window.__app.cam.state.focused && window.__app.cam.state.focused.key,
          focusMode: document.body.classList.contains('focus-mode'),
          backHidden: document.getElementById('back-btn').hidden,
        }));
        eq(s.focused, key, `التركيز على ${key}`);
        eq(s.focusMode, true, `focus-mode مع ${key}`);
        eq(s.backHidden, false, `زرار الرجوع مع ${key}`);
      }
      await settle(page);
      eq(
        await page.evaluate(() => window.__app.cam.state.flying),
        false,
        'الرحلة الأخيرة خلصت بعد تقديم الفريمات'
      );
    },
  },
  {
    id: 'D05',
    name: 'السحب بالماوس جوّه التركيز بيلف الجرم يدويًا',
    async run({ page }) {
      await focusKey(page, 'earth');
      const pt = await page.evaluate(() => window.__qa.freePoint());
      truthy(pt, 'مفيش نقطة فاضية على الـcanvas للسحب');
      const before = await page.evaluate(() => window.__qa.body('earth').manual.y);
      await page.mouse.move(pt.x, pt.y);
      await page.mouse.down();
      await page.mouse.move(pt.x + 90, pt.y + 40, { steps: 2 });
      await page.mouse.up();
      const after = await page.evaluate(() => window.__qa.body('earth').manual.y);
      assert(Math.abs(after - before) > 0.05, `manual.y ما اتغيّرش بالسحب (${before} → ${after})`);
    },
  },
  {
    id: 'D06',
    name: 'عجلة الماوس جوّه التركيز بتزحزح الجرم يمين/شمال',
    async run({ page }) {
      const pt = await page.evaluate(() => window.__qa.freePoint());
      const before = await page.evaluate(() => window.__app.cam.state.panTarget);
      await page.mouse.move(pt.x, pt.y);
      await page.mouse.wheel({ deltaY: 260 });
      const after = await page.evaluate(() => window.__app.cam.state.panTarget);
      assert(Math.abs(after - before) > 0.05, `panTarget ما اتغيّرش بالعجلة (${before} → ${after})`);
    },
  },
  {
    id: 'D07',
    name: 'ESC بيرجّع من التركيز للجولة',
    async run({ page }) {
      await page.keyboard.press('Escape');
      const s = await page.evaluate(() => ({
        focusMode: document.body.classList.contains('focus-mode'),
        focused: window.__app.cam.state.focused,
        backHidden: document.getElementById('back-btn').hidden,
      }));
      eq(s.focused, null, 'خرجنا من التركيز');
      eq(s.focusMode, false, 'كلاس focus-mode اتشال');
      eq(s.backHidden, true, 'زرار الرجوع اتخبى');
    },
  },
  {
    id: 'D08',
    name: 'زرار "رجوع للنظرة العامة" بيرجّع برضه',
    async run({ page }) {
      await focusKey(page, 'saturn');
      await page.click('#back-btn');
      const s = await page.evaluate(() => ({
        focusMode: document.body.classList.contains('focus-mode'),
        focused: window.__app.cam.state.focused,
      }));
      eq(s.focused, null, 'الزرار خرج من التركيز');
      eq(s.focusMode, false, 'كلاس focus-mode اتشال');
    },
  },
  {
    id: 'D09',
    name: 'مقارنة الأحجام: بتفتح، والقوائم بتطبّق الزوج على المشهد فعلاً',
    async run(ctx) {
      const { page } = ctx;
      await page.click('#cmp-open');
      await page.waitForFunction(() => window.__app.compare.state.active === true, { timeout: 15000 });
      const opened = await page.evaluate(() => ({
        hidden: document.getElementById('compare').hidden,
        bodyClass: document.body.classList.contains('cmp-on'),
        duo: window.__app.compare.state.duo,
        labels: [...document.querySelectorAll('.cmp-label')].map((el) => el.dataset.key),
        selA: document.getElementById('cmp-a').value,
        selB: document.getElementById('cmp-b').value,
      }));
      eq(opened.hidden, false, 'الـoverlay ظاهر');
      eq(opened.bodyClass, true, 'كلاس cmp-on');
      // الشكل الافتراضي: كل الأجسام بدون الشمس (8)، والقوائم متعبّية أرض/مشتري
      eq(opened.duo, null, 'مفيش زوج مفعّل عند الفتح');
      eq(opened.labels.length, 8, 'عدد الأجسام عند الفتح (كلهم بدون الشمس)');
      eq(opened.selA, 'earth', 'القائمة الأولى');
      eq(opened.selB, 'jupiter', 'القائمة التانية');

      // تغيير القائمة لازم يطبّق الزوج على المشهد
      await page.evaluate(() => {
        const b = document.getElementById('cmp-b');
        b.value = 'mars';
        b.dispatchEvent(new Event('change', { bubbles: true }));
      });
      const duo = await page.evaluate(() => ({
        duo: window.__app.compare.state.duo,
        labels: [...document.querySelectorAll('.cmp-label')].map((el) => el.dataset.key).sort(),
        text: [...document.querySelectorAll('.cmp-label')].map((el) => el.textContent.trim()).join(' | '),
      }));
      eq(duo.duo.join(','), 'earth,mars', 'الزوج بعد التغيير');
      eq(duo.labels.join(','), 'earth,mars', 'الليبلات بعد التغيير');
      includes(duo.text, '12,756', 'قطر الأرض في الليبل');
      includes(duo.text, '6,792', 'قطر المريخ في الليبل');

      // نرجّع القوائم لأرض/مشتري ونتأكد إن الزوج اتغيّر تاني
      await page.evaluate(() => {
        const b = document.getElementById('cmp-b');
        b.value = 'jupiter';
        b.dispatchEvent(new Event('change', { bubbles: true }));
      });
      eq(
        await page.evaluate(() => window.__app.compare.state.duo.join(',')),
        'earth,jupiter',
        'الزوج رجع لأرض/مشتري'
      );

      // نفضّي القوائم عشان نرجع لعرض كل الأجسام قبل اختبار الشمس
      await page.evaluate(() => {
        for (const id of ['cmp-a', 'cmp-b']) {
          const el = document.getElementById(id);
          el.value = '';
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
      eq(
        await page.evaluate(() => document.querySelectorAll('.cmp-label').length),
        8,
        'الرجوع لعرض كل الأجسام'
      );
    },
  },
  {
    id: 'D10',
    name: 'مقارنة: إظهار الشمس بيضيفها للصف (9 أجسام) والزرار بيغيّر نصه',
    async run({ page }) {
      await page.click('#cmp-sun');
      await page.waitForFunction(() => document.querySelectorAll('.cmp-label').length === 9, { timeout: 15000 });
      const s = await page.evaluate(() => ({
        showSun: window.__app.compare.state.showSun,
        pressed: document.getElementById('cmp-sun').getAttribute('aria-pressed'),
        text: document.getElementById('cmp-sun').textContent.trim(),
        note: document.getElementById('cmp-note').textContent.trim(),
        sunLabel: document.querySelector('.cmp-label[data-key="sun"]')?.textContent.trim() || '',
      }));
      eq(s.showSun, true, 'showSun');
      eq(s.pressed, 'true', 'aria-pressed');
      eq(s.text, 'إخفاء الشمس', 'نص الزرار');
      includes(s.note, '109.2', 'ملاحظة الشمس');
      includes(s.sunLabel, '1,391,400', 'قطر الشمس في الليبل');
    },
  },
  {
    id: 'D11',
    name: 'مقارنة: الزوم بيصغّر ويكبّر (viewH)',
    async run({ page }) {
      const start = await page.evaluate(() => window.__app.compare.state.viewH);
      await page.click('#cmp-zoom-out');
      const out = await page.evaluate(() => window.__app.compare.state.viewH);
      assert(out > start, `الزوم للخارج ما كبّرش viewH (${start} → ${out})`);
      await page.click('#cmp-zoom-in');
      const back = await page.evaluate(() => window.__app.compare.state.viewH);
      assert(back < out, `الزوم للداخل ما صغّرش viewH (${out} → ${back})`);
    },
  },
  {
    id: 'D12',
    name: 'مقارنة: السحب بالماوس — مثبّت لما الصف بيدخل الشاشة، وبيحرّك لما ما بيدخلش',
    async run({ page }) {
      const dragBy = async (dx) => {
        const pt = await page.evaluate(() => window.__qa.overlayPoint());
        truthy(pt, 'مفيش نقطة سحب فاضية جوه الـoverlay');
        const before = await page.evaluate(() => window.__app.compare.state.panX);
        await page.mouse.move(pt.x, pt.y);
        await page.mouse.down();
        await page.mouse.move(pt.x + dx, pt.y, { steps: 2 });
        await page.mouse.up();
        const after = await page.evaluate(() => window.__app.compare.state.panX);
        return { before, after };
      };

      // 1) على 1440 الصف بيدخل كامل، فالـclamp لازم يثبّت المنتصف ومفيش سحب
      const wide = await dragBy(-140);
      assert(
        Math.abs(wide.after - wide.before) < 0.5,
        `الصف بيدخل الشاشة على 1440 فالمفروض ما يتحركش (${wide.before} → ${wide.after})`
      );

      // 2) نافذة ضيقة: الصف أوسع من الشاشة، فالسحب لازم يحرّكه
      await page.setViewport({ width: 520, height: 900, deviceScaleFactor: 0.5 });
      await page.waitForFunction(() => window.__app.compare.state.active === true, { timeout: 10000 });
      const narrow = await dragBy(-120);
      assert(
        Math.abs(narrow.after - narrow.before) > 3,
        `panX ما اتغيّرش بالسحب في نافذة ضيقة (${narrow.before} → ${narrow.after})`
      );
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 0.5 });
    },
  },
  {
    id: 'D13',
    name: 'مقارنة: زرار الرجوع بيقفل الوضع وبيرجّع الصفحة',
    async run({ page }) {
      await page.click('#cmp-close');
      await page.waitForFunction(() => window.__app.compare.state.active === false, { timeout: 15000 });
      const s = await page.evaluate(() => ({
        hidden: document.getElementById('compare').hidden,
        bodyClass: document.body.classList.contains('cmp-on'),
      }));
      eq(s.hidden, true, 'الـoverlay اتخبى');
      eq(s.bodyClass, false, 'كلاس cmp-on اتشال');
    },
  },
  {
    id: 'D14',
    name: 'التشريح: بيفتح من بطاقة الأرض، ربع واحد مقطوع، والطبقات بعددها',
    async run(ctx) {
      const { page } = ctx;
      await goStation(page, ORDER.indexOf('earth'));
      await page.click('#core-btn');
      await page.waitForFunction(() => document.body.classList.contains('core-on'), { timeout: 30000 });
      await settle(page, 20);
      const s = await page.evaluate(() => {
        const earth = window.__qa.body('earth');
        return {
          activeKey: window.__app.interior.active && window.__app.interior.active.key,
          panelHidden: document.getElementById('core-panel').hidden,
          title: document.getElementById('core-title').textContent.trim(),
          sub: document.getElementById('core-sub').textContent.trim(),
          layers: document.querySelectorAll('#core-layers .core-layer').length,
          srcHref: document.querySelector('#core-src a')?.getAttribute('href') || '',
          cutaway: earth.cutaway,
          planes: earth.cutPlanes ? earth.cutPlanes.length : 0,
          capsVisible: !!(earth.coreCaps && earth.coreCaps.visible),
          clipped: earth.clipMaterials.filter((m) => m.clippingPlanes && m.clippingPlanes.length === 2).length,
          clipTotal: earth.clipMaterials.length,
          focused: window.__app.cam.state.focused && window.__app.cam.state.focused.key,
          side: !!window.__app.cam.state.side,
        };
      });
      eq(s.activeKey, 'earth', 'الجرم النشط');
      eq(s.panelHidden, false, 'لوحة التشريح ظاهرة');
      eq(s.title, 'الأرض', 'عنوان اللوحة');
      includes(s.sub, '90', 'اللوحة بتقول ربع (90°)');
      eq(s.layers, INTERIOR.earth.layers.length, 'عدد الطبقات في اللوحة');
      includes(s.srcHref, 'nasa.gov', 'مصدر التشريح من NASA');
      eq(s.cutaway, true, 'body.cutaway');
      eq(s.planes, 2, 'عدد مستويات القص');
      eq(s.capsVisible, true, 'أوجه المقطع ظاهرة');
      eq(s.clipped, s.clipTotal, 'كل خامات الجرم اتقصّت');
      eq(s.focused, 'earth', 'الكاميرا ماسكة الأرض');
      eq(s.side, true, 'عرض جانبي (side view)');
    },
  },
  {
    id: 'D15',
    name: 'التشريح: ESC الأولى بتقفل التشريح بس، والتانية بتخرج من التركيز',
    async run({ page }) {
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.body.classList.contains('core-on'), { timeout: 15000 });
      let s = await page.evaluate(() => ({
        active: window.__app.interior.active,
        focused: window.__app.cam.state.focused && window.__app.cam.state.focused.key,
        cutaway: window.__qa.body('earth').cutaway,
        panelHidden: document.getElementById('core-panel').hidden,
      }));
      eq(s.active, null, 'التشريح اتقفل');
      eq(s.focused, 'earth', 'لسه مركزين على الأرض بعد ESC الأولى');
      eq(s.cutaway, false, 'body.cutaway رجع false');
      eq(s.panelHidden, true, 'لوحة التشريح اتخبت');

      await page.keyboard.press('Escape');
      s = await page.evaluate(() => ({
        focused: window.__app.cam.state.focused,
        focusMode: document.body.classList.contains('focus-mode'),
      }));
      eq(s.focused, null, 'خرجنا من التركيز بـESC التانية');
      eq(s.focusMode, false, 'كلاس focus-mode اتشال');
    },
  },
  {
    id: 'D16',
    name: 'المقياس الحقيقي: بيصغّر الأجسام لنسب NASA وبيرجع للمقياس الفني',
    async run({ page }) {
      const sunTarget = (TRUE_RADII.sun * TRUE_UNIT) / 8;
      const earthTarget = (TRUE_RADII.earth * TRUE_UNIT) / 1.42;
      await page.click('#scale-btn');
      await page.waitForFunction(
        (t) => Math.abs(window.__qa.body('earth').spin.scale.x - t) < 0.004,
        { timeout: 40000 },
        earthTarget
      );
      const on = await page.evaluate(() => ({
        bodyClass: document.body.classList.contains('true-scale'),
        pressed: document.getElementById('scale-btn').getAttribute('aria-pressed'),
        noteHidden: document.getElementById('scale-note').hidden,
        sun: window.__qa.body('sun').mesh.scale.x,
        earth: window.__qa.body('earth').spin.scale.x,
      }));
      eq(on.bodyClass, true, 'كلاس true-scale');
      eq(on.pressed, 'true', 'aria-pressed');
      eq(on.noteHidden, false, 'ملاحظة المقياس ظاهرة');
      near(on.sun, sunTarget, 0.05, 'مقياس الشمس');
      near(on.earth, earthTarget, 0.004, 'مقياس الأرض');

      await page.click('#scale-btn');
      await page.waitForFunction(
        () => Math.abs(window.__qa.body('earth').spin.scale.x - 1) < 0.01,
        { timeout: 40000 }
      );
      const off = await page.evaluate(() => ({
        bodyClass: document.body.classList.contains('true-scale'),
        earth: window.__qa.body('earth').spin.scale.x,
      }));
      eq(off.bodyClass, false, 'كلاس true-scale اتشال');
      near(off.earth, 1, 0.01, 'الأرض رجعت لمقياسها');
    },
  },
  {
    id: 'D17',
    name: 'الصوت: بيتفتح بضغطة، ومؤثرات play() ما بتطلعش unhandled rejection',
    async run({ page }) {
      await page.click('#sound-btn');
      await page.waitForFunction(
        () => document.getElementById('sound-btn').getAttribute('aria-pressed') === 'true',
        { timeout: 15000 }
      );
      await page.evaluate(async () => {
        for (let i = 0; i < 4; i++) {
          window.__app.sound.play(i % 2 ? 'click' : 'whoosh');
          await new Promise((r) => setTimeout(r, 100));
        }
      });
      const errs = await page.evaluate(() => window.__qa.errs.slice());
      eq(errs.length, 0, 'أخطاء/رفض بعد تشغيل المؤثرات: ' + errs.join(' | '));
      await page.click('#sound-btn');
      await page.waitForFunction(
        () => document.getElementById('sound-btn').getAttribute('aria-pressed') === 'false',
        { timeout: 15000 }
      );
    },
  },
  {
    id: 'D18',
    name: 'الإيقاف والسرعة: الزرار بيقلب الحالة، والسرعة بتتحدّث على الشاشة',
    async run({ page }) {
      await page.click('#pause-btn');
      let s = await page.evaluate(() => ({
        pressed: document.getElementById('pause-btn').getAttribute('aria-pressed'),
        label: document.querySelector('#pause-btn span').textContent.trim(),
      }));
      eq(s.pressed, 'true', 'aria-pressed بعد الإيقاف');
      eq(s.label, 'تشغيل', 'نص الزرار بعد الإيقاف');
      await page.click('#pause-btn');
      s = await page.evaluate(() => ({
        pressed: document.getElementById('pause-btn').getAttribute('aria-pressed'),
        label: document.querySelector('#pause-btn span').textContent.trim(),
      }));
      eq(s.pressed, 'false', 'aria-pressed بعد التشغيل');
      eq(s.label, 'إيقاف', 'نص الزرار بعد التشغيل');

      await page.evaluate(() => {
        const el = document.getElementById('speed');
        el.value = '2';
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
      eq(
        await page.evaluate(() => document.getElementById('speed-val').textContent.trim()),
        '2.0×',
        'قراءة السرعة'
      );
      await page.evaluate(() => {
        const el = document.getElementById('speed');
        el.value = '1';
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
    },
  },
  {
    id: 'D19',
    name: 'بطاقة الحالة: PHASE 06، مفيش PHASE 04، ومفيش ميزة "جاية" موجودة أصلاً',
    async run({ page }) {
      const s = await page.evaluate(() => {
        const card = document.getElementById('status-card');
        return {
          kicker: card.querySelector('.sc-k').textContent.trim(),
          title: card.querySelector('h2').textContent.trim(),
          checks: [...card.querySelectorAll('.check li')].map((li) => li.textContent.trim()),
          nextBlock: !!card.querySelector('.sc-next'),
          pageText: document.body.textContent,
        };
      });
      eq(s.kicker, 'PHASE 06', 'kicker البطاقة');
      eq(s.title, 'النسخة الحالية', 'عنوان البطاقة');
      notIncludes(s.pageText, 'PHASE 04', 'PHASE 04 لسه في الصفحة');
      notIncludes(s.pageText, 'الميزات المتقدمة', 'جملة الميزات القادمة لسه موجودة');
      eq(s.checks.length, 5, 'عدد بنود القائمة');
      for (const c of s.checks) assert(c.length > 8, `بند فاضي أو قصير: "${c}"`);
      eq(s.nextBlock, false, 'مفيش بلوك "المرحلة الجاية" تحت الكارت');
      includes(s.checks.join(' '), 'تشريح', 'التشريح في القائمة');
      includes(s.checks.join(' '), 'مقارنة', 'المقارنة في القائمة');
    },
  },
  {
    id: 'D20',
    name: 'الـraycast بيلاقي الجرم تحت المؤشر (pickAt)',
    async run({ page }) {
      await focusKey(page, 'jupiter');
      const key = await page.evaluate(() => {
        const t = window.__app.cam.targets.planets.get('jupiter');
        const v = t.worldPos.clone().project(window.__app.camera);
        return window.__app.cam.pickAt(v.x, v.y)?.key || null;
      });
      eq(key, 'jupiter', 'pickAt على مركز المشتري');
    },
  },
  {
    id: 'D21',
    name: 'مفيش أخطاء كونسول ولا رفض promises في آخر السويت',
    async run(ctx) {
      const errs = await ctx.page.evaluate(() => window.__qa.errs.slice());
      eq(errs.length, 0, 'أخطاء الصفحة: ' + errs.join(' | '));
      eq(ctx.consoleErrors.length, 0, 'أخطاء الكونسول: ' + ctx.consoleErrors.join(' | '));
    },
  },
];

const pick = (...ids) => ALL.filter((c) => ids.includes(c.id));
export const desktopChecks = pick('D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08');
export const compareChecks = pick('D09', 'D10', 'D11', 'D12', 'D13');
export const uiChecks = pick('D14', 'D15', 'D16', 'D17', 'D18', 'D19', 'D20', 'D21');
