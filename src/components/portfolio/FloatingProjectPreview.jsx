import { useEffect, useRef } from 'react';

/**
 * Lámina visual flotante que sigue el cursor suavemente al pasar sobre proyectos en el índice.
 */
const FloatingProjectPreview = ({ project }) => {
  const boxRef = useRef(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return undefined;

    let targetX = window.innerWidth * 0.6;
    let targetY = window.innerHeight * 0.4;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const handleMove = (e) => {
      targetX = e.clientX + 28;
      targetY = e.clientY - 90;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      if (boxRef.current) {
        boxRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  const active = Boolean(project);
  const theme = project?.theme || {
    bg: '#181715',
    ink: '#f5f2eb',
    muted: '#a19a90',
    accent: '#ff4d00',
    badge: '',
  };

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-30 hidden lg:block w-72 rounded-2xl p-5 shadow-2xl border border-black/15 transition-opacity duration-200 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
      }}
    >
      {project && (
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
            <span style={{ color: theme.accent }}>{project.code}</span>
            <span style={{ color: theme.muted }}>{theme.badge}</span>
          </div>

          <p className="font-serif italic text-2xl leading-tight">
            {project.title}
          </p>

          <p className="text-xs leading-relaxed" style={{ color: theme.muted }}>
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1 pt-1">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full font-mono text-[10px] border"
                style={{
                  borderColor: 'rgba(255,255,255,0.16)',
                  color: theme.ink,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FloatingProjectPreview;
