import * as THREE from 'three';
import { buildCore } from './planetCore.js';
import { INTERIOR } from '../data/interiorData.js';
import { PLANETS, SUN } from '../data/solarData.js';
import { sunVertex, sunFragment } from '../shaders/sun.glsl.js';
import { atmosphereVertex, atmosphereFragment } from '../shaders/atmosphere.glsl.js';

/**
 * مفاتيح المراحل: كل اللي متعطّل هنا هو شغل المرحلة 2.
 * (السحاب والأرض الليلية شغّالين في المرحلة 1 عشان نثبت إن الخامات بتلف على الكرة صح)
 */
export const FEATURES = {
  clouds: true,
  atmospheres: true,
  rings: true,
  moons: true,
};

/** إعادة حساب UV للحلقة عشان الخامة تمشي في اتجاه نصف القطر */
function remapRingUV(geometry, inner, outer) {
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const r = Math.hypot(v.x, v.y);
    uv.setXY(i, (r - inner) / (outer - inner), 0.5);
  }
  uv.needsUpdate = true;
}

/** حقن إضاءة المدن الليلية: الإضاءة تظهر بس في الجانب البعيد عن الشمس */
function addNightLights(material) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uSunDir = { value: new THREE.Vector3(1, 0, 0) };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uSunDir;')
      .replace(
        '#include <emissivemap_fragment>',
        `
        #ifdef USE_EMISSIVEMAP
          vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
          float nightMask = smoothstep( 0.22, -0.22, dot( normalize( vNormal ), normalize( uSunDir ) ) );
          totalEmissiveRadiance *= emissiveColor.rgb * nightMask;
        #endif
        `
      );
    material.userData.shader = shader;
  };
  material.needsUpdate = true;
}

