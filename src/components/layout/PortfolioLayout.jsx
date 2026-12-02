import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { FiArrowUpRight, FiCommand, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../../data/portfolioData';
import CursorFollower from '../motion/CursorFollower';
import ScrollProgressBar from '../motion/ScrollProgressBar';
import CommandPalette from '../portfolio/CommandPalette';
import ProjectDrawer from '../portfolio/ProjectDrawer';

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/contacto', label: 'Contacto' },
];

const getBogotaTime = () => {
  try {
    return new Intl.DateTimeFormat('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: PROFILE.timezone,
    }).format(new Date());
  } catch {
    return '';
  }
};

const PortfolioLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drawerProject, setDrawerProject] = useState(null);
  const [localTime, setLocalTime] = useState(getBogotaTime);

  useEffect(() => {
    const interval = setInterval(() => setLocalTime(getBogotaTime()), 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `editorial-link text-xs uppercase tracking-[0.12em] font-medium transition-colors ${
      isActive ? 'text-brand' : 'text-ink-muted hover:text-ink'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink relative">
      <ScrollProgressBar />
      <CursorFollower />

      {/* Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold tracking-tight text-ink hover:text-brand transition-colors"
            >
              {PROFILE.shortName}
            </Link>
            {localTime && (
              <span className="hidden sm:inline-block font-mono text-[11px] text-ink-muted">
                COL · {localTime}
              </span>
            )}
          </div>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-ink/15 hover:border-ink text-[11px] font-mono text-ink-muted hover:text-ink transition-colors"
              aria-label="Abrir índice rápido"
            >
              <FiCommand className="w-3 h-3" />
              <span className="hidden sm:inline">Ctrl K</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-brand transition-colors"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-1.5 rounded-full border border-ink/15 text-ink"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-ink/10 bg-paper px-5 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-brand' : 'text-ink-muted hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink/10 mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold text-ink">{PROFILE.name}</span>
            <span className="font-mono">@{PROFILE.handle}</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="font-mono hover:text-brand transition-colors"
            >
              ⌘K Índice
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link to="/contacto" className="hover:text-ink transition-colors">
              Contacto
            </Link>
          </div>
        </div>
      </footer>

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onSelectProject={setDrawerProject}
        />
      )}

      <ProjectDrawer
        project={drawerProject}
        projects={PROJECTS}
        onSelectProject={setDrawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </div>
  );
};

export default PortfolioLayout;
