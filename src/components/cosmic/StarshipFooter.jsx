import { useCallback, useEffect, useState } from 'react';
import { FiGithub, FiMail } from 'react-icons/fi';
import { PROFILE } from '../../data/portfolioData';

const BAY_LABELS = {
  home: 'inicio',
  'about-me': 'sobre mí',
  projects: 'proyectos',
  skills: 'habilidades',
  contact: 'contacto',
};

const StarshipFooter = ({ onNavigateSection }) => {
  const [reactorOnline, setReactorOnline] = useState(true);
  const [ionShots, setIonShots] = useState(0);
  const [beamKey, setBeamKey] = useState(0);
  const [hoveredBay, setHoveredBay] = useState(null);

  const fireIonLance = useCallback(() => {
    setIonShots((prev) => prev + 1);
    setBeamKey((prev) => prev + 1);
  }, []);

  const toggleReactor = useCallback(() => {
    setReactorOnline((prev) => !prev);
  }, []);

  // Optional keyboard controls when not typing inside inputs
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey) return;
      if (e.key.toLowerCase() === 'f') {
        fireIonLance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fireIonLance]);

  const telemetry = hoveredBay
    ? `docking bay · ${BAY_LABELS[hoveredBay] || hoveredBay}`
    : !reactorOnline
      ? 'reactor offline · sistemas en espera'
      : beamKey > 0 && ionShots > 0
        ? `ion lance fired · #${ionShots} · patrulla activa`
        : 'estación en línea · órbita lenta · patrulla activa';

  const strokePrimary = reactorOnline ? '#8b6cff' : '#4b3a9a';
  const strokeDetail = reactorOnline ? '#4b3a9a' : '#2e2266';
  const glowCyan = reactorOnline ? '#22d3ee' : '#312e81';
  const glowHi = reactorOnline ? '#a5f3fc' : '#4338ca';

  return (
    <footer className="relative z-10 mt-10 overflow-hidden">
      {/* Open Cosmic Space Scene (No enclosing card!) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-8 relative">
        <div className="relative w-full">
          <svg
            viewBox="0 0 1120 520"
            className="w-full h-auto select-none overflow-visible"
            role="img"
            aria-label="Estación espacial interactiva"
          >
            <defs>
              <radialGradient id="stationCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#a5f3fc" stopOpacity={reactorOnline ? '0.95' : '0.15'} />
                <stop offset="40%" stopColor="#22d3ee" stopOpacity={reactorOnline ? '0.45' : '0.05'} />
                <stop offset="100%" stopColor="#030014" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="holoBayGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={reactorOnline ? '0.5' : '0.05'} />
                <stop offset="100%" stopColor="#030014" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="thrusterFlame" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* ================= LEFT: ISOMETRIC STAR CRUISER + ESCORTS ================= */}
            <g className={reactorOnline ? 'animate-ship-drift' : ''}>
              {/* Glowing ion thruster plumes */}
              {reactorOnline && (
                <g opacity="0.9">
                  <polygon points="210,165 155,198 175,180" fill="url(#thrusterFlame)" />
                  <polygon points="228,176 168,214 190,194" fill="url(#thrusterFlame)" />
                  <polygon points="248,186 188,225 210,204" fill="url(#thrusterFlame)" />
                  <polygon points="268,196 212,233 232,213" fill="url(#thrusterFlame)" />
                </g>
              )}

              {/* Cruiser Main Hull */}
              <polygon
                points="395,70 205,155 280,198"
                fill="#150f3f"
                stroke={strokePrimary}
                strokeWidth="1.8"
              />
              <polygon
                points="395,70 280,198 280,214 395,82"
                fill="#0a0620"
                stroke={strokePrimary}
                strokeWidth="1.4"
              />
              <polygon
                points="205,155 280,198 280,214 205,169"
                fill="#251b7a"
                stroke={strokePrimary}
                strokeWidth="1.4"
              />
              {/* Deck lines */}
              <line x1="395" y1="70" x2="245" y2="176" stroke={glowCyan} strokeWidth="1.2" opacity="0.7" />
              <line x1="345" y1="96" x2="230" y2="162" stroke={strokeDetail} strokeWidth="1" />
              <line x1="360" y1="106" x2="262" y2="184" stroke={strokeDetail} strokeWidth="1" />

              {/* Command Bridge Tower */}
              <polygon
                points="288,120 250,138 278,154 316,136"
                fill="#251b7a"
                stroke={strokePrimary}
                strokeWidth="1.4"
              />
              <polygon
                points="250,138 278,154 278,170 250,154"
                fill="#150f3f"
                stroke={strokePrimary}
                strokeWidth="1.3"
              />
              <polygon
                points="278,154 316,136 316,152 278,170"
                fill="#0a0620"
                stroke={strokePrimary}
                strokeWidth="1.3"
              />
              {/* Bridge upper visor */}
              <polygon
                points="286,104 264,115 282,125 304,114"
                fill="#251b7a"
                stroke={glowCyan}
                strokeWidth="1.2"
              />

              {/* Flanking Mini Escort Fighters */}
              <g transform="translate(178, 126)">
                <polygon points="22,0 0,10 12,18" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.2" />
                <line x1="0" y1="10" x2="-8" y2="16" stroke={glowCyan} strokeWidth="2" />
              </g>
              <g transform="translate(362, 118)">
                <polygon points="22,0 0,10 12,18" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.2" />
                <line x1="0" y1="10" x2="-8" y2="16" stroke={glowCyan} strokeWidth="2" />
              </g>
            </g>

            {/* Patrolling Escort Near Bottom-Left */}
            <g className={reactorOnline ? 'animate-escort-orbit' : ''}>
              <g transform="translate(365, 315)">
                <polygon points="26,2 4,14 16,22" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.3" />
                <polygon points="4,14 -8,22 6,20" fill={glowCyan} opacity={reactorOnline ? '0.85' : '0.2'} />
              </g>
            </g>

            {/* Ion Lance Laser Fire Animation (Triggered by ION LANCE pad or 'F') */}
            {beamKey > 0 && (
              <g key={beamKey}>
                <line
                  x1="395"
                  y1="72"
                  x2="735"
                  y2="242"
                  stroke="#22d3ee"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="animate-ion-beam"
                />
                <line
                  x1="395"
                  y1="72"
                  x2="735"
                  y2="242"
                  stroke="#a5f3fc"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="animate-ion-beam"
                />
              </g>
            )}

            {/* ================= RIGHT: ISOMETRIC SPACE STATION ================= */}
            <g transform="translate(20, 12)">
              {/* Ambient floor glows under station & holo bay */}
              <ellipse cx="720" cy="245" rx="135" ry="70" fill="url(#stationCoreGlow)" opacity="0.45" />
              <ellipse cx="565" cy="395" rx="90" ry="52" fill="url(#holoBayGlow)" />

              {/* --- PIER 1: UPPER-LEFT -> HOME (INICIO) --- */}
              <g
                onMouseEnter={() => setHoveredBay('home')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('home')}
                className="cursor-pointer"
              >
                {/* Connecting bridge */}
                <polygon
                  points="635,212 520,152 505,160 620,220"
                  fill="#150f3f"
                  stroke={hoveredBay === 'home' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon
                  points="620,220 505,160 505,172 620,232"
                  fill="#0a0620"
                  stroke={strokeDetail}
                  strokeWidth="1.2"
                />
                {/* Bridge cyan markers */}
                <circle cx="585" cy="192" r="2.2" fill={glowCyan} />
                <circle cx="562" cy="180" r="2.2" fill={glowCyan} />
                <circle cx="540" cy="168" r="2.2" fill={glowCyan} />

                {/* Home Bay Platform */}
                <polygon
                  points="475,112 532,142 475,172 418,142"
                  fill="#251b7a"
                  stroke={hoveredBay === 'home' ? glowHi : strokePrimary}
                  strokeWidth="1.8"
                />
                <polygon
                  points="418,142 475,172 475,190 418,160"
                  fill="#150f3f"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />
                <polygon
                  points="475,172 532,142 532,160 475,190"
                  fill="#0a0620"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />
                {/* Command Citadel Structure */}
                <polygon
                  points="475,90 505,106 475,122 445,106"
                  fill="#251b7a"
                  stroke={glowCyan}
                  strokeWidth="1.3"
                />
                <polygon points="445,106 475,122 475,148 445,132" fill="#150f3f" stroke={strokePrimary} />
                <polygon points="475,122 505,106 505,132 475,148" fill="#0a0620" stroke={strokePrimary} />
                <line x1="475" y1="90" x2="475" y2="62" stroke={glowCyan} strokeWidth="2" />
                <circle cx="475" cy="60" r="3" fill={glowHi} />

                <text
                  x="475"
                  y="46"
                  textAnchor="middle"
                  fill={hoveredBay === 'home' ? '#a5f3fc' : '#cbd5e1'}
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  INICIO
                </text>
              </g>

              {/* --- PIER 2: UPPER-RIGHT -> PROJECTS (PROYECTOS) --- */}
              <g
                onMouseEnter={() => setHoveredBay('projects')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('projects')}
                className="cursor-pointer"
              >
                {/* Connecting bridge */}
                <polygon
                  points="792,208 892,155 876,146 776,199"
                  fill="#150f3f"
                  stroke={hoveredBay === 'projects' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon
                  points="792,208 892,155 892,168 792,221"
                  fill="#0a0620"
                  stroke={strokeDetail}
                  strokeWidth="1.2"
                />
                <circle cx="820" cy="186" r="2.2" fill={glowCyan} />
                <circle cx="845" cy="173" r="2.2" fill={glowCyan} />

                {/* Projects Bay Platform */}
                <polygon
                  points="915,102 978,134 915,166 852,134"
                  fill="#251b7a"
                  stroke={hoveredBay === 'projects' ? glowHi : strokePrimary}
                  strokeWidth="1.8"
                />
                <polygon
                  points="852,134 915,166 915,184 852,152"
                  fill="#150f3f"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />
                <polygon
                  points="915,166 978,134 978,152 915,184"
                  fill="#0a0620"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />
                {/* Twin Industrial Silos / Data Towers */}
                <rect x="888" y="88" width="22" height="36" rx="4" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.4" />
                <ellipse cx="899" cy="88" rx="11" ry="5" fill="#251b7a" stroke={glowCyan} strokeWidth="1.2" />
                <rect x="920" y="78" width="24" height="44" rx="4" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.4" />
                <ellipse cx="932" cy="78" rx="12" ry="5.5" fill="#251b7a" stroke={glowCyan} strokeWidth="1.2" />

                <text
                  x="915"
                  y="54"
                  textAnchor="middle"
                  fill={hoveredBay === 'projects' ? '#a5f3fc' : '#cbd5e1'}
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  PROYECTOS
                </text>
              </g>

              {/* --- PIER 3: LOWER-LEFT -> SKILLS (HABILIDADES HOLO-BAY) --- */}
              <g
                onMouseEnter={() => setHoveredBay('skills')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('skills')}
                className="cursor-pointer"
              >
                {/* Connecting bridge */}
                <polygon
                  points="660,282 585,332 602,342 677,292"
                  fill="#150f3f"
                  stroke={hoveredBay === 'skills' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon
                  points="602,342 677,292 677,304 602,354"
                  fill="#0a0620"
                  stroke={strokeDetail}
                  strokeWidth="1.2"
                />
                <circle cx="635" cy="306" r="2.2" fill={glowCyan} />
                <circle cx="615" cy="320" r="2.2" fill={glowCyan} />

                {/* Holo Bay Platform */}
                <polygon
                  points="565,336 628,368 565,400 502,368"
                  fill="#251b7a"
                  stroke={hoveredBay === 'skills' ? glowHi : glowCyan}
                  strokeWidth="1.8"
                />
                <polygon
                  points="502,368 565,400 565,418 502,386"
                  fill="#150f3f"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />
                <polygon
                  points="565,400 628,368 628,386 565,418"
                  fill="#0a0620"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />

                {/* Holographic glowing cyan cylinder & crystal */}
                <ellipse cx="565" cy="366" rx="22" ry="11" fill={glowCyan} opacity={reactorOnline ? '0.65' : '0.15'} />
                <rect
                  x="546"
                  y="296"
                  width="38"
                  height="70"
                  rx="14"
                  fill={glowCyan}
                  opacity={reactorOnline ? '0.16' : '0.03'}
                />
                <polygon
                  points="565,304 577,328 565,348 553,328"
                  fill={glowHi}
                  stroke={glowCyan}
                  strokeWidth="1.2"
                  opacity={reactorOnline ? '0.92' : '0.3'}
                />

                <text
                  x="565"
                  y="282"
                  textAnchor="middle"
                  fill={hoveredBay === 'skills' ? '#a5f3fc' : '#22d3ee'}
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  HABILIDADES
                </text>
              </g>

              {/* --- PIER 4: LOWER-RIGHT -> CONTACT (CONTACTO) --- */}
              <g
                onMouseEnter={() => setHoveredBay('contact')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('contact')}
                className="cursor-pointer"
              >
                {/* Connecting bridge */}
                <polygon
                  points="775,275 880,330 896,320 791,265"
                  fill="#150f3f"
                  stroke={hoveredBay === 'contact' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon
                  points="775,275 880,330 880,342 775,287"
                  fill="#0a0620"
                  stroke={strokeDetail}
                  strokeWidth="1.2"
                />
                <circle cx="825" cy="296" r="2.2" fill={glowCyan} />
                <circle cx="850" cy="309" r="2.2" fill={glowCyan} />

                {/* Contact Dish Bay */}
                <polygon
                  points="910,318 968,348 910,378 852,348"
                  fill="#251b7a"
                  stroke={hoveredBay === 'contact' ? glowHi : strokePrimary}
                  strokeWidth="1.8"
                />
                <polygon
                  points="852,348 910,378 910,394 852,364"
                  fill="#150f3f"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />
                <polygon
                  points="910,378 968,348 968,364 910,394"
                  fill="#0a0620"
                  stroke={strokePrimary}
                  strokeWidth="1.4"
                />
                {/* Deep Space Comm Dish */}
                <line x1="910" y1="348" x2="910" y2="314" stroke={strokePrimary} strokeWidth="2.5" />
                <polygon
                  points="890,295 925,285 930,316 895,322"
                  fill="#150f3f"
                  stroke={glowCyan}
                  strokeWidth="1.5"
                />
                <circle cx="910" cy="302" r="3.5" fill={glowHi} />

                <text
                  x="910"
                  y="270"
                  textAnchor="middle"
                  fill={hoveredBay === 'contact' ? '#a5f3fc' : '#cbd5e1'}
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  CONTACTO
                </text>
              </g>

              {/* --- CENTRAL CIRCULAR STATION CORE --- */}
              <g>
                {/* Outer isometric orbital ring around hub */}
                <ellipse
                  cx="720"
                  cy="245"
                  rx="116"
                  ry="58"
                  fill="none"
                  stroke={strokePrimary}
                  strokeWidth="4"
                  opacity="0.7"
                />
                <ellipse
                  cx="720"
                  cy="245"
                  rx="116"
                  ry="58"
                  fill="none"
                  stroke={glowCyan}
                  strokeWidth="1"
                  opacity="0.5"
                />

                {/* Cylindrical hub lower wall */}
                <path
                  d="M652,232 L652,268 A68,34 0 0,0 788,268 L788,232 Z"
                  fill="#150f3f"
                  stroke={strokePrimary}
                  strokeWidth="1.8"
                />
                {/* Illuminated cyan window strips */}
                <g fill={glowCyan} opacity={reactorOnline ? '0.85' : '0.18'}>
                  <rect x="668" y="254" width="6" height="4" rx="1" />
                  <rect x="680" y="260" width="6" height="4" rx="1" />
                  <rect x="692" y="264" width="6" height="4" rx="1" />
                  <rect x="704" y="266" width="6" height="4" rx="1" />
                  <rect x="717" y="267" width="6" height="4" rx="1" />
                  <rect x="730" y="266" width="6" height="4" rx="1" />
                  <rect x="742" y="264" width="6" height="4" rx="1" />
                  <rect x="754" y="260" width="6" height="4" rx="1" />
                  <rect x="766" y="254" width="6" height="4" rx="1" />
                </g>

                {/* Upper hub roof */}
                <ellipse
                  cx="720"
                  cy="232"
                  rx="68"
                  ry="34"
                  fill="#251b7a"
                  stroke={strokePrimary}
                  strokeWidth="1.8"
                />
                <ellipse
                  cx="720"
                  cy="224"
                  rx="48"
                  ry="24"
                  fill="#150f3f"
                  stroke={glowCyan}
                  strokeWidth="1.3"
                />
                {/* Central glowing reactor emitter */}
                <ellipse
                  cx="720"
                  cy="222"
                  rx="24"
                  ry="12"
                  fill="url(#stationCoreGlow)"
                />
                <ellipse
                  cx="720"
                  cy="222"
                  rx="10"
                  ry="5"
                  fill={glowHi}
                />
              </g>
            </g>
          </svg>

          {/* Bottom-Left Brand Info + Navigation Overlaid Cleanly Like daksh.io */}
          <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-8 lg:left-2 flex flex-col sm:flex-row gap-8 sm:gap-14 items-start">
            <div className="space-y-2.5 max-w-[260px]">
              <p className="text-sm font-bold text-white">{PROFILE.name}</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Desarrollador Full Stack creando plataformas web rápidas, sistemas POS y experiencias interactivas.
              </p>
              <div className="flex items-center gap-3 pt-1 text-slate-300">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="hover:text-cyan-300 transition-colors"
                >
                  <FiGithub className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Correo"
                  className="hover:text-cyan-300 transition-colors"
                >
                  <FiMail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-300 font-semibold">
                NAVEGACIÓN
              </p>
              <ul className="space-y-1 text-xs text-slate-400">
                {[
                  { id: 'home', label: 'Inicio' },
                  { id: 'about-me', label: 'Sobre mí' },
                  { id: 'projects', label: 'Proyectos' },
                  { id: 'skills', label: 'Habilidades' },
                  { id: 'contact', label: 'Contacto' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigateSection?.(link.id)}
                      className="hover:text-cyan-300 transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom-Right Isometric Control Pads (REACTOR + ION LANCE) */}
          <div className="mt-8 lg:mt-0 lg:absolute lg:bottom-4 lg:right-12 flex flex-col items-center gap-2">
            <div className="flex items-center gap-5">
              {/* Isometric REACTOR Pad */}
              <button
                type="button"
                onClick={toggleReactor}
                className="group flex flex-col items-center gap-1 focus:outline-none"
                aria-label="Alternar reactor de la estación"
              >
                <svg viewBox="0 0 84 56" className="w-20 h-14 transition-transform group-hover:-translate-y-0.5 group-active:translate-y-0.5">
                  <polygon points="42,8 76,24 42,40 8,24" fill="#251b7a" stroke={reactorOnline ? '#22d3ee' : '#8b6cff'} strokeWidth="1.5" />
                  <polygon points="8,24 42,40 42,48 8,32" fill="#150f3f" stroke="#4b3a9a" strokeWidth="1.2" />
                  <polygon points="42,40 76,24 76,32 42,48" fill="#0a0620" stroke="#4b3a9a" strokeWidth="1.2" />
                  {/* Switch lever */}
                  <ellipse cx="42" cy="24" rx="12" ry="6" fill="#0a0620" stroke="#8b6cff" strokeWidth="1" />
                  <line
                    x1="42"
                    y1="24"
                    x2={reactorOnline ? '50' : '34'}
                    y2="12"
                    stroke={reactorOnline ? '#a5f3fc' : '#64748b'}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx={reactorOnline ? '50' : '34'} cy="12" r="3" fill={reactorOnline ? '#22d3ee' : '#475569'} />
                </svg>
                <span className="font-mono text-[10px] tracking-widest text-slate-300 group-hover:text-cyan-300">
                  REACTOR
                </span>
              </button>

              {/* Isometric ION LANCE Pad */}
              <button
                type="button"
                onClick={fireIonLance}
                className="group flex flex-col items-center gap-1 focus:outline-none"
                aria-label="Disparar lanza de iones"
              >
                <svg viewBox="0 0 84 56" className="w-20 h-14 transition-transform group-hover:-translate-y-0.5 group-active:translate-y-0.5">
                  <polygon points="42,8 76,24 42,40 8,24" fill="#251b7a" stroke="#22d3ee" strokeWidth="1.5" />
                  <polygon points="8,24 42,40 42,48 8,32" fill="#150f3f" stroke="#4b3a9a" strokeWidth="1.2" />
                  <polygon points="42,40 76,24 76,32 42,48" fill="#0a0620" stroke="#4b3a9a" strokeWidth="1.2" />
                  {/* Glowing emitter button */}
                  <polygon points="42,15 58,24 42,33 26,24" fill="#22d3ee" opacity="0.28" stroke="#a5f3fc" strokeWidth="1.2" />
                  <ellipse cx="42" cy="24" rx="6" ry="3.2" fill="#a5f3fc" />
                </svg>
                <span className="font-mono text-[10px] tracking-widest text-slate-300 group-hover:text-cyan-300">
                  ION LANCE
                </span>
              </button>
            </div>

            <p className="font-mono text-[10px] text-slate-400 tracking-wide">
              {telemetry}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 border-t border-white/[0.08] pt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>© 2026 {PROFILE.name}. Todos los derechos reservados.</p>
          <p className="font-mono text-[10px] text-slate-600">
            Atajo: tecla F dispara Ion Lance
          </p>
        </div>
      </div>
    </footer>
  );
};

export default StarshipFooter;
