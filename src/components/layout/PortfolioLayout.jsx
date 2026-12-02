import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FiCommand, FiGithub, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../../data/portfolioData';
import StarfieldCanvas from '../cosmic/StarfieldCanvas';
import ContactMascotFab from '../cosmic/ContactMascotFab';
import CommandPalette from '../portfolio/CommandPalette';
import ProjectDrawer from '../portfolio/ProjectDrawer';

const SECTION_LINKS = [
  { id: 'about-me', label: 'Sobre mí' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'contact', label: 'Contacto' },
];

const PortfolioLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drawerProject, setDrawerProject] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll spy for floating navbar pill
  useEffect(() => {
    const ids = ['home', 'about-me', 'projects', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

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

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#030014] text-slate-100 relative">
      <StarfieldCanvas />

      {/* Top Cosmic Event-Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[280px] bg-gradient-to-b from-purple-600/25 via-indigo-700/10 to-transparent blur-3xl z-0"
      />

      {/* Fixed Cosmic Navbar */}
      <header className="fixed top-0 inset-x-0 z-40 h-16 px-4 sm:px-8 flex items-center justify-between bg-[#030014]/65 backdrop-blur-md border-b border-white/[0.04]">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-100 hover:text-cyan-300 transition-colors"
        >
          {PROFILE.shortName}
        </button>

        {/* Center floating glassmorphic pill */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#7042f861] bg-[#030014]/75 backdrop-blur-md shadow-[0_0_20px_rgba(112,66,248,0.18)]"
        >
          {SECTION_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white border border-purple-400/35'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right icon links */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[#7042f861] bg-[#0d0225]/70 text-[11px] font-mono text-slate-300 hover:text-cyan-300 transition-colors"
            aria-label="Abrir buscador rápido"
          >
            <FiCommand className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">Ctrl K</span>
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full border border-white/10 bg-[#0d0225]/60 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
          >
            <FiGithub className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            aria-label="Contacto"
            className="hidden sm:inline-flex p-2 rounded-full border border-white/10 bg-[#0d0225]/60 text-slate-200 hover:border-purple-400/50 hover:text-purple-300 transition-colors"
          >
            <FiMail className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-[#7042f861] bg-[#0d0225]/70 text-slate-200"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 inset-x-0 z-30 md:hidden border-b border-[#2A0E61] bg-[#030014]/95 backdrop-blur-xl px-5 py-4 space-y-2">
          {SECTION_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-purple-500/25 to-cyan-500/25 text-white border border-purple-400/30'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <main className="flex-1 relative z-10 pt-16">
        <Outlet context={{ onOpenProject: setDrawerProject, scrollToSection }} />
      </main>

      <ContactMascotFab
        showHint={activeSection === 'contact'}
        onNavigateContact={() => scrollToSection('contact')}
      />

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onSelectProject={setDrawerProject}
          onNavigateSection={scrollToSection}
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
