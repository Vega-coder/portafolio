import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [beamState, setBeamState] = useState(null); // { key, targetX, targetY }
  const [hoveredBay, setHoveredBay] = useState(null);
  const [tick, setTick] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Continuous 60fps space station & orbital fleet simulation
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let rafId = null;
    const start = performance.now();

    const loop = (now) => {
      setTick((now - start) * 0.001);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const fireIonLance = useCallback(() => {
    setIonShots((prev) => prev + 1);
    const key = Date.now();
    setBeamState({ key, targetX: 740, targetY: 234 });
    setTimeout(() => {
      setBeamState((curr) => (curr?.key === key ? null : curr));
    }, 650);
  }, []);

  const toggleReactor = useCallback(() => {
    setReactorOnline((prev) => !prev);
  }, []);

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

  const handleMouseMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const telemetry = hoveredBay
    ? `docking bay · ${BAY_LABELS[hoveredBay] || hoveredBay}`
    : !reactorOnline
      ? 'reactor offline · sistemas en espera'
      : beamState
        ? `ion lance fired · #${ionShots} · impacto en núcleo`
        : `estación en línea · órbita activa · disparos: ${ionShots}`;

  const strokePrimary = reactorOnline ? '#8b6cff' : '#4b3a9a';
  const strokeDetail = reactorOnline ? '#4b3a9a' : '#2e2266';
  const glowCyan = reactorOnline ? '#22d3ee' : '#312e81';
  const glowHi = reactorOnline ? '#a5f3fc' : '#4338ca';

  // Animated values driven smoothly by tick
  const t = reactorOnline ? tick : tick * 0.12;
  const cruiserBobX = Math.sin(t * 0.9) * 10 + parallax.x * 0.9;
  const cruiserBobY = Math.cos(t * 1.15) * 9 + parallax.y * 0.9;
  const flameScale = reactorOnline ? 0.88 + Math.sin(t * 18) * 0.18 : 0;

  // Orbiting patrol ships around the station center (720, 245)
  const orbitAngle1 = t * 0.62;
  const ship1X = 720 + Math.cos(orbitAngle1) * 230;
  const ship1Y = 245 + Math.sin(orbitAngle1) * 108;
  const ship1Rot = (Math.atan2(Math.cos(orbitAngle1) * 108, -Math.sin(orbitAngle1) * 230) * 180) / Math.PI;

  const orbitAngle2 = t * 0.45 + Math.PI;
  const ship2X = 720 + Math.cos(orbitAngle2) * 165;
  const ship2Y = 245 + Math.sin(orbitAngle2) * 76;
  const ship2Rot = (Math.atan2(Math.cos(orbitAngle2) * 76, -Math.sin(orbitAngle2) * 165) * 180) / Math.PI;

  // Orbiting beacons along the inner station ring (rx=116, ry=58)
  const ringBeacon1X = 720 + Math.cos(t * 0.8) * 116;
  const ringBeacon1Y = 245 + Math.sin(t * 0.8) * 58;
  const ringBeacon2X = 720 + Math.cos(t * 0.8 + Math.PI) * 116;
  const ringBeacon2Y = 245 + Math.sin(t * 0.8 + Math.PI) * 58;

  // Energy pulse progress (0..1) flowing along all 4 bridges
  const pulse = (t * 0.65) % 1;
  const holoFloat = Math.sin(t * 2.4) * 7;
  const dishSweep = Math.sin(t * 1.4) * 8;
  const radarPulse = (t * 0.8) % 1;

  return (
    <footer
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative z-10 mt-10 overflow-hidden"
    >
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
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={reactorOnline ? '0.55' : '0.05'} />
                <stop offset="100%" stopColor="#030014" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="thrusterFlame" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* ================= LEFT: MOVING STAR CRUISER + ESCORTS ================= */}
            <g transform={`translate(${cruiserBobX}, ${cruiserBobY})`}>
              {/* Flickering ion thruster plumes */}
              {reactorOnline && (
                <g
                  transform={`translate(225, 185) scale(${flameScale}) translate(-225, -185)`}
                  opacity="0.92"
                >
                  <polygon points="210,165 142,206 172,181" fill="url(#thrusterFlame)" />
                  <polygon points="228,176 156,220 188,195" fill="url(#thrusterFlame)" />
                  <polygon points="248,186 178,231 208,205" fill="url(#thrusterFlame)" />
                  <polygon points="268,196 204,239 230,214" fill="url(#thrusterFlame)" />
                </g>
              )}

              {/* Cruiser Hull */}
              <polygon points="395,70 205,155 280,198" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.8" />
              <polygon points="395,70 280,198 280,214 395,82" fill="#0a0620" stroke={strokePrimary} strokeWidth="1.4" />
              <polygon points="205,155 280,198 280,214 205,169" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.4" />
              <line x1="395" y1="70" x2="245" y2="176" stroke={glowCyan} strokeWidth="1.2" opacity="0.75" />
              <line x1="345" y1="96" x2="230" y2="162" stroke={strokeDetail} strokeWidth="1" />
              <line x1="360" y1="106" x2="262" y2="184" stroke={strokeDetail} strokeWidth="1" />

              {/* Bridge Tower */}
              <polygon points="288,120 250,138 278,154 316,136" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.4" />
              <polygon points="250,138 278,154 278,170 250,154" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.3" />
              <polygon points="278,154 316,136 316,152 278,170" fill="#0a0620" stroke={strokePrimary} strokeWidth="1.3" />
              <polygon points="286,104 264,115 282,125 304,114" fill="#251b7a" stroke={glowCyan} strokeWidth="1.2" />

              {/* Bobbing Escort Fighters */}
              <g transform={`translate(${178 + Math.sin(t * 2.1) * 5}, ${126 + Math.cos(t * 2.1) * 6})`}>
                <polygon points="22,0 0,10 12,18" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.2" />
                {reactorOnline && <line x1="0" y1="10" x2="-12" y2="18" stroke={glowCyan} strokeWidth="2.2" />}
              </g>
              <g transform={`translate(${362 + Math.cos(t * 1.9) * 5}, ${118 + Math.sin(t * 1.9) * 6})`}>
                <polygon points="22,0 0,10 12,18" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.2" />
                {reactorOnline && <line x1="0" y1="10" x2="-12" y2="18" stroke={glowCyan} strokeWidth="2.2" />}
              </g>
            </g>

            {/* Ion Lance Laser Beam + Impact Shockwave */}
            {beamState && (
              <g key={beamState.key}>
                <line
                  x1={395 + cruiserBobX}
                  y1={72 + cruiserBobY}
                  x2={beamState.targetX}
                  y2={beamState.targetY}
                  stroke="#22d3ee"
                  strokeWidth="6"
                  strokeLinecap="round"
                  className="animate-ion-beam"
                />
                <line
                  x1={395 + cruiserBobX}
                  y1={72 + cruiserBobY}
                  x2={beamState.targetX}
                  y2={beamState.targetY}
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="animate-ion-beam"
                />
                <circle
                  cx={beamState.targetX}
                  cy={beamState.targetY}
                  r="22"
                  fill="none"
                  stroke="#a5f3fc"
                  strokeWidth="2.5"
                  opacity="0.85"
                />
              </g>
            )}

            {/* ================= RIGHT: ANIMATED ISOMETRIC SPACE STATION ================= */}
            <g transform={`translate(${20 + parallax.x * 0.35}, ${12 + parallax.y * 0.35})`}>
              {/* Ambient floor glows */}
              <ellipse cx="720" cy="245" rx="145" ry="75" fill="url(#stationCoreGlow)" opacity="0.5" />
              <ellipse cx="565" cy="395" rx="95" ry="54" fill="url(#holoBayGlow)" />

              {/* Faint outer patrol trajectory */}
              <ellipse
                cx="720"
                cy="245"
                rx="230"
                ry="108"
                fill="none"
                stroke="#4b3a9a"
                strokeDasharray="4 8"
                strokeWidth="0.9"
                opacity="0.45"
              />

              {/* --- PIER 1: INICIO --- */}
              <g
                onMouseEnter={() => setHoveredBay('home')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('home')}
                className="cursor-pointer"
              >
                <polygon
                  points="635,212 520,152 505,160 620,220"
                  fill="#150f3f"
                  stroke={hoveredBay === 'home' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon points="620,220 505,160 505,172 620,232" fill="#0a0620" stroke={strokeDetail} strokeWidth="1.2" />
                {/* Traveling energy pulse */}
                {reactorOnline && (
                  <circle
                    cx={628 - pulse * 110}
                    cy={216 - pulse * 58}
                    r="3.2"
                    fill="#a5f3fc"
                  />
                )}

                <polygon
                  points="475,112 532,142 475,172 418,142"
                  fill="#251b7a"
                  stroke={hoveredBay === 'home' ? glowHi : strokePrimary}
                  strokeWidth="1.8"
                />
                <polygon points="418,142 475,172 475,190 418,160" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.4" />
                <polygon points="475,172 532,142 532,160 475,190" fill="#0a0620" stroke={strokePrimary} strokeWidth="1.4" />
                <polygon points="475,90 505,106 475,122 445,106" fill="#251b7a" stroke={glowCyan} strokeWidth="1.3" />
                <polygon points="445,106 475,122 475,148 445,132" fill="#150f3f" stroke={strokePrimary} />
                <polygon points="475,122 505,106 505,132 475,148" fill="#0a0620" stroke={strokePrimary} />
                <line x1="475" y1="90" x2="475" y2="62" stroke={glowCyan} strokeWidth="2" />
                <circle
                  cx="475"
                  cy="60"
                  r={reactorOnline ? 3 + Math.sin(t * 4) * 1.2 : 2.5}
                  fill={glowHi}
                />

                <text
                  x="475"
                  y="44"
                  textAnchor="middle"
                  fill={hoveredBay === 'home' ? '#a5f3fc' : '#cbd5e1'}
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  INICIO
                </text>
              </g>

              {/* --- PIER 2: PROYECTOS --- */}
              <g
                onMouseEnter={() => setHoveredBay('projects')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('projects')}
                className="cursor-pointer"
              >
                <polygon
                  points="792,208 892,155 876,146 776,199"
                  fill="#150f3f"
                  stroke={hoveredBay === 'projects' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon points="792,208 892,155 892,168 792,221" fill="#0a0620" stroke={strokeDetail} strokeWidth="1.2" />
                {reactorOnline && (
                  <circle
                    cx={784 + pulse * 98}
                    cy={203 - pulse * 51}
                    r="3.2"
                    fill="#a5f3fc"
                  />
                )}

                <polygon
                  points="915,102 978,134 915,166 852,134"
                  fill="#251b7a"
                  stroke={hoveredBay === 'projects' ? glowHi : strokePrimary}
                  strokeWidth="1.8"
                />
                <polygon points="852,134 915,166 915,184 852,152" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.4" />
                <polygon points="915,166 978,134 978,152 915,184" fill="#0a0620" stroke={strokePrimary} strokeWidth="1.4" />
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

              {/* --- PIER 3: HABILIDADES (LEVITATING HOLOGRAM CRYSTAL) --- */}
              <g
                onMouseEnter={() => setHoveredBay('skills')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('skills')}
                className="cursor-pointer"
              >
                <polygon
                  points="660,282 585,332 602,342 677,292"
                  fill="#150f3f"
                  stroke={hoveredBay === 'skills' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon points="602,342 677,292 677,304 602,354" fill="#0a0620" stroke={strokeDetail} strokeWidth="1.2" />
                {reactorOnline && (
                  <circle
                    cx={668 - pulse * 74}
                    cy={287 + pulse * 50}
                    r="3.2"
                    fill="#a5f3fc"
                  />
                )}

                <polygon
                  points="565,336 628,368 565,400 502,368"
                  fill="#251b7a"
                  stroke={hoveredBay === 'skills' ? glowHi : glowCyan}
                  strokeWidth="1.8"
                />
                <polygon points="502,368 565,400 565,418 502,386" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.4" />
                <polygon points="565,400 628,368 628,386 565,418" fill="#0a0620" stroke={strokePrimary} strokeWidth="1.4" />

                <ellipse cx="565" cy="366" rx="22" ry="11" fill={glowCyan} opacity={reactorOnline ? '0.65' : '0.15'} />
                <rect x="546" y="294" width="38" height="72" rx="14" fill={glowCyan} opacity={reactorOnline ? '0.16' : '0.03'} />
                {/* Levitating crystal */}
                <polygon
                  points={`565,${302 + holoFloat} 577,${326 + holoFloat} 565,${346 + holoFloat} 553,${326 + holoFloat}`}
                  fill={glowHi}
                  stroke={glowCyan}
                  strokeWidth="1.2"
                  opacity={reactorOnline ? '0.94' : '0.3'}
                />

                <text
                  x="565"
                  y="278"
                  textAnchor="middle"
                  fill={hoveredBay === 'skills' ? '#a5f3fc' : '#22d3ee'}
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  HABILIDADES
                </text>
              </g>

              {/* --- PIER 4: CONTACTO (SCANNING RADAR DISH) --- */}
              <g
                onMouseEnter={() => setHoveredBay('contact')}
                onMouseLeave={() => setHoveredBay(null)}
                onClick={() => onNavigateSection?.('contact')}
                className="cursor-pointer"
              >
                <polygon
                  points="775,275 880,330 896,320 791,265"
                  fill="#150f3f"
                  stroke={hoveredBay === 'contact' ? glowHi : strokePrimary}
                  strokeWidth="1.5"
                />
                <polygon points="775,275 880,330 880,342 775,287" fill="#0a0620" stroke={strokeDetail} strokeWidth="1.2" />
                {reactorOnline && (
                  <circle
                    cx={784 + pulse * 102}
                    cy={270 + pulse * 54}
                    r="3.2"
                    fill="#a5f3fc"
                  />
                )}

                <polygon
                  points="910,318 968,348 910,378 852,348"
                  fill="#251b7a"
                  stroke={hoveredBay === 'contact' ? glowHi : strokePrimary}
                  strokeWidth="1.8"
                />
                <polygon points="852,348 910,378 910,394 852,364" fill="#150f3f" stroke={strokePrimary} strokeWidth="1.4" />
                <polygon points="910,378 968,348 968,364 910,394" fill="#0a0620" stroke={strokePrimary} strokeWidth="1.4" />
                <line x1="910" y1="348" x2="910" y2="314" stroke={strokePrimary} strokeWidth="2.5" />
                <g transform={`rotate(${dishSweep} 910 314)`}>
                  <polygon points="890,295 925,285 930,316 895,322" fill="#150f3f" stroke={glowCyan} strokeWidth="1.5" />
                  <circle cx="910" cy="302" r="3.5" fill={glowHi} />
                  {reactorOnline && (
                    <circle
                      cx="910"
                      cy="302"
                      r={6 + radarPulse * 24}
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="1.2"
                      opacity={1 - radarPulse}
                    />
                  )}
                </g>

                <text
                  x="910"
                  y="266"
                  textAnchor="middle"
                  fill={hoveredBay === 'contact' ? '#a5f3fc' : '#cbd5e1'}
                  fontSize="11"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  CONTACTO
                </text>
              </g>

              {/* --- CENTRAL CIRCULAR STATION CORE + ORBITING BEACONS --- */}
              <g>
                <ellipse cx="720" cy="245" rx="116" ry="58" fill="none" stroke={strokePrimary} strokeWidth="4" opacity="0.7" />
                <ellipse cx="720" cy="245" rx="116" ry="58" fill="none" stroke={glowCyan} strokeWidth="1" opacity="0.5" />

                {reactorOnline && (
                  <>
                    <circle cx={ringBeacon1X} cy={ringBeacon1Y} r="4" fill="#a5f3fc" />
                    <circle cx={ringBeacon2X} cy={ringBeacon2Y} r="4" fill="#8b6cff" />
                  </>
                )}

                <path
                  d="M652,232 L652,268 A68,34 0 0,0 788,268 L788,232 Z"
                  fill="#150f3f"
                  stroke={strokePrimary}
                  strokeWidth="1.8"
                />
                <g fill={glowCyan} opacity={reactorOnline ? 0.55 + Math.sin(t * 3) * 0.35 : 0.18}>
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

                <ellipse cx="720" cy="232" rx="68" ry="34" fill="#251b7a" stroke={strokePrimary} strokeWidth="1.8" />
                <ellipse cx="720" cy="224" rx="48" ry="24" fill="#150f3f" stroke={glowCyan} strokeWidth="1.3" />
                <ellipse
                  cx="720"
                  cy="222"
                  rx={reactorOnline ? 24 + Math.sin(t * 3.5) * 4 : 18}
                  ry={reactorOnline ? 12 + Math.sin(t * 3.5) * 2 : 9}
                  fill="url(#stationCoreGlow)"
                />
                <ellipse cx="720" cy="222" rx="10" ry="5" fill={glowHi} />
              </g>

              {/* --- CONTINUOUS ORBITING PATROL SHUTTLES AROUND THE STATION --- */}
              <g transform={`translate(${ship1X}, ${ship1Y}) rotate(${ship1Rot})`}>
                <polygon points="14,0 -10,-7 -6,0 -10,7" fill="#251b7a" stroke="#a5f3fc" strokeWidth="1.2" />
                {reactorOnline && (
                  <line x1="-8" y1="0" x2="-22" y2="0" stroke="#22d3ee" strokeWidth="2.2" opacity="0.85" />
                )}
              </g>

              <g transform={`translate(${ship2X}, ${ship2Y}) rotate(${ship2Rot})`}>
                <polygon points="11,0 -8,-5 -5,0 -8,5" fill="#150f3f" stroke="#8b6cff" strokeWidth="1.2" />
                {reactorOnline && (
                  <line x1="-6" y1="0" x2="-17" y2="0" stroke="#a5f3fc" strokeWidth="1.8" opacity="0.8" />
                )}
              </g>
            </g>
          </svg>

          {/* Bottom-Left Brand Info + Navigation */}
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
