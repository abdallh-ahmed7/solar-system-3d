/**
 * sun.glsl.js — سطح الشمس: الخامة بتتشوّه بضوضاء FBM متحركة
 * (بدل UV offset خطي) + حافة متوهجة عشان الكورة تبان مجسمة.
 */

export const sunVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vUv = uv;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vPosW = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const sunFragment = /* glsl */ `
uniform sampler2D uMap;
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPosW;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  float t = uTime * 0.05;

  // طبقتين ضوضاء بتلف في اتجاهين عشان الغليان
  float n1 = fbm(vUv * vec2(16.0, 8.0) + vec2(t, t * 0.5));
  float n2 = fbm(vUv * vec2(30.0, 15.0) - vec2(t * 1.7, t * 0.9));
  float plasma = n1 * 0.65 + n2 * 0.35;

  vec2 warpedUv = vUv + vec2(plasma - 0.5) * 0.014;
  vec3 base = texture2D(uMap, warpedUv).rgb;

  float flicker = 0.84 + 0.42 * plasma;

  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vPosW);
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.4);

  vec3 color = base * flicker * 1.6;
  color += vec3(1.0, 0.52, 0.14) * rim * 1.1;

  gl_FragColor = vec4(color, 1.0);
}
`;
