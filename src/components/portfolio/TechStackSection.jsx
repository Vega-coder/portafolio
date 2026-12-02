import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS, TECH_STACK } from '../../data/portfolioData';

const TechStackSection = ({ onSelectProject }) => {
  const [selectedTech, setSelectedTech] = useState(null);

  const matchingProjects = selectedTech
    ? PROJECTS.filter((project) =>
        project.tech.some((t) =>
          t.toLowerCase().includes(selectedTech.toLowerCase().split(' ')[0])
        )
      )
    : [];

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-brand mb-1">Stack interactivo</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Tecnologías que uso en producción
          </h2>
        </div>
        <p className="text-xs text-slate-400">
          Haz clic en una tecnología para filtrar en qué proyectos vive.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TECH_STACK.map((category) => (
          <div
            key={category.group}
            className="rounded-2xl border border-white/[0.08] bg-dark/65 backdrop-blur-sm p-6 space-y-4 hover:border-white/20 transition-colors"
          >
            <div>
              <h3 className="text-sm font-semibold text-white">{category.group}</h3>
              <p className="text-xs text-slate-400 mt-1">{category.description}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {category.items.map((item) => {
                const isSelected = selectedTech === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() =>
                      setSelectedTech((prev) => (prev === item.name ? null : item.name))
                    }
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs border transition-all active:scale-95 ${
                      isSelected
                        ? 'border-brand bg-brand text-white font-semibold shadow-md shadow-brand/25'
                        : 'border-white/[0.08] bg-darker/80 text-slate-300 hover:border-brand/50 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selectedTech && (
        <div className="rounded-2xl border border-brand/30 bg-dark/85 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 animate-reveal">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-slate-300">
              Proyectos con <strong className="text-brand">{selectedTech}</strong>:
            </span>
            {matchingProjects.length > 0 ? (
              matchingProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject && onSelectProject(project)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/[0.07] hover:bg-brand text-white transition-colors"
                >
                  <span>{project.title}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ))
            ) : (
              <span className="text-slate-400">Aplicado en arquitectura transversal y tooling.</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelectedTech(null)}
            className="font-mono text-[11px] text-slate-400 hover:text-white"
          >
            Limpiar
          </button>
        </div>
      )}
    </section>
  );
};

export default TechStackSection;
