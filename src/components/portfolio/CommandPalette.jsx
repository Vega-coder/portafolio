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
      { id: 'nav-home', label: 'Inicio', hint: '/', icon: FiHome, run: () => navigate('/') },
      { id: 'nav-projects', label: 'Proyectos', hint: '/proyectos', icon: FiFolder, run: () => navigate('/proyectos') },
      { id: 'nav-about', label: 'Sobre mí', hint: '/sobre-mi', icon: FiUser, run: () => navigate('/sobre-mi') },
      { id: 'nav-contact', label: 'Contacto', hint: '/contacto', icon: FiMail, run: () => navigate('/contacto') },
      {
        id: 'copy-email',
        label: copiedEmail ? 'Correo copiado' : `Copiar correo (${PROFILE.email})`,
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
        label: 'GitHub (@Vega-coder)',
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-ink/40 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Índice rápido"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-ink/15 bg-paper shadow-2xl overflow-hidden animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-ink/10">
          <FiSearch className="w-4 h-4 text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar página, proyecto o tecnología..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-ink-muted hover:text-ink transition-colors"
            aria-label="Cerrar índice"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto custom-scrollbar p-2 space-y-3">
          {filteredActions.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                Secciones y acciones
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
                      className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left text-sm text-ink hover:bg-paper-alt transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-ink-muted" />
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-ink-muted">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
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
                    className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left hover:bg-paper-alt transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink truncate">
                        <span className="font-mono text-xs text-brand mr-2">
                          {project.code}
                        </span>
                        {project.title}
                      </p>
                      <p className="text-xs text-ink-muted truncate">{project.subtitle}</p>
                    </div>
                    <FiArrowRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-brand shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredActions.length === 0 && filteredProjects.length === 0 && (
            <p className="py-8 text-center text-xs text-ink-muted">
              Sin coincidencias para &ldquo;{query}&rdquo;
            </p>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-ink/10 bg-paper-alt/60 flex items-center justify-between text-[11px] font-mono text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <FiCommand className="w-3 h-3" />
            <span>Índice rápido</span>
          </span>
          <span>ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
