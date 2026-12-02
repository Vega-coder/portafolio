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
    float R = clamp(cssRes.x * 0.064, 62.0, 90.0);
    vec2 center = vec2(cssRes.x * 0.5, 86.0);
    vec2 p = (frag - center) / R;

    float r = length(p);
    float angle = atan(p.y, p.x);

    // 1. Multi-ring concentric gravitational lensing + clearly visible swirling purple waves
    float swirlA = sin(angle * 3.0 - u_time * 2.6 + r * 7.5);
    float swirlB = cos(angle * 5.0 + u_time * 1.9 - r * 5.0);
    float nRing = fbm(vec2(angle * 3.2 - u_time * 1.55, r * 5.5 - u_time * 0.75));
    float rimPulse = 0.72 + 0.38 * swirlA + 0.25 * swirlB + 0.45 * (nRing - 0.5);

    float ring1 = exp(-abs(r - (1.02 + (nRing - 0.5) * 0.045 + swirlA * 0.014)) * 16.5);
    float ring2 = exp(-abs(r - (1.20 + (nRing - 0.5) * 0.06)) * 8.5) * (0.65 + 0.45 * rimPulse);
    float ring3 = exp(-abs(r - (1.46 + swirlB * 0.03)) * 4.8) * (0.45 + 0.45 * nRing);
    float wideHalo = exp(-max(0.0, r - 0.95) * 1.55) * (0.55 + 0.25 * rimPulse);

    // Brighten upper crown behind the navbar and the lower circular cradle
    float bowlWeight = smoothstep(-0.35, 0.5, p.y) * 0.95 + 0.22;
    float crownWeight = smoothstep(0.15, -0.95, p.y) * 0.95;
    float ringTotal = (ring1 * (1.28 + 0.28 * swirlA) + ring2 + ring3 + wideHalo) * max(bowlWeight, crownWeight);

    // Extra soft vertical column glow rising through the navbar pill
    float topCorona = exp(-pow(p.x / 0.95, 2.0)) * smoothstep(0.4, -1.35, p.y) * (0.78 + 0.14 * sin(u_time * 2.1));

    // 2. Smooth funneling horizontal accretion sheet with fast flowing plasma waves
    float funnelDrop = 0.62 * exp(-pow(abs(p.x) / 1.55, 2.2));
    float sheetY = p.y - funnelDrop * smoothstep(0.0, 1.0, abs(p.x) * 0.35);
    float dy = abs(sheetY);

    float nDisk = fbm(vec2(p.x * 1.45 - u_time * 1.45, p.y * 9.5 + u_time * 0.45));
    float nStreaks = fbm(vec2(p.x * 2.9 - u_time * 2.2, p.y * 16.0));
    float flowWave = 0.78 + 0.28 * sin(p.x * 3.8 - u_time * 3.2);

    float horizSpread = exp(-pow(p.x / 3.9, 2.0));
    float diskCore = exp(-dy * (18.0 - 7.5 * exp(-abs(p.x) * 0.5))) * (0.65 + 0.55 * nDisk) * flowWave;
    float diskSheath = exp(-dy * 4.3) * (0.4 + 0.75 * nStreaks);
    float diskMist = exp(-dy * 1.8) * (0.3 + 0.6 * nDisk);

    // Continuous bright horizontal equatorial bridge sweeping cleanly over the core
    float bridge = exp(-abs(p.y + 0.04) * 20.0) * exp(-pow(p.x / 1.9, 2.0)) * (1.15 + 0.18 * nDisk);
    float diskTotal = (diskCore * 1.15 + diskSheath * 0.85 + diskMist * 0.52) * horizSpread + bridge;

    // 3. Cool indigo-violet interior inside the event horizon
    float insideMask = smoothstep(1.0, 0.58, r);
    float interiorDepth = smoothstep(-0.45, 0.85, p.y);
    float coreIndigo = insideMask * (0.14 + 0.32 * interiorDepth);

    // Keep the horizontal bridge bright across the top of the core
    float energy = ringTotal + topCorona + diskTotal * (1.0 - insideMask * 0.32);

    // Bottom fade into #030014
    float bottomFade = smoothstep(cssRes.y, cssRes.y * 0.62, frag.y);
    energy *= bottomFade;
    coreIndigo *= bottomFade;

    vec3 voidCol = vec3(0.0117, 0.0, 0.0784);
    vec3 coolIndigo = vec3(0.24, 0.11, 0.68);
    vec3 electricViolet = vec3(0.56, 0.34, 0.97);
    vec3 whiteLavender = vec3(0.96, 0.93, 1.0);

    vec3 col = voidCol;
    col += coolIndigo * (coreIndigo * 1.15 + smoothstep(0.02, 0.56, energy) * 0.94);
    col += electricViolet * smoothstep(0.24, 1.12, energy) * 0.88;
    col += whiteLavender * smoothstep(0.92, 2.0, energy) * 1.1;

    col += vec3(0.18, 0.78, 0.96) * smoothstep(0.3, 0.95, ring2 + ring3) * 0.14 * bottomFade;

    float alpha = clamp((energy * 1.08 + coreIndigo * 0.9) * bottomFade, 0.0, 1.0);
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
