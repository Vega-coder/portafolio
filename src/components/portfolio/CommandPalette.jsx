import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FiArrowRight,
  FiCheck,
  FiCommand,
  FiCopy,
  FiFolder,
  FiGithub,
  FiHome,
  FiMail,
  FiSearch,
  FiUser,
  FiX,
} from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../../data/portfolioData';

const CommandPalette = ({ onClose, onSelectProject, onNavigateSection }) => {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const actions = useMemo(
    () => [
      { id: 'sec-home', label: 'Inicio', hint: '#home', icon: FiHome, run: () => onNavigateSection?.('home') },
      { id: 'sec-about', label: 'Sobre mí', hint: '#about-me', icon: FiUser, run: () => onNavigateSection?.('about-me') },
      { id: 'sec-projects', label: 'Proyectos', hint: '#projects', icon: FiFolder, run: () => onNavigateSection?.('projects') },
      { id: 'sec-contact', label: 'Contacto', hint: '#contact', icon: FiMail, run: () => onNavigateSection?.('contact') },
      {
        id: 'copy-email',
        label: copiedEmail ? 'Correo copiado al portapapeles' : `Copiar correo (${PROFILE.email})`,
        hint: 'Acción',
        icon: copiedEmail ? FiCheck : FiCopy,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            onNavigateSection?.('contact');
            onClose();
          }
        },
      },
      {
        id: 'open-github',
        label: 'Abrir GitHub (@Vega-coder)',
        hint: 'Externo ↗',
        icon: FiGithub,
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
    ],
    [copiedEmail, onNavigateSection, onClose]
  );

  const normalized = query.trim().toLowerCase();

  const filteredActions = useMemo(
    () =>
      actions.filter(
        (item) =>
          !normalized ||
          item.label.toLowerCase().includes(normalized) ||
          item.hint.toLowerCase().includes(normalized)
      ),
    [actions, normalized]
  );

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        (project) =>
          !normalized ||
          project.title.toLowerCase().includes(normalized) ||
          project.subtitle.toLowerCase().includes(normalized) ||
          project.tech.some((t) => t.toLowerCase().includes(normalized))
      ),
    [normalized]
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Buscador rápido"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#2A0E61] bg-[#0d0225] shadow-[0_0_50px_rgba(112,66,248,0.25)] overflow-hidden animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#2A0E61]">
          <FiSearch className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar sección, proyecto o tecnología..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white transition-colors"
            aria-label="Cerrar buscador"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto custom-scrollbar p-2 space-y-3">
          {filteredActions.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-purple-300/70">
                Navegación rápida
              </p>
              <div className="space-y-0.5">
                {filteredActions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.run();
                        if (!item.keepOpen) onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left text-sm text-slate-200 hover:bg-purple-500/15 hover:text-white transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-cyan-400" />
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-purple-300/70">
                Proyectos ({filteredProjects.length})
              </p>
              <div className="space-y-0.5">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      onSelectProject(project);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left hover:bg-purple-500/15 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        <span className="font-mono text-xs text-cyan-400 mr-2">
                          {project.code}
                        </span>
                        {project.title}
                      </p>
                      <p className="text-xs text-slate-400 truncate">{project.subtitle}</p>
                    </div>
                    <FiArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredActions.length === 0 && filteredProjects.length === 0 && (
            <p className="py-8 text-center text-xs text-slate-500">
              Sin coincidencias para &ldquo;{query}&rdquo;
            </p>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[#2A0E61] bg-[#030014]/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <FiCommand className="w-3 h-3 text-purple-400" />
            <span>Navegación espacial</span>
          </span>
          <span>ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
