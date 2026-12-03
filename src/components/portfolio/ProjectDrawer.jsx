import { useEffect } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiLock,
  FiX,
} from 'react-icons/fi';
import ProjectInteractivePreview from './ProjectInteractivePreview';

const ProjectDrawer = ({ project, projects = [], onSelectProject, onClose }) => {
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < projects.length - 1;

  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasPrev && onSelectProject) {
        onSelectProject(projects[currentIndex - 1]);
      }
      if (event.key === 'ArrowRight' && hasNext && onSelectProject) {
        onSelectProject(projects[currentIndex + 1]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, projects, currentIndex, hasPrev, hasNext, onSelectProject, onClose]);

  if (!project) return null;

  const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      <div
        className="w-full max-w-xl h-full overflow-y-auto custom-scrollbar border-l border-[#2A0E61] bg-[#030014] text-slate-100 p-6 sm:p-8 flex flex-col justify-between gap-8 animate-reveal shadow-[-15px_0_50px_rgba(112,66,248,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#2A0E61] pb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <span className="text-cyan-400 font-semibold">{project.code}</span>
              <span>/</span>
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {onSelectProject && projects.length > 1 && (
                <>
                  <button
                    type="button"
                    disabled={!hasPrev}
                    onClick={() => hasPrev && onSelectProject(projects[currentIndex - 1])}
                    className="p-2 rounded-full border border-[#2A0E61] text-slate-300 hover:border-cyan-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    aria-label="Proyecto anterior"
                  >
                    <FiArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={!hasNext}
                    onClick={() => hasNext && onSelectProject(projects[currentIndex + 1])}
                    className="p-2 rounded-full border border-[#2A0E61] text-slate-300 hover:border-cyan-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    aria-label="Siguiente proyecto"
                  >
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full border border-[#2A0E61] text-slate-300 hover:border-purple-400 hover:text-white transition-colors"
                aria-label="Cerrar panel"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div>
            <h2
              id="drawer-project-title"
              className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
            >
              {project.title}
            </h2>
            <p className="text-sm text-purple-300 mt-1">{project.subtitle}</p>
          </div>

          <ProjectInteractivePreview project={project} />

          <div className="space-y-4 text-sm">
            <div className="rounded-xl border border-[#2A0E61] bg-[#0d0225]/50 p-4 space-y-1">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                Problema
              </h3>
              <p className="text-slate-300 leading-relaxed">{project.problem}</p>
            </div>

            <div className="rounded-xl border border-[#2A0E61] bg-[#0d0225]/50 p-4 space-y-1">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-purple-400">
                Arquitectura
              </h3>
              <p className="text-slate-300 leading-relaxed">{project.solution}</p>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Implementación
              </h3>
              <ul className="space-y-1.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-200">
                    <FiCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full border border-cyan-500/35 bg-[#0d0225] font-mono text-[11px] text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#2A0E61] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Visitar sitio en vivo</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            {isPublic ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#2A0E61] bg-[#0d0225] hover:border-cyan-400 text-white text-xs font-semibold transition-colors"
              >
                <span>Ver repositorio en GitHub</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                <FiLock className="w-3.5 h-3.5 text-purple-400" />
                <span>Repositorio privado</span>
              </span>
            )}
          </div>

          <span className="hidden sm:inline font-mono text-[11px] text-slate-500">
            ← → navegar · ESC cerrar
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectDrawer;
