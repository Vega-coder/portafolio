import { FiArrowUpRight, FiLock } from 'react-icons/fi';

const ProjectCard = ({ project, onInspect }) => {
  const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-dark/60 p-6 hover:border-white/20 transition-all duration-200">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px]">
          <span className="text-zinc-500">
            <span className="text-brand mr-1.5">{project.code}</span>
            {project.category}
          </span>

          <span className="inline-flex items-center gap-1 text-zinc-400">
            {!isPublic && <FiLock className="w-3 h-3 text-zinc-500" />}
            {project.visibility}
          </span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-white group-hover:text-brand transition-colors">
          {project.title}
        </h3>
        <p className="text-xs text-zinc-400 mt-1">{project.subtitle}</p>
        <p className="text-sm text-zinc-300 mt-3 leading-relaxed">{project.summary}</p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/[0.07]">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-darker border border-white/[0.07] font-mono text-[11px] text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1 text-xs font-medium text-white hover:text-brand transition-colors"
          >
            <span>Explorar demo & arquitectura</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {isPublic && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-zinc-400 hover:text-white transition-colors"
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
