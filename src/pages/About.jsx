import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import ProjectDrawer from '../components/portfolio/ProjectDrawer';
import TechStackSection from '../components/portfolio/TechStackSection';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Entender la operación real',
    description:
      'Antes de definir componentes o tablas, mapeo quién usa la herramienta, bajo qué presión trabaja y qué errores no se pueden permitir.',
  },
  {
    step: '02',
    title: 'Arquitectura simple y modular',
    description:
      'Contextos acotados, servicios de datos limpios y utilidades puras. Lo suficientemente ordenado para crecer sin sobreingeniería.',
  },
  {
    step: '03',
    title: 'Interfaz rápida e intencional',
    description:
      'Jerarquía visual clara, atajos de teclado cuando suman velocidad y respuestas inmediatas ante cada acción del usuario.',
  },
  {
    step: '04',
    title: 'Verificación y producción',
    description:
      'ESLint sin advertencias, pruebas unitarias con Vitest en la lógica sensible y despliegues limpios en Vercel.',
  },
];

const About = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [drawerProject, setDrawerProject] = useState(null);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-20">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <p className="font-mono text-xs text-brand">Sobre mí</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
            Construyo interfaces y sistemas pensados para el día a día.
          </h1>
          <div className="space-y-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            <p>
              Soy <span className="text-zinc-200 font-medium">{PROFILE.name}</span> (@{PROFILE.handle}).
              Me especializo en aplicaciones web con React, Vite, Tailwind CSS y Supabase.
            </p>
            <p>
              He desarrollado desde sistemas administrativos y puntos de venta multi-sede como{' '}
              <span className="text-zinc-200 font-medium">OCAPLUS</span> hasta consolas
              interactivas con IA (<span className="text-zinc-200 font-medium">SENTINEL URBANO IA</span>),
              e-commerce bajo Clean Architecture y portales corporativos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/proyectos"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
            >
              <span>Ver proyectos</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/10 bg-dark hover:border-white/25 text-xs font-medium text-zinc-200 transition-colors"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Workflow Explorer */}
        <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-dark/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
            <span className="font-mono text-xs text-zinc-400">Proceso de trabajo</span>
            <span className="font-mono text-[11px] text-brand">
              {WORKFLOW_STEPS[activeStep].step} / 0{WORKFLOW_STEPS.length}
            </span>
          </div>

          <div className="flex gap-1.5">
            {WORKFLOW_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`flex-1 py-1.5 rounded-md font-mono text-xs transition-colors ${
                  activeStep === idx
                    ? 'bg-brand text-white font-semibold'
                    : 'bg-darker text-zinc-500 hover:text-zinc-200'
                }`}
              >
                {item.step}
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-1 min-h-[104px]">
            <h2 className="text-base font-semibold text-white">
              {WORKFLOW_STEPS[activeStep].title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {WORKFLOW_STEPS[activeStep].description}
            </p>
          </div>
        </div>
      </section>

      <TechStackSection onSelectProject={setDrawerProject} />

      <ProjectDrawer
        project={drawerProject}
        projects={PROJECTS}
        onSelectProject={setDrawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </div>
  );
};

export default About;
