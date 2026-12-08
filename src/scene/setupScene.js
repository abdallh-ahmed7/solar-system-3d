import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * setupScene — الرندرر، الكاميرا، الإضاءة، النجوم، درب التبانة، والـ post-processing.
 */
export function setupScene(canvas, textures) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    logarithmicDepthBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04060c);

  const camera = new THREE.PerspectiveCamera(
    48,
    window.innerWidth / window.innerHeight,
    0.05,
    40000
  );
  camera.position.set(0, 66, 168);
  camera.lookAt(0, 0, 0);

  // ---- درب التبانة: كرة سماوية من الداخل ----
  const skyMat = new THREE.MeshBasicMaterial({
    map: textures.milkyWay,
    side: THREE.BackSide,
    depthWrite: false,
    color: 0x5f7288,
  });
  const skybox = new THREE.Mesh(new THREE.SphereGeometry(9000, 64, 48), skyMat);
  skybox.rotation.y = 1.1;
  skybox.rotation.z = 0.22;
  scene.add(skybox);

  // ---- نجوم إضافية بعمق حقيقي ----
  const starCount = 6500;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const palette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xa8c8ff),
    new THREE.Color(0xffd9a8),
    new THREE.Color(0xffb3b3),
  ];
  for (let i = 0; i < starCount; i++) {
    const r = 1400 + Math.random() * 4200;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi) * 0.65;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = palette[Math.floor(Math.random() * palette.length)];
    const b = 0.5 + Math.random() * 0.5;
    colors[i * 3] = c.r * b;
    colors[i * 3 + 1] = c.g * b;
    colors[i * 3 + 2] = c.b * b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const starMat = new THREE.PointsMaterial({
    size: 2.1,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // ---- الإضاءة ----
  const sunLight = new THREE.PointLight(0xfff2dc, 3.4, 0, 0);
  sunLight.position.set(0, 0, 0);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 420;
  sunLight.shadow.bias = -0.0008;
  scene.add(sunLight);

  const ambient = new THREE.AmbientLight(0x223044, 0.55);
  scene.add(ambient);

  // ضوء خفيف من الاتجاه المعاكس عشان الجانب المظلم ما يبقاش أسود تمامًا
  const fill = new THREE.DirectionalLight(0x1b2b4a, 0.5);
  fill.position.set(-1, 0.6, -1);
  scene.add(fill);

  // ---- Post-processing: bloom للشمس ----
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  composer.setSize(window.innerWidth, window.innerHeight);
  composer.addPass(new RenderPass(scene, camera));

  const bloom = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.62,
    0.5,
    0.72
  );
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  return { renderer, scene, camera, composer, bloom, sunLight, ambient, skybox, stars };
}
