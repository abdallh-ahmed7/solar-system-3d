import { gsap } from 'gsap';
import { FACTS, SOURCES, TELEMETRY, ORDER, DOTS } from '../data/stationFacts.js';

/**
 * stationUI.js — الواجهة السردية (المرحلة 4)
 * - بطاقة معلومات لكل محطة بظهور متتابع (Staggered Reveal)
 * - Mini HUD: قائمة المحطات مع القفز المباشر
 * - تليمتري حي: أقرب جرم / المسافة / الحرارة / الجاذبية
 */

export function createStationUI({ cam, onJump }) {
  const card = document.getElementById('station-card');
  const kicker = document.getElementById('card-kicker');
  const titleEl = document.getElementById('card-title');
  const subEl = document.getElementById('card-sub');
  const blurbEl = document.getElementById('card-blurb');
  const factsEl = document.getElementById('card-facts');
  const srcEl = document.getElementById('card-src');
  const hudList = document.getElementById('hud-list');
  const telName = document.getElementById('tel-name');
  const telDist = document.getElementById('tel-dist');
  const telTemp = document.getElementById('tel-temp');
  const telGrav = document.getElementById('tel-grav');

  const moreBtn = document.getElementById('card-more');
  let currentKey = null;
  let currentCardKey = null;
  let tl = null;

  /* ---------- Mini HUD ---------- */
  const items = new Map();
  if (hudList) {
    hudList.innerHTML = '';
    ORDER.forEach((key, i) => {
      const f = FACTS[key];
      const li = document.createElement('li');
      li.className = 'hud-item';
      li.dataset.key = key;
      li.innerHTML = `
        <button type="button" aria-label="${f.name}">
          <i class="hud-dot" style="--dot:${DOTS[key]}"></i>
          <span class="hud-name">${f.name}</span>
        </button>`;
      li.querySelector('button').addEventListener('click', () => {
        if (onJump) onJump(i);
      });
      hudList.appendChild(li);
      items.set(key, li);
    });
  }

  /* ---------- البطاقة ---------- */
  function fill(key) {
    const f = FACTS[key];
    if (!f) return;
    const idx = ORDER.indexOf(key) + 1;
    if (kicker) kicker.textContent = `المحطة ${idx} من ${ORDER.length}`;
    if (titleEl) {
      titleEl.innerHTML = f.name
        .split(' ')
        .map((w) => `<span class="w">${w}</span>`)
        .join(' ');
    }
    if (subEl) subEl.textContent = f.sub;
    if (blurbEl) blurbEl.textContent = f.blurb;
    if (factsEl) {
      factsEl.innerHTML = f.rows
        .map(
          ([k, v]) =>
            `<li class="fact-row"><span class="fk">${k}</span><span class="fv">${v}</span></li>`
        )
        .join('');
    }
    if (srcEl) {
      const s = SOURCES[f.source];
      srcEl.innerHTML = `المصدر: <a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`;
    }
  }

  function showCard(key) {
    if (!card || !FACTS[key] || currentCardKey === key) return;
    currentCardKey = key;
    tl?.kill();
    fill(key); // المحتوى بيتحط فورًا، والأنيميشن بس هو اللي بيتأخر

    const words = card.querySelectorAll('#card-title .w');
    const rowsEls = card.querySelectorAll('.fact-row');
    const bodyEls = [subEl, blurbEl].filter(Boolean);

    // تنظيف أي أثر متبقّي من أنيميشن سابق قبل بناء الجديد.
    // لو الأنيميشن القديم اتقتل في نصه (انتقال سريع بين محطتين) العناصر بتفضل
    // بـ opacity جزئي، و gsap.from بتاخد القيمة الحالية كهدف فالنص يبهت محطة ورا محطة.
    gsap.set([card, ...words, ...rowsEls, ...bodyEls, card.querySelector('.scat-src')].filter(Boolean), {
      clearProps: 'opacity,transform,filter',
    });

    // التايم لاين بيتحرّك من حلقة الرندر نفسها (مش من rAF بتاع GSAP)
    // عشان يفضل متزامن مع الكاميرا ويفضل deterministic في أي بيئة
    tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    tl.fromTo(card, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.38 }, 0)
      .from(words, { opacity: 0, y: 16, filter: 'blur(8px)', duration: 0.5, stagger: 0.07 }, 0.06)
      .from(bodyEls, { opacity: 0, y: 10, duration: 0.45, stagger: 0.07 }, 0.18)
      .from(rowsEls, { opacity: 0, x: 16, duration: 0.4, stagger: 0.045 }, 0.28)
      .from(card.querySelectorAll('.scat-src'), { opacity: 0, duration: 0.4 }, 0.62);

    tl.time(0);
    document.body.classList.add('card-on');
    // كل محطة جديدة تبدأ مطوية على الموبايل (الكوكب يفضل باين)
    setOpen(false);
    document.body.dataset.cardKey = key;
  }

  function hideCard() {
    if (!card || currentCardKey === null) return;
    currentCardKey = null;
    tl?.kill();
    tl = gsap.timeline({ paused: true });
    tl.to(card, { opacity: 0, y: 10, duration: 0.25, ease: 'power2.in' });
    tl.time(0);
    document.body.classList.remove('card-on');
    delete document.body.dataset.cardKey;
  }

  /* ---------- طي / فتح تفاصيل البطاقة (موبايل) ---------- */
  function setOpen(on) {
    document.body.classList.toggle('card-open', !!on);
    if (moreBtn) {
      moreBtn.setAttribute('aria-expanded', String(!!on));
      const lbl = moreBtn.querySelector('span');
      if (lbl) lbl.textContent = on ? 'أقل' : 'التفاصيل الكاملة';
    }
  }
  moreBtn?.addEventListener('click', () => {
    setOpen(!document.body.classList.contains('card-open'));
  });

  /* ---------- التليمتري ---------- */
  function setTelemetry(key, nameOverride) {
    const t = TELEMETRY[key];
    if (!t) {
      if (telName) telName.textContent = nameOverride || '—';
      if (telDist) telDist.textContent = '—';
      if (telTemp) telTemp.textContent = '—';
      if (telGrav) telGrav.textContent = '—';
      return;
    }
    const f = FACTS[key];
    if (telName) telName.textContent = nameOverride || f.name;
    if (telDist) telDist.textContent = key === 'sun' ? '0 مليون كم' : `${t.dist} مليون كم`;
    if (telTemp) telTemp.textContent = t.temp;
    if (telGrav) telGrav.textContent = t.grav;
  }

  /* ---------- التحديث من الحلقة ---------- */
  function update(dt = 0.016) {
    if (tl && tl.time() < tl.duration()) {
      tl.time(Math.min(tl.duration(), tl.time() + dt));
    }
    const focused = cam.state.focused;
    let key = null;

    if (focused) {
      key = focused.isMoon ? focused.parent.key : focused.key;
    } else {
      key = cam.stationKey();
    }

    if (key !== currentKey) {
      currentKey = key;
      items.forEach((li, k) => li.classList.toggle('active', k === key));
    }

    if (key && FACTS[key]) {
      showCard(key);
      setTelemetry(key, focused ? focused.name : null);
    } else {
      hideCard();
      if (focused) setTelemetry(null, focused.name);
    }
  }

  function finish() {
    if (tl) tl.time(tl.duration());
  }

  return { update, showCard, hideCard, finish, jumpTo: (i) => onJump?.(i) };
}
