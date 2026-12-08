import * as THREE from 'three';

/**
 * planetCore.js — طبقات الكوكب الداخلية + منطق "تشريح الكوكب".
 *
 * الفكرة: بنشيل ربع واحد بس (زاوية 90°) من الجرم:
 *  - مستويين قص متعامدين، كل واحد بزاوية 45° على اتجاه الكاميرا.
 *  - الوشين (cut faces) بيتغطّوا بحلقات مسطّحة (caps) بلون كل طبقة،
 *    فالطبقات والقشرة بيبانوا كمقطع عرضي حقيقي مش كورة مفتوحة.
 *  - الكاميرا بتتبص من الجنب على نفس ارتفاع المركز.
 */

export function buildCore(planet, textures) {
  const group = new THREE.Group();
  group.visible = false;
  const materials = [];

  planet.core.layers.forEach((layer) => {
    const radius = planet.radius * layer.outer;
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(layer.color),
      emissive: new THREE.Color(layer.color),
      emissiveIntensity: layer.emissive * 1.6,
      roughness: 0.8,
      metalness: 0.08,
      side: THREE.DoubleSide,
      map: layer.emissive > 0.4 ? textures.magma : null,
    });
    materials.push(mat);
    const shell = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), mat);
    shell.userData.coreLayer = layer.name;
    group.add(shell);
  });

  /* ---------- أوجه المقطع ---------- */
  const caps = new THREE.Group();
  caps.visible = false;
  caps.name = 'core-caps';

  const layers = planet.core.layers;
  const R = planet.radius;
  const segs = 72;
  // إحداثيات محلية: +Z = اتجاه الكاميرا، +Y = فوق
  const Y = new THREE.Vector3(0, 1, 0);
  const nA = new THREE.Vector3(Math.SQRT1_2, 0, Math.SQRT1_2); // +45°
  const nB = new THREE.Vector3(-Math.SQRT1_2, 0, Math.SQRT1_2); // -45°

  layers.forEach((layer, i) => {
    const rOut = R * layer.outer;
    const rIn = i > 0 ? R * layers[i - 1].outer : 0;
    if (rOut - rIn < 1e-6) return;

    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(layer.color),
      emissive: new THREE.Color(layer.color),
      emissiveIntensity: Math.max(0.16, layer.emissive * 0.9),
      roughness: 0.72,
      metalness: 0.05,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });

    // وش A بياخد النص اللي ناحية nB، ووش B بالعكس
    caps.add(new THREE.Mesh(halfAnnulus(rIn, rOut, segs, nB, Y), mat));
    caps.add(new THREE.Mesh(halfAnnulus(rIn, rOut, segs, nA, Y), mat));

    // خط رفيع على حدود الطبقة عشان الطبقات الرقيقة (زي القشرة) تبان
    if (rIn > 0) {
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.42,
      });
      caps.add(new THREE.Line(halfArc(rIn, segs, nB, Y), lineMat));
      caps.add(new THREE.Line(halfArc(rIn, segs, nA, Y), lineMat));
    }
  });

  return { group, materials, caps };
}

