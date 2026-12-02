import { EXPERIENCE_TIMELINE, PROFILE } from '../../data/portfolioData';
import Reveal from '../motion/Reveal';

const AboutSection = () => {
  return (
    <section id="about-me" className="max-w-6xl mx-auto px-4 sm:px-8 py-20 space-y-12 scroll-mt-20">
      <Reveal>
        <h2 className="text-center text-3xl sm:text-[40px] font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
          SOBRE MÍ
        </h2>
      </Reveal>

      {/* Top 2-Column Bio Card */}
      <Reveal delay={60}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Portrait / Monogram Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px] aspect-square rounded-3xl p-[2px] bg-gradient-to-br from-purple-500 via-indigo-500 to-cyan-400 shadow-[0_0_45px_rgba(168,85,247,0.28)]">
              <div className="w-full h-full rounded-[22px] bg-[#0d0225] flex flex-col items-center justify-center relative overflow-hidden p-6">
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-transparent to-cyan-500/20 pointer-events-none" />

                <div className="relative z-10 w-28 h-28 rounded-2xl border border-[#7042f861] bg-[#030014]/80 flex items-center justify-center shadow-inner">
                  <span className="text-4xl font-extrabold tracking-tighter bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    ALV
                  </span>
                </div>

                <p className="relative z-10 mt-4 font-mono text-xs text-slate-300">
                  @{PROFILE.handle}
                </p>
                <p className="relative z-10 text-xs text-slate-400 mt-0.5">
                  {PROFILE.location}
                </p>

                {/* Open to opportunities badge */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2A0E61] bg-[#030014]/90 backdrop-blur-md text-[11px] font-medium text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {PROFILE.availability}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bio Card + Metrics */}
          <div className="lg:col-span-7 rounded-2xl border border-[#2A0E61] bg-[#0d0225]/45 backdrop-blur-sm p-6 sm:p-8 space-y-6">
            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#2A0E61] bg-[#030014]/70 p-4"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Experience / Milestones Vertical Timeline */}
      <Reveal delay={100}>
        <div className="rounded-2xl border border-[#2A0E61] bg-[#0d0225]/40 backdrop-blur-sm p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-white mb-6">
            Trayectoria & Proyectos Recientes
          </h3>

          <div className="relative pl-6 sm:pl-8 space-y-7 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-purple-500 before:via-indigo-500/60 before:to-cyan-500/30">
            {EXPERIENCE_TIMELINE.map((item) => (
              <div key={`${item.org}-${item.role}`} className="relative group">
                {/* Hollow glowing node */}
                <span
                  className={`absolute -left-[23px] sm:-left-[31px] top-1.5 w-4 h-4 rounded-full border-2 bg-[#030014] transition-colors ${
                    item.current
                      ? 'border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                      : 'border-purple-500 group-hover:border-cyan-400'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-white">
                      {item.role}{' '}
                      <span className="text-purple-400 font-medium">· {item.org}</span>
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-cyan-400/90 shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default AboutSection;
