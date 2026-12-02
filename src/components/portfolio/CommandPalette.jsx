import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const CommandPalette = ({ onClose, onSelectProject }) => {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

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
      { id: 'nav-home', label: 'Ir a Inicio', hint: '/', icon: FiHome, run: () => navigate('/') },
      { id: 'nav-projects', label: 'Ir a Proyectos', hint: '/proyectos', icon: FiFolder, run: () => navigate('/proyectos') },
      { id: 'nav-about', label: 'Ir a Sobre mí', hint: '/sobre-mi', icon: FiUser, run: () => navigate('/sobre-mi') },
      { id: 'nav-contact', label: 'Ir a Contacto', hint: '/contacto', icon: FiMail, run: () => navigate('/contacto') },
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
            navigate('/contacto');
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
    [copiedEmail, navigate, onClose]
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
      aria-label="Paleta de comandos"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-dark shadow-2xl overflow-hidden animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <FiSearch className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar página, proyecto o tecnología..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 transition-colors"
            aria-label="Cerrar paleta"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto custom-scrollbar p-2 space-y-3">
          {filteredActions.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                Navegación y acciones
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
                      className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left text-sm text-zinc-300 hover:bg-white/[0.06] hover:text-white transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-zinc-400" />
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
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
                    className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left hover:bg-white/[0.06] transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-200 group-hover:text-white truncate">
                        <span className="font-mono text-xs text-zinc-500 mr-2">
                          {project.code}
                        </span>
                        {project.title}
                      </p>
                      <p className="text-xs text-zinc-500 truncate">{project.subtitle}</p>
                    </div>
                    <FiArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredActions.length === 0 && filteredProjects.length === 0 && (
            <p className="py-8 text-center text-xs text-zinc-500">
              Sin coincidencias para &ldquo;{query}&rdquo;
            </p>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-white/10 bg-darker/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <FiCommand className="w-3 h-3" />
            <span>Atajo rápido</span>
          </span>
          <span>ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
