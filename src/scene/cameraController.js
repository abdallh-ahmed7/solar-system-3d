import * as THREE from 'three';

/**
 * cameraController.js — نظام الكاميرا المزدوج (المرحلة 3)
 * ---------------------------------------------------------
 * 1) وضع الجولة (Guided Tour): سكرول → مسار منحني CatmullRom للتحليق التمهيدي،
 *    بعدها محطات متتابعة (الشمس + 8 كواكب) والكاميرا بتلاحق الكوكب في مداره.
 * 2) وضع الاستكشاف (Free Focus): Raycasting بالنقر على أي جرم → طيران منحني
 *    يستقر جنبه ويتبعه، مع تمرير لتحريكه يمين/شمال وسحب لتدويره يدويًا.
 */

const UP = new THREE.Vector3(0, 1, 0);
const STATIONS = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
const DIST_K = {
  sun: 6.2,
  mercury: 6.6,
  venus: 6.2,
  earth: 5.8,
  mars: 6.2,
  jupiter: 6.6,
  saturn: 7.6,
  uranus: 6.9,
  neptune: 6.9,
};

// حدود المقاطع في مساحة السكرول (0 → 1)
const P_HERO_END = 0.05;
const P_FLY_END = 0.26;

// دورة المحطة: وصول → لفّة كاملة حوالين الكوكب → سكون قصير → انتقال هادي للمحطة اللي بعدها
const ORBIT_END = 0.56;      // نسبة المحطة اللي بتخلص فيها اللفّة الكاملة
const TRAVEL_START = 0.64;   // من هنا يبدأ الانتقال للمحطة التالية
const AZ_STEP = 1.1;         // فرق الزاوية بين محطة ومحطة
const STATION_U = -0.45;     // إزاحة النظر (ثابتة، عشان اللفّة تبقى نضيفة)

