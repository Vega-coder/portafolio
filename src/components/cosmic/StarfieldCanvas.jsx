import { useEffect, useRef } from 'react';

/**
 * Fondo estelar vivo en Canvas 2D: estrellas blancas en 3 profundidades con deriva,
 * parpadeo sutil, ligera respuesta al cursor y estrellas fugaces ocasionales.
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

    const pointer = { x: 0, y: 0 };
    const stars = [];
    const STAR_COUNT = 210;
    const shootingStars = [];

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
        const depth = (i % 3) + 1; // 1 = far, 2 = mid, 3 = near
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: depth === 3 ? Math.random() * 1.2 + 0.9 : depth === 2 ? Math.random() * 0.9 + 0.55 : Math.random() * 0.65 + 0.35,
          vx: (Math.random() - 0.5) * 0.14 * depth,
          vy: -(0.28 + Math.random() * 0.42) * (depth * 0.65),
          baseAlpha: 0.32 + Math.random() * 0.55,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.025 + Math.random() * 0.045,
          tint: i % 11 === 0 ? 'cyan' : i % 8 === 0 ? 'purple' : 'white',
          depth,
        });
      }
    };

    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * height * 0.45,
        vx: (Math.random() > 0.5 ? 1 : -1) * (5 + Math.random() * 4),
        vy: 2.2 + Math.random() * 2,
        life: 0,
        maxLife: 28 + Math.random() * 18,
      });
    };

    const onPointerMove = (e) => {
      if (!width || !height) return;
      pointer.x = (e.clientX / width - 0.5) * 18;
      pointer.y = (e.clientY / height - 0.5) * 18;
    };

    resize();
    seedStars();

    let frameCount = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frameCount += 1;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.twinklePhase += s.twinkleSpeed;

          if (s.y < -6) {
            s.y = height + 6;
            s.x = Math.random() * width;
          }
          if (s.x < -6) s.x = width + 6;
          if (s.x > width + 6) s.x = -6;
        }

        const twinkle = 0.68 + 0.32 * Math.sin(s.twinklePhase);
        const alpha = Math.min(1, s.baseAlpha * twinkle);
        const drawX = s.x - pointer.x * (s.depth * 0.35);
        const drawY = s.y - pointer.y * (s.depth * 0.35);

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.r, 0, Math.PI * 2);
        if (s.tint === 'cyan') {
          ctx.fillStyle = `rgba(165, 243, 252, ${alpha})`;
        } else if (s.tint === 'purple') {
          ctx.fillStyle = `rgba(216, 180, 254, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        }
        ctx.fill();
      }

      // Occasional subtle shooting stars for cosmic vitality
      if (!prefersReducedMotion) {
        if (frameCount % 220 === 0 && shootingStars.length < 2) {
          spawnShootingStar();
        }

        for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
          const st = shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life += 1;

          const progress = st.life / st.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.85;

          const grad = ctx.createLinearGradient(
            st.x,
            st.y,
            st.x - st.vx * 5,
            st.y - st.vy * 5
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(1, 'rgba(168, 85, 247, 0)');

          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(st.x - st.vx * 5, st.y - st.vy * 5);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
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
