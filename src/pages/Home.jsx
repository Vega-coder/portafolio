import { useState } from 'react';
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
import ProjectDrawer from '../components/portfolio/ProjectDrawer';
import ProjectInteractivePreview from '../components/portfolio/ProjectInteractivePreview';
import TechStackSection from '../components/portfolio/TechStackSection';

const Home = () => {
  const featuredProjects = getFeaturedProjects(PROJECTS);
  const [activeProject, setActiveProject] = useState(featuredProjects[0] || PROJECTS[0]);
  const [drawerProject, setDrawerProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-14 sm:py-20 space-y-24">
      {/* Minimalist Hero */}
      <section className="space-y-8 max-w-3xl">
        <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-brand" />
          <span>{PROFILE.role}</span>
          <span className="text-zinc-600">/</span>
          <span>{PROFILE.location}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
          {PROFILE.headline}
        </h1>

        <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
          Soy <span className="text-zinc-200 font-medium">{PROFILE.name}</span>. {PROFILE.bio}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/proyectos"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
          >
            <span>Explorar proyectos</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 bg-dark hover:border-white/25 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
          >
            {copiedEmail ? (
              <>
                <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Correo copiado</span>
              </>
            ) : (
              <>
                <FiCopy className="w-3.5 h-3.5 text-zinc-400" />
                <span>{PROFILE.email}</span>
              </>
            )}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3 py-2.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <span>GitHub</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Interactive Split Project Index + Live Preview */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="font-mono text-xs text-brand mb-1">Índice interactivo</p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              Trabajo seleccionado
            </h2>
          </div>

          <Link
            to="/proyectos"
            className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-white transition-colors"
          >
            <span>Todos ({PROJECTS.length})</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive List */}
          <div className="lg:col-span-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {featuredProjects.map((project) => {
              const isActive = activeProject?.id === project.id;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveProject(project)}
                  className={`group transition-colors ${
                    isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="w-full text-left px-3 py-4 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs pt-0.5 transition-colors ${
                          isActive ? 'text-brand' : 'text-zinc-600'
                        }`}
                      >
                        {project.code}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3
                            className={`text-sm font-semibold tracking-tight truncate transition-colors ${
                              isActive ? 'text-white' : 'text-zinc-300 group-hover:text-white'
                            }`}
                          >
                            {project.title}
                          </h3>
                          {project.visibility === 'Privado' && (
                            <FiLock className="w-3 h-3 text-zinc-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-zinc-500 mt-0.5 truncate">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] text-zinc-500 shrink-0 pt-0.5">
                      {project.category}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Live Interactive Inspector */}
          <div className="lg:col-span-6 space-y-4">
            <ProjectInteractivePreview project={activeProject} />

            {activeProject && (
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <p className="text-xs text-zinc-400 max-w-md leading-relaxed">
                  {activeProject.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerProject(activeProject)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-brand transition-colors shrink-0"
                >
                  <span>Abrir caso completo</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Tech Stack */}
      <TechStackSection onSelectProject={setDrawerProject} />

      {/* Minimalist Engineering Principles */}
      <section className="space-y-6">
        <div>
          <p className="font-mono text-xs text-brand mb-1">Criterio</p>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Cómo abordo cada proyecto
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/[0.08] pt-6">
          {ENGINEERING_PILLARS.map((pillar, idx) => (
            <div key={pillar.title} className="space-y-2">
              <span className="font-mono text-[11px] text-zinc-600">0{idx + 1}</span>
              <h3 className="text-sm font-semibold text-zinc-100">{pillar.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subtle Bottom CTA */}
      <section className="border-t border-white/[0.08] pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
            ¿Construimos algo juntos?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Disponible para desarrollo de producto, sistemas web a medida o consultoría frontend.
          </p>
        </div>

        <Link
          to="/contacto"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors shrink-0"
        >
          <span>Iniciar conversación</span>
          <FiArrowRight className="w-3.5 h-3.5" />
        </Link>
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
