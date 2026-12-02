import { useEffect } from 'react';
import { FiCheckCircle, FiGithub, FiLock, FiX } from 'react-icons/fi';

const ProjectDetailModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-2xl border border-slate-700 bg-dark p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-lg bg-brand/15 text-brand text-xs font-bold border border-brand/30">
                {project.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold">
                {project.year}
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold">
                {project.visibility}
              </span>
            </div>
            <h2 id="project-modal-title" className="text-2xl font-extrabold text-white">
              {project.title}
            </h2>
            <p className="text-sm text-slate-400 mt-1">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-darker border border-slate-700 text-slate-300 hover:text-white hover:border-brand transition-colors"
            aria-label="Cerrar detalle del proyecto"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-sm">
          <div className="rounded-xl bg-darker/90 border border-slate-800 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand mb-1.5">
              Reto técnico
            </h3>
            <p className="text-slate-300 leading-relaxed">{project.problem}</p>
          </div>

          <div className="rounded-xl bg-darker/90 border border-slate-800 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand mb-1.5">
              Solución implementada
            </h3>
            <p className="text-slate-300 leading-relaxed">{project.solution}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Capacidades clave
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-slate-200">
                  <FiCheckCircle className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Tecnologías utilizadas
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-darker border border-slate-700 text-xs font-semibold text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
          {isPublic ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-bold transition-colors"
            >
              <FiGithub className="w-4 h-4" />
              <span>Ver código en GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold">
              <FiLock className="w-4 h-4 text-brand" />
              <span>Repositorio privado de cliente / empresa</span>
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-700 bg-darker hover:bg-slate-800 text-slate-200 text-sm font-semibold transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
