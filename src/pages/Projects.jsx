import { useMemo, useState } from 'react';
import { FiArrowUpRight, FiGrid, FiList, FiLock, FiSearch, FiX } from 'react-icons/fi';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioHelpers';
import Reveal from '../components/motion/Reveal';
import FloatingProjectPreview from '../components/portfolio/FloatingProjectPreview';
import ProjectCard from '../components/portfolio/ProjectCard';
import ProjectDrawer from '../components/portfolio/ProjectDrawer';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [drawerProject, setDrawerProject] = useState(null);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const activeTheme = viewMode === 'list' ? hoveredProject?.theme : null;

  return (
    <div
      style={{
        backgroundColor: activeTheme ? activeTheme.bg : undefined,
        color: activeTheme ? activeTheme.ink : undefined,
      }}
      className="min-h-[80vh] transition-colors duration-500 ease-out"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        <Reveal>
          <div className="space-y-3 max-w-2xl">
            <p
              style={{ color: activeTheme ? activeTheme.accent : undefined }}
              className="font-mono text-xs text-brand"
            >
              Archivo completo
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
              Proyectos & <span className="font-serif italic font-normal">casos</span>
            </h1>
            <p className="text-sm sm:text-base opacity-75 leading-relaxed">
              Sistemas administrativos, consolas interactivas y sitios web. Selecciona
              cualquier proyecto para probar su demo interactiva.
            </p>
          </div>
        </Reveal>

        {/* Filter & View Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-y border-current/15 py-4">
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
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    active
                      ? 'bg-brand border-brand text-white font-semibold'
                      : 'border-current/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <FiSearch className="w-3.5 h-3.5 opacity-50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por stack o nombre..."
                className="w-full pl-8 pr-8 py-2 rounded-full bg-transparent border border-current/20 text-xs placeholder:opacity-50 focus:outline-none focus:border-brand transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
                  aria-label="Limpiar búsqueda"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-full border border-current/20 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'list' ? 'bg-brand text-white' : 'opacity-60 hover:opacity-100'
                }`}
                aria-label="Vista lista"
              >
                <FiList className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'grid' ? 'bg-brand text-white' : 'opacity-60 hover:opacity-100'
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
          <div className="rounded-2xl border border-current/15 p-10 text-center space-y-3">
            <p className="text-sm font-medium">Sin resultados para ese filtro</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-full bg-brand text-white text-xs font-semibold"
            >
              Restablecer filtros
            </button>
          </div>
        ) : viewMode === 'list' ? (
          <div
            className="divide-y divide-current/15 border-b border-current/15"
            onMouseLeave={() => setHoveredProject(null)}
          >
            {filteredProjects.map((project) => {
              const isPublic = project.visibility === 'Público' && Boolean(project.githubUrl);
              const isHovered = hoveredProject?.id === project.id;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setHoveredProject(project)}
                  onClick={() => setDrawerProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setDrawerProject(project);
                    }
                  }}
                  className="group py-6 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-baseline gap-5 min-w-0">
                    <span
                      style={{ color: isHovered && activeTheme ? activeTheme.accent : undefined }}
                      className="font-mono text-xs opacity-60 group-hover:opacity-100"
                    >
                      {project.code}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <h2 className="font-serif italic text-2xl sm:text-4xl truncate transition-transform duration-300 group-hover:translate-x-2">
                          {project.title}
                        </h2>
                        {!isPublic && <FiLock className="w-3.5 h-3.5 opacity-50 shrink-0" />}
                      </div>
                      <p className="text-xs sm:text-sm opacity-70 truncate mt-0.5 transition-transform duration-300 group-hover:translate-x-2">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0">
                    <div className="hidden md:flex items-center gap-1.5">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full border border-current/20 font-mono text-[10px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="font-mono text-[11px] opacity-65">{project.year}</span>
                    <FiArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 60}>
                <ProjectCard project={project} onInspect={setDrawerProject} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {viewMode === 'list' && <FloatingProjectPreview project={hoveredProject} />}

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
