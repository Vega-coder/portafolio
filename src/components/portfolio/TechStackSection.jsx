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
          <p className="font-mono text-xs text-brand mb-1">Stack</p>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Tecnologías que uso en producción
          </h2>
        </div>
        <p className="text-xs text-zinc-500">
          Haz clic en una tecnología para ver en qué proyectos la he aplicado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.08]">
        {TECH_STACK.map((category) => (
          <div key={category.group} className="bg-darker p-6 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white">{category.group}</h3>
              <p className="text-xs text-zinc-500 mt-1">{category.description}</p>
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
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs border transition-colors ${
                      isSelected
                        ? 'border-brand bg-brand/15 text-white'
                        : 'border-white/[0.08] bg-dark text-zinc-300 hover:border-white/25 hover:text-white'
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
        <div className="rounded-xl border border-white/[0.08] bg-dark/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3 animate-reveal">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-zinc-400">
              Proyectos con <strong className="text-brand">{selectedTech}</strong>:
            </span>
            {matchingProjects.length > 0 ? (
              matchingProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject && onSelectProject(project)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 transition-colors"
                >
                  <span>{project.title}</span>
                  <FiArrowUpRight className="w-3 h-3 text-zinc-400" />
                </button>
              ))
            ) : (
              <span className="text-zinc-500">Aplicado en arquitectura transversal y tooling.</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelectedTech(null)}
            className="font-mono text-[11px] text-zinc-500 hover:text-zinc-200"
          >
            Limpiar
          </button>
        </div>
      )}
    </section>
  );
};

export default TechStackSection;
