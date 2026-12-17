export const VERTEX_SHADER = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

export const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec2  uResolution;
  uniform vec2  uMouse;          // 0..1, y up
  uniform float uTime;
  uniform float uIntensity;      // 0..1 master fade-in
  uniform float uScroll;         // 0..1 progress through the hero

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    float aspect = uResolution.x / uResolution.y;

    // Pointer pushes the sparks aside like moving air.
    vec2 d = vUv - uMouse;
    d.x *= aspect;
    float push = smoothstep(0.30, 0.0, length(d));
    vec2 uv = vUv + normalize(d + 1e-5) * push * 0.035;

    // Three layers of sparse rising sparks, drifting sideways as they climb.
    float sparks = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vec2 grid = vec2(10.0 + fi * 6.0, 4.5 + fi * 2.0);
      vec2 su = uv * grid;
      su.y += uTime * (0.14 + fi * 0.07);
      su.x += sin(uTime * (0.3 + fi * 0.2) + su.y * 2.0) * 0.2;

      vec2 cell = floor(su);
      vec2 f = fract(su) - 0.5;
      float r = hash(cell + fi * 31.7);
      float alive = step(0.88, r);
      float size = 0.04 + 0.05 * fract(r * 7.3);
      float s = smoothstep(size, 0.0, length(f * vec2(1.0, 0.5)));
      s *= 0.5 + 0.5 * sin(uTime * 1.7 + r * 40.0);
      sparks += s * alive;
    }
    sparks = clamp(sparks, 0.0, 1.0) * uIntensity;

    // Keep them in the band the page grading leaves visible, and thin them out
    // as the hero scrolls away so they never fight the next section.
    float band = smoothstep(0.02, 0.30, vUv.y) * smoothstep(1.0, 0.58, vUv.y);
    float a = sparks * band * (1.0 - uScroll * 0.7);

    // Premultiplied, drawn additively over the footage.
    vec3 col = mix(vec3(1.0, 0.42, 0.12), vec3(1.0, 0.86, 0.42), sparks);
    gl_FragColor = vec4(col * a, a);
  }
`;
