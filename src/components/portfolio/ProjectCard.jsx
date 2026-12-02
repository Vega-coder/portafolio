import { useState } from 'react';
import { FiArrowUpRight, FiLock } from 'react-icons/fi';

const ProjectCard = ({ project, onInspect }) => {
  const [hovered, setHovered] = useState(false);
  const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);
  const theme = project.theme;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered ? theme.bg : undefined,
        color: hovered ? theme.ink : undefined,
      }}
      className="group flex flex-col justify-between rounded-2xl border border-ink/15 bg-paper-alt/55 p-6 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
      onClick={() => onInspect(project)}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px]">
          <span style={{ color: hovered ? theme.accent : undefined }} className="text-brand font-semibold">
            {project.code} · {project.category}
          </span>

          <span className="inline-flex items-center gap-1 opacity-70">
            {!isPublic && <FiLock className="w-3 h-3" />}
            {project.visibility}
          </span>
        </div>

        <h3 className="font-serif italic text-2xl sm:text-3xl leading-tight">
          {project.title}
        </h3>
        <p className="text-xs opacity-75 mt-1">{project.subtitle}</p>
        <p className="text-sm opacity-85 mt-3 leading-relaxed">{project.summary}</p>
      </div>

      <div className="mt-6 pt-4 border-t border-current/15">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full border border-current/20 font-mono text-[11px]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1 text-xs font-semibold">
            <span>Abrir caso & demo</span>
            <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>

          {isPublic && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-mono text-[11px] opacity-80 hover:opacity-100 underline"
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
