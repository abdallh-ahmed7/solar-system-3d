import * as THREE from 'three';

/**
 * compareMode.js — مقارنة الأحجام (كاميرا Orthographic)
 * ------------------------------------------------------
 * كل الأقطار من ورقة حقائق NASA NSSDC.
 * وحدة القياس: نصف قطر الأرض الحجمي = 6371 كم = 1 وحدة.
 *
 * تخطيط الليبلات: كل ليبل بياخد أضيق صف تحت القاعدة ما يتعارضش مع الليبلات
 * اللي قبله، وفيه خط واصل من قاعدة الجرم لحد الليبل — عشان الأجسام الصغيرة
 * (عطارد/الزهرة/الأرض/المريخ) تفضل مقروءة وهي جنب بعض.
 */

export const UNIT_KM = 6371; // نصف قطر الأرض (متوسط حجمي) — NASA Sun Fact Sheet

export const BODIES = [
  { key: 'sun', name: 'الشمس', dia: 1391400, map: 'sunMap', color: 0xffb347, sun: true },
  { key: 'jupiter', name: 'المشتري', dia: 142984, map: 'jupiterMap', color: 0xd9a97a },
  { key: 'saturn', name: 'زحل', dia: 120536, map: 'saturnMap', color: 0xe3d3a4 },
  { key: 'uranus', name: 'أورانوس', dia: 51118, map: 'uranusMap', color: 0x8fd6e0 },
  { key: 'neptune', name: 'نبتون', dia: 49528, map: 'neptuneMap', color: 0x5b8fd6 },
  { key: 'earth', name: 'الأرض', dia: 12756, map: 'earthDay', color: 0x5fa8ff },
  { key: 'venus', name: 'الزهرة', dia: 12104, map: 'venusSurface', color: 0xd8b06a },
  { key: 'mars', name: 'المريخ', dia: 6792, map: 'marsMap', color: 0xc1502e },
  { key: 'mercury', name: 'عطارد', dia: 4879, map: 'mercuryMap', color: 0x9c8f84 },
];

// نصف قطر الجرم بوحدة «نصف قطر الأرض» — نفس المقياس لكل الأجسام
const radius = (b) => b.dia / 2 / UNIT_KM;
const fmt = (v) => v.toLocaleString('en-US');
const SVGNS = 'http://www.w3.org/2000/svg';

