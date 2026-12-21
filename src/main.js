import * as THREE from 'three';
import { gsap } from 'gsap';
import { setupScene } from './scene/setupScene.js';
import { createBodies, FEATURES } from './scene/createPlanets.js';
import { createAsteroids } from './scene/createAsteroids.js';
import { createCameraController } from './scene/cameraController.js';
import { createScrollController } from './scrollController.js';
import { createStationUI } from './ui/stationUI.js';
import { createCompareMode, BODIES } from './scene/compareMode.js';
import { createInteriorUI } from './ui/interiorUI.js';
import { createSound } from './ui/sound.js';
import { TEXTURES, OVERVIEW, TRUE_RADII } from './data/solarData.js';
import { MOBILE_MAX } from './data/layout.js';

/* ============================================================
   المرحلة 3 — نظام الكاميرا المزدوج
   جولة سينمائية بالتمرير (ScrollTrigger + مسار CatmullRom)
   + تركيز بالنقر (Raycasting) وملاحقة الجرم في مداره
   ============================================================ */

const canvas = document.getElementById('scene');
const barEl = document.getElementById('load-bar');
const pctEl = document.getElementById('load-pct');
const loaderEl = document.getElementById('loader');
const trackEl = document.getElementById('scroll-track');
const CIRC = 2 * Math.PI * 52;

// توهج الشمس وتلاشي المدارات: الأرقام دي متظبطة مع بعض، فبتتقرا من مكان واحد.
// dist = بعد الكاميرا عن مركز المشهد.
const CAMERA_FADE = {
  bloom: { base: 0.62, near: 10, range: 95, min: 0.26 },
  glow: { range: 95, min: 0.42, scale: 7.4 },
  orbit: { near: 22, range: 110, base: 0.05, gain: 0.2 },
};

const runtime = { timeScale: 1, paused: false, wall: 0 };

/* ---------- تحميل الخامات ---------- */
const manager = new THREE.LoadingManager();
manager.onProgress = (_url, loaded, total) => {
  const p = Math.min(1, loaded / Math.max(1, total));
  if (barEl) barEl.style.strokeDashoffset = String(CIRC * (1 - p));
  if (pctEl) pctEl.textContent = `${Math.round(p * 100)}%`;
};

const textureLoader = new THREE.TextureLoader(manager);
const textures = {};
const baseURI = document.baseURI;

Object.entries(TEXTURES).forEach(([key, def]) => {
  const tex = textureLoader.load(new URL(def.file, baseURI).href);
  tex.colorSpace = def.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  textures[key] = tex;
});

manager.onLoad = () => {
  try {
    boot();
  } catch (err) {
    console.error(err);
    const fatal = document.getElementById('fatal');
    if (fatal) fatal.hidden = false;
    loaderEl?.classList.add('done');
  }
};

