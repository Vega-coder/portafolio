import { useEffect, useRef } from 'react';

/**
 * Agujero negro volumétrico animado en Canvas 2D con embudo luminoso púrpura/blanco
 * y movimiento fluido de plasma sin bordes duros ni líneas vectoriales rígidas.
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

    // Flowing luminous plasma wisps along the funnel & cradle
    const wisps = Array.from({ length: 42 }, (_, i) => ({
      phase: (i / 42) * Math.PI * 2,
      speed: 0.008 + (i % 5) * 0.0025,
      layer: i % 3, // 0: inner white-hot, 1: mid lavender, 2: outer violet
      yOffset: ((i % 7) - 3) * 4.5,
      span: 0.35 + (i % 4) * 0.14,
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

    let t = 0;

    const drawVolumetricFunnel = (cx, cy, coreR, maxW, pulse) => {
      // 1. Wide soft purple atmospheric nebula (no clipped oval edges)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(26px)';

      const wideGrad = ctx.createRadialGradient(cx, cy + 10, coreR * 0.4, cx, cy + 10, maxW * 0.55);
      wideGrad.addColorStop(0, 'rgba(192, 132, 252, 0.65)');
      wideGrad.addColorStop(0.28, 'rgba(147, 51, 234, 0.42)');
      wideGrad.addColorStop(0.62, 'rgba(88, 28, 135, 0.16)');
      wideGrad.addColorStop(1, 'rgba(3, 0, 20, 0)');

      ctx.save();
      ctx.translate(cx, cy + 10);
      ctx.scale(1.9, 0.36);
      ctx.beginPath();
      ctx.arc(0, 0, maxW * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = wideGrad;
      ctx.fill();
      ctx.restore();
      ctx.restore();

      // 2. Upper crown lensing arc (peeks gently behind the navbar pill)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(8px)';
      const crownGrad = ctx.createRadialGradient(cx, cy - 10, coreR * 0.8, cx, cy - 10, coreR * 2.1);
      crownGrad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
      crownGrad.addColorStop(0.35, 'rgba(192, 132, 252, 0.55)');
      crownGrad.addColorStop(0.75, 'rgba(109, 40, 217, 0.18)');
      crownGrad.addColorStop(1, 'rgba(3, 0, 20, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy - 4, coreR * 1.95 * pulse, Math.PI * 1.05, Math.PI * 1.95);
      ctx.strokeStyle = crownGrad;
      ctx.lineWidth = 22;
      ctx.stroke();
      ctx.restore();

      // 3. Lower U-shaped gravitational lensing cradle + horizontal funnel wings
      const funnelRibbons = [
        { spread: 0.95, drop: coreR * 1.65, width: 34, blur: 16, color: 'rgba(126, 34, 206, 0.55)' },
        { spread: 0.82, drop: coreR * 1.42, width: 22, blur: 10, color: 'rgba(168, 85, 247, 0.72)' },
        { spread: 0.68, drop: coreR * 1.24, width: 13, blur: 6, color: 'rgba(233, 213, 255, 0.85)' },
        { spread: 0.56, drop: coreR * 1.13, width: 6, blur: 3, color: 'rgba(255, 255, 255, 0.95)' },
      ];

      for (let i = 0; i < funnelRibbons.length; i += 1) {
        const rib = funnelRibbons[i];
        const halfSpan = maxW * 0.5 * rib.spread;
        const leftX = cx - halfSpan;
        const rightX = cx + halfSpan;
        const horizonY = cy - 4;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.filter = `blur(${rib.blur}px)`;

        // Smooth funnel curve dipping into the U-shaped cradle around the bottom of the black core
        ctx.beginPath();
        ctx.moveTo(leftX, horizonY);
        ctx.bezierCurveTo(
          cx - coreR * 1.9,
          horizonY + 2,
          cx - coreR * 1.15,
          cy + rib.drop * pulse,
          cx,
          cy + rib.drop * pulse
        );
        ctx.bezierCurveTo(
          cx + coreR * 1.15,
          cy + rib.drop * pulse,
          cx + coreR * 1.9,
          horizonY + 2,
          rightX,
          horizonY
        );

        const ribGrad = ctx.createLinearGradient(leftX, horizonY, rightX, horizonY);
        ribGrad.addColorStop(0, 'rgba(3, 0, 20, 0)');
        ribGrad.addColorStop(0.22, rib.color);
        ribGrad.addColorStop(0.5, rib.color);
        ribGrad.addColorStop(0.78, rib.color);
        ribGrad.addColorStop(1, 'rgba(3, 0, 20, 0)');

        ctx.strokeStyle = ribGrad;
        ctx.lineWidth = rib.width;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }

      // 4. Soft dark purple/void inner core shadow (sits gently inside the cradle)
      ctx.save();
      const coreShadow = ctx.createRadialGradient(cx, cy + 4, coreR * 0.35, cx, cy + 4, coreR * 1.05);
      coreShadow.addColorStop(0, 'rgba(15, 5, 42, 0.96)');
      coreShadow.addColorStop(0.65, 'rgba(46, 16, 101, 0.72)');
      coreShadow.addColorStop(1, 'rgba(46, 16, 101, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy + 4, coreR * 1.05, 0, Math.PI * 2);
      ctx.fillStyle = coreShadow;
      ctx.fill();
      ctx.restore();

      // 5. Top bright horizontal photon bridge across the upper horizon
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(4px)';
      const bridgeW = maxW * 0.44;
      const bridgeGrad = ctx.createLinearGradient(cx - bridgeW, cy - 8, cx + bridgeW, cy - 8);
      bridgeGrad.addColorStop(0, 'rgba(147, 51, 234, 0)');
      bridgeGrad.addColorStop(0.26, 'rgba(192, 132, 252, 0.65)');
      bridgeGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.96)');
      bridgeGrad.addColorStop(0.74, 'rgba(192, 132, 252, 0.65)');
      bridgeGrad.addColorStop(1, 'rgba(147, 51, 234, 0)');

      ctx.beginPath();
      ctx.moveTo(cx - bridgeW, cy - 6);
      ctx.quadraticCurveTo(cx, cy - 14, cx + bridgeW, cy - 6);
      ctx.strokeStyle = bridgeGrad;
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.restore();

      // 6. Animated swirling plasma wisps flowing along the funnel & cradle
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(3px)';

      for (let i = 0; i < wisps.length; i += 1) {
        const w = wisps[i];
        if (!prefersReducedMotion) {
          w.phase += w.speed;
        }
        // Normalized position along the curve [-1..1] wrapping seamlessly
        const flow = ((w.phase % (Math.PI * 2)) / (Math.PI * 2)) * 2 - 1;
        const px = cx + flow * (maxW * 0.42);
        const distNorm = Math.abs(flow);
        // Curve dips smoothly down when close to center (U-cradle)
        const cradleDepth = Math.exp(-Math.pow(flow * 3.4, 2)) * (coreR * 1.18);
        const py = cy - 6 + cradleDepth + w.yOffset * (0.4 + distNorm * 0.6);

        const edgeFade = Math.max(0, 1 - Math.pow(distNorm, 1.8));
        const alpha = edgeFade * (w.layer === 0 ? 0.72 : w.layer === 1 ? 0.5 : 0.35);

        if (alpha > 0.02) {
          ctx.beginPath();
          ctx.ellipse(
            px,
            py,
            18 + w.span * 24,
            1.6 + w.layer * 0.8,
            flow * 0.35 * Math.exp(-Math.pow(flow * 2.5, 2)),
            0,
            Math.PI * 2
          );
          ctx.fillStyle =
            w.layer === 0
              ? `rgba(255, 255, 255, ${alpha})`
              : w.layer === 1
                ? `rgba(216, 180, 254, ${alpha})`
                : `rgba(147, 51, 234, ${alpha})`;
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = 78;
      const coreR = Math.max(54, Math.min(width * 0.068, 84));
      const maxW = Math.max(520, Math.min(width * 0.96, 1280));
      const pulse = 1 + Math.sin(t * 1.6) * 0.025;

      drawVolumetricFunnel(cx, cy, coreR, maxW, pulse);

      if (!prefersReducedMotion) {
        t += 0.016;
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
      className="pointer-events-none absolute top-0 inset-x-0 h-[320px] sm:h-[360px] overflow-hidden z-0"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030014] to-transparent" />
    </div>
  );
};

export default BlackHoleHorizon;
