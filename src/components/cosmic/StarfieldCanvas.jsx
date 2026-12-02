import { useEffect, useRef } from 'react';

/**
 * Fondo estelar animado en Canvas 2D estilo espacio profundo (#030014).
 */
const StarfieldCanvas = () => {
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

    const stars = [];
    const STAR_COUNT = 130;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedStars = () => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.25 + 0.25,
          speed: Math.random() * 0.22 + 0.05,
          alpha: Math.random() * 0.7 + 0.2,
          tint: i % 9 === 0 ? 'cyan' : i % 7 === 0 ? 'purple' : 'white',
        });
      }
    };

    resize();
    seedStars();

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.y -= s.speed;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        if (s.tint === 'cyan') {
          ctx.fillStyle = `rgba(34, 211, 238, ${s.alpha})`;
        } else if (s.tint === 'purple') {
          ctx.fillStyle = `rgba(168, 85, 247, ${s.alpha})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    window.addEventListener('resize', resize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};

export default StarfieldCanvas;