/* ---------- البناء ---------- */
function boot() {
  // طول مسار السكرول: بانوراما + تحليق + 9 محطات
  if (trackEl) trackEl.style.height = '2400vh';

  const ctx = setupScene(canvas, textures);
  const { renderer, scene, camera, composer, bloom } = ctx;
  const { bodies, sun } = createBodies(scene, textures, FEATURES);
  const asteroids = createAsteroids(scene);

  const cam = createCameraController({ camera, bodies, sun, overview: OVERVIEW });

  // دوران يدوي للجرم المركّز عليه (سحب بالماوس)
  bodies.forEach((b) => {
    b.spinY = 0;
    b.manual = { x: 0, y: 0 };
  });

  const scroll = createScrollController({
    track: trackEl,
    canvas,
    cam,
    hooks: {
      onDrag: (dx, dy) => {
        const b = cam.state.focused;
        if (!b) return;
        const body = b.isSun ? sun : bodies.find((x) => x.key === b.key);
        if (!body) return;
        body.manual.y += dx * 0.006;
        body.manual.x = THREE.MathUtils.clamp(body.manual.x + dy * 0.005, -1.1, 1.1);
      },
      onFocus: () => {
        document.getElementById('controls')?.classList.add('dim');
      },
      onUnfocus: () => {
        document.getElementById('controls')?.classList.remove('dim');
      },
    },
  });

  const ui = createStationUI({
    cam,
    onJump: (i) => {
      if (cam.state.focused) scroll.exitFocus();
      const p = cam.progressOfStation(i);
      const top = p * (document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top, behavior: 'smooth' });
    },
  });

  /* ---------- وضع مقارنة الأحجام ---------- */
  const compare = createCompareMode({ renderer, textures });
  const cmpSunBtn = document.getElementById('cmp-sun');
  const selA = document.getElementById('cmp-a');
  const selB = document.getElementById('cmp-b');
  if (selA && selB) {
    const opts = '<option value="">—</option>' + BODIES.map((b) => `<option value="${b.key}">${b.name}</option>`).join('');
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    selA.value = 'earth';
    selB.value = 'jupiter';
    const sync = () => compare.setDuo(selA.value || null, selB.value || null);
    selA.addEventListener('change', sync);
    selB.addEventListener('change', sync);
  }
  document.getElementById('cmp-close')?.addEventListener('click', () => compare.close());
  cmpSunBtn?.addEventListener('click', () => {
    compare.toggleSun();
    cmpSunBtn.setAttribute('aria-pressed', String(compare.state.showSun));
    cmpSunBtn.textContent = compare.state.showSun ? 'إخفاء الشمس' : 'إظهار الشمس';
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && compare.state.active) compare.close();
  });

  /* ---------- المرحلة 5: الصوت + تشريح الكوكب + المقياس الحقيقي ---------- */
  const sound = createSound();
  // فتح المقارنة بصوت ضغطة واحدة
  document.getElementById('cmp-open')?.addEventListener('click', () => {
    sound.play('click');
    compare.open();
  });
  const soundBtn = document.getElementById('sound-btn');
  soundBtn?.addEventListener('click', async () => {
    const on = await sound.toggle();
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.title = on ? 'الصوت شغال — اضغط للكتم' : 'الصوت مفل — اضغط للتشغيل';
  });

  const interior = createInteriorUI({ bodies, sun, cam, camera, scroll, sound });

  // ضوء مع الكاميرا وقت التشريح عشان الوش التاني يبقى مقروء
  const cutFill = new THREE.PointLight(0xd8e6ff, 0, 0, 0);
  scene.add(cutFill);
  function syncCutLight() {
    cutFill.position.copy(camera.position);
    cutFill.intensity = interior.active ? 1.9 : 0;
    // حزام الكويكبات بيعدّي قدام الكوكب وقت التشريح فيشوّش المقطع
    asteroids.group.visible = !interior.active;
  }

  // المقياس الحقيقي: TRUE_RADII = نصف قطر الجرم ÷ نصف قطر الأرض (NASA NSSDC)
  const TRUE_UNIT = 0.128; // وحدة المشهد لنصف قطر الأرض في المقياس الحقيقي
  const scaleBtn = document.getElementById('scale-btn');
  const scaleNote = document.getElementById('scale-note');
  let trueScale = false;
  function setTrueScale(on) {
    trueScale = on;
    [sun, ...bodies].forEach((b) => {
      const obj = b.isSun ? b.mesh : b.spin;
      if (!obj) return;
      const target = on ? (TRUE_RADII[b.key] * TRUE_UNIT) / b.radius : 1;
      gsap.to(obj.scale, { x: target, y: target, z: target, duration: 1.8, ease: 'power2.inOut' });
    });
    document.body.classList.toggle('true-scale', on);
    if (scaleBtn) {
      scaleBtn.setAttribute('aria-pressed', String(on));
      scaleBtn.title = on ? 'رجوع للمقياس الفني' : 'المقياس الحقيقي';
    }
    if (scaleNote) scaleNote.hidden = !on;
    sound.play(on ? 'whoosh' : 'click');
  }
  scaleBtn?.addEventListener('click', () => setTrueScale(!trueScale));

  // سكرول الـ HUD: نبين إن فيه محتوى مقطوع
  const hudEl = document.getElementById('hud');
  function syncHudFade() {
    if (!hudEl) return;
    hudEl.classList.toggle('hud-fade', hudEl.scrollHeight - hudEl.clientHeight > 4);
  }
  syncHudFade();
  window.addEventListener('resize', syncHudFade);
  document.getElementById('sc-toggle')?.addEventListener('click', () => setTimeout(syncHudFade, 460));

  // نقرات الواجهة
  document.getElementById('hud-list')?.addEventListener('click', () => sound.play('click'));

  const sunDirWorld = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  /* ---------- الحركة ---------- */
  function step(dt) {
    runtime.wall += dt;
    const sdt = runtime.paused ? 0 : dt * runtime.timeScale;

    bodies.forEach((b) => {
      if (b.isSun) {
        b.material.uniforms.uTime.value += dt * 0.6;
        b.spinY = (b.spinY || 0) + 0.03 * sdt;
        b.mesh.rotation.y = b.spinY + b.manual.y;
        b.mesh.rotation.x = b.manual.x;
        return;
      }

      b.pivot.rotation.y += b.data.orbitSpeed * sdt * 0.3;
      b.spinY += b.data.rotationSpeed * sdt;
      b.mesh.rotation.y = b.spinY + b.manual.y;
      b.mesh.rotation.x = b.manual.x;

      if (b.cloudMesh) b.cloudMesh.rotation.y += (b.data.clouds.speed ?? 0.05) * sdt * 1.6;

      if (b.moonPivots) {
        b.moonPivots.forEach((m) => {
          m.pivot.rotation.y += m.data.speed * sdt;
          m.mesh.getWorldPosition(m.worldPos);
        });
      }

      b.mesh.getWorldPosition(b.worldPos);

      sunDirWorld.copy(b.worldPos).normalize().negate();
      if (b.atmosphereMaterial) {
        b.atmosphereMaterial.uniforms.uSunDir.value.copy(sunDirWorld);
      }

      const shader = b.mesh.material.userData.shader;
      if (shader) {
        tmp.copy(sunDirWorld).transformDirection(camera.matrixWorldInverse).normalize();
        shader.uniforms.uSunDir.value.copy(tmp);
      }
    });

    asteroids.update(sdt);
    cam.update(dt);

    // الشمس ما تفقّعش الشاشة لما نقرب: البلوم والهالة بيخفّوا مع القرب
    const distSun = camera.position.length();
    const B = CAMERA_FADE.bloom;
    if (bloom) bloom.strength = B.base * THREE.MathUtils.clamp((distSun - B.near) / B.range, B.min, 1);
    if (sun.glowSprite) {
      const G = CAMERA_FADE.glow;
      const k = THREE.MathUtils.clamp(distSun / G.range, G.min, 1);
      sun.glowSprite.scale.setScalar(sun.radius * G.scale * k);
    }

    // خطوط المدارات تخف لما الكاميرا تقرب
    const camDist = camera.position.length();
    const O = CAMERA_FADE.orbit;
    const fade = THREE.MathUtils.clamp((camDist - O.near) / O.range, 0, 1);
    const orbitOpacity = O.base + O.gain * fade;
    bodies.forEach((b) => {
      if (b.orbitLine) b.orbitLine.material.opacity = orbitOpacity;
    });
  }

  /* ---------- الحلقة ---------- */
  const clock = new THREE.Clock();
  let rafId = null;
  let frozen = false;

  function loop() {
    if (frozen) return;
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.06);
    interior.update();
    syncCutLight();
    if (compare.state.active) {
      compare.update(dt);
      return;
    }
    step(dt);
    scroll.update();
    ui.update(dt);
    composer.render();
  }

  /* ---------- التحجيم ---------- */
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    scroll.update();
    compare.resize();
  }
  window.addEventListener('resize', resize);

  /* ---------- الواجهة ---------- */
  const pauseBtn = document.getElementById('pause-btn');
  const speed = document.getElementById('speed');
  const speedVal = document.getElementById('speed-val');
  const scToggle = document.getElementById('sc-toggle');
  const statusCard = document.getElementById('status-card');
  if (window.innerWidth <= MOBILE_MAX && statusCard) {
    statusCard.classList.add('collapsed');
    if (scToggle) scToggle.textContent = '+';
  }

  pauseBtn?.addEventListener('click', () => {
    runtime.paused = !runtime.paused;
    pauseBtn.setAttribute('aria-pressed', String(runtime.paused));
    pauseBtn.querySelector('span').textContent = runtime.paused ? 'تشغيل' : 'إيقاف';
  });

  speed?.addEventListener('input', () => {
    runtime.timeScale = Number(speed.value);
    if (speedVal) speedVal.textContent = `${runtime.timeScale.toFixed(1)}×`;
  });

  scToggle?.addEventListener('click', () => {
    statusCard.classList.toggle('collapsed');
    const collapsed = statusCard.classList.contains('collapsed');
    scToggle.textContent = collapsed ? '+' : '−';
    // على الموبايل البطاقة المفتوحة بتغطي مكان تلميح السكرول، فبنخبّيه
    document.body.classList.toggle('status-open', !collapsed);
  });

  /* ---------- الإقلاع ---------- */
  loaderEl?.classList.add('done');
  window.setTimeout(() => {
    gsap.to(cam.state, { intro: 1, duration: 2.4, ease: 'power2.inOut' });
  }, 120);

  loop();

  /* ---------- hooks للتحقق الآلي ----------
     بتتبني في نسخة الـdev فقط. Vite بيشيل البلوك كله من بيلد الـproduction
     لأن الشرط ثابت وقت البيلد، فما بيتبقاش أي أثر لـ__app في dist.
     لو محتاج تختبر نسخة مبنية: npm run build:qa (mode=qa) وبعدها npm run preview. */
  if (import.meta.env.DEV || import.meta.env.MODE === 'qa') {
    window.__app = {
      freeze() {
        frozen = true;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      },
      advance(dt) {
        interior.update();
        syncCutLight();
        if (compare.state.active) {
          compare.update(dt);
          return;
        }
        step(dt);
        scroll.update();
        ui.update(dt);
        composer.render();
      },
      setProgress(p) {
        cam.snap(p);
        window.scrollTo({ top: p * (document.documentElement.scrollHeight - window.innerHeight), behavior: 'auto' });
        scroll.update();
        composer.render();
      },
      stepProgress(p, dt = 0.05) {
        cam.setTarget(p);
        for (let i = 0; i < 40; i++) step(dt);
        scroll.update();
        composer.render();
      },
      focusKey(key) {
        const t =
          key === 'sun'
            ? cam.targets.sun
            : cam.targets.planets.get(key) || cam.targets.moons.find((m) => m.key === key);
        if (t) scroll.enterFocus(t);
        return !!t;
      },
      unfocus() {
        scroll.exitFocus();
      },
      get state() {
        return cam.state;
      },
      cam,
      scroll,
      ui,
      compare,
      interior,
      sound,
      setTrueScale,
      camera,
      scene,
      bodies,
    };
    window.__ready = true;
  }

  return { renderer, scene, camera, composer, bodies, sun, step };
}
