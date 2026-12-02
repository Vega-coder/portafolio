import { FiArrowUpRight, FiLock } from 'react-icons/fi';

const ProjectCard = ({ project, onInspect }) => {
  const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-dark/70 backdrop-blur-sm p-6 hover:border-brand/50 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/25">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px]">
          <span className="text-slate-400">
            <span className="text-brand font-semibold mr-1.5">{project.code}</span>
            {project.category}
          </span>

          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] border ${
              isPublic
                ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
                : 'border-white/10 bg-white/[0.04] text-slate-400'
            }`}
          >
            {!isPublic && <FiLock className="w-3 h-3" />}
            {project.visibility}
          </span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-white group-hover:text-brand transition-colors">
          {project.title}
        </h3>
        <p className="text-xs text-slate-400 mt-1">{project.subtitle}</p>
        <p className="text-sm text-slate-300 mt-3 leading-relaxed">{project.summary}</p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/[0.08]">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md bg-darker/90 border border-white/[0.07] font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-brand transition-colors"
          >
            <span>Explorar demo & arquitectura</span>
            <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {isPublic && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-slate-400 hover:text-white transition-colors"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
