import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_dpr;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 cssRes = u_resolution / max(u_dpr, 1.0);
    vec2 frag = vec2(gl_FragCoord.x / max(u_dpr, 1.0), cssRes.y - (gl_FragCoord.y / max(u_dpr, 1.0)));
    float R = clamp(cssRes.x * 0.068, 68.0, 98.0);
    vec2 center = vec2(cssRes.x * 0.5, 82.0);
    vec2 p = (frag - center) / R;

    float r = length(p);
    float angle = atan(p.y, p.x);

    // 1. Gravitational lensing ring around the sphere
    float nRing = fbm(vec2(angle * 2.5 - u_time * 0.55, r * 4.2 - u_time * 0.25));
    float ringDist = abs(r - (1.02 + (nRing - 0.5) * 0.06));
    float photonRing = exp(-ringDist * 11.5);
    float outerRing = exp(-abs(r - 1.24) * 5.0) * (0.65 + 0.5 * nRing);
    float wideHalo = exp(-max(0.0, r - 0.95) * 1.85) * 0.72;

    // Brightest on lower lensing bowl and peeking upper crown
    float bowlWeight = smoothstep(-0.65, 0.45, p.y) * 0.75 + 0.45;
    float crownWeight = smoothstep(0.1, -0.95, p.y) * 0.65;
    float ringTotal = (photonRing * 1.45 + outerRing * 0.8 + wideHalo * 0.75) * max(bowlWeight, crownWeight);

    // 2. Horizontal relativistic accretion sheet curving around the shoulders
    float sheetY = p.y + 0.06;
    float shoulderBend = 0.22 * exp(-pow(abs(p.x) - 1.15, 2.0) * 1.8);
    float dy = abs(sheetY - shoulderBend * 0.35);

    float nDisk = fbm(vec2(p.x * 1.15 - u_time * 0.48, p.y * 8.5 + u_time * 0.15));
    float nStreaks = fbm(vec2(p.x * 2.2 - u_time * 0.75, p.y * 14.0));

    float horizSpread = exp(-pow(p.x / 5.4, 2.0));
    float diskCore = exp(-dy * (16.0 - 5.0 * exp(-abs(p.x) * 0.4)));
    float diskSheath = exp(-dy * 4.2) * (0.55 + 0.65 * nDisk);
    float diskMist = exp(-dy * 1.75) * (0.4 + 0.7 * nStreaks);

    // Subtle dimming right inside the upper shadow center while keeping top bright bridge
    float bridge = exp(-abs(p.y + 0.08) * 18.0) * exp(-pow(p.x / 1.55, 2.0)) * 1.15;
    float diskTotal = (diskCore * 1.25 + diskSheath * 0.85 + diskMist * 0.5) * horizSpread + bridge;

    // 3. Soft luminous violet interior inside the event horizon (like daksh.io)
    float insideMask = smoothstep(1.02, 0.65, r);
    float corePurple = insideMask * (0.22 + 0.45 * smoothstep(-0.6, 0.85, p.y));

    // Combine total energy
    float energy = ringTotal + diskTotal * (1.0 - insideMask * 0.55);

    // Bottom & side vignette so it fades cleanly into #030014
    float bottomFade = smoothstep(cssRes.y, cssRes.y * 0.65, frag.y);
    energy *= bottomFade;
    corePurple *= bottomFade;

    // Cosmic purple -> electric violet -> white-lavender color ramp
    vec3 voidCol = vec3(0.0117, 0.0, 0.0784); // #030014
    vec3 deepPurple = vec3(0.32, 0.09, 0.72);
    vec3 neonViolet = vec3(0.68, 0.35, 0.98);
    vec3 lavenderWhite = vec3(0.97, 0.91, 1.0);

    vec3 col = voidCol;
    col += deepPurple * (corePurple * 1.3 + smoothstep(0.02, 0.55, energy) * 0.95);
    col += neonViolet * smoothstep(0.2, 1.05, energy) * 0.95;
    col += lavenderWhite * smoothstep(0.78, 1.95, energy) * 1.2;

    // Subtle cyan rim shimmer
    col += vec3(0.13, 0.82, 0.93) * smoothstep(0.35, 1.0, outerRing) * 0.14 * bottomFade;

    float alpha = clamp((energy * 1.15 + corePurple * 0.95) * bottomFade, 0.0, 1.0);
    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

const compileShader = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

/**
 * Agujero negro volumétrico renderizado con WebGL fragment shader para igualar
 * el brillo púrpura/blanco continuo y el movimiento fluido de plasma.
 */
const BlackHoleHorizon = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });

    if (!gl) {
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    if (!program) return undefined;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return undefined;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const dprLoc = gl.getUniformLocation(program, 'u_dpr');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let rafId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth * dpr;
      height = parent.clientHeight * dpr;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    resize();

    const startTime = performance.now();

    const render = (now) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      gl.uniform2f(resLoc, width, height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform1f(dprLoc, dpr);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 h-[360px] sm:h-[420px] overflow-hidden z-0"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030014] to-transparent" />
    </div>
  );
};

export default BlackHoleHorizon;
