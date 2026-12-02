import { FiCpu, FiDatabase, FiTool } from 'react-icons/fi';
import { TECH_STACK } from '../../data/portfolioData';

const GROUP_ICONS = {
  'Frontend & UI': FiCpu,
  'Backend, Datos & Arquitectura': FiDatabase,
  'Calidad, Utilidades & Despliegue': FiTool,
};

const TechStackSection = () => {
  return (
    <section className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-brand">
          Stack Tecnológico
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Herramientas con las que construyo
        </h2>
        <p className="text-sm text-slate-400 mt-2 max-w-2xl">
          Misma base tecnológica probada en producción en proyectos como OCAPLUS: rápida en desarrollo,
          tipada cuando el dominio lo exige y fácil de mantener.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TECH_STACK.map((category) => {
          const Icon = GROUP_ICONS[category.group] || FiCpu;
          return (
            <div
              key={category.group}
              className="rounded-2xl border border-slate-800 bg-dark/80 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand/15 border border-brand/30 flex items-center justify-center text-brand mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{category.group}</h3>
                <p className="text-xs text-slate-400 mt-1 mb-4">{category.description}</p>
              </div>

              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-darker/90 border border-slate-800/80 text-xs"
                  >
                    <span className="font-semibold text-slate-200">{item.name}</span>
                    <span className="px-2 py-0.5 rounded-md bg-brand/10 text-brand font-bold text-[10px]">
                      {item.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TechStackSection;
