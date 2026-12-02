import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  FiCode,
  FiFolder,
  FiGithub,
  FiHome,
  FiMail,
  FiMenu,
  FiUser,
  FiX,
} from 'react-icons/fi';
import { PROFILE } from '../../data/portfolioData';

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', icon: FiHome, end: true },
  { to: '/proyectos', label: 'Proyectos', icon: FiFolder },
  { to: '/sobre-mi', label: 'Sobre mí', icon: FiUser },
  { to: '/contacto', label: 'Contacto', icon: FiMail },
];

const PortfolioLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
      isActive
        ? 'bg-brand text-white shadow-lg shadow-brand/20'
        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-darker text-slate-100">
      {/* Top navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-darker/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <span className="w-9 h-9 rounded-xl bg-dark border border-brand/40 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-colors">
              <FiCode className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight text-white">
                {PROFILE.shortName}
              </span>
              <span className="block text-[11px] font-medium text-slate-400">
                @{PROFILE.handle}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-700 bg-dark hover:border-brand/60 hover:text-brand text-xs font-bold text-slate-200 transition-colors"
            >
              <FiGithub className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl border border-slate-800 bg-dark text-slate-200 hover:border-brand/60 hover:text-brand transition-colors"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-dark px-4 py-3 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-dark/60 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="text-center sm:text-left">
            <p className="font-semibold text-slate-200">
              {PROFILE.name} · <span className="text-brand">@{PROFILE.handle}</span>
            </p>
            <p className="text-xs mt-1">
              Construido con React 19, Vite, Tailwind CSS y arquitectura inspirada en OCAPLUS.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-brand transition-colors"
            >
              <FiGithub className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <Link
              to="/contacto"
              className="inline-flex items-center gap-1.5 hover:text-brand transition-colors"
            >
              <FiMail className="w-4 h-4" />
              <span>Contacto</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioLayout;
