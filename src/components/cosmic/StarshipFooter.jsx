import { useState } from 'react';
import { FiGithub, FiMail, FiPower, FiZap } from 'react-icons/fi';
import { PROFILE } from '../../data/portfolioData';

const StarshipFooter = ({ onNavigateSection }) => {
  const [reactorOnline, setReactorOnline] = useState(true);
  const [ionShots, setIonShots] = useState(0);
  const [beamActive, setBeamActive] = useState(false);

  const fireIonLance = () => {
    setIonShots((prev) => prev + 1);
    setBeamActive(true);
    setTimeout(() => setBeamActive(false), 550);
  };

  const telemetryText = !reactorOnline
    ? 'reactor en espera · luces de cubierta apagadas'
    : beamActive
      ? `lanza de iones disparada · #${ionShots} · patrulla activa`
      : `estación en línea · órbita lenta · disparos: ${ionShots}`;

  return (
    <footer className="relative z-10 border-t border-[#2A0E61] bg-[#0a0620]/60 backdrop-blur-sm mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 space-y-10">
        {/* Interactive Isometric Starship Station */}
        <div className="rounded-2xl border border-[#2A0E61] bg-[#030014]/80 p-6 sm:p-8 flex flex-col items-center gap-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between w-full gap-2 font-mono text-[11px] text-slate-400">
            <span className="text-purple-300 uppercase tracking-widest">
              ESTACIÓN ORBITAL · VEGA-01
            </span>
            <span className="text-cyan-400">{telemetryText}</span>
          </div>

          {/* Playable Isometric SVG Station */}
          <div className="relative w-full max-w-xl flex items-center justify-center">
            <svg viewBox="0 0 440 200" className="w-full h-auto max-h-56 select-none">
              {/* Outer orbital ring */}
              <ellipse
                cx="220"
                cy="102"
                rx="185"
                ry="62"
                fill="none"
                stroke={reactorOnline ? '#4b3a9a' : '#1e1b4b'}
                strokeDasharray="6 6"
                strokeWidth="1.2"
              />

              {/* Ion Lance beam when fired */}
              {beamActive && (
                <line
                  x1="280"
                  y1="82"
                  x2="435"
                  y2="38"
                  stroke="#22d3ee"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="animate-ion-beam"
                />
              )}

              {/* Station main isometric deck */}
              <polygon
                points="220,44 320,94 220,144 120,94"
                fill="#150f3f"
                stroke={reactorOnline ? '#8b6cff' : '#312e81'}
                strokeWidth="2"
              />
              <polygon
                points="220,58 292,94 220,130 148,94"
                fill="#251b7a"
                stroke={reactorOnline ? '#22d3ee' : '#4b3a9a'}
                strokeWidth="1.2"
              />

              {/* Central Reactor Core */}
              <circle
                cx="220"
                cy="94"
                r="16"
                fill={reactorOnline ? '#22d3ee' : '#1e1b4b'}
                opacity={reactorOnline ? '0.9' : '0.45'}
              />
              <circle
                cx="220"
                cy="94"
                r="8"
                fill={reactorOnline ? '#a5f3fc' : '#0a0620'}
              />

              {/* 4 Clickable Docking Bays */}
              <g
                onClick={() => onNavigateSection?.('home')}
                className="cursor-pointer group"
              >
                <circle cx="155" cy="94" r="10" fill="#0a0620" stroke="#8b6cff" strokeWidth="1.5" />
                <text x="155" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
                  INICIO
                </text>
              </g>

              <g
                onClick={() => onNavigateSection?.('about-me')}
                className="cursor-pointer group"
              >
                <circle cx="220" cy="60" r="10" fill="#0a0620" stroke="#8b6cff" strokeWidth="1.5" />
                <text x="220" y="38" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
                  SOBRE MÍ
                </text>
              </g>

              <g
                onClick={() => onNavigateSection?.('projects')}
                className="cursor-pointer group"
              >
                <circle cx="285" cy="94" r="10" fill="#0a0620" stroke="#22d3ee" strokeWidth="1.5" />
                <text x="285" y="76" textAnchor="middle" fill="#a5f3fc" fontSize="9" fontFamily="monospace">
                  PROYECTOS
                </text>
              </g>

              <g
                onClick={() => onNavigateSection?.('contact')}
                className="cursor-pointer group"
              >
                <circle cx="220" cy="128" r="10" fill="#0a0620" stroke="#22d3ee" strokeWidth="1.5" />
                <text x="220" y="162" textAnchor="middle" fill="#a5f3fc" fontSize="9" fontFamily="monospace">
                  CONTACTO
                </text>
              </g>
            </svg>
          </div>

          {/* Tactile Station Control Pads */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setReactorOnline((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-mono text-xs transition-all active:scale-95 ${
                reactorOnline
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                  : 'border-[#4b3a9a] bg-[#150f3f] text-slate-400'
              }`}
            >
              <FiPower className="w-3.5 h-3.5" />
              <span>Reactor: {reactorOnline ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={fireIonLance}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-purple-400/50 bg-[#251b7a]/70 hover:bg-purple-600/40 font-mono text-xs text-white transition-all active:scale-95"
            >
              <FiZap className="w-3.5 h-3.5 text-cyan-300" />
              <span>Lanza de Iones ({ionShots})</span>
            </button>
          </div>
        </div>

        {/* Bottom Info & Navigation */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-[#2A0E61] pt-8 text-xs text-slate-400">
          <div className="space-y-1.5 max-w-md">
            <p className="text-sm font-bold text-white">{PROFILE.name}</p>
            <p className="leading-relaxed">
              Desarrollador Full Stack · React 19, TypeScript, Tailwind CSS y Supabase.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
              >
                <FiMail className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          <div className="space-y-2 md:text-right">
            <p className="font-mono text-[10px] uppercase tracking-widest text-purple-300">
              NAVEGACIÓN
            </p>
            <div className="flex flex-wrap gap-4 text-slate-300">
              {[
                { id: 'home', label: 'Inicio' },
                { id: 'about-me', label: 'Sobre mí' },
                { id: 'projects', label: 'Proyectos' },
                { id: 'skills', label: 'Habilidades' },
                { id: 'contact', label: 'Contacto' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigateSection?.(link.id)}
                  className="hover:text-cyan-300 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 pt-1">
              © 2026 {PROFILE.name}. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default StarshipFooter;
