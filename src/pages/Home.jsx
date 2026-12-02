import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiLock,
} from 'react-icons/fi';
import { ENGINEERING_PILLARS, PROFILE, PROJECTS } from '../data/portfolioData';
import { getFeaturedProjects } from '../utils/portfolioHelpers';
import Magnetic from '../components/motion/Magnetic';
import Reveal from '../components/motion/Reveal';
import RotatingStamp from '../components/motion/RotatingStamp';
import FloatingProjectPreview from '../components/portfolio/FloatingProjectPreview';
import ProjectDrawer from '../components/portfolio/ProjectDrawer';
import TechStackSection from '../components/portfolio/TechStackSection';

const MARQUEE_WORDS = [
  { text: 'React 19', serif: false },
  { text: 'Arquitectura', serif: true },
  { text: 'TypeScript', serif: false },
  { text: 'Producto', serif: true },
  { text: 'Supabase', serif: false },
  { text: 'Interacción', serif: true },
  { text: 'Vitest', serif: false },
  { text: 'Criterio Visual', serif: true },
];

const Home = () => {
  const featuredProjects = getFeaturedProjects(PROJECTS);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [drawerProject, setDrawerProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const workSectionRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToWork = () => {
    workSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const drift = Math.min(scrollY * 0.08, 48);
  const activeTheme = hoveredProject?.theme;

  return (
    <div className="space-y-24 pb-10">
      {/* Monumental Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted border-b border-ink/10 pb-4">
          <span>(00) {PROFILE.role} — {PROFILE.location}</span>
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            {PROFILE.availability}
          </span>
        </div>

        {/* Scroll-reactive giant typography */}
        <div className="space-y-2 overflow-hidden py-2">
          <h1 className="text-[11vw] sm:text-[7.2vw] lg:text-[5.5rem] font-semibold tracking-[-0.04em] leading-[0.95] text-ink">
            <span
              style={{ transform: `translate3d(-${drift}px, 0, 0)` }}
              className="block transition-transform duration-75 ease-out"
            >
              Software web con{' '}
              <span className="font-serif italic font-normal text-brand">
                carácter
              </span>
            </span>
            <span
              style={{ transform: `translate3d(${drift}px, 0, 0)` }}
              className="block transition-transform duration-75 ease-out"
            >
              y <span className="font-serif italic font-normal">precisión</span>{' '}
              técnica.
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-ink/10 pt-8">
          <div className="md:col-span-7 space-y-5">
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              Soy <span className="text-ink font-semibold">{PROFILE.name}</span>.{' '}
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link
                  to="/proyectos"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-paper hover:bg-brand text-xs font-semibold tracking-wide transition-colors"
                >
                  <span>Explorar archivo</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Magnetic>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-ink/20 hover:border-ink text-xs font-mono text-ink transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Correo copiado</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5 text-brand" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link ml-1 text-xs font-medium text-ink hover:text-brand"
              >
                <span>GitHub</span>
                <FiArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex md:justify-end">
            <RotatingStamp onClick={scrollToWork} />
          </div>
        </div>
      </section>

      {/* Editorial Typographic Marquee */}
      <div className="border-y border-ink/10 bg-paper-alt/55 py-4 overflow-hidden">
        <div className="animate-marquee items-center">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((item, index) => (
            <div
              key={`${item.text}-${index}`}
              className="inline-flex items-center gap-8 px-6 whitespace-nowrap"
            >
              <span
                className={
                  item.serif
                    ? 'font-serif italic text-2xl sm:text-3xl text-brand'
                    : 'text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-ink'
                }
              >
                {item.text}
              </span>
              <span className="text-ink/25 font-mono text-xs">/</span>
            </div>
          ))}
        </div>
      </div>

      {/* Color-Morphing Selected Work Index */}
      <section
        ref={workSectionRef}
        style={{
          backgroundColor: activeTheme ? activeTheme.bg : 'transparent',
          color: activeTheme ? activeTheme.ink : undefined,
        }}
        className="transition-colors duration-500 ease-out py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-current/15 pb-5">
            <div>
              <p
                style={{ color: activeTheme ? activeTheme.accent : undefined }}
                className="font-mono text-xs text-brand mb-1"
              >
                (01) Trabajo seleccionado
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Proyectos que <span className="font-serif italic font-normal">cobran vida</span> al pasar
              </h2>
            </div>

            <Link
              to="/proyectos"
              className="editorial-link font-mono text-xs opacity-80 hover:opacity-100"
            >
              <span>Ver los {PROJECTS.length} proyectos</span>
              <FiArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div
            className="divide-y divide-current/15 border-b border-current/15"
            onMouseLeave={() => setHoveredProject(null)}
          >
            {featuredProjects.map((project) => {
              const isHovered = hoveredProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHoveredProject(project)}
                  onFocus={() => setHoveredProject(project)}
                  onClick={() => setDrawerProject(project)}
                  className="group w-full text-left py-7 sm:py-9 px-2 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      style={{ color: isHovered && activeTheme ? activeTheme.accent : undefined }}
                      className="font-mono text-xs opacity-60 group-hover:opacity-100 transition-opacity"
                    >
                      {project.code}
                    </span>

                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-serif italic text-3xl sm:text-5xl tracking-tight transition-transform duration-300 group-hover:translate-x-3">
                          {project.title}
                        </h3>
                        {project.visibility === 'Privado' && (
                          <FiLock className="w-3.5 h-3.5 opacity-55 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm opacity-70 mt-1 transition-transform duration-300 group-hover:translate-x-3">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 pl-8 md:pl-0">
                    <span className="font-mono text-xs opacity-70">
                      {project.category} · {project.year}
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-current/25 group-hover:scale-110 transition-transform">
                      <FiArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Tech Stack */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <TechStackSection onSelectProject={setDrawerProject} />
        </Reveal>
      </div>

      {/* Editorial Criteria */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <Reveal>
          <div className="border-b border-ink/10 pb-4">
            <p className="font-mono text-xs text-brand mb-1">(02) Criterio</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              Principios de <span className="font-serif italic font-normal">ingeniería</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ENGINEERING_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 70}>
              <div className="space-y-2.5 border-t border-ink/15 pt-4">
                <span className="font-mono text-xs text-brand font-semibold">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-ink">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial Closing Statement */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl bg-ink text-paper p-8 sm:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs text-brand">Contacto directo</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                ¿Creamos algo que se sienta <span className="font-serif italic font-normal text-brand">único</span>?
              </h2>
              <p className="text-sm text-paper/75">
                Disponible para desarrollo de software web, interfaces interactivas y sistemas a medida.
              </p>
            </div>

            <Magnetic>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand hover:bg-brand-hover text-white text-xs font-semibold tracking-wide transition-colors shrink-0"
              >
                <span>Escribir ahora</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </section>

      <FloatingProjectPreview project={hoveredProject} />

      <ProjectDrawer
        project={drawerProject}
        projects={PROJECTS}
        onSelectProject={setDrawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </div>
  );
};

export default Home;
