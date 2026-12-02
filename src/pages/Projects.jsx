import { useMemo, useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioHelpers';
import ProjectCard from '../components/portfolio/ProjectCard';
import ProjectDetailModal from '../components/portfolio/ProjectDetailModal';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-brand">
          Catálogo de Proyectos
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Proyectos desarrollados
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          Selección de sistemas administrativos, plataformas con IA, sitios corporativos y
          aplicaciones web construidas con foco en rendimiento y experiencia de usuario.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-dark/70 p-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categorías de proyectos">
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  active
                    ? 'bg-brand text-white shadow-md shadow-brand/25'
                    : 'bg-darker text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <FiSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre o tecnología..."
            className="w-full pl-10 pr-9 py-2 rounded-xl bg-darker border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              aria-label="Limpiar búsqueda"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results summary */}
      <p className="text-xs font-semibold text-slate-400">
        Mostrando <span className="text-white">{filteredProjects.length}</span> de{' '}
        <span className="text-white">{PROJECTS.length}</span> proyectos
      </p>

      {/* Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-dark/60 p-10 text-center space-y-3">
          <p className="text-base font-bold text-white">
            No se encontraron proyectos con ese filtro
          </p>
          <p className="text-sm text-slate-400">
            Prueba limpiando la búsqueda o seleccionando otra categoría.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Todos');
              setSearchQuery('');
            }}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-colors"
          >
            Restablecer filtros
          </button>
        </div>
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Projects;
