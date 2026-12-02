import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { FiArrowUpRight, FiCommand, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../../data/portfolioData';
import InteractiveCanvas from '../motion/InteractiveCanvas';
import CursorFollower from '../motion/CursorFollower';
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
    `relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
      isActive
        ? 'text-white bg-white/[0.1] shadow-inner'
        : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-darker text-slate-100 relative">
      <InteractiveCanvas />
      <CursorFollower />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-darker/75 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white group"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-65" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand" />
            </span>
            <span className="group-hover:text-brand transition-colors">{PROFILE.shortName}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.07] bg-dark/70 px-1.5 py-1" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-dark/80 hover:border-brand/50 text-xs text-slate-300 hover:text-white transition-all"
              aria-label="Abrir paleta de comandos"
            >
              <FiCommand className="w-3.5 h-3.5 text-brand" />
              <span className="hidden sm:inline font-mono text-[11px]">Ctrl K</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/25 text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-full border border-white/10 text-slate-300 hover:text-white"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.08] bg-dark/95 backdrop-blur-xl px-5 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand/15 text-white border border-brand/30'
                      : 'text-slate-400 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1 relative z-10">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-white/[0.08] bg-dark/40 backdrop-blur-sm mt-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-slate-200 font-semibold">{PROFILE.name}</span>
            {localTime && (
              <span className="font-mono text-slate-500">
                {PROFILE.location} · {localTime}
              </span>
            )}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="font-mono hover:text-brand transition-colors"
            >
              ⌘K Explorador
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link to="/contacto" className="hover:text-white transition-colors">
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
