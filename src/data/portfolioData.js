export const PROFILE = {
  name: 'Alejandro León Vega',
  shortName: 'ALEJANDRO VEGA',
  handle: 'Vega-coder',
  role: 'Full-Stack & Frontend Developer',
  headline: 'Alejandro León Vega',
  bio: 'Desarrollo plataformas web completas, sistemas administrativos multi-sede y aplicaciones interactivas desde la arquitectura hasta producción.',
  aboutParagraphs: [
    'Soy desarrollador Full Stack especializado en React 19, Vite, Tailwind CSS, TypeScript y Supabase. Construyo software diseñado para operar bajo demanda real: puntos de venta, control de inventario por recetas, consolas de monitoreo con IA y comercios electrónicos con arquitectura limpia.',
    'Trabajo desde Colombia con disponibilidad para proyectos remotos, combinando interfaces rápidas, código modular y pruebas automatizadas con Vitest antes de cada despliegue.',
  ],
  location: 'Colombia · Remoto',
  timezone: 'America/Bogota',
  email: 'uwuzzzz07@gmail.com',
  githubUrl: 'https://github.com/Vega-coder',
  availability: 'Disponible para nuevos proyectos',
  stats: [
    { label: 'Repositorios en GitHub', value: '20+' },
    { label: 'Proyectos Clave', value: '7+' },
  ],
};

