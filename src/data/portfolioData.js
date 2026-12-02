export const PROFILE = {
  name: 'Alejandro León Vega',
  shortName: 'Alejandro Vega',
  handle: 'Vega-coder',
  role: 'Desarrollador Full Stack & Arquitecto Frontend',
  headline: 'Construyo aplicaciones web rápidas, escalables y centradas en el negocio.',
  bio: 'Desarrollador especializado en React, Vite, Tailwind CSS y Supabase. Diseño desde sistemas administrativos multi-sede con pruebas automatizadas hasta experiencias web interactivas y plataformas con inteligencia artificial.',
  location: 'Colombia · Remoto',
  email: 'uwuzzzz07@gmail.com',
  githubUrl: 'https://github.com/Vega-coder',
  availability: 'Disponible para proyectos freelance y colaboraciones',
  stats: [
    { label: 'Repositorios en GitHub', value: '20+' },
    { label: 'Stack principal', value: 'React 19' },
    { label: 'Enfoque', value: 'Producto & UX' },
    { label: 'Despliegue', value: 'Vercel + Supabase' },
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
    title: 'OCAPLUS — POS & Gestión Gastronómica',
    subtitle: 'Sistema administrativo y punto de venta multi-sede',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    summary:
      'Plataforma integral de punto de venta, control de mesas, KDS para cocina/bar, inventario por recetas con cálculo de mermas, caja y reportes en tiempo real.',
    problem:
      'Los negocios gastronómicos necesitaban unificar pedidos en mesa, cocina, inventario de insumos con recetas y control financiero por turnos sin latencia ni pérdida de borradores.',
    solution:
      'Arquitectura modular en React 19 + Vite con contextos desacoplados, aislamiento multi-inquilino en Supabase, generación de tickets térmicos/PDF y suite de pruebas unitarias en Vitest.',
    highlights: [
      'POS interactivo con mapa de mesas, modificadores y división de cuentas',
      'Pantallas KDS dedicadas para Cocina y Bar con alertas sonoras',
      'Descuento automático de inventario por recetas y control de mermas',
      'Pruebas automatizadas con Vitest para pagos, recetas e inventario',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase', 'Vitest', 'Recharts', 'jsPDF'],
    githubUrl: null,
  },
  {
    id: 'sentinel-urbano-ia',
    title: 'SENTINEL URBANO IA',
    subtitle: 'Plataforma de Seguridad Urbana Inteligente con IA',
    category: 'Frontend & UI',
    visibility: 'Público',
    featured: true,
    year: '2026',
    summary:
      'Demo funcional e interactiva de monitoreo urbano inteligente asistida por IA para visualización de incidentes, alertas y análisis situacional.',
    problem:
      'Presentar de manera clara, visual e inmediata cómo los sistemas de análisis inteligente pueden asistir en la gestión y prevención de incidentes urbanos.',
    solution:
      'Interfaz tipada en TypeScript orientada a visualización operativa en tiempo real, con flujo interactivo de eventos y diseño oscuro de alto contraste.',
    highlights: [
      'Arquitectura tipada con TypeScript para mayor robustez',
      'Panel operativo interactivo de monitoreo y alertas',
      'Demo funcional optimizada para presentación y evaluación',
    ],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'IA Aplicada'],
    githubUrl: 'https://github.com/Vega-coder/sentinel-urbano-ia',
  },
  {
    id: 'aroma-premium',
    title: 'Aroma Premium — E-commerce de Perfumería',
    subtitle: 'Tienda en línea con Clean Architecture',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    summary:
      'E-commerce moderno para perfumería de alta gama construido bajo principios de Clean Architecture, catálogo filtrable y respaldo en Supabase.',
    problem:
      'Lograr una experiencia de compra fluida y elegante manteniendo la lógica de negocio desacoplada de la interfaz y preparada para crecer.',
    solution:
      'Separación estricta de capas (dominio, casos de uso, infraestructura y UI) sobre React + Vite + Tailwind CSS conectada a Supabase.',
    highlights: [
      'Implementación basada en Clean Architecture',
      'Catálogo dinámico con experiencia visual premium',
      'Integración con Supabase para persistencia y gestión',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Clean Architecture'],
    githubUrl: null,
  },
  {
    id: 'inversiones-beaver',
    title: 'Inversiones Beaver & Asociados S.A.S.',
    subtitle: 'Sitio web corporativo y catálogo arquitectónico',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: true,
    year: '2026',
    summary:
      'Portal corporativo y catálogo digital especializado en carpintería arquitectónica para la presentación de servicios, proyectos y contacto comercial.',
    problem:
      'Proyectar una identidad sólida y profesional en línea que exhiba acabados arquitectónicos y facilite la cotización con clientes.',
    solution:
      'Sitio web responsive de carga rápida en JavaScript moderno con catálogo organizado y navegación directa enfocada en conversión.',
    highlights: [
      'Catálogo estructurado de proyectos y carpintería arquitectónica',
      'Diseño corporativo responsive adaptado a móviles y escritorio',
      'Canales directos de contacto para clientes y constructoras',
    ],
    tech: ['JavaScript', 'React', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/Vega-coder/inversiones-beaver',
  },
  {
    id: 'oca-fundacion',
    title: 'OCA — Gestión para Fundación',
    subtitle: 'Sistema web de registro y consultas de personas',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: false,
    year: '2026',
    summary:
      'Aplicación web administrativa para el registro, seguimiento y consulta ágil de personas y programas sociales dentro de una fundación.',
    problem:
      'Centralizar expedientes e información de beneficiarios de forma segura, evitando hojas de cálculo dispersas y duplicidad de registros.',
    solution:
      'Interfaz ágil en React y Tailwind CSS conectada a Supabase con búsquedas instantáneas y control de acceso.',
    highlights: [
      'Búsqueda y filtrado rápido de registros',
      'Persistencia segura en la nube con Supabase',
      'Flujos simplificados para personal operativo',
    ],
    tech: ['React', 'Tailwind CSS', 'Supabase', 'JavaScript'],
    githubUrl: null,
  },
  {
    id: 'boda-daniela-lisandro',
    title: 'Invitación Interactiva Daniela & Lisandro',
    subtitle: 'Experiencia editorial web para evento especial',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: false,
    year: '2026',
    summary:
      'Invitación digital interactiva con estética editorial, cronograma del evento, ubicación y confirmación de asistencia.',
    problem:
      'Brindar a los invitados una experiencia memorable, accesible desde cualquier teléfono y fácil de compartir.',
    solution:
      'Diseño web artesanal con CSS personalizado, tipografía cuidada y microinteracciones fluidas sin dependencias pesadas.',
    highlights: [
      'Diseño mobile-first con estética editorial',
      'Secciones interactivas de itinerario y ubicación',
      'Rendimiento inmediato en dispositivos móviles',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Vega-coder/boda-daniela-lisandro',
  },
  {
    id: 'micarroaldia',
    title: 'MiCarroAlDia',
    subtitle: 'Aplicación web de control vehicular',
    category: 'Frontend & UI',
    visibility: 'Público',
    featured: false,
    year: '2026',
    summary:
      'Herramienta web enfocada en el control de mantenimientos, vencimientos y estado general de vehículos personales.',
    problem:
      'Recordar fechas clave de SOAT, revisión técnico-mecánica y mantenimientos preventivos sin depender de notas manuales.',
    solution:
      'Aplicación ligera en JavaScript para centralizar historial y alertas de seguimiento vehicular.',
    highlights: [
      'Registro organizado de historial y mantenimientos',
      'Interfaz clara orientada a consulta rápida',
      'Código abierto disponible en GitHub',
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Vega-coder/MiCarroAlDia',
  },
];

export const TECH_STACK = [
  {
    group: 'Frontend & UI',
    description: 'Interfaces reactivas, accesibles y de alto contraste.',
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
    group: 'Backend, Datos & Arquitectura',
    description: 'Persistencia segura, reglas de negocio y código mantenible.',
    items: [
      { name: 'Supabase (PostgreSQL & Auth)', level: 'Principal' },
      { name: 'Clean Architecture', level: 'Avanzado' },
      { name: 'Diseño Multi-tenant', level: 'Avanzado' },
      { name: 'APIs REST', level: 'Principal' },
      { name: 'C# / .NET MAUI', level: 'Intermedio' },
    ],
  },
  {
    group: 'Calidad, Utilidades & Despliegue',
    description: 'Flujo profesional de pruebas, linting y entrega continua.',
    items: [
      { name: 'Vitest', level: 'Avanzado' },
      { name: 'ESLint', level: 'Principal' },
      { name: 'Git & GitHub', level: 'Principal' },
      { name: 'Vercel', level: 'Principal' },
      { name: 'SweetAlert2 & Recharts', level: 'Avanzado' },
      { name: 'jsPDF (Reportes)', level: 'Avanzado' },
    ],
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: 'Arquitectura Modular',
    description:
      'Separación clara entre vistas, componentes reutilizables, servicios de datos y utilidades puras para escalar sin fricción.',
  },
  {
    title: 'Calidad Verificada',
    description:
      'Reglas estrictas de ESLint y pruebas unitarias con Vitest sobre lógica crítica antes de desplegar a producción.',
  },
  {
    title: 'Estética Dark & Alto Contraste',
    description:
      'Paletas oscuras limpias (slate profundo y acentos naranja de marca) pensadas para legibilidad prolongada y enfoque visual.',
  },
  {
    title: 'Despliegue SPA Listo para Producción',
    description:
      'Empaquetado optimizado con Vite y enrutamiento limpio con soporte nativo para Vercel.',
  },
];
