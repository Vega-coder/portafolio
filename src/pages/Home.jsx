import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';
import BlackHoleHorizon from '../components/cosmic/BlackHoleHorizon';
import HeroOrbitalRadar from '../components/cosmic/HeroOrbitalRadar';
import AboutSection from '../components/cosmic/AboutSection';
import ProjectsSection from '../components/cosmic/ProjectsSection';
import SkillsSection from '../components/cosmic/SkillsSection';
import ContactUplinkSection from '../components/cosmic/ContactUplinkSection';
import StarshipFooter from '../components/cosmic/StarshipFooter';

const Home = ({ initialSection = null }) => {
  const { onOpenProject, scrollToSection } = useOutletContext() || {};

  useEffect(() => {
    if (!initialSection) return;
    const timer = setTimeout(() => {
      document.getElementById(initialSection)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(timer);
  }, [initialSection]);

  return (
    <div>
      {/* Hero Section (#home) with Animated Gargantua Black Hole at top */}
      <section
        id="home"
        className="relative min-h-[100vh] pt-44 sm:pt-56 pb-16 flex items-center"
      >
        <BlackHoleHorizon />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          <div className="lg:col-span-7 space-y-6 animate-reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#7042f861] bg-[#0d0225]/80 text-xs font-medium text-purple-200 shadow-[0_0_20px_rgba(112,66,248,0.2)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{PROFILE.role}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-r from-white via-purple-200 to-cyan-400 bg-clip-text text-transparent">
              {PROFILE.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection?.('contact')}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-sm font-semibold shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:opacity-90 transition-opacity"
              >
                Conectar
              </button>

              <button
                type="button"
                onClick={() => scrollToSection?.('projects')}
                className="px-6 py-3 rounded-full border border-[#7042f861] bg-[#0d0225]/70 hover:border-cyan-400 text-sm font-semibold text-white transition-colors"
              >
                Ver Proyectos
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroOrbitalRadar />
          </div>
        </div>
      </section>

      <AboutSection />

      <ProjectsSection onOpenProject={onOpenProject} />

      <SkillsSection onOpenProject={onOpenProject} />

      <ContactUplinkSection />

      <StarshipFooter onNavigateSection={scrollToSection} />
    </div>
  );
};

export default Home;
