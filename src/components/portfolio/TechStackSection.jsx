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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-ink/10 pb-4">
        <div>
          <p className="font-mono text-xs text-brand mb-1">Herramientas</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
            Stack en <span className="font-serif italic font-normal">producción</span>
          </h2>
        </div>
        <p className="text-xs text-ink-muted">
          Toca cualquier tecnología para filtrar proyectos reales.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TECH_STACK.map((category) => (
          <div
            key={category.group}
            className="rounded-2xl border border-ink/12 bg-paper-alt/55 p-6 space-y-4"
          >
            <div>
              <h3 className="text-sm font-semibold text-ink">{category.group}</h3>
              <p className="text-xs text-ink-muted mt-1">{category.description}</p>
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
                    className={`px-3 py-1 rounded-full font-mono text-xs border transition-all active:scale-95 ${
                      isSelected
                        ? 'border-ink bg-ink text-paper font-medium'
                        : 'border-ink/15 bg-paper text-ink hover:border-brand hover:text-brand'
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
        <div className="rounded-2xl border border-ink/15 bg-paper-alt px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 animate-reveal">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-ink-muted">
              Proyectos con <strong className="text-brand">{selectedTech}</strong>:
            </span>
            {matchingProjects.length > 0 ? (
              matchingProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject && onSelectProject(project)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-ink text-paper hover:bg-brand text-xs transition-colors"
                >
                  <span>{project.title}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ))
            ) : (
              <span className="text-ink-muted">Aplicado de forma transversal en arquitectura.</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelectedTech(null)}
            className="font-mono text-[11px] text-ink-muted hover:text-ink"
          >
            Limpiar
          </button>
        </div>
      )}
    </section>
  );
};

export default TechStackSection;
