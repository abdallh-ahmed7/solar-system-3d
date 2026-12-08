import * as THREE from 'three';
import { ASTEROID_BELT } from '../data/solarData.js';

/**
 * حزام الكويكبات — InstancedMesh واحد (3,000–5,000 صخرة) عشان الأداء يفضل ثابت.
 */
export function createAsteroids(scene, belt = ASTEROID_BELT) {
  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0x9c9184,
    roughness: 1,
    metalness: 0.04,
    flatShading: true,
  });

  const mesh = new THREE.InstancedMesh(geometry, material, belt.count);
  mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

  const dummy = new THREE.Object3D();
  const rand = (a, b) => a + Math.random() * (b - a);

  for (let i = 0; i < belt.count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = rand(belt.inner, belt.outer) + (Math.random() - 0.5) * 1.8;
    const y = (Math.random() - 0.5) * belt.thickness * 2 * (0.35 + Math.random() * 0.65);

    dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    dummy.rotation.set(rand(0, Math.PI * 2), rand(0, Math.PI * 2), rand(0, Math.PI * 2));

    const s = Math.pow(Math.random(), 2.4) * 0.22 + 0.04;
    dummy.scale.set(s, s * rand(0.7, 1.25), s * rand(0.7, 1.25));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;

  const group = new THREE.Group();
  group.add(mesh);
  scene.add(group);

  return {
    group,
    mesh,
    update(dt) {
      group.rotation.y += dt * 0.012;
    },
  };
}
