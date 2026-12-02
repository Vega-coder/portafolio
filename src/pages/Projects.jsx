import { useMemo, useState } from 'react';
import { FiArrowUpRight, FiGrid, FiList, FiLock, FiSearch, FiX } from 'react-icons/fi';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioHelpers';
import Reveal from '../components/motion/Reveal';
import ProjectCard from '../components/portfolio/ProjectCard';
import ProjectDrawer from '../components/portfolio/ProjectDrawer';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [drawerProject, setDrawerProject] = useState(null);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <Reveal>
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs text-brand">Archivo</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Proyectos
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Sistemas administrativos en producción, prototipos interactivos y sitios web.
            Abre cualquiera para probar su simulación y explorar su arquitectura.
          </p>
        </div>
      </Reveal>

      {/* Filter & View Controls */}
      <Reveal delay={60}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-dark/65 backdrop-blur-sm p-3.5">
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
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    active
                      ? 'bg-brand text-white font-semibold shadow-md shadow-brand/25'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <FiSearch className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar por stack o nombre..."
                className="w-full pl-8 pr-8 py-2 rounded-xl bg-darker/90 border border-white/10 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="Limpiar búsqueda"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-xl border border-white/10 bg-darker p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white/[0.12] text-white' : 'text-slate-500 hover:text-slate-200'
                }`}
                aria-label="Vista cuadrícula"
              >
                <FiGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white/[0.12] text-white' : 'text-slate-500 hover:text-slate-200'
                }`}
                aria-label="Vista lista"
              >
                <FiList className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Results */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-dark/55 p-10 text-center space-y-3">
          <p className="text-sm font-medium text-white">Sin resultados para ese filtro</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Todos');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-brand text-white text-xs font-semibold"
          >
            Restablecer filtros
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-dark/55 backdrop-blur-sm overflow-hidden">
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
                className="group py-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span className="font-mono text-xs text-slate-500 group-hover:text-brand transition-colors">
                    {project.code}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-semibold text-slate-100 group-hover:text-white truncate">
                        {project.title}
                      </h2>
                      {!isPublic && <FiLock className="w-3 h-3 text-slate-500 shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-400 truncate">{project.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0">
                  <div className="hidden md:flex items-center gap-1.5">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-darker border border-white/[0.07] font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono text-[11px] text-slate-500">{project.year}</span>
                  <FiArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 60}>
              <ProjectCard project={project} onInspect={setDrawerProject} />
            </Reveal>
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
