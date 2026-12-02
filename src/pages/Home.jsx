import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiCode,
  FiFolder,
  FiGithub,
  FiMail,
  FiShield,
  FiZap,
} from 'react-icons/fi';
import { ENGINEERING_PILLARS, PROFILE, PROJECTS } from '../data/portfolioData';
import { getFeaturedProjects } from '../utils/portfolioHelpers';
import ProjectCard from '../components/portfolio/ProjectCard';
import ProjectDetailModal from '../components/portfolio/ProjectDetailModal';
import TechStackSection from '../components/portfolio/TechStackSection';

const Home = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProjects = getFeaturedProjects(PROJECTS);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-20">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/10 border border-brand/30 text-brand text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
            Hola, soy{' '}
            <span className="text-brand">{PROFILE.name}</span>.
            <span className="block text-slate-300 text-2xl sm:text-3xl font-bold mt-3">
              {PROFILE.role}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/proyectos"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm shadow-lg shadow-brand/25 transition-all"
            >
              <FiFolder className="w-4 h-4" />
              <span>Explorar proyectos</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 bg-dark hover:border-brand/60 hover:text-brand text-slate-100 font-bold text-sm transition-colors"
            >
              <FiMail className="w-4 h-4" />
              <span>Hablemos</span>
            </Link>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-800 bg-darker hover:border-slate-600 text-slate-300 hover:text-white font-semibold text-sm transition-colors"
            >
              <FiGithub className="w-4 h-4" />
              <span>@{PROFILE.handle}</span>
            </a>
          </div>
        </div>

        {/* Technical Profile Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-dark/90 p-6 shadow-2xl shadow-black/40 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-brand/10 blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                stack.config.js
              </span>
            </div>

            <div className="font-mono text-xs sm:text-sm space-y-2 text-slate-300">
              <p>
                <span className="text-brand">const</span> developer = {'{'}
              </p>
              <p className="pl-4">
                handle: <span className="text-emerald-400">&apos;{PROFILE.handle}&apos;</span>,
              </p>
              <p className="pl-4">
                core: [<span className="text-amber-300">&apos;React 19&apos;</span>,{' '}
                <span className="text-amber-300">&apos;Vite&apos;</span>,{' '}
                <span className="text-amber-300">&apos;Tailwind&apos;</span>],
              </p>
              <p className="pl-4">
                backend: <span className="text-emerald-400">&apos;Supabase + RLS&apos;</span>,
              </p>
              <p className="pl-4">
                testing: <span className="text-emerald-400">&apos;Vitest + ESLint&apos;</span>,
              </p>
              <p className="pl-4">
                deploy: <span className="text-emerald-400">&apos;Vercel&apos;</span>,
              </p>
              <p>{'};'}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-slate-800">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-darker/90 border border-slate-800/80 p-3"
                >
                  <p className="text-base font-extrabold text-white">{stat.value}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Proyectos Destacados
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Soluciones reales en producción y demo
            </h2>
          </div>

          <Link
            to="/proyectos"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors"
          >
            <span>Ver todos ({PROJECTS.length})</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </section>

      {/* Engineering Pillars */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-brand">
            Forma de Trabajo
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Cómo construyo software confiable
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENGINEERING_PILLARS.map((pillar, index) => {
            const icons = [FiCode, FiCheckCircle, FiShield, FiZap];
            const Icon = icons[index % icons.length];
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-800 bg-dark/70 p-5 space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-brand/15 border border-brand/30 flex items-center justify-center text-brand">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tech Stack */}
      <TechStackSection />

      {/* Final CTA */}
      <section className="rounded-2xl border border-brand/30 bg-gradient-to-br from-dark via-dark to-brand/10 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            ¿Tienes un proyecto o sistema en mente?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Desde aplicaciones administrativas y e-commerce hasta plataformas web a medida.
            Conversemos sobre tu idea y cómo llevarla a producción.
          </p>
        </div>

        <Link
          to="/contacto"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm shadow-lg shadow-brand/25 shrink-0 transition-all"
        >
          <FiMail className="w-4 h-4" />
          <span>Enviar mensaje</span>
        </Link>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Home;
