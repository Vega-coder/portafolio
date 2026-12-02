import { useEffect, useRef } from 'react';

/**
 * Anillo cursor sutil con inercia (lerp) para pantallas con puntero fino.
 */
const CursorFollower = () => {
  const ringRef = useRef(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasFinePointer || prefersReducedMotion) return undefined;

    const ring = ringRef.current;
    if (!ring) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let isInteractive = false;
    let rafId = null;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const target = e.target;
      isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, [role="button"]')
      );
      ring.style.opacity = '1';
    };

    const handleLeave = () => {
      ring.style.opacity = '0';
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.16;
      curY += (mouseY - curY) * 0.16;
      const scale = isInteractive ? 1.55 : 1;
      ring.style.transform = `translate3d(${curX - 14}px, ${curY - 14}px, 0) scale(${scale})`;
      ring.style.borderColor = isInteractive
        ? 'rgba(255, 107, 0, 0.85)'
        : 'rgba(255, 255, 255, 0.25)';
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 w-7 h-7 rounded-full border opacity-0 transition-[opacity,border-color] duration-200 hidden md:block"
    />
  );
};

export default CursorFollower;