export function createCompareMode({ renderer, textures }) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04060c);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -4000, 4000);
  camera.position.set(0, 0, 100);

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xfff2dc, 2.1);
  key.position.set(-0.6, 0.8, 1);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x88aaff, 0.45);
  fill.position.set(0.7, 0.2, 0.6);
  scene.add(fill);

  const group = new THREE.Group();
  scene.add(group);

  const meshes = new Map();
  const labelsEl = document.getElementById('cmp-labels');
  const noteEl = document.getElementById('cmp-note');
  const srcEl = document.getElementById('cmp-src');
  const barEl = document.querySelector('.cmp-bar');
  const overlay = document.getElementById('compare');

  // طبقة SVG لخطوط الليبلات
  let leaderSvg = null;
  if (labelsEl) {
    leaderSvg = document.createElementNS(SVGNS, 'svg');
    leaderSvg.setAttribute('id', 'cmp-leaders');
    leaderSvg.setAttribute('aria-hidden', 'true');
    labelsEl.appendChild(leaderSvg);
  }

  const state = {
    active: false,
    showSun: false,
    duo: null, // [keyA, keyB]
    viewH: 40,
    panX: 0,
    rowWidth: 0,
    maxR: 1,
    labelRows: 1,
    labelH: 34,
    topPad: 100,
    srcH: 40,
  };

  const rowH = () => state.labelH + 6;

  function makeMesh(b) {
    const geo = new THREE.SphereGeometry(radius(b), 64, 48);
    const mat = b.sun
      ? new THREE.MeshBasicMaterial({ map: textures[b.map] || null, color: 0xffffff })
      : new THREE.MeshStandardMaterial({
          map: textures[b.map] || null,
          roughness: 0.95,
          metalness: 0.02,
          color: 0xffffff,
        });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData.key = b.key;
    return mesh;
  }

  function clearGroup() {
    group.clear();
    meshes.clear();
    if (labelsEl) {
      labelsEl.querySelectorAll('.cmp-label').forEach((el) => el.remove());
    }
    if (leaderSvg) leaderSvg.replaceChildren();
  }

  /** يرتّب الأجسام على خط أفقي وقواعدهم على نفس المستوى */
  function layout(list) {
    clearGroup();
    let x = 0;
    list.forEach((b, i) => {
      const r = radius(b);
      if (i > 0) {
        const prev = radius(list[i - 1]);
        x += Math.max(2.2, Math.min(r, prev) * 0.55 + 0.6);
      }
      const mesh = makeMesh(b);
      mesh.position.set(x + r, r, 0); // القاعدة على y = 0
      group.add(mesh);
      meshes.set(b.key, mesh);
      x += 2 * r;

      if (labelsEl) {
        const el = document.createElement('div');
        el.className = 'cmp-label';
        el.dataset.key = b.key;
        el.innerHTML = `<b>${b.name}</b><span>${fmt(b.dia)} كم · ${radius(b).toFixed(1)}× الأرض</span>`;
        labelsEl.appendChild(el);

        const ln = document.createElementNS(SVGNS, 'path');
        ln.setAttribute('data-key', b.key);
        ln.setAttribute('opacity', '0');
        ln.setAttribute('fill', 'none');
        leaderSvg?.appendChild(ln);
      }
    });

    // قياس عرض وارتفاع كل ليبل بعد ما اتضاف للصفحة
    let maxH = 0;
    labelsEl?.querySelectorAll('.cmp-label').forEach((el) => {
      const r = el.getBoundingClientRect();
      el.__w = Math.ceil(r.width) || 120;
      el.__h = Math.ceil(r.height) || 32;
      maxH = Math.max(maxH, el.__h);
    });
    if (maxH) state.labelH = maxH;

    state.rowWidth = x;
    state.maxR = Math.max(...list.map(radius));
  }

  /** قياس الشريط العلوي وشريط المصدر — بيحددوا المساحة المتاحة للمشهد */
  function measureChrome() {
    const barH = barEl ? barEl.getBoundingClientRect().height : 90;
    const srcH = srcEl ? srcEl.getBoundingClientRect().height : 34;
    state.topPad = barH + 12;
    state.srcH = srcH + 14;
  }

  function fit() {
    const W = window.innerWidth;
    const H = Math.max(1, window.innerHeight);
    const aspect = W / H;
    const byWidth = (state.rowWidth * 1.04) / Math.max(0.2, aspect);
    const byMaxR = state.maxR * 2 * 1.55;
    state.viewH = Math.min(Math.max(byWidth, byMaxR), 4000);
    state.panX = state.rowWidth / 2;
  }

  function applyCamera() {
    const W = window.innerWidth;
    const H = Math.max(1, window.innerHeight);
    const aspect = W / H;

    const contentH = state.maxR * 2;
    const rh = rowH();
    const labelArea = 10 + Math.max(0, state.labelRows - 1) * rh + state.labelH;
    const bandTop = state.topPad;
    const bandBottom = H - state.srcH - 8;
    const bandH = Math.max(120, bandBottom - bandTop);
    const needH = bandH - labelArea;

    // لازم الجرم الأكبر يدخل في المساحة الحرة (بعد الليبلات)
    if (needH > 40) {
      const minViewH = (contentH * H) / needH;
      if (state.viewH < minViewH) state.viewH = minViewH;
    }

    const halfH = state.viewH / 2;
    const halfW = halfH * aspect;
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.updateProjectionMatrix();

    // المجموع (الأجسام + الليبلات) بيتوسّط رأسيًا في المساحة المتاحة
    const contentPx = (contentH / state.viewH) * H;
    const slack = Math.max(0, bandH - labelArea - contentPx);
    const baseScreenY = bandTop + slack / 2 + contentPx;
    const cy = ((baseScreenY - H / 2) * state.viewH) / H;
    camera.position.set(state.panX, cy, 100);
    camera.lookAt(state.panX, cy, 0);
    clampPan();
  }

  function clampPan() {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const halfW = (state.viewH / 2) * aspect;
    const min = Math.min(halfW - 16, state.rowWidth / 2);
    const max = Math.max(state.rowWidth - halfW + 16, state.rowWidth / 2);
    state.panX = THREE.MathUtils.clamp(state.panX, min, max);
  }

  function listFor() {
    if (state.duo) {
      const [a, b] = state.duo.map((k) => BODIES.find((x) => x.key === k));
      return [a, b].filter(Boolean);
    }
    return BODIES.filter((b) => !b.sun || state.showSun);
  }

  /* ---------- الليبلات: صفوف متعرجة + خطوط واصلة ---------- */
  const v = new THREE.Vector3();

  function placeLabels() {
    if (!labelsEl) return state.labelRows;
    const W = window.innerWidth;
    const H = Math.max(1, window.innerHeight);
    const items = [];

    meshes.forEach((mesh, k) => {
      const el = labelsEl.querySelector(`.cmp-label[data-key="${k}"]`);
      if (!el) return;
      v.set(mesh.position.x, 0, 0).project(camera);
      items.push({
        k,
        el,
        ax: (v.x * 0.5 + 0.5) * W,
        ay: (-v.y * 0.5 + 0.5) * H,
        w: el.__w || 120,
      });
    });
    if (!items.length) return 1;

    items.sort((a, b) => a.ax - b.ax);

    const gap = 8;
    const maxRows = W < 700 ? 5 : 4;
    const rh = rowH();
    const rows = [];
    const W2 = W;

    // أدنى مسافة أفقية مسموحة في نفس الصف
    const freeInRow = (row, lx, half) =>
      row.every((o) => Math.abs(o.lx - lx) >= o.w / 2 + half + gap);

    items.forEach((it) => {
      const half = it.w / 2;
      const minX = half + 6;
      const maxX = Math.max(minX, W2 - half - 6);
      const start = Math.min(Math.max(it.ax, minX), maxX);

      // أول صف فيه مكان، وأقل إزاحة أفقية ممكنة (الخط الواصل بيوضّح العلاقة)
      let chosen = null;
      const span = Math.ceil(W2 / 2 / 10) * 10;
      for (let d = 0; d <= span && !chosen; d += 10) {
        const cands = d === 0 ? [start] : [start - d, start + d];
        for (const cand of cands) {
          if (cand < minX - 0.5 || cand > maxX + 0.5) continue;
          for (let r = 0; r < maxRows; r++) {
            if (!rows[r] || freeInRow(rows[r], cand, half)) {
              chosen = { row: r, lx: cand };
              break;
            }
          }
          if (chosen) break;
        }
      }
      if (!chosen) {
        let r = 0;
        for (let i = 1; i < maxRows; i++) if ((rows[i]?.length || 0) < (rows[r]?.length || 0)) r = i;
        chosen = { row: r, lx: start };
      }
      it.lx = chosen.lx;
      it.row = chosen.row;
      if (!rows[chosen.row]) rows[chosen.row] = [];
      rows[chosen.row].push(it);
    });

    const baseYpx = items[0].ay;
    const lines = leaderSvg ? [...leaderSvg.querySelectorAll('path')] : [];

    // صناديق الليبلات — الخط الواصل بيتقطع عند أي ليبل تاني بدل ما يعدّي فوق النص
    const boxes = items.map((it) => ({
      key: it.k,
      x: it.lx - it.w / 2 - 2,
      r: it.lx + it.w / 2 + 2,
      y: baseYpx + 10 + it.row * rh - 3,
      b: baseYpx + 10 + it.row * rh + (it.el.__h || 32) + 2,
    }));

    items.forEach((it) => {
      const y = baseYpx + 10 + it.row * rh;
      const onScreen = it.ax > -30 && it.ax < W + 30;
      it.el.style.left = `${it.lx.toFixed(1)}px`;
      it.el.style.top = `${y.toFixed(1)}px`;
      it.el.style.opacity = onScreen ? '1' : '0';

      const ln = lines.find((l) => l.dataset.key === it.k);
      if (!ln) return;
      if (!onScreen) {
        ln.setAttribute('opacity', '0');
        return;
      }

      const x0 = it.ax;
      const y0 = baseYpx + 2;
      const x1 = it.lx;
      const y1 = y - 3;
      const N = 48;
      let d = '';
      let runStart = null;
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const px = x0 + (x1 - x0) * t;
        const py = y0 + (y1 - y0) * t;
        const hidden = boxes.some((bx) => bx.key !== it.k && px > bx.x && px < bx.r && py > bx.y && py < bx.b);
        if (!hidden && runStart === null) runStart = { px, py };
        if ((hidden || i === N) && runStart) {
          const endT = hidden ? (i - 1) / N : 1;
          const ex = x0 + (x1 - x0) * endT;
          const ey = y0 + (y1 - y0) * endT;
          d += `M${runStart.px.toFixed(1)} ${runStart.py.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
          runStart = null;
        }
      }
      ln.setAttribute('d', d);
      ln.setAttribute('opacity', d ? '1' : '0');
    });

    return Math.max(1, rows.filter(Boolean).length);
  }

  /** يظبط الكاميرا والليبلات مع بعض لحد ما عدد الصفوف يثبت */
  function refresh() {
    measureChrome();
    for (let i = 0; i < 5; i++) {
      applyCamera();
      const used = placeLabels();
      if (used === state.labelRows) break;
      state.labelRows = used;
    }
  }

  function relayout() {
    layout(listFor());
    fit();
    refresh();
    updateNote();
  }

  function updateNote() {
    if (!noteEl) return;
    const W = window.innerWidth;
    const H = Math.max(1, window.innerHeight);
    const aspect = W / H;
    const fitsWidth = state.rowWidth <= (state.viewH / 2) * aspect * 2 - 24;
    const panHint = fitsWidth ? '' : ' · اسحب أفقيًا للتنقل';
    noteEl.textContent = state.showSun
      ? `الشمس 109.2 أضعاف قطر الأرض — لما تظهر، باقي الكواكب بتبقى نقاط صغيرة على نفس المقياس${panHint}`
      : `كل الأجسام على نفس المقياس بالظبط: نصف قطر الأرض = 1 وحدة${panHint}`;
  }

  /* ---------- تحكم: سحب + زوم ---------- */
  function onWheel(e) {
    if (!state.active) return;
    e.preventDefault();
    const k = Math.exp(e.deltaY * 0.0012);
    const minH = state.maxR * 2 * 1.2;
    state.viewH = THREE.MathUtils.clamp(state.viewH * k, minH, state.rowWidth * 6 + 60);
    applyCamera();
    placeLabels();
    updateNote();
  }

  /* السحب بيبدأ من المشهد نفسه بس. لو بدأ من زرار أو قائمة أو لينك، العنصر
     ده لازم ياخد النقرة: setPointerCapture على الـ overlay بيحوّل الـ click
     لنفسه، فالأزرار والـ selects واللينكات كانت بتتبلع على الديسكتوب. */
  const INTERACTIVE = 'button, select, option, input, textarea, label, a, [role="button"]';

  let drag = null;
  function onDown(e) {
    if (!state.active) return;
    if (e.button > 0) return; // كليك يمين / وسط مش سحب
    if (e.target instanceof Element && e.target.closest(INTERACTIVE)) return;
    drag = { x: e.clientX, panX: state.panX };
    overlay?.setPointerCapture?.(e.pointerId);
  }
  function onMove(e) {
    if (!state.active || !drag) return;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const worldPerPx = (state.viewH * aspect) / window.innerWidth;
    state.panX = drag.panX - (e.clientX - drag.x) * worldPerPx;
    applyCamera();
    placeLabels();
  }
  function onUp(e) {
    // لو اللمس اتقطع (pointercancel) بنفك الـ capture بنفسنا
    if (e && overlay?.hasPointerCapture?.(e.pointerId)) overlay.releasePointerCapture(e.pointerId);
    drag = null;
  }

  function bind() {
    overlay?.addEventListener('wheel', onWheel, { passive: false });
    overlay?.addEventListener('pointerdown', onDown);
    overlay?.addEventListener('pointermove', onMove);
    overlay?.addEventListener('pointerup', onUp);
    overlay?.addEventListener('pointercancel', onUp);
    document.getElementById('cmp-zoom-in')?.addEventListener('click', () => {
      state.viewH = Math.max(state.maxR * 2 * 1.2, state.viewH * 0.75);
      applyCamera();
      placeLabels();
      updateNote();
    });
    document.getElementById('cmp-zoom-out')?.addEventListener('click', () => {
      state.viewH = Math.min(state.rowWidth * 6 + 60, state.viewH * 1.33);
      applyCamera();
      placeLabels();
      updateNote();
    });
  }
  bind();

  /* ---------- فتح / قفل ---------- */
  function open() {
    state.active = true;
    if (overlay) overlay.hidden = false;
    document.body.classList.add('cmp-on');
    state.labelRows = 1;
    relayout();
  }

  function close() {
    state.active = false;
    state.duo = null;
    if (overlay) overlay.hidden = true;
    document.body.classList.remove('cmp-on');
  }

  function update(dt) {
    if (!state.active) return;
    meshes.forEach((m) => {
      m.rotation.y += dt * 0.12;
    });
    renderer.render(scene, camera);
    placeLabels();
  }

  function resize() {
    if (!state.active) return;
    fit();
    refresh();
    updateNote();
  }

  return {
    state,
    open,
    close,
    update,
    resize,
    toggleSun(v2) {
      state.showSun = v2 ?? !state.showSun;
      state.labelRows = 1;
      relayout();
    },
    setDuo(a, b) {
      state.duo = a && b ? [a, b] : null;
      state.labelRows = 1;
      relayout();
    },
  };
}