/** نصف حلقة مسطّحة في المستوي المحدد بـ e1/e2 (من -90° لـ +90°) */
function halfAnnulus(rIn, rOut, segs, e1, e2) {
  const pos = [];
  const idx = [];
  for (let i = 0; i <= segs; i++) {
    const a = -Math.PI / 2 + (i / segs) * Math.PI;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const dx = e1.x * c + e2.x * s;
    const dy = e1.y * c + e2.y * s;
    const dz = e1.z * c + e2.z * s;
    pos.push(dx * rIn, dy * rIn, dz * rIn);
    pos.push(dx * rOut, dy * rOut, dz * rOut);
  }
  for (let i = 0; i < segs; i++) {
    const a0 = i * 2;
    const b0 = a0 + 1;
    const a1 = a0 + 2;
    const b1 = a0 + 3;
    idx.push(a0, b0, b1, a0, b1, a1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** قوس نص دائرة على نصف قطر r (خط حدود طبقة) */
function halfArc(r, segs, e1, e2) {
  const pos = [];
  for (let i = 0; i <= segs; i++) {
    const a = -Math.PI / 2 + (i / segs) * Math.PI;
    const c = Math.cos(a);
    const s = Math.sin(a);
    pos.push((e1.x * c + e2.x * s) * r, (e1.y * c + e2.y * s) * r, (e1.z * c + e2.z * s) * r);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return g;
}

const Y_UP = new THREE.Vector3(0, 1, 0);

/** اتجاه القص = اتجاه الكاميرا مسقط على المستوى الأفقي (نبص من الجنب مش من فوق) */
export function cutDirection(body, camera, out = new THREE.Vector3()) {
  out.copy(camera.position).sub(body.worldPos);
  out.y = 0;
  if (out.lengthSq() < 1e-6) out.set(0, 0, 1);
  return out.normalize();
}

/**
 * يشغّل/يقفل التشريح. إطار القص بيتحدد مرة واحدة وقت الفتح:
 * مستويين متعامدين بزاوية 45° على اتجاه الكاميرا → ربع واحد (90°) بس هو اللي بيتشال.
 */
export function setCutaway(body, enabled, camera, dirOverride) {
  if (!body || body.isSun) return;
  body.cutaway = enabled;
  if (enabled) {
    if (!body.cutPlanes) body.cutPlanes = [new THREE.Plane(), new THREE.Plane()];
    if (dirOverride) body.cutDir = dirOverride.clone();
    else if (camera) body.cutDir = cutDirection(body, camera).clone();
    else if (!body.cutDir) body.cutDir = new THREE.Vector3(0, 0, 1);
    const d = body.cutDir;
    body.cutKeep = [
      rotY(d, Math.PI / 4, new THREE.Vector3()).negate(),
      rotY(d, -Math.PI / 4, new THREE.Vector3()).negate(),
    ];
    if (body.coreCaps) {
      // إطار محلي: +Z = d، +Y = فوق
      const X = new THREE.Vector3().crossVectors(Y_UP, d).normalize();
      const m = new THREE.Matrix4().makeBasis(X, Y_UP, d);
      body.coreCaps.quaternion.setFromRotationMatrix(m);
      body.coreCaps.position.copy(body.worldPos);
    }
  }
  const planes = enabled ? body.cutPlanes : null;
  body.clipMaterials.forEach((mat) => {
    mat.clippingPlanes = planes;
    mat.clipShadows = false;
    mat.needsUpdate = true;
  });
  // الكرات المتراكزة بتتشال وقت التشريح: أوجه المقطع (caps) هي اللي بتبيّن الطبقات،
  // والكرات لو ظهرت بتعدّي قدام الوش فتبان كرات متداخلة بدل مقطع مسطّح.
  if (body.coreGroup) {
    body.coreGroup.visible = false;
    body.coreGroup.scale.setScalar(1);
  }
  if (body.coreCaps) body.coreCaps.visible = enabled;
  if (enabled) updateCutPlanes(body);
}

/** يثبّت المستويين على مركز الجرم الحالي (الاتجاه ثابت، المركز بيتحرك مع المدار) */
export function updateCutPlanes(body) {
  if (!body || !body.cutaway || !body.cutPlanes || !body.cutKeep) return;
  const c = body.worldPos;
  for (let i = 0; i < 2; i++) {
    const m = body.cutKeep[i];
    body.cutPlanes[i].normal.copy(m);
    body.cutPlanes[i].constant = -m.dot(c);
  }
  if (body.coreCaps) body.coreCaps.position.copy(c);
}

/** يدوّر متجه حوالين محور Y */
function rotY(v, ang, out) {
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  out.set(v.x * c + v.z * s, v.y, -v.x * s + v.z * c);
  return out;
}
