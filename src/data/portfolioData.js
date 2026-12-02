export const PROFILE = {
  name: 'Alejandro León Vega',
  shortName: 'Alejandro Vega',
  handle: 'Vega-coder',
  role: 'Desarrollador Full Stack',
  headline: 'Diseño y construyo software web rápido, claro y hecho para usarse todos los días.',
  bio: 'Trabajo con React, TypeScript, Tailwind CSS y Supabase. Convierto procesos complejos —puntos de venta, inventarios, plataformas con IA— en interfaces directas con criterio visual.',
  location: 'Colombia',
  timezone: 'America/Bogota',
  email: 'uwuzzzz07@gmail.com',
  githubUrl: 'https://github.com/Vega-coder',
  availability: 'Disponible para nuevos proyectos',
  stats: [
    { label: 'Repositorios', value: '20+' },
    { label: 'Core', value: 'React 19' },
    { label: 'Backend', value: 'Supabase' },
    { label: 'Testing', value: 'Vitest' },
  ],
};

export const PROJECT_CATEGORIES = [
  'Todos',
  'Full Stack',
  'Frontend & UI',
  'Corporativo & Web',
];

export const PROJECTS = [
  {
    id: 'ocaplus',
    code: '01',
    title: 'OCAPLUS',
    subtitle: 'Sistema POS y operación gastronómica multi-sede',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'pos',
    theme: {
      bg: '#1c1410',
      ink: '#f7f1e8',
      muted: '#b9aa9c',
      accent: '#ff5c1a',
      badge: 'POS · KDS · Inventario',
    },
    summary:
      'Punto de venta, mapa de mesas, pantallas de cocina y bar (KDS), descuento de inventario por recetas y control de caja por turnos.',
    problem:
      'Unificar toma de pedidos, comandas en cocina y descuento real de insumos por receta sin frenar la operación en horas pico.',
    solution:
      'Aplicación SPA en React 19 + Vite con borradores persistentes por mesa, aislamiento multi-inquilino en Supabase, impresión térmica 80mm y pruebas unitarias en Vitest.',
    highlights: [
      'Mapa de mesas con borradores automáticos y división de cuenta',
      'KDS separado para Cocina y Bar con alertas sonoras',
      'Propagación de costos de compra hacia recetas y mermas',
      'Suite Vitest para pagos, lotes de producción y deducciones',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase', 'Vitest', 'Recharts', 'jsPDF'],
    githubUrl: null,
  },
  {
    id: 'sentinel-urbano-ia',
    code: '02',
    title: 'SENTINEL URBANO IA',
    subtitle: 'Plataforma interactiva de seguridad urbana',
    category: 'Frontend & UI',
    visibility: 'Público',
    featured: true,
    year: '2026',
    demoType: 'sentinel',
    theme: {
      bg: '#0f1c2e',
      ink: '#eef4fb',
      muted: '#9bb0ca',
      accent: '#5ea8ff',
      badge: 'TypeScript · IA Urbana',
    },
    summary:
      'Demo interactiva de monitoreo urbano asistido por IA para clasificar alertas, priorizar incidentes y visualizar zonas críticas.',
    problem:
      'Convertir flujos dispersos de reportes urbanos en una consola operativa clara y accionable en segundos.',
    solution:
      'Interfaz tipada en TypeScript con filtrado de incidentes por prioridad, estado en tiempo real y lectura rápida de alto contraste.',
    highlights: [
      'Modelado estricto con TypeScript',
      'Simulación interactiva de alertas y priorización',
      'Diseño táctico de baja fatiga visual',
    ],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'IA Aplicada'],
    githubUrl: 'https://github.com/Vega-coder/sentinel-urbano-ia',
  },
  {
    id: 'aroma-premium',
    code: '03',
    title: 'Aroma Premium',
    subtitle: 'E-commerce de perfumería · Clean Architecture',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'clean-arch',
    theme: {
      bg: '#241e18',
      ink: '#f6efe4',
      muted: '#bfb2a0',
      accent: '#e09f5a',
      badge: 'E-commerce · Clean Arch',
    },
    summary:
      'Tienda en línea estructurada por capas (dominio, casos de uso, infraestructura y UI) con catálogo filtrable y respaldo en Supabase.',
    problem:
      'Evitar que la lógica comercial de catálogo, precios y pedidos quede acoplada a componentes visuales.',
    solution:
      'Separación de responsabilidades bajo Clean Architecture sobre React + Vite + Tailwind y persistencia en Supabase.',
    highlights: [
      'Capas desacopladas de dominio, casos de uso e infraestructura',
      'Catálogo filtrable por familia olfativa y presentación',
      'Integración directa con Supabase',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Clean Architecture'],
    githubUrl: null,
  },
  {
    id: 'inversiones-beaver',
    code: '04',
    title: 'Inversiones Beaver & Asociados',
    subtitle: 'Web corporativa y catálogo de carpintería arquitectónica',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: true,
    year: '2026',
    demoType: 'catalog',
    theme: {
      bg: '#18241d',
      ink: '#eff4ef',
      muted: '#a3b8ab',
      accent: '#d97736',
      badge: 'Catálogo · Carpintería',
    },
    summary:
      'Sitio corporativo y catálogo digital para exhibir proyectos de carpintería arquitectónica, acabados y contacto comercial.',
    problem:
      'Mostrar acabados y líneas de fabricación de forma ordenada y rápida para constructoras y clientes finales.',
    solution:
      'Catálogo modular en JavaScript y Tailwind con navegación directa por líneas arquitectónicas y tiempos de carga mínimos.',
    highlights: [
      'Catálogo visual por tipo de proyecto y acabado',
      'Diseño responsive pensado para visitas en obra desde móvil',
      'Contacto directo sin pasos innecesarios',
    ],
    tech: ['JavaScript', 'React', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/Vega-coder/inversiones-beaver',
  },
  {
    id: 'oca-fundacion',
    code: '05',
    title: 'OCA Fundación',
    subtitle: 'Sistema web de gestión y consulta de personas',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: false,
    year: '2026',
    demoType: 'foundation',
    theme: {
      bg: '#26141a',
      ink: '#f9eff2',
      muted: '#c5a5b0',
      accent: '#f472b6',
      badge: 'Gestión Social · Supabase',
    },
    summary:
      'Sistema administrativo para registro, consulta rápida y seguimiento de beneficiarios en una fundación.',
    problem:
      'Reemplazar archivos manuales dispersos por un padrón unificado con búsqueda inmediata y permisos.',
    solution:
      'Aplicación web en React y Tailwind respaldada por Supabase con consultas instantáneas.',
    highlights: [
      'Búsqueda instantánea de beneficiarios',
      'Centralización segura en Supabase',
      'Flujos simples para operación diaria',
    ],
    tech: ['React', 'Tailwind CSS', 'Supabase', 'JavaScript'],
    githubUrl: null,
  },
  {
    id: 'boda-daniela-lisandro',
    code: '06',
    title: 'Daniela & Lisandro',
    subtitle: 'Invitación digital interactiva',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'event',
    theme: {
      bg: '#281e1c',
      ink: '#fbf3f1',
      muted: '#ceb8b3',
      accent: '#e8907e',
      badge: 'Editorial · Evento',
    },
    summary:
      'Invitación editorial web con itinerario, mapa, cuenta regresiva y confirmación de asistencia mobile-first.',
    problem:
      'Crear una pieza digital sobria y fácil de abrir desde cualquier enlace compartido por WhatsApp.',
    solution:
      'HTML, CSS artesanal y JavaScript ligero sin sobrecarga de frameworks pesados.',
    highlights: [
      'Estética editorial adaptada a pantallas móviles',
      'Secciones interactivas de itinerario y ubicación',
      'Carga instantánea',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Vega-coder/boda-daniela-lisandro',
  },
  {
    id: 'micarroaldia',
    code: '07',
    title: 'MiCarroAlDia',
    subtitle: 'Control de mantenimientos y documentos vehiculares',
    category: 'Frontend & UI',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'vehicle',
    theme: {
      bg: '#131d26',
      ink: '#eef3f7',
      muted: '#9db0c0',
      accent: '#ff6b35',
      badge: 'Web App · Utilidad',
    },
    summary:
      'Aplicación web ligera para llevar el historial de mantenimientos, SOAT y técnico-mecánica al día.',
    problem:
      'Controlar vencimientos y servicios preventivos de un vehículo sin depender de notas sueltas.',
    solution:
      'Interfaz directa en JavaScript con estado de vigencias y registro cronológico.',
    highlights: [
      'Seguimiento de vencimientos clave',
      'Historial ordenado por kilometraje y fecha',
      'Código abierto en GitHub',
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Vega-coder/MiCarroAlDia',
  },
];

export const TECH_STACK = [
  {
    group: 'Frontend & UI',
    description: 'Interfaces rápidas, accesibles y de lectura clara.',
    items: [
      { name: 'React 19', level: 'Principal' },
      { name: 'Vite', level: 'Principal' },
      { name: 'Tailwind CSS', level: 'Principal' },
      { name: 'JavaScript ES6+', level: 'Principal' },
      { name: 'TypeScript', level: 'Avanzado' },
      { name: 'React Router v7', level: 'Principal' },
    ],
  },
  {
    group: 'Datos & Arquitectura',
    description: 'Modelado de dominio, persistencia y reglas claras.',
    items: [
      { name: 'Supabase', level: 'Principal' },
      { name: 'Clean Architecture', level: 'Avanzado' },
      { name: 'Multi-tenant & RLS', level: 'Avanzado' },
      { name: 'APIs REST', level: 'Principal' },
      { name: 'C# / .NET MAUI', level: 'Intermedio' },
    ],
  },
  {
    group: 'Calidad & Entrega',
    description: 'Código verificado antes de llegar a producción.',
    items: [
      { name: 'Vitest', level: 'Avanzado' },
      { name: 'ESLint', level: 'Principal' },
      { name: 'Git & GitHub', level: 'Principal' },
      { name: 'Vercel', level: 'Principal' },
      { name: 'SweetAlert2 & Recharts', level: 'Avanzado' },
      { name: 'jsPDF', level: 'Avanzado' },
    ],
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: 'Menos ruido, más utilidad',
    description:
      'Cada pantalla responde a una tarea concreta del usuario. Sin adornos que estorben la lectura ni flujos redundantes.',
  },
  {
    title: 'Lógica desacoplada',
    description:
      'Separación entre estado de UI, servicios de datos y funciones puras para mantener y testear sin romper el resto.',
  },
  {
    title: 'Validado con Vitest',
    description:
      'Reglas sensibles —pagos, inventario, filtros y validaciones— cubiertas con pruebas unitarias rápidas.',
  },
  {
    title: 'Entrega continua',
    description:
      'Builds ligeros en Vite, linting estricto y rutas SPA configuradas para producción en Vercel.',
  },
];
