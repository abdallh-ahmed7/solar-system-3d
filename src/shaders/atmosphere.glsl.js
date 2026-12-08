/**
 * atmosphere.glsl.js — هالة Fresnel بسيطة على حواف الكوكب.
 * بتتحسب في فضاء العالم عشان تشتغل مع أي دوران، والتوهج بيخف في الجانب المظلم.
 */

export const atmosphereVertex = /* glsl */ `
varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vPosW = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const atmosphereFragment = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uSunDir;
uniform float uPower;
uniform float uIntensity;
uniform float uFlat;

varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vPosW);
  float d = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - d, uPower) * smoothstep(0.0, 0.32, d);
  float lit = mix(pow(clamp(dot(N, normalize(uSunDir)) * 0.62 + 0.42, 0.0, 1.0), 1.8), 1.0, uFlat);
  float alpha = fresnel * lit * uIntensity;
  gl_FragColor = vec4(uColor, alpha);
}
`;
