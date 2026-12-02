import {
  SiGithub,
  SiJavascript,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si';

const OUTER_NODES = [
  { name: 'React 19', Icon: SiReact, color: 'text-cyan-400', pos: 'top-2 left-1/2 -translate-x-1/2' },
  { name: 'TypeScript', Icon: SiTypescript, color: 'text-sky-400', pos: 'top-[18%] right-[9%]' },
  { name: 'Supabase', Icon: SiSupabase, color: 'text-emerald-400', pos: 'bottom-[18%] right-[9%]' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: 'text-cyan-300', pos: 'bottom-2 left-1/2 -translate-x-1/2' },
  { name: 'Vite', Icon: SiVite, color: 'text-purple-400', pos: 'bottom-[18%] left-[9%]' },
  { name: 'JavaScript', Icon: SiJavascript, color: 'text-amber-300', pos: 'top-[18%] left-[9%]' },
];

const INNER_NODES = [
  { name: 'GitHub', Icon: SiGithub, color: 'text-slate-200', pos: 'top-1/2 -left-4 -translate-y-1/2' },
  { name: 'Vercel', Icon: SiVercel, color: 'text-white', pos: 'top-1/2 -right-4 -translate-y-1/2' },
];

const HeroOrbitalRadar = () => {
  return (
    <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] mx-auto flex items-center justify-center select-none">
      {/* Radial ambient glow */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-purple-600/25 via-indigo-500/10 to-cyan-500/25 blur-3xl pointer-events-none" />

      {/* Crosshair axes */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-full w-px bg-gradient-to-b from-transparent via-cyan-500/25 to-transparent" />
      </div>

      {/* Outer orbital ring */}
      <div className="absolute inset-4 rounded-full border border-[#2A0E61] animate-orbit">
        {OUTER_NODES.map((node) => {
          const Icon = node.Icon;
          return (
            <div
              key={node.name}
              title={node.name}
              className={`absolute ${node.pos} w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-[#7042f861] bg-[#0d0225]/90 backdrop-blur-md flex items-center justify-center shadow-lg shadow-purple-950/60`}
            >
              <div className="animate-orbit-reverse">
                <Icon className={`w-5 h-5 ${node.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Inner orbital ring */}
      <div className="absolute inset-20 sm:inset-24 rounded-full border border-dashed border-cyan-500/30 animate-orbit-reverse">
        {INNER_NODES.map((node) => {
          const Icon = node.Icon;
          return (
            <div
              key={node.name}
              title={node.name}
              className={`absolute ${node.pos} w-9 h-9 rounded-lg border border-cyan-500/30 bg-[#0d0225]/95 flex items-center justify-center shadow-md`}
            >
              <div className="animate-orbit">
                <Icon className={`w-4 h-4 ${node.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Central core */}
      <div className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#7042f861] bg-[#0d0225]/90 backdrop-blur-xl flex flex-col items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.35)]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
          FULL
        </span>
        <span className="text-xs sm:text-sm font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          STACK
        </span>
      </div>
    </div>
  );
};

export default HeroOrbitalRadar;