export function createBodies(scene, textures, features = FEATURES) {
  const bodies = [];

  // ================= الشمس =================
  const sunGroup = new THREE.Group();
  const sunMaterial = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: textures.sunMap }, uTime: { value: 0 } },
    vertexShader: sunVertex,
    fragmentShader: sunFragment,
  });
  const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(SUN.radius, 96, 64), sunMaterial);
  sunGroup.add(sunMesh);

  // هالة: حافة رقيقة + سبرايت متدرّج ناعم (البلوم بيكمّل الشغل)
  const rimMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffb457) },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uPower: { value: 3.4 },
      uIntensity: { value: 0.85 },
      uFlat: { value: 1 },
    },
    vertexShader: atmosphereVertex,
    fragmentShader: atmosphereFragment,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(SUN.radius * 1.045, 64, 40), rimMat));

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 256;
  const gctx = glowCanvas.getContext('2d');
  const grad = gctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0.0, 'rgba(255, 232, 180, 0.95)');
  grad.addColorStop(0.22, 'rgba(255, 178, 82, 0.42)');
  grad.addColorStop(0.48, 'rgba(255, 126, 34, 0.14)');
  grad.addColorStop(1.0, 'rgba(255, 96, 0, 0)');
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, 256, 256);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  const glowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.95,
    })
  );
  glowSprite.scale.setScalar(SUN.radius * 7.4);
  sunGroup.add(glowSprite);

  scene.add(sunGroup);

  const sunBody = {
    key: 'sun',
    name: SUN.name,
    data: SUN,
    isSun: true,
    group: sunGroup,
    mesh: sunMesh,
    material: sunMaterial,
    glowSprite,
    radius: SUN.radius,
    worldPos: new THREE.Vector3(),
  };
  sunMesh.userData.body = sunBody;
  bodies.push(sunBody);

  // ================= الكواكب =================
  PLANETS.forEach((p) => {
    const pivot = new THREE.Group();
    scene.add(pivot);

    const holder = new THREE.Group();
    holder.position.x = p.orbit;
    pivot.add(holder);

    const spin = new THREE.Group();
    spin.rotation.z = p.tilt;
    holder.add(spin);

    const material = new THREE.MeshStandardMaterial({
      map: textures[p.map],
      roughness: p.roughness ?? 1,
      metalness: 0.02,
      bumpMap: p.bump && !p.normalMap ? textures[p.bump] : null,
      bumpScale: p.bumpScale || 0,
      normalMap: p.normalMap ? textures[p.normalMap] : null,
      normalScale: new THREE.Vector2(0.65, 0.65),
      roughnessMap: p.roughnessMap ? textures[p.roughnessMap] : null,
      emissiveMap: p.nightMap ? textures[p.nightMap] : null,
      emissive: new THREE.Color(p.nightMap ? 0xffffff : 0x000000),
      emissiveIntensity: p.nightMap ? 1.2 : 0,
    });
    if (p.nightMap) addNightLights(material);

    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.radius, 96, 64), material);
    mesh.castShadow = true;
    spin.add(mesh);

    const clipMaterials = [material];
    let bodyAtmosphere = null;

    // سحاب
    let cloudMesh = null;
    if (features.clouds && p.clouds) {
      const isMask = p.key === 'earth';
      const cloudMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: p.clouds.opacity,
        alphaMap: isMask ? textures[p.clouds.map] : null,
        map: isMask ? null : textures[p.clouds.map],
        depthWrite: false,
        roughness: 1,
        metalness: 0,
      });
      cloudMesh = new THREE.Mesh(
        new THREE.SphereGeometry(p.radius * p.clouds.scale, 72, 48),
        cloudMat
      );
      cloudMesh.rotation.y = Math.random() * Math.PI;
      spin.add(cloudMesh);
      clipMaterials.push(cloudMat);
    }

    // غلاف جوي (المرحلة 2)
    if (features.atmospheres && p.atmosphere) {
      const atmMat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(p.atmosphere.color) },
          uSunDir: { value: new THREE.Vector3(1, 0, 0) },
          uPower: { value: p.atmosphere.power },
          uIntensity: { value: p.atmosphere.intensity * 0.42 },
          uFlat: { value: 0 },
        },
        vertexShader: atmosphereVertex,
        fragmentShader: atmosphereFragment,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const atm = new THREE.Mesh(new THREE.SphereGeometry(p.radius * 1.028, 72, 48), atmMat);
      spin.add(atm);
      clipMaterials.push(atmMat);
      bodyAtmosphere = atmMat;
    }

    // حلقات (المرحلة 2)
    if (features.rings && p.ring) {
      const inner = p.radius * p.ring.inner;
      const outer = p.radius * p.ring.outer;
      const ringTex = textures[p.ring.map];
      ringTex.anisotropy = 8;
      const geo = new THREE.RingGeometry(inner, outer, 256, 8);
      remapRingUV(geo, inner, outer);
      const ringMat = new THREE.MeshStandardMaterial({
        map: ringTex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: p.ring.opacity,
        alphaTest: 0.03,
        depthWrite: false,
        roughness: 0.95,
        metalness: 0,
      });
      const ring = new THREE.Mesh(geo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.receiveShadow = true;
      spin.add(ring);
    }

    // مدار
    const points = [];
    const SEG = 220;
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(a) * p.orbit, 0, Math.sin(a) * p.orbit));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(points);
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0x4d7fb3,
      transparent: true,
      opacity: 0.24,
    });
    const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
    scene.add(orbitLine);

    const body = {
      key: p.key,
      name: p.name,
      data: p,
      isSun: false,
      pivot,
      holder,
      spin,
      mesh,
      cloudMesh,
      orbitLine,
      radius: p.radius,
      worldPos: new THREE.Vector3(),
      clipMaterials,
      atmosphereMaterial: bodyAtmosphere,
    };
    mesh.userData.body = body;

    // المرحلة 5 — الطبقات الداخلية: كرات متراكزة بتتقص بنفس مستويات القص
    const core = buildCore({ radius: p.radius, core: INTERIOR[p.key] || p.core }, textures);
    spin.add(core.group);
    body.coreGroup = core.group;
    body.clipMaterials.push(...core.materials);
    // أوجه المقطع بره مجموعة الدوران (ثابتة في إطار القص) عشان متلفّش مع الكوكب
    scene.add(core.caps);
    body.coreCaps = core.caps;

    // أقمار (المرحلة 2)
    if (features.moons && p.moons.length) {
      body.moonPivots = p.moons.map((m) => {
        const mp = new THREE.Group();
        const moonMat = new THREE.MeshStandardMaterial({
          map: m.map ? textures[m.map] : null,
          bumpMap: m.bump ? textures[m.bump] : null,
          bumpScale: 0.03,
          color: m.map ? 0xffffff : new THREE.Color(m.color ?? 0x999999),
          roughness: 1,
          metalness: 0,
        });
        const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(m.radius, 32, 24), moonMat);
        moonMesh.position.x = m.orbit;
        mp.add(moonMesh);
        spin.add(mp);
        return { pivot: mp, data: m, mesh: moonMesh, worldPos: new THREE.Vector3() };
      });
    }

    bodies.push(body);
  });

  return { bodies, sun: sunBody };
}
