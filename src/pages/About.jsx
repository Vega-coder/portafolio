import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import Magnetic from '../components/motion/Magnetic';
import Reveal from '../components/motion/Reveal';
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
    title: 'Interfaz con ritmo y respuesta',
    description:
      'Jerarquía visual clara, microinteracciones con propósito, atajos de teclado y respuestas inmediatas ante cada acción del usuario.',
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
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-20">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <Reveal className="lg:col-span-7 space-y-6">
          <p className="font-mono text-xs text-brand">Perfil</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink leading-[1.08]">
            Diseño y código pensados para <span className="font-serif italic font-normal text-brand">durar</span> en producción.
          </h1>
          <div className="space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
            <p>
              Soy <span className="text-ink font-semibold">{PROFILE.name}</span> (@{PROFILE.handle}).
              Me especializo en aplicaciones web con React, Vite, Tailwind CSS y Supabase.
            </p>
            <p>
              He desarrollado desde sistemas administrativos y puntos de venta multi-sede como{' '}
              <span className="text-ink font-medium">OCAPLUS</span> hasta consolas
              interactivas con IA (<span className="text-ink font-medium">SENTINEL URBANO IA</span>),
              e-commerce bajo Clean Architecture y portales corporativos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Magnetic>
              <Link
                to="/proyectos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-paper hover:bg-brand text-xs font-semibold transition-colors"
              >
                <span>Ver proyectos</span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Magnetic>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-xs font-medium text-ink hover:text-brand"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
            </a>
          </div>
        </Reveal>

        {/* Interactive Workflow Explorer */}
        <Reveal className="lg:col-span-5" delay={100}>
          <div className="rounded-2xl border border-ink/15 bg-paper-alt/65 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-ink/10 pb-3">
              <span className="font-mono text-xs text-ink-muted">Proceso de trabajo</span>
              <span className="font-mono text-[11px] text-brand font-semibold">
                {WORKFLOW_STEPS[activeStep].step} / 0{WORKFLOW_STEPS.length}
              </span>
            </div>

            <div className="flex gap-1.5">
              {WORKFLOW_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex-1 py-1.5 rounded-full font-mono text-xs transition-all ${
                    activeStep === idx
                      ? 'bg-ink text-paper font-semibold'
                      : 'border border-ink/15 text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.step}
                </button>
              ))}
            </div>

            <div key={activeStep} className="space-y-2 pt-1 min-h-[108px] animate-reveal">
              <h2 className="font-serif italic text-2xl text-ink">
                {WORKFLOW_STEPS[activeStep].title}
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {WORKFLOW_STEPS[activeStep].description}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <TechStackSection onSelectProject={setDrawerProject} />
      </Reveal>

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