export const EXPERIENCE_TIMELINE = [
  {
    role: 'Arquitecto & Desarrollador Full Stack',
    org: 'OCAPLUS · Sistema POS Multi-sede',
    period: '2026 · Actual',
    current: true,
    summary:
      'Diseño e implementación integral de plataforma gastronómica con mapa de mesas, pantallas KDS de Cocina/Bar, inventario por recetas con mermas y pruebas en Vitest.',
  },
  {
    role: 'Desarrollador Frontend & TypeScript',
    org: 'SENTINEL URBANO IA',
    period: '2026',
    current: false,
    summary:
      'Consola táctica interactiva de seguridad urbana asistida por IA, enfocada en priorización de alertas y lectura operativa en tiempo real.',
  },
  {
    role: 'Desarrollador Clean Architecture',
    org: 'Aroma Premium · E-commerce',
    period: '2026',
    current: false,
    summary:
      'Tienda en línea estructurada por capas (Dominio, Casos de Uso, Infraestructura y UI) conectada a Supabase.',
  },
  {
    role: 'Desarrollador Web Corporativo',
    org: 'Inversiones Beaver & Asociados S.A.S.',
    period: '2026',
    current: false,
    summary:
      'Sitio web corporativo y catálogo de carpintería arquitectónica optimizado para dispositivos móviles y contacto comercial.',
  },
  {
    role: 'Desarrollador Full Stack',
    org: 'OCA Fundación & Aplicaciones Web',
    period: '2025 - 2026',
    current: false,
    summary:
      'Sistema de registro y consulta de beneficiarios para fundación, experiencias editoriales web y herramientas de gestión vehicular.',
  },
];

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
    subtitle: 'Sistema POS, KDS & Inventario Gastronómico Multi-sede',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'pos',
    previewAccent: 'from-purple-600/35 via-indigo-900/50 to-cyan-500/20',
    previewDomain: 'ocaplus.app',
    previewMetric: 'POS · KDS · Recetas',
    summary:
      'Punto de venta, mapa de mesas, comandas en Cocina/Bar, descuento automático por recetas y control de caja por turnos.',
    problem:
      'Unificar toma de pedidos, comandas en cocina y descuento real de insumos por receta sin frenar la operación en horas pico.',
    solution:
      'SPA en React 19 + Vite con borradores por mesa, aislamiento multi-inquilino en Supabase, impresión térmica 80mm y pruebas en Vitest.',
    highlights: [
      'Mapa de mesas con borradores automáticos y división de cuenta',
      'KDS separado para Cocina y Bar con alertas sonoras',
      'Descuento por recetas, mermas y pruebas unitarias en Vitest',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase', 'Vitest', 'Recharts', 'jsPDF'],
    githubUrl: null,
  },
  {
    id: 'sentinel-urbano-ia',
    code: '02',
    title: 'SENTINEL URBANO IA',
    subtitle: 'Plataforma Inteligente de Seguridad Urbana con IA',
    category: 'Frontend & UI',
    visibility: 'Público',
    featured: true,
    year: '2026',
    demoType: 'sentinel',
    previewAccent: 'from-cyan-500/30 via-slate-900/70 to-purple-600/25',
    previewDomain: 'sentinel-urbano-ia',
    previewMetric: 'TypeScript · IA Urbana',
    summary:
      'Demo funcional e interactiva de monitoreo urbano asistido por IA para clasificar alertas y visualizar zonas críticas.',
    problem:
      'Convertir flujos dispersos de reportes urbanos en una consola operativa clara y accionable en segundos.',
    solution:
      'Interfaz tipada en TypeScript con filtrado de incidentes por prioridad, estado en tiempo real y diseño de alto contraste.',
    highlights: [
      'Modelado estricto con TypeScript',
      'Simulación interactiva de alertas y priorización',
      'Consola táctica optimizada para lectura inmediata',
    ],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'IA Aplicada'],
    githubUrl: 'https://github.com/Vega-coder/sentinel-urbano-ia',
  },
  {
    id: 'aroma-premium',
    code: '03',
    title: 'Aroma Premium',
    subtitle: 'E-commerce de Perfumería · Clean Architecture',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'clean-arch',
    previewAccent: 'from-fuchsia-600/25 via-purple-950/60 to-amber-500/20',
    previewDomain: 'aroma-premium',
    previewMetric: 'Clean Architecture',
    summary:
      'Tienda en línea estructurada por capas (dominio, casos de uso, infraestructura y UI) con respaldo en Supabase.',
    problem:
      'Evitar que la lógica comercial de catálogo, precios y pedidos quede acoplada a componentes visuales.',
    solution:
      'Separación de responsabilidades bajo Clean Architecture sobre React + Vite + Tailwind y persistencia en Supabase.',
    highlights: [
      'Capas desacopladas de dominio, casos de uso e infraestructura',
      'Catálogo filtrable por familia olfativa y presentación',
      'Persistencia y gestión directa en Supabase',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Clean Architecture'],
    githubUrl: null,
  },
  {
    id: 'inversiones-beaver',
    code: '04',
    title: 'Inversiones Beaver',
    subtitle: 'Web Corporativa & Catálogo de Carpintería Arquitectónica',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: true,
    year: '2026',
    demoType: 'catalog',
    previewAccent: 'from-emerald-500/25 via-slate-900/70 to-purple-600/20',
    previewDomain: 'inversiones-beaver',
    previewMetric: 'Catálogo · S.A.S.',
    summary:
      'Portal corporativo y catálogo digital para exhibir proyectos de carpintería arquitectónica, acabados y contacto comercial.',
    problem:
      'Mostrar acabados y líneas de fabricación de forma ordenada y rápida para constructoras y clientes finales.',
    solution:
      'Catálogo modular en JavaScript y Tailwind con navegación directa por líneas arquitectónicas y carga inmediata.',
    highlights: [
      'Catálogo visual por tipo de proyecto y acabado',
      'Diseño responsive pensado para visitas en obra desde móvil',
      'Canales directos de cotización comercial',
    ],
    tech: ['JavaScript', 'React', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/Vega-coder/inversiones-beaver',
  },
  {
    id: 'oca-fundacion',
    code: '05',
    title: 'OCA Fundación',
    subtitle: 'Sistema Web de Gestión y Consultas de Personas',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: false,
    year: '2026',
    demoType: 'foundation',
    previewAccent: 'from-violet-600/30 via-indigo-950/70 to-pink-500/20',
    previewDomain: 'oca-fundacion',
    previewMetric: 'Gestión · Supabase',
    summary:
      'Sistema administrativo para registro, consulta rápida y seguimiento de beneficiarios en una fundación.',
    problem:
      'Reemplazar archivos manuales dispersos por un padrón unificado con búsqueda inmediata y permisos.',
    solution:
      'Aplicación web en React y Tailwind respaldada por Supabase con consultas instantáneas.',
    highlights: [
      'Búsqueda instantánea de beneficiarios',
      'Centralización segura en la nube con Supabase',
      'Flujos simples para operación diaria',
    ],
    tech: ['React', 'Tailwind CSS', 'Supabase', 'JavaScript'],
    githubUrl: null,
  },
  {
    id: 'boda-daniela-lisandro',
    code: '06',
    title: 'Daniela & Lisandro',
    subtitle: 'Invitación Digital Interactiva',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'event',
    previewAccent: 'from-rose-500/25 via-purple-950/60 to-cyan-500/20',
    previewDomain: 'boda-daniela-lisandro',
    previewMetric: 'UI Editorial · Evento',
    summary:
      'Invitación editorial web con itinerario, mapa, cuenta regresiva y confirmación de asistencia mobile-first.',
    problem:
      'Crear una pieza digital sobria y fácil de abrir desde cualquier enlace compartido por WhatsApp.',
    solution:
      'HTML, CSS artesanal y JavaScript ligero sin sobrecarga de dependencias.',
    highlights: [
      'Estética editorial adaptada a pantallas móviles',
      'Secciones interactivas de itinerario y ubicación',
      'Carga instantánea en navegador móvil',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Vega-coder/boda-daniela-lisandro',
  },
  {
    id: 'micarroaldia',
    code: '07',
    title: 'MiCarroAlDia',
    subtitle: 'Control de Mantenimientos y Documentos Vehiculares',
    category: 'Frontend & UI',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'vehicle',
    previewAccent: 'from-sky-500/25 via-slate-900/70 to-indigo-600/25',
    previewDomain: 'micarroaldia',
    previewMetric: 'Web App · JavaScript',
    summary:
      'Aplicación web ligera para llevar el historial de mantenimientos, SOAT y técnico-mecánica al día.',
    problem:
      'Controlar vencimientos y servicios preventivos de un vehículo sin depender de notas sueltas.',
    solution:
      'Interfaz directa en JavaScript con estado de vigencias y registro cronológico.',
    highlights: [
      'Seguimiento de vencimientos clave',
      'Historial ordenado por kilometraje y fecha',
      'Repositorio público disponible en GitHub',
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Vega-coder/MiCarroAlDia',
  },
];

export const TECH_STACK = [
  {
    group: 'Frontend & UI',
    description: 'Interfaces rápidas, accesibles y reactivas.',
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
    title: 'Arquitectura Modular',
    description:
      'Separación limpia entre vistas, servicios de datos y utilidades puras para escalar sin fricción.',
  },
  {
    title: 'Calidad Verificada',
    description:
      'Reglas estrictas de ESLint y pruebas unitarias con Vitest sobre lógica crítica de negocio.',
  },
  {
    title: 'Interfaces Rápidas',
    description:
      'Experiencias SPA responsivas optimizadas con Vite y Tailwind CSS.',
  },
  {
    title: 'Despliegue Continuo',
    description:
      'Flujo profesional en Git/GitHub y publicación inmediata en Vercel.',
  },
];
