import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { FiArrowUpRight, FiCommand, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../../data/portfolioData';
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
    `px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${
      isActive
        ? 'text-white bg-white/[0.08]'
        : 'text-zinc-400 hover:text-zinc-100'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-darker text-zinc-100 relative">
      {/* Subtle minimalist dot background at top */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-grid-minimal [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-darker/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-zinc-100 hover:text-white"
          >
            <span className="w-2 h-2 rounded-full bg-brand" />
            <span>{PROFILE.shortName}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-white/10 bg-dark/80 hover:border-white/20 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
              aria-label="Abrir paleta de comandos"
            >
              <FiCommand className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-mono text-[11px]">Ctrl K</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-1.5 rounded-lg border border-white/10 text-zinc-300 hover:text-white"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.07] bg-dark px-5 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-zinc-400 hover:text-white'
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

      <footer className="relative z-10 border-t border-white/[0.07] mt-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-zinc-300 font-medium">{PROFILE.name}</span>
            {localTime && (
              <span className="font-mono">
                {PROFILE.location} · {localTime}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="font-mono hover:text-zinc-200 transition-colors"
            >
              ⌘K Menú rápido
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-zinc-200 transition-colors"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link to="/contacto" className="hover:text-zinc-200 transition-colors">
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
