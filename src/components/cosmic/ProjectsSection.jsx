import { useMemo, useState } from 'react';
import { FiArrowUpRight, FiExternalLink, FiGithub, FiLock, FiPlay } from 'react-icons/fi';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/portfolioData';
import { filterProjects } from '../../utils/portfolioHelpers';
import Reveal from '../motion/Reveal';

const ProjectsSection = ({ onOpenProject }) => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => filterProjects(PROJECTS, selectedCategory, ''),
    [selectedCategory]
  );

  const visibleProjects = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-8 py-20 space-y-10 scroll-mt-20">
      <Reveal>
        <div className="text-center space-y-5">
          <h2 className="text-3xl sm:text-[40px] font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
            PROYECTOS ({PROJECTS.length})
          </h2>

          {/* Pill Category Filters */}
          <div className="flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="Filtrar proyectos">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAll(false);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]'
                      : 'border border-[#2A0E61] bg-[#0d0225]/50 text-slate-300 hover:border-purple-400/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* 3-Column Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project, idx) => {
          const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);
          return (
            <Reveal key={project.id} delay={idx * 60}>
              <article className="group h-full flex flex-col justify-between rounded-2xl border border-[#2A0E61] bg-[#0d0225]/45 backdrop-blur-sm overflow-hidden hover:border-purple-400/70 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/40">
                <div>
                  {/* Miniature UI Preview Header */}
                  <div
                    onClick={() => onOpenProject(project)}
                    className={`relative h-40 bg-gradient-to-br ${project.previewAccent} p-4 flex flex-col justify-between border-b border-[#2A0E61] cursor-pointer overflow-hidden`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-[#030014]/75 border border-white/10 font-mono text-[10px] text-slate-300">
                        {project.previewDomain}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#030014]/75 font-mono text-[10px] text-cyan-300">
                        {!isPublic && <FiLock className="w-2.5 h-2.5 text-purple-300" />}
                        {project.visibility}
                      </span>
                    </div>

                    {/* Stylized UI preview bars */}
                    <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#030014]/75 p-3 transform group-hover:scale-[1.02] transition-transform">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-purple-300">
                          {project.previewMetric}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      </div>
                      <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
                      <div className="h-1.5 w-1/2 rounded-full bg-purple-400/35" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <div className="h-px w-full bg-[#2A0E61] my-2.5" />
                      <h4 className="text-xs font-medium text-purple-300 leading-snug">
                        {project.subtitle}
                      </h4>
                    </div>

                    {/* Cyan-outlined tech pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full border border-cyan-500/35 bg-[#030014]/60 text-[11px] font-medium text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* ▸ Bullet highlights */}
                    <ul className="space-y-1.5 pt-1">
                      {project.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                        >
                          <span className="text-cyan-400 shrink-0">▸</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-5 pb-5 pt-2 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-purple-500/40 bg-purple-500/15 hover:bg-purple-500/30 text-xs font-semibold text-white transition-colors"
                  >
                    <FiPlay className="w-3 h-3 text-cyan-300" />
                    <span>Probar Demo</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-white transition-colors"
                      >
                        <FiExternalLink className="w-3.5 h-3.5" />
                        <span>Sitio</span>
                      </a>
                    )}

                    {isPublic ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-purple-300 hover:text-white transition-colors"
                      >
                        <FiGithub className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : !project.liveUrl ? (
                      <span className="font-mono text-[11px] text-slate-500">
                        Privado
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {filtered.length > 6 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-6 py-2.5 rounded-full border border-[#7042f861] bg-[#0d0225]/70 hover:border-cyan-400 text-xs font-semibold text-white transition-colors"
          >
            {showAll ? 'Mostrar menos' : `Ver más proyectos (${filtered.length})`}
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
