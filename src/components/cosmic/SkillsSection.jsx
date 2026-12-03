import { useMemo, useState } from 'react';
import {
  SiCss,
  SiDotnet,
  SiEslint,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
} from 'react-icons/si';
import { FiArrowUpRight } from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../../data/portfolioData';
import Reveal from '../motion/Reveal';

const HEX_ROWS = [
  [
    { name: 'React 19', Icon: SiReact, color: 'text-cyan-400' },
    { name: 'TypeScript', Icon: SiTypescript, color: 'text-sky-400' },
    { name: 'JavaScript', Icon: SiJavascript, color: 'text-amber-300' },
    { name: 'Tailwind CSS', Icon: SiTailwindcss, color: 'text-cyan-300' },
    { name: 'Vite', Icon: SiVite, color: 'text-purple-400' },
    { name: 'HTML5', Icon: SiHtml5, color: 'text-orange-400' },
    { name: 'CSS3', Icon: SiCss, color: 'text-blue-400' },
  ],
  [
    { name: 'Supabase', Icon: SiSupabase, color: 'text-emerald-400' },
    { name: 'PostgreSQL', Icon: SiPostgresql, color: 'text-sky-300' },
    { name: 'Vitest', Icon: SiVitest, color: 'text-lime-400' },
    { name: 'ESLint', Icon: SiEslint, color: 'text-indigo-400' },
    { name: 'Git', Icon: SiGit, color: 'text-orange-500' },
    { name: 'GitHub', Icon: SiGithub, color: 'text-slate-100' },
    { name: 'Vercel', Icon: SiVercel, color: 'text-white' },
    { name: 'C# / .NET', Icon: SiDotnet, color: 'text-purple-300' },
  ],
];

const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const SkillsSection = ({ onOpenProject }) => {
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Deterministic purple-shaded contribution matrix (24 cols x 7 rows)
  const heatmapCells = useMemo(() => {
    const levels = [
      'bg-[#13082e]',
      'bg-[#2e1065]',
      'bg-[#5b21b6]',
      'bg-[#7c3aed]',
      'bg-[#22d3ee]',
    ];
    return Array.from({ length: 24 * 7 }, (_, i) => {
      const score = ((i * 17 + (i % 5) * 7) % 11);
      if (score < 4) return levels[0];
      if (score < 6) return levels[1];
      if (score < 8) return levels[2];
      if (score < 10) return levels[3];
      return levels[4];
    });
  }, []);

  const relatedProjects = selectedSkill
    ? PROJECTS.filter((p) =>
        p.tech.some((t) =>
          t.toLowerCase().includes(selectedSkill.toLowerCase().split(' ')[0])
        )
      )
    : [];

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-8 py-20 space-y-12 scroll-mt-20">
      <Reveal>
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-[40px] font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
            HABILIDADES
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Haz clic en cualquier hexágono para ver los proyectos donde aplico esa tecnología.
          </p>
        </div>
      </Reveal>

      {/* Staggered Hexagonal Grid */}
      <Reveal delay={60}>
        <div className="flex flex-col items-center gap-3 sm:gap-4">
          {HEX_ROWS.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className="flex flex-wrap justify-center gap-3 sm:gap-4"
            >
              {row.map((skill) => {
                const Icon = skill.Icon;
                const active = selectedSkill === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() =>
                      setSelectedSkill((prev) => (prev === skill.name ? null : skill.name))
                    }
                    title={skill.name}
                    className="group relative flex flex-col items-center focus:outline-none"
                  >
                    <div
                      className={`hex-badge w-20 h-[88px] sm:w-24 sm:h-[104px] p-[1.5px] transition-transform duration-300 group-hover:scale-110 ${
                        active
                          ? 'bg-gradient-to-br from-purple-400 to-cyan-400 scale-110'
                          : 'bg-[#2A0E61] group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-cyan-400'
                      }`}
                    >
                      <div className="hex-badge w-full h-full bg-[#0d0225] flex flex-col items-center justify-center gap-1.5 px-2">
                        <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${skill.color}`} />
                        <span className="font-mono text-[9px] sm:text-[10px] text-slate-300 truncate max-w-[68px]">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </Reveal>

      {/* Interactive matching projects strip */}
      {selectedSkill && (
        <div className="max-w-3xl mx-auto rounded-2xl border border-[#7042f861] bg-[#0d0225]/80 p-4 flex flex-wrap items-center justify-between gap-3 animate-reveal">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-slate-300">
              Proyectos con <strong className="text-cyan-400">{selectedSkill}</strong>:
            </span>
            {relatedProjects.length > 0 ? (
              relatedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-cyan-500/35 bg-[#030014] text-cyan-200 hover:text-white transition-colors"
                >
                  <span>{project.title}</span>
                  <FiArrowUpRight className="w-3 h-3" />
                </button>
              ))
            ) : (
              <span className="text-slate-400">Aplicado en arquitectura, calidad y despliegue.</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSelectedSkill(null)}
            className="font-mono text-[11px] text-slate-400 hover:text-white"
          >
            Limpiar
          </button>
        </div>
      )}

      {/* Purple-Themed GitHub Activity Card */}
      <Reveal delay={100}>
        <div className="rounded-2xl border border-[#2A0E61] bg-[#0d0225]/45 backdrop-blur-sm p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-white">
                Actividad en GitHub · <span className="text-cyan-400">@{PROFILE.handle}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                25+ repositorios entre plataformas SaaS .NET, sistemas POS, IA urbana, e-commerce y apps móviles.
              </p>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-white transition-colors"
            >
              <span>Ver perfil</span>
              <FiArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="overflow-x-auto custom-scrollbar pb-1">
            <div className="min-w-[600px] space-y-2">
              <div className="grid grid-cols-12 text-[10px] font-mono text-slate-500 px-1">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
              <div className="grid grid-flow-col grid-rows-7 gap-1.5">
                {heatmapCells.map((cellClass, idx) => (
                  <span
                    key={idx}
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[3px] ${cellClass} border border-white/[0.04]`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default SkillsSection;
