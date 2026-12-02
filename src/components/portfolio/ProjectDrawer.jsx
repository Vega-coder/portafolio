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
      className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      <div
        className="w-full max-w-xl h-full overflow-y-auto custom-scrollbar border-l border-ink/15 bg-paper text-ink p-6 sm:p-8 flex flex-col justify-between gap-8 animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
              <span className="text-brand font-semibold">{project.code}</span>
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
                    className="p-2 rounded-full border border-ink/15 text-ink hover:border-ink disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    aria-label="Proyecto anterior"
                  >
                    <FiArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={!hasNext}
                    onClick={() => hasNext && onSelectProject(projects[currentIndex + 1])}
                    className="p-2 rounded-full border border-ink/15 text-ink hover:border-ink disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    aria-label="Siguiente proyecto"
                  >
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full border border-ink/15 text-ink hover:bg-ink hover:text-paper transition-colors"
                aria-label="Cerrar panel"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div>
            <h2 id="drawer-project-title" className="font-serif italic text-3xl sm:text-4xl text-ink leading-tight">
              {project.title}
            </h2>
            <p className="text-sm text-ink-muted mt-1">{project.subtitle}</p>
          </div>

          <ProjectInteractivePreview project={project} />

          <div className="space-y-4 text-sm">
            <div className="space-y-1">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Contexto
              </h3>
              <p className="text-ink leading-relaxed">{project.problem}</p>
            </div>

            <div className="space-y-1">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Solución
              </h3>
              <p className="text-ink leading-relaxed">{project.solution}</p>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Implementación
              </h3>
              <ul className="space-y-1.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-ink">
                    <FiCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Tecnologías
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full border border-ink/15 bg-paper-alt font-mono text-[11px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-ink/10 flex items-center justify-between gap-3">
          {isPublic ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-paper hover:bg-brand text-xs font-semibold transition-colors"
            >
              <span>Ver repositorio en GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs text-ink-muted">
              <FiLock className="w-3.5 h-3.5 text-brand" />
              <span>Proyecto privado en producción</span>
            </span>
          )}

          <span className="hidden sm:inline font-mono text-[11px] text-ink-muted">
            ← → navegar · ESC cerrar
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectDrawer;
