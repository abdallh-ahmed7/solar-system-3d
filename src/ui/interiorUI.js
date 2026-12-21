import * as THREE from 'three';
import { INTERIOR } from '../data/interiorData.js';
import { setCutaway, updateCutPlanes } from '../scene/planetCore.js';
import { MOBILE_MAX } from '../data/layout.js';

/**
 * interiorUI.js — تشريح الكوكب من جوه: البطاقة الجانبية + ربطها بالقص ثلاثي الأبعاد.
 */
export function createInteriorUI({ bodies, sun, cam, camera, scroll, sound }) {
  const btn = document.getElementById('core-btn');
  const panel = document.getElementById('core-panel');
  const titleEl = document.getElementById('core-title');
  const subEl = document.getElementById('core-sub');
  const listEl = document.getElementById('core-layers');
  const noteEl = document.getElementById('core-note');
  const srcEl = document.getElementById('core-src');
  const closeBtn = document.getElementById('core-close');
  const backBtn = document.getElementById('core-back');

  const CUT_YAW_DEG = 90;
  let active = null; // body
  const all = [sun, ...bodies];

  function bodyFor(key) {
    return all.find((b) => b.key === key) || null;
  }

  function render(body) {
    const data = INTERIOR[body.key];
    if (!data) return;
    if (titleEl) titleEl.textContent = body.name;
    if (subEl) subEl.textContent = 'ربع الكوكب مقطوع (90°) — بنبص من الجنب على وش المقطع';
    if (listEl) {
      listEl.innerHTML = data.layers
        .slice()
        .reverse()
        .map(
          (l, i) =>
            `<li class="core-layer"><span class="cl-dot" style="background:${l.color}"></span><div><b>${l.name}</b><em>${l.note || ''}</em></div></li>`
        )
        .join('');
    }
    if (noteEl) noteEl.textContent = data.note || '';
    if (srcEl) {
      srcEl.innerHTML = `المصدر: <a href="${data.src.url}" target="_blank" rel="noopener">${data.src.label}</a>`;
    }
  }

  function open(key, yawDeg = CUT_YAW_DEG) {
    const body = bodyFor(key);
    if (!body || body.isSun || !INTERIOR[body.key]) return;
    if (active && active !== body) setCutaway(active, false);
    active = body;

    // اتجاه القص والكاميرا: من الجنب، على نفس ارتفاع مركز الكوكب
    const dir = new THREE.Vector3().subVectors(camera.position, body.worldPos);
    dir.y = 0;
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);
    dir.normalize();

    const bisector = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(yawDeg));
    const narrow = window.innerWidth <= MOBILE_MAX;
    const panelSide = window.innerWidth > 980;
    scroll.enterFocus(body, {
      side: true,
      dir,
      shiftX: panelSide ? 0.2 : 0,
      shiftY: narrow ? -0.2 : 0,
      k: narrow ? 5.6 : 0, // الموبايل: الكوكب يصغر عشان يبان كامل فوق اللوحة
    });
    setCutaway(body, true, camera, bisector);
    render(body);
    document.body.classList.add('core-on');
    if (panel) panel.hidden = false;
    if (btn) btn.setAttribute('aria-pressed', 'true');
    sound?.play('whoosh');
  }

  function close() {
    const prev = active;
    if (prev) setCutaway(prev, false);
    active = null;
    // نرجّع الكاميرا لعرض التركيز العادي لو لسه مركزين على نفس الكوكب
    if (prev && cam.state.focused === prev) cam.focus(prev);
    document.body.classList.remove('core-on');
    if (panel) panel.hidden = true;
    if (btn) btn.setAttribute('aria-pressed', 'false');
  }

  btn?.addEventListener('click', () => {
    if (document.body.classList.contains('core-on')) {
      close();
      return;
    }
    const key = document.body.dataset.cardKey;
    if (key) open(key);
  });
  closeBtn?.addEventListener('click', () => {
    close();
    sound?.play('click');
  });
  backBtn?.addEventListener('click', () => {
    close();
    scroll.exitFocus();
  });
  // ESC يقفل التشريح الأول، وبعدها ESC تانية بتخرج من وضع التركيز.
  // capture عشان نلحق مستمع ESC بتاع الجولة اللي بيخرج من التركيز على طول.
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Escape' || !active) return;
      e.stopPropagation();
      close();
      sound?.play('click');
    },
    true
  );

  function update() {
    if (!active) return;
    updateCutPlanes(active);
  }

  return {
    open,
    close,
    update,
    get active() {
      return active;
    },
  };
}
