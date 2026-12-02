import { useEffect, useRef, useState } from 'react';
import { FiActivity, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiLayers, FiZap } from 'react-icons/fi';

const SLIDES = [
  {
    id: 'ocaplus',
    tag: 'SISTEMA EN PRODUCCIÓN',
    title: 'OCAPLUS · POS & KDS',
    accent: 'from-brand/25 via-amber-500/10 to-transparent',
    metricLabel: 'Sincronización Cocina/Bar',
    metricValue: '< 120ms',
    description:
      'Toma de pedidos por mesa, comandas en tiempo real y descuento automático de recetas.',
  },
  {
    id: 'sentinel',
    tag: 'IA APLICADA & TS',
    title: 'SENTINEL URBANO IA',
    accent: 'from-sky-500/25 via-indigo-500/10 to-transparent',
    metricLabel: 'Clasificación de eventos',
    metricValue: 'Tiempo real',
    description:
      'Consola táctica en TypeScript para monitoreo urbano, alertas prioritarias y respuesta ágil.',
  },
  {
    id: 'aroma',
    tag: 'CLEAN ARCHITECTURE',
    title: 'Aroma Premium E-commerce',
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    metricLabel: 'Separación de capas',
    metricValue: '100% Modular',
    description:
      'Dominio, casos de uso e infraestructura Supabase totalmente desacoplados de la UI.',
  },
];

const HeroInteractiveStage = ({ onOpenProjectById }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(3);

  useEffect(() => {
    if (isHovered) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const current = SLIDES[activeIndex];

  return (
    <div
      className="relative animate-float"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient back glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand/20 via-sky-500/10 to-transparent blur-2xl opacity-70 pointer-events-none" />

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: isHovered
            ? 'transform 0.12s ease-out'
            : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative rounded-3xl border border-white/15 bg-dark/90 backdrop-blur-xl p-6 sm:p-7 shadow-2xl overflow-hidden"
      >
        {/* Specular pointer sheen */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.11), transparent 60%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        {/* Slide backdrop accent */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${current.accent} transition-all duration-500`}
        />

        <div className="relative z-10 space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-brand font-semibold">
              <FiZap className="w-3.5 h-3.5" />
              {current.tag}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
                }
                className="p-1.5 rounded-full border border-white/10 bg-darker/60 text-slate-300 hover:text-white hover:border-white/25 transition-colors"
                aria-label="Slide anterior"
              >
                <FiChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % SLIDES.length)}
                className="p-1.5 rounded-full border border-white/10 bg-darker/60 text-slate-300 hover:text-white hover:border-white/25 transition-colors"
                aria-label="Siguiente slide"
              >
                <FiChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive animated visual stage */}
          <div
            key={current.id}
            className="rounded-2xl border border-white/10 bg-darker/75 p-4 space-y-3 animate-reveal"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-semibold text-white">
                {current.title}
              </h3>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-radar absolute inline-flex h-full w-full rounded-full bg-brand" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand" />
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {current.description}
            </p>

            {/* Micro interactive bar */}
            <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] text-slate-500 uppercase">
                  {current.metricLabel}
                </p>
                <p className="font-mono text-sm font-semibold text-white">
                  {current.metricValue}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPulseCount((c) => c + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.07] hover:bg-brand hover:text-white text-xs font-mono text-slate-200 transition-colors"
              >
                <FiActivity className="w-3.5 h-3.5" />
                <span>Pulso #{pulseCount}</span>
              </button>
            </div>
          </div>

          {/* Progress indicators + open drawer */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-1.5">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver ${slide.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-brand'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const targetId =
                  current.id === 'ocaplus'
                    ? 'ocaplus'
                    : current.id === 'sentinel'
                      ? 'sentinel-urbano-ia'
                      : 'aroma-premium';
                onOpenProjectById?.(targetId);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-brand transition-colors"
            >
              <FiLayers className="w-3.5 h-3.5" />
              <span>Inspeccionar</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroInteractiveStage;
