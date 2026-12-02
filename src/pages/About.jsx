import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiGithub, FiLayers, FiTerminal } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import TechStackSection from '../components/portfolio/TechStackSection';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Análisis del dominio',
    description:
      'Entiendo los flujos operativos reales del negocio (ventas, inventarios, permisos o experiencia de cliente) antes de escribir código.',
  },
  {
    step: '02',
    title: 'Arquitectura modular en React',
    description:
      'Organizo el proyecto por contextos, servicios, páginas y utilidades puras, reutilizando patrones sólidos como en OCAPLUS.',
  },
  {
    step: '03',
    title: 'Diseño de interfaz y feedback claro',
    description:
      'Interfaces responsive con Tailwind CSS, iconografía consistente y confirmaciones claras con SweetAlert2 para evitar errores operativos.',
  },
  {
    step: '04',
    title: 'Pruebas y despliegue continuo',
    description:
      'Validación con ESLint y pruebas unitarias en Vitest, empaquetado con Vite y publicación lista para Vercel.',
  },
];

const About = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">
            Sobre mí
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Diseño y desarrollo software web orientado a resultados reales.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Soy <strong className="text-white">{PROFILE.name}</strong> ({PROFILE.handle}),
            desarrollador enfocado en construir aplicaciones web completas con{' '}
            <strong className="text-white">React 19, Vite, Tailwind CSS y Supabase</strong>.
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Mi experiencia abarca desde sistemas administrativos exigentes como{' '}
            <strong className="text-white">OCAPLUS</strong> (con POS, KDS, recetas, turnos y
            múltiples roles) hasta plataformas interactivas con IA como{' '}
            <strong className="text-white">SENTINEL URBANO IA</strong> y sitios corporativos a
            medida.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/proyectos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-bold transition-colors"
            >
              <span>Ver proyectos</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 bg-dark hover:border-brand/60 text-slate-200 text-sm font-bold transition-colors"
            >
              <FiGithub className="w-4 h-4" />
              <span>Perfil en GitHub</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-dark/80 p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand font-bold text-sm">
            <FiTerminal className="w-4 h-4" />
            <span>Base técnica de este portafolio</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Este portafolio replica intencionalmente la arquitectura y el stack de{' '}
            <span className="text-slate-200 font-semibold">OCAPLUS</span> para garantizar
            consistencia, velocidad y mantenibilidad:
          </p>
          <ul className="space-y-2.5 text-xs text-slate-200">
            {[
              'React 19 + React Router v7 para navegación SPA fluida',
              'Vite 8 con compilación ultrarrápida y HMR',
              'Tailwind CSS v3 con paleta dark/darker y acento #ff6b00',
              'Vitest + ESLint para calidad y pruebas automatizadas',
              'Configuración vercel.json lista para despliegue inmediato',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <FiCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Workflow */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-brand text-xs font-bold uppercase tracking-widest">
          <FiLayers className="w-4 h-4" />
          <span>Metodología de desarrollo</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-800 bg-dark/70 p-5 space-y-3"
            >
              <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-brand/15 text-brand border border-brand/25">
                Paso {item.step}
              </span>
              <h2 className="text-base font-bold text-white">{item.title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <TechStackSection />
    </div>
  );
};

export default About;
