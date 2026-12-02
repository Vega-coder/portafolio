import { useMemo, useState } from 'react';
import { FiArrowUpRight, FiGrid, FiList, FiLock, FiSearch, FiX } from 'react-icons/fi';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioHelpers';
import ProjectCard from '../components/portfolio/ProjectCard';
import ProjectDrawer from '../components/portfolio/ProjectDrawer';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [drawerProject, setDrawerProject] = useState(null);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="font-mono text-xs text-brand">Archivo</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Proyectos
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Sistemas administrativos en producción, prototipos interactivos y sitios web.
          Haz clic en cualquiera para probar su simulación y revisar su arquitectura.
        </p>
      </div>

      {/* Filter & View Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-y border-white/[0.08] py-3.5">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Categorías de proyectos">
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <FiSearch className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar por stack o nombre..."
              className="w-full pl-8 pr-8 py-1.5 rounded-lg bg-dark border border-white/10 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/30 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                aria-label="Limpiar búsqueda"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="inline-flex rounded-lg border border-white/10 bg-dark p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-white/[0.1] text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              aria-label="Vista lista"
            >
              <FiList className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-white/[0.1] text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              aria-label="Vista cuadrícula"
            >
              <FiGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-dark/50 p-10 text-center space-y-3">
          <p className="text-sm font-medium text-white">Sin resultados para ese filtro</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Todos');
              setSearchQuery('');
            }}
            className="px-3.5 py-1.5 rounded-lg bg-white text-zinc-950 text-xs font-semibold"
          >
            Restablecer filtros
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="divide-y divide-white/[0.07] border-b border-white/[0.07]">
          {filteredProjects.map((project) => {
            const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);
            return (
              <div
                key={project.id}
                onClick={() => setDrawerProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDrawerProject(project);
                  }
                }}
                className="group py-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span className="font-mono text-xs text-zinc-600 group-hover:text-brand transition-colors">
                    {project.code}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-semibold text-zinc-100 group-hover:text-white truncate">
                        {project.title}
                      </h2>
                      {!isPublic && <FiLock className="w-3 h-3 text-zinc-500 shrink-0" />}
                    </div>
                    <p className="text-xs text-zinc-500 truncate">{project.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0">
                  <div className="hidden md:flex items-center gap-1.5">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-dark border border-white/[0.07] font-mono text-[10px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono text-[11px] text-zinc-500">{project.year}</span>
                  <FiArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-brand transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setDrawerProject}
            />
          ))}
        </div>
      )}

      <ProjectDrawer
        project={drawerProject}
        projects={filteredProjects}
        onSelectProject={setDrawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </div>
  );
};

export default Projects;
