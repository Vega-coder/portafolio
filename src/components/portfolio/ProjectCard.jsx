import { FiArrowUpRight, FiGithub, FiLayers, FiLock } from 'react-icons/fi';

const ProjectCard = ({ project, onInspect }) => {
  const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-dark/80 p-6 hover:border-brand/60 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-black/20">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand/15 text-brand text-xs font-bold border border-brand/25">
            <FiLayers className="w-3.5 h-3.5" />
            {project.category}
          </span>

          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
              isPublic
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}
          >
            {!isPublic && <FiLock className="w-3 h-3" />}
            {project.visibility}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-brand transition-colors">
          {project.title}
        </h3>
        <p className="text-xs font-medium text-slate-400 mt-0.5">{project.subtitle}</p>
        <p className="text-sm text-slate-300 mt-3 leading-relaxed">{project.summary}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-800/80">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md bg-darker border border-slate-800 text-[11px] font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:text-brand-hover transition-colors"
          >
            <span>Ver arquitectura</span>
            <FiArrowUpRight className="w-4 h-4" />
          </button>

          {isPublic ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              <FiGithub className="w-3.5 h-3.5" />
              <span>Repositorio</span>
            </a>
          ) : (
            <span className="text-[11px] font-medium text-slate-500">
              Caso de estudio privado
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
