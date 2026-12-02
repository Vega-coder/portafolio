import { useEffect, useState } from 'react';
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
import HeroInteractiveStage from '../components/portfolio/HeroInteractiveStage';
import ProjectDrawer from '../components/portfolio/ProjectDrawer';
import ProjectInteractivePreview from '../components/portfolio/ProjectInteractivePreview';
import TechStackSection from '../components/portfolio/TechStackSection';

const KINETIC_WORDS = [
  'rápido y vivo.',
  'con movimiento.',
  'hecho con criterio.',
  'para producción.',
];

const MARQUEE_ITEMS = [
  'React 19',
  'Vite 8',
  'Tailwind CSS',
  'TypeScript',
  'Supabase',
  'Vitest',
  'Clean Architecture',
  'UI Motion',
  'Vercel',
];

const Home = () => {
  const featuredProjects = getFeaturedProjects(PROJECTS);
  const [activeProject, setActiveProject] = useState(featuredProjects[0] || PROJECTS[0]);
  const [drawerProject, setDrawerProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % KINETIC_WORDS.length);
    }, 2800);
    return () => clearInterval(timer);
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

  const handleOpenProjectById = (id) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setDrawerProject(found);
  };

  return (
    <div className="space-y-24 pb-10">
      {/* Kinetic Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pt-12 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono text-slate-300 px-3 py-1.5 rounded-full border border-white/10 bg-dark/60 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <span>{PROFILE.role}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">{PROFILE.location}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-white leading-[1.08]">
              Software web{' '}
              <span
                key={KINETIC_WORDS[wordIndex]}
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand via-amber-400 to-orange-300 animate-reveal"
              >
                {KINETIC_WORDS[wordIndex]}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Soy <span className="text-white font-semibold">{PROFILE.name}</span>.{' '}
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Magnetic>
                <Link
                  to="/proyectos"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-semibold shadow-lg shadow-brand/25 transition-all"
                >
                  <span>Explorar proyectos</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-dark/80 hover:border-brand/50 text-xs font-mono text-slate-200 hover:text-white transition-all"
                >
                  {copiedEmail ? (
                    <>
                      <FiCheck className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-300">Correo copiado</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-4 h-4 text-brand" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </Magnetic>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-3 text-xs font-medium text-slate-300 hover:text-brand transition-colors"
              >
                <span>GitHub</span>
                <FiArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroInteractiveStage onOpenProjectById={handleOpenProjectById} />
          </div>
        </div>
      </section>

      {/* Continuous Kinetic Marquee */}
      <div className="border-y border-white/[0.08] bg-dark/45 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm font-mono text-slate-300 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-brand/80" />
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Split Project Index + Live Preview */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 space-y-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <p className="font-mono text-xs text-brand mb-1">Índice interactivo</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Trabajo seleccionado
              </h2>
            </div>

            <Link
              to="/proyectos"
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 hover:text-brand transition-colors"
            >
              <span>Todos ({PROJECTS.length})</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Interactive List */}
          <Reveal className="lg:col-span-6" delay={60}>
            <div className="divide-y divide-white/[0.07] border-y border-white/[0.08] rounded-2xl overflow-hidden bg-dark/40 backdrop-blur-sm">
              {featuredProjects.map((project) => {
                const isActive = activeProject?.id === project.id;
                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setActiveProject(project)}
                    className={`group relative transition-all duration-300 ${
                      isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-0.5 bg-brand transition-transform duration-300 origin-center ${
                        isActive ? 'scale-y-100' : 'scale-y-0'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="w-full text-left px-4 sm:px-5 py-4 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-xs pt-0.5 transition-colors ${
                            isActive ? 'text-brand font-semibold' : 'text-slate-600'
                          }`}
                        >
                          {project.code}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3
                              className={`text-sm sm:text-base font-semibold tracking-tight truncate transition-transform duration-300 ${
                                isActive
                                  ? 'text-white translate-x-1'
                                  : 'text-slate-300 group-hover:text-white'
                              }`}
                            >
                              {project.title}
                            </h3>
                            {project.visibility === 'Privado' && (
                              <FiLock className="w-3 h-3 text-slate-500 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5 truncate">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono text-[11px] text-slate-400 shrink-0 pt-0.5">
                        {project.category}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Live Interactive Inspector */}
          <Reveal className="lg:col-span-6 space-y-4" delay={140}>
            <div key={activeProject?.id} className="animate-reveal space-y-4">
              <ProjectInteractivePreview project={activeProject} />

              {activeProject && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <p className="text-xs text-slate-300 max-w-md leading-relaxed">
                    {activeProject.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDrawerProject(activeProject)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.07] hover:bg-brand text-xs font-semibold text-white transition-colors shrink-0"
                  >
                    <span>Abrir caso completo</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Tech Stack */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <TechStackSection onSelectProject={setDrawerProject} />
        </Reveal>
      </div>

      {/* Engineering Principles */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 space-y-6">
        <Reveal>
          <div>
            <p className="font-mono text-xs text-brand mb-1">Criterio</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Cómo abordo cada proyecto
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENGINEERING_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 70}>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-dark/60 hover:border-brand/40 hover:-translate-y-1 p-5 space-y-2.5 transition-all duration-300">
                <span className="font-mono text-xs text-brand font-semibold">
                  0{idx + 1}
                </span>
                <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Warm Closing CTA */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-dark/90 via-dark/80 to-brand/15 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                ¿Construimos algo con alma y precisión?
              </h2>
              <p className="text-sm text-slate-300">
                Disponible para sistemas web a medida, productos digitales o consultoría frontend.
              </p>
            </div>

            <Magnetic>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-semibold shadow-lg shadow-brand/25 transition-colors shrink-0"
              >
                <span>Iniciar conversación</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </section>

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
