import { useEffect, useRef } from 'react';

/**
 * Agujero negro animado estilo Gargantua (disco de acreción púrpura/blanco
 * y anillo de lente gravitacional) en Canvas 2D a 60fps.
 */
const BlackHoleHorizon = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let width = 0;
    let height = 0;

    // Orbiting plasma filaments in the horizontal accretion disk
    const DISK_PARTICLES = 240;
    const diskStreams = Array.from({ length: DISK_PARTICLES }, (_, i) => ({
      angle: (i / DISK_PARTICLES) * Math.PI * 2 + Math.random() * 0.4,
      radiusNorm: Math.random(), // 0 = inner photon ring, 1 = outer disk
      speed: 0.008 + (1 - Math.random() * 0.7) * 0.018,
      arcLen: 0.14 + Math.random() * 0.32,
      thickness: 0.8 + Math.random() * 2.2,
      bright: Math.random(),
    }));

    // Vertical gravitational-lensing swirling particles (upper & lower halo)
    const HALO_PARTICLES = 90;
    const haloStreams = Array.from({ length: HALO_PARTICLES }, (_, i) => ({
      angle: (i / HALO_PARTICLES) * Math.PI * 2,
      offset: Math.random(),
      speed: 0.01 + Math.random() * 0.014,
      arcLen: 0.18 + Math.random() * 0.25,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = Math.min(height * 0.36, 138);
      const coreRadius = Math.max(46, Math.min(width * 0.065, 76));
      const diskRxMax = Math.max(260, Math.min(width * 0.52, 680));
      const diskRyMax = coreRadius * 0.42;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 1. Wide cosmic purple-violet nebula haze along the accretion plane
      const planeGlow = ctx.createRadialGradient(cx, cy, coreRadius * 0.6, cx, cy, diskRxMax);
      planeGlow.addColorStop(0, 'rgba(216, 180, 254, 0.42)');
      planeGlow.addColorStop(0.25, 'rgba(168, 85, 247, 0.35)');
      planeGlow.addColorStop(0.55, 'rgba(109, 40, 217, 0.16)');
      planeGlow.addColorStop(1, 'rgba(3, 0, 20, 0)');

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.22);
      ctx.beginPath();
      ctx.arc(0, 0, diskRxMax, 0, Math.PI * 2);
      ctx.fillStyle = planeGlow;
      ctx.fill();
      ctx.restore();

      // 2. Gravitational lensing spherical glow (upper & lower halo)
      const pulse = 1 + Math.sin(time * 1.4) * 0.025;
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy,
        coreRadius * 0.85,
        cx,
        cy,
        coreRadius * 2.15 * pulse
      );
      haloGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      haloGrad.addColorStop(0.22, 'rgba(216, 180, 254, 0.65)');
      haloGrad.addColorStop(0.5, 'rgba(139, 92, 246, 0.28)');
      haloGrad.addColorStop(0.8, 'rgba(34, 211, 238, 0.07)');
      haloGrad.addColorStop(1, 'rgba(3, 0, 20, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 2.15 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = haloGrad;
      ctx.fill();

      // 3. Swirling gravitational lensing arcs around the core
      for (let i = 0; i < haloStreams.length; i += 1) {
        const h = haloStreams[i];
        if (!prefersReducedMotion) {
          h.angle += h.speed;
        }
        const r = coreRadius * (1.03 + h.offset * 0.48);
        const alpha = (1 - h.offset) * 0.42;

        ctx.beginPath();
        ctx.arc(cx, cy, r, h.angle, h.angle + h.arcLen);
        ctx.strokeStyle =
          h.offset < 0.35
            ? `rgba(250, 245, 255, ${alpha + 0.25})`
            : `rgba(168, 85, 247, ${alpha})`;
        ctx.lineWidth = 1.1 + (1 - h.offset) * 2.2;
        ctx.stroke();
      }

      // 4. Back half of the horizontal accretion disk (behind event horizon)
      for (let i = 0; i < diskStreams.length; i += 1) {
        const d = diskStreams[i];
        if (!prefersReducedMotion) {
          d.angle += d.speed;
        }
        const rx = coreRadius * 1.18 + d.radiusNorm * (diskRxMax - coreRadius * 1.18);
        const ry = coreRadius * 0.16 + d.radiusNorm * diskRyMax * 0.55;
        const a1 = d.angle;
        const a2 = d.angle + d.arcLen;

        // Draw back-half segments (sin < 0)
        if (Math.sin(a1) < 0.15) {
          const alpha = (1 - d.radiusNorm * 0.72) * (0.28 + d.bright * 0.35);
          ctx.beginPath();
          ctx.ellipse(cx, cy - 2, rx, ry, 0, a1, a2);
          ctx.strokeStyle =
            d.radiusNorm < 0.22
              ? `rgba(255, 255, 255, ${alpha})`
              : d.bright > 0.75
                ? `rgba(192, 132, 252, ${alpha})`
                : `rgba(139, 92, 246, ${alpha * 0.85})`;
          ctx.lineWidth = d.thickness;
          ctx.stroke();
        }
      }

      ctx.restore();

      // 5. Pure black gravitational Event Horizon core (occludes back disk)
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 0.96, 0, Math.PI * 2);
      ctx.fillStyle = '#030014';
      ctx.fill();

      // Crisp inner photon ring edge
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 0.99, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(245, 243, 255, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // 6. Front half of the horizontal accretion disk (crosses IN FRONT of the black core!)
      for (let i = 0; i < diskStreams.length; i += 1) {
        const d = diskStreams[i];
        const rx = coreRadius * 1.12 + d.radiusNorm * (diskRxMax - coreRadius * 1.12);
        const ry = coreRadius * 0.14 + d.radiusNorm * diskRyMax * 0.45;
        const a1 = d.angle;
        const a2 = d.angle + d.arcLen;

        if (Math.sin(a1) >= -0.15) {
          const alpha = (1 - d.radiusNorm * 0.68) * (0.35 + d.bright * 0.45);
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, a1, a2);
          ctx.strokeStyle =
            d.radiusNorm < 0.28
              ? `rgba(255, 255, 255, ${alpha})`
              : d.bright > 0.82
                ? `rgba(165, 243, 252, ${alpha * 0.55})`
                : `rgba(168, 85, 247, ${alpha})`;
          ctx.lineWidth = d.thickness * 1.15;
          ctx.stroke();
        }
      }

      // Bright horizontal relativistic beam across the front equator
      const beamGrad = ctx.createLinearGradient(cx - diskRxMax * 0.85, cy, cx + diskRxMax * 0.85, cy);
      beamGrad.addColorStop(0, 'rgba(139, 92, 246, 0)');
      beamGrad.addColorStop(0.25, 'rgba(168, 85, 247, 0.55)');
      beamGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.92)');
      beamGrad.addColorStop(0.75, 'rgba(168, 85, 247, 0.55)');
      beamGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');

      ctx.beginPath();
      ctx.ellipse(cx, cy, diskRxMax * 0.85, 3.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = beamGrad;
      ctx.fill();

      ctx.restore();

      if (!prefersReducedMotion) {
        time += 0.016;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    window.addEventListener('resize', resize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 h-[340px] sm:h-[410px] overflow-hidden z-0"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Soft fade into #030014 at bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030014] to-transparent" />
    </div>
  );
};

export default BlackHoleHorizon;