const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export function createCameraController({ camera, bodies, sun, overview }) {
  /* ---------- تجهيز الأهداف (كواكب + شمس + أقمار) ---------- */
  const planetByKey = new Map();
  const moonTargets = [];
  const pickables = [];

  const sunTarget = {
    key: 'sun',
    name: sun.name,
    isSun: true,
    worldPos: sun.worldPos || new THREE.Vector3(),
    radius: sun.radius,
    mesh: sun.mesh,
  };
  pickables.push(sun.mesh);

  bodies.forEach((b) => {
    if (b.isSun) return;
    planetByKey.set(b.key, b);
    pickables.push(b.mesh);
    if (b.moonPivots) {
      b.moonPivots.forEach((m, i) => {
        const t = {
          key: `${b.key}-moon-${i}`,
          name: m.data.name,
          worldPos: m.worldPos,
          radius: m.data.radius,
          mesh: m.mesh,
          parent: b,
          isMoon: true,
        };
        moonTargets.push(t);
        pickables.push(m.mesh);
      });
    }
  });

  const stationTargets = STATIONS.map((k) => (k === 'sun' ? sunTarget : planetByKey.get(k)));

  /* ---------- مسار التحليق التمهيدي (CatmullRom) ---------- */
  const flyPoints = [
    new THREE.Vector3(0, 66, 168),
    new THREE.Vector3(-70, 40, 130),
    new THREE.Vector3(-120, 18, 40),
    new THREE.Vector3(-88, 6, -60),
    new THREE.Vector3(-40, 4, -78),
    new THREE.Vector3(20, 3, -58),
    new THREE.Vector3(40, 2, -30),
    new THREE.Vector3(52, 4, 20),
    new THREE.Vector3(30, 12, 52),
    new THREE.Vector3(8, 16, 40),
  ];
  const flyCurve = new THREE.CatmullRomCurve3(flyPoints, false, 'catmullrom', 0.5);

  const lookPoints = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-4, 4, 6),
    new THREE.Vector3(-10, 6, 10),
    new THREE.Vector3(-4, 6, -8),
    new THREE.Vector3(4, 4, -10),
    new THREE.Vector3(8, 2, -4),
    new THREE.Vector3(2, 1, 6),
    new THREE.Vector3(-4, 0, 10),
    new THREE.Vector3(0, 0, 6),
    new THREE.Vector3(0, 0, 0),
  ];
  const lookCurve = new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.5);

  /* ---------- حالة ---------- */
  const state = {
    progress: 0,
    target: 0,
    intro: 0,
    focused: null,
    pan: 0,
    panTarget: 0,
    stationIndex: 0,
    flying: false,
    hovered: null,
    side: null, // { dir, k, shiftX, shiftY } — عرض جانبي ثابت (تشريح الكوكب)
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const view = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
  const tourView = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
  const heroOut = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
  const focusOut = { pos: new THREE.Vector3(), look: new THREE.Vector3() };

  const _e1 = new THREE.Vector3();
  const _e2 = new THREE.Vector3();
  const _e3 = new THREE.Vector3();
  const _camDir = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _a = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
  const _b = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
  const _tmp = new THREE.Vector3();

  let flight = null; // { curve, lookFrom, lookTo, t, dur, toFn, onDone }

  /* ---------- رياضيات العرض ---------- */
  function bodyBasis(target) {
    if (target.isSun) _e1.set(0, 0, 1);
    else _e1.copy(target.worldPos).normalize();
    _e2.crossVectors(UP, _e1);
    if (_e2.lengthSq() < 1e-6) _e2.set(1, 0, 0);
    _e2.normalize();
    _e3.crossVectors(_e1, _e2).normalize();
  }

  function halfWidth(d) {
    return d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
  }

  function heroView(out) {
    const fit = Math.min(2.1, Math.max(1, 1 / camera.aspect));
    const ease = state.intro * state.intro * (3 - 2 * state.intro);
    const dist = overview.artDistance + (620 - overview.artDistance) * (1 - ease);
    const height = overview.artHeight + (260 - overview.artHeight) * (1 - ease);
    const fitDist = dist * Math.pow(fit, 0.6);
    const fitHeight = height * Math.pow(fit, 0.35);
    const a = performance.now() * 0.00012;
    out.pos.set(
      Math.sin(a) * fitDist + pointer.x * 14,
      fitHeight - pointer.y * 9,
      Math.cos(a) * fitDist
    );
    out.look.set(0, 0, 0);
  }

  function flyView(t, out) {
    flyCurve.getPoint(clamp(t, 0, 1), out.pos);
    lookCurve.getPoint(clamp(t, 0, 1), out.look);
    out.pos.y += pointer.y * -6;
    out.pos.x += pointer.x * 6;
  }

  /** محطة: الجرم ثابت في الكادر والكاميرا بتلاحقه، و u بتحركه يمين/شمال */
  function fitFactor() {
    // على الموبايل (شاشة طويلة) بنبعد الكاميرا عشان الكوكب والحلقات يبانوا كاملين
    return camera.aspect < 1 ? THREE.MathUtils.clamp(0.9 / camera.aspect, 1, 1.9) : 1;
  }

  function stationView(target, azim, u, out) {
    const P = target.worldPos;
    const k = DIST_K[target.key] ?? 6.5;
    const d = Math.max(target.radius * k, 2.4) * fitFactor();
    bodyBasis(target);
    // مدار أفقي حوالين الكوكب: نصف قطر ثابت + ارتفاع ثابت، فالزاوية بتلف 360° نضيفة
    out.pos
      .copy(P)
      .addScaledVector(_e2, Math.cos(azim) * 0.95 * d)
      .addScaledVector(_e1, Math.sin(azim) * 0.95 * d)
      .addScaledVector(_e3, 0.28 * d);

    _camDir.copy(out.pos).sub(P).normalize();
    _right.crossVectors(_camDir, UP);
    if (_right.lengthSq() < 1e-6) _right.set(1, 0, 0);
    _right.normalize();
    // بارالاكس خفيف: المؤشر بيميل الكادر شوية
    const hw = halfWidth(d);
    out.look
      .copy(P)
      .addScaledVector(_right, u * hw * 0.55 + pointer.x * hw * 0.05)
      .addScaledVector(UP, -pointer.y * d * 0.035);

    // موبايل: البطاقة تحت، فنرفع الكوكب لفوق عشان يفضل باين كامل
    if (camera.aspect < 1) {
      const lift = 0.05 * d;
      out.pos.addScaledVector(UP, -lift);
      out.look.addScaledVector(UP, -lift);
    }
  }

  function stationProgress(p) {
    const s = ((p - P_FLY_END) / (1 - P_FLY_END)) * STATIONS.length;
    const i = clamp(Math.floor(s), 0, STATIONS.length - 1);
    const f = clamp(s - i, 0, 1);
    return { i, f, s };
  }

  function tourAt(p, out) {
    if (p <= P_HERO_END) {
      heroView(out);
      return out;
    }
    if (p < P_FLY_END) {
      const t = (p - P_HERO_END) / (P_FLY_END - P_HERO_END);
      flyView(t, out);
      // نعومة الدخول والخروج بين البانوراما والمسار وبين المسار وأول محطة
      const inW = smooth(0, 0.16, t);
      const outW = smooth(0.84, 1, t);
      if (inW < 1) {
        heroView(heroOut);
        out.pos.lerpVectors(heroOut.pos, out.pos, inW);
        out.look.lerpVectors(heroOut.look, out.look, inW);
      }
      if (outW > 0) {
        stationView(stationTargets[0], 0, STATION_U, _a);
        out.pos.lerp(_a.pos, outW);
        out.look.lerp(_a.look, outW);
      }
      return out;
    }

    const { i, f } = stationProgress(p);
    state.stationIndex = i;

    // ---- اللفّة: زاوية كاملة 360° بإيز ناعم (مشتقة صفر عند الطرفين) ----
    const tau = clamp(f / ORBIT_END, 0, 1);
    const orbitT = smooth(0, 1, tau);
    const az0 = i * AZ_STEP;
    stationView(stationTargets[i], az0 + Math.PI * 2 * orbitT, STATION_U, _a);

    // ---- الانتقال: من نهاية اللفّة (نفس نقطة بدايتها) لمحطة i+1 ----
    const w = smooth(TRAVEL_START, 1, f);
    if (w > 0 && i < STATIONS.length - 1) {
      stationView(stationTargets[i + 1], (i + 1) * AZ_STEP, STATION_U, _b);
      _a.pos.lerp(_b.pos, w);
      _a.look.lerp(_b.look, w);
      // انحناءة في منتصف الانتقال عشان المسار يبقى قوس مش خط مستقيم
      _tmp.subVectors(_b.pos, _a.pos);
      const bulge = Math.sin(Math.PI * w) * _tmp.length() * 0.16;
      _tmp.crossVectors(_tmp, UP).normalize().multiplyScalar(bulge);
      _a.pos.add(_tmp);
    }
    out.pos.copy(_a.pos);
    out.look.copy(_a.look);
    return out;
  }

  function focusView(target, out) {
    if (state.side) return sideView(target, out);
    const P = target.worldPos;
    const k = target.isSun ? 5.6
      : target.isMoon ? 11
      : target.key === 'saturn' ? 8.6
      : target.key === 'jupiter' ? 7.2
      : target.key === 'uranus' || target.key === 'neptune' ? 7.0
      : 6.2;
    const d = Math.max(target.radius * k, target.isMoon ? 1.1 : 2.2) * fitFactor();
    bodyBasis(target);
    const az = state.focusAz;
    out.pos
      .copy(P)
      .addScaledVector(_e1, -0.42 * d)
      .addScaledVector(_e2, Math.cos(az) * 0.9 * d)
      .addScaledVector(_e3, 0.3 * d);
    _camDir.copy(out.pos).sub(P).normalize();
    _right.crossVectors(_camDir, UP);
    if (_right.lengthSq() < 1e-6) _right.set(1, 0, 0);
    _right.normalize();
    out.look.copy(P).addScaledVector(_right, state.pan * halfWidth(d) * 0.5);
  }
  /* ---------- عرض جانبي (تشريح الكوكب): الكاميرا على نفس ارتفاع مركز الكوكب ---------- */
  const SIDE_K = { saturn: 6.6, jupiter: 4.7, uranus: 4.9, neptune: 4.9, earth: 4.3, venus: 4.3, mars: 4.3, mercury: 4.3 };
  const _sd = new THREE.Vector3();
  const _sr = new THREE.Vector3();

  function sideView(target, out) {
    const P = target.worldPos;
    const s = state.side;
    const k = s.k || SIDE_K[target.key] || 4.5;
    const D = Math.max(target.radius * k, 1.4) * fitFactor();
    _sd.copy(s.dir);
    _sd.y = 0;
    if (_sd.lengthSq() < 1e-6) _sd.set(0, 0, 1);
    _sd.normalize();
    // يمين الشاشة = cross(اتجاه النظر, فوق)
    _sr.crossVectors(_sd.clone().negate(), UP).normalize();
    const sx = (s.shiftX || 0) * D;
    const sy = (s.shiftY || 0) * D;
    // الكاميرا على ارتفاع المركز بالظبط (مش من فوق) + إزاحة إطار عشان اللوحة
    out.pos.copy(P).addScaledVector(_sd, D).addScaledVector(_sr, sx).addScaledVector(UP, sy);
    out.look.copy(P).addScaledVector(_sr, sx).addScaledVector(UP, sy);
    return out;
  }

  function focusSide(target, dir, opts = {}) {
    if (!target) return;
    state.focused = target;
    state.pan = 0;
    state.panTarget = 0;
    state.focusAz = 0.6;
    state.side = { dir: dir.clone(), k: opts.k || 0, shiftX: opts.shiftX || 0, shiftY: opts.shiftY || 0 };
    startFlight(() => {
      sideView(target, focusOut);
      return { pos: focusOut.pos.clone(), look: focusOut.look.clone() };
    }, 1.4, null);
  }

  state.focusAz = 0.6;

  /* ---------- طيران منحني بين موضعين ---------- */
  function startFlight(toFn, dur, onDone) {
    const from = camera.position.clone();
    const to = toFn();
    const mid = from.clone().lerp(to.pos, 0.5);
    // نرفع نقطة التحكم لفوق وبره الشمس عشان المسار يبقى قوس
    mid.y += Math.max(6, from.distanceTo(to.pos) * 0.18);
    const outDir = mid.clone().normalize();
    mid.addScaledVector(outDir, from.distanceTo(to.pos) * 0.08);
    const curve = new THREE.CatmullRomCurve3([from, mid, to.pos.clone()], false, 'catmullrom', 0.5);
    flight = {
      curve,
      lookFrom: view.look.clone(),
      t: 0,
      dur,
      toFn,
      onDone,
    };
    state.flying = true;
  }

  /* ---------- النقر والتحويم ---------- */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const proj = new THREE.Vector3();

  function targetOfMesh(mesh) {
    if (mesh === sunTarget.mesh) return sunTarget;
    const p = planetByKey.get(mesh.userData?.body?.key);
    if (p) return p;
    return moonTargets.find((m) => m.mesh === mesh) || null;
  }

  /** يرجّع الجرم اللي تحت المؤشر (Raycast مباشر، ولو صغير جدًا نقرب لأقرب جرم على الشاشة) */
  function pickAt(nx, ny) {
    ndc.set(nx, ny);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickables, false);
    if (hits.length) {
      const t = targetOfMesh(hits[0].object);
      if (t) return t;
    }
    // fallback: أقرب مركز جرم على الشاشة (يسهّل النقر على الأقمار الصغيرة)
    let best = null;
    let bestD = 0.045;
    const all = [sunTarget, ...planetByKey.values(), ...moonTargets];
    for (const t of all) {
      proj.copy(t.worldPos).project(camera);
      if (proj.z > 1) continue;
      const d = Math.hypot(proj.x - nx, proj.y - ny);
      const scale = t.isMoon ? 1.4 : 1;
      if (d < bestD * scale) {
        bestD = d;
        best = t;
      }
    }
    return best;
  }

  function focus(target) {
    if (!target) return;
    state.side = null;
    state.focused = target;
    state.pan = 0;
    state.panTarget = 0;
    state.focusAz = 0.6;
    startFlight(() => {
      focusView(target, focusOut);
      return { pos: focusOut.pos.clone(), look: focusOut.look.clone() };
    }, 1.7, null);
  }

  function unfocus(onDone) {
    if (!state.focused) return;
    const back = state.focused;
    state.focused = null;
    state.side = null;
    startFlight(
      () => {
        tourAt(state.progress, tourView);
        return { pos: tourView.pos.clone(), look: tourView.look.clone() };
      },
      1.35,
      () => {
        onDone?.();
        return back;
      }
    );
  }

  /* ---------- التحديث ---------- */
  function update(dt) {
    // بارالاكس ناعم
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 2.2);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 2.2);

    if (!state.focused && !state.flying) {
      state.progress += (state.target - state.progress) * Math.min(1, dt * 3.2);
    }
    state.pan += (state.panTarget - state.pan) * Math.min(1, dt * 6);
    if (state.focused && !state.side) state.focusAz += dt * 0.045;

    // الوجهة المطلوبة حسب الوضع
    let dest;
    if (state.focused) {
      focusView(state.focused, focusOut);
      dest = focusOut;
    } else {
      tourAt(state.progress, tourView);
      dest = tourView;
    }

    if (flight) {
      flight.t = Math.min(1, flight.t + dt / flight.dur);
      const e = flight.t < 0.5 ? 2 * flight.t * flight.t : 1 - Math.pow(-2 * flight.t + 2, 2) / 2;
      flight.curve.getPoint(e, view.pos);
      const to = flight.toFn();
      view.look.lerpVectors(flight.lookFrom, to.look, e);
      if (flight.t >= 1) {
        const done = flight.onDone;
        flight = null;
        state.flying = false;
        done?.();
      }
    } else {
      view.pos.copy(dest.pos);
      view.look.copy(dest.look);
    }

    camera.position.copy(view.pos);
    camera.lookAt(view.look);
  }

  return {
    state,
    pointer,
    update,
    pickAt,
    focus,
    focusSide,
    unfocus,
    setTarget(p) {
      state.target = clamp(p, 0, 1);
    },
    snap(p) {
      state.target = clamp(p, 0, 1);
      state.progress = state.target;
      state.flying = false;
      flight = null;
      update(0.016);
    },
    setIntro(v) {
      state.intro = v;
    },
    panBy(d) {
      state.panTarget = clamp(state.panTarget + d, -1, 1);
    },
    stationName() {
      const { i } = stationProgress(state.progress);
      const t = stationTargets[state.progress <= P_HERO_END ? 0 : i];
      if (state.progress <= P_HERO_END) return 'نظرة بانورامية';
      if (state.progress < P_FLY_END) return 'التحليق التمهيدي';
      return t ? t.name : '';
    },
    stationKey() {
      if (state.progress <= P_HERO_END || state.progress < P_FLY_END) return null;
      const { i } = stationProgress(state.progress);
      return STATIONS[i] || null;
    },
    stationIndexAt(p) {
      return stationProgress(p).i;
    },
    progressOfStation(i) {
      return P_FLY_END + ((i + 0.5) / STATIONS.length) * (1 - P_FLY_END);
    },
    targets: { sun: sunTarget, planets: planetByKey, moons: moonTargets },
    STATIONS,
    P_FLY_END,
    P_HERO_END,
  };
}
