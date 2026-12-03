export const PROFILE = {
  name: 'Alejandro León Vega',
  shortName: 'ALEJANDRO VEGA',
  handle: 'Vega-coder',
  role: 'Full-Stack, Web & .NET Developer',
  headline: 'Alejandro León Vega',
  bio: 'Desarrollo plataformas web completas, ecosistemas SaaS multi-tenant (.NET + React), sistemas POS, e-commerce con arquitectura limpia y aplicaciones móviles.',
  aboutParagraphs: [
    'Soy desarrollador Full Stack especializado en React 19, Vite, Tailwind CSS, TypeScript y Supabase, además de experiencia en ecosistemas empresariales con .NET 10 (C#), Blazor, EF Core y .NET MAUI.',
    'He construido desde plataformas SaaS multi-tenant (Systime) y sistemas gastronómicos multi-sede (OCAPLUS) hasta comercios electrónicos con Clean Architecture (CANRES Viandes, Aroma Premium), consolas con IA (SENTINEL URBANO IA) y apps móviles con Expo/Capacitor.',
  ],
  location: 'Colombia · Remoto',
  timezone: 'America/Bogota',
  email: 'uwuzzzz07@gmail.com',
  githubUrl: 'https://github.com/Vega-coder',
  availability: 'Disponible para nuevos proyectos',
  stats: [
    { label: 'Repositorios en GitHub', value: '25+' },
    { label: 'Proyectos en Portafolio', value: '16' },
  ],
};

export const EXPERIENCE_TIMELINE = [
  {
    role: 'Desarrollador Full Stack (.NET & Web)',
    org: 'Systime Platform · org-systime',
    period: '2025 - 2026',
    current: true,
    summary:
      'Plataforma SaaS multi-tenant para gestión de activos, órdenes de trabajo, inventario, tableros operativos y servicios en tiempo real sobre .NET 10, Blazor, SignalR, EF Core, MAUI y CQRS.',
  },
  {
    role: 'Arquitecto & Desarrollador Full Stack',
    org: 'OCAPLUS · Sistema POS Multi-sede',
    period: '2026 · Actual',
    current: true,
    summary:
      'Plataforma gastronómica con mapa de mesas, KDS de Cocina/Bar, descuento de inventario por recetas con mermas, caja por turnos y pruebas automatizadas en Vitest.',
  },
  {
    role: 'Desarrollador Frontend & IA',
    org: 'SENTINEL URBANO IA',
    period: '2026',
    current: false,
    summary:
      'Consola táctica interactiva de seguridad urbana asistida por IA en TypeScript, enfocada en priorización de alertas y lectura operativa en tiempo real.',
  },
  {
    role: 'Arquitecto E-commerce (Clean Architecture)',
    org: 'CANRES Viandes · Aroma Premium · NASAN Colombia',
    period: '2026',
    current: false,
    summary:
      'Comercios electrónicos y catálogos en React 19 + Vite + Tailwind CSS + Supabase con arquitectura limpia, feeds SEO y pruebas unitarias.',
  },
  {
    role: 'Desarrollador Web & Móvil',
    org: 'ONION · OCA Suite · Inversiones Beaver · Figueroa',
    period: '2025 - 2026',
    current: false,
    summary:
      'Marketplace multi-rol con Capacitor Android, apps Expo React Native de inventario, portales corporativos y sistemas administrativos para fundaciones e industria alimentaria.',
  },
];

export const PROJECT_CATEGORIES = [
  'Todos',
  'Full Stack',
  'Frontend & UI',
  'Corporativo & Web',
  'Móvil & .NET',
];

export const PROJECTS = [
  {
    id: 'systime',
    code: '01',
    title: 'Systime Platform',
    subtitle: 'Plataforma SaaS Multi-Tenant de Gestión de Activos, Órdenes y Procesos',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'clean-arch',
    previewAccent: 'from-indigo-600/40 via-purple-900/60 to-cyan-500/25',
    previewDomain: 'org-systime/systime',
    previewMetric: '.NET 10 · Blazor · MAUI',
    summary:
      'Plataforma empresarial multi-tenant con órdenes de trabajo, inventario, tableros operativos, OCR/IA, SignalR en tiempo real y cliente móvil MAUI.',
    problem:
      'Coordinar múltiples áreas operativas (inventario, procesos, entregas, tableros de control y trazabilidad) con estricto aislamiento multi-inquilino.',
    solution:
      'Arquitectura modular en .NET 10 (C# 14) con Minimal API, GraphQL, SignalR, CQRS (MediatR), EF Core, Blazor Web App y .NET MAUI.',
    highlights: [
      'Arquitectura multi-tenant con bounded contexts aislados',
      'Backend .NET 10 con Minimal API, GraphQL, SignalR y CQRS',
      'Clientes Web (Blazor) y Móvil (.NET MAUI) + pruebas MSTest',
    ],
    tech: ['C# / .NET 10', 'Blazor', '.NET MAUI', 'GraphQL', 'SignalR', 'EF Core', 'TypeScript'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'ocaplus',
    code: '02',
    title: 'OCAPLUS',
    subtitle: 'Sistema POS, KDS & Inventario Gastronómico Multi-sede',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'pos',
    previewAccent: 'from-purple-600/35 via-indigo-900/50 to-cyan-500/20',
    previewDomain: 'ocaplus-xi.vercel.app',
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
    liveUrl: 'https://ocaplus-xi.vercel.app',
  },
  {
    id: 'sentinel-urbano-ia',
    code: '03',
    title: 'SENTINEL URBANO IA',
    subtitle: 'Plataforma Inteligente de Seguridad Urbana con IA',
    category: 'Frontend & UI',
    visibility: 'Público',
    featured: true,
    year: '2026',
    demoType: 'sentinel',
    previewAccent: 'from-cyan-500/30 via-slate-900/70 to-purple-600/25',
    previewDomain: 'sentinel-urbano-ia.vercel.app',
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
    liveUrl: 'https://sentinel-urbano-ia.vercel.app',
  },
  {
    id: 'canres-viandes',
    code: '04',
    title: 'CANRES Viandes',
    subtitle: 'E-commerce de Carnicería Artesanal & Charcutería',
    category: 'Full Stack',
    visibility: 'Público',
    featured: true,
    year: '2026',
    demoType: 'clean-arch',
    previewAccent: 'from-rose-600/30 via-purple-950/60 to-amber-500/20',
    previewDomain: 'canres-viandes.vercel.app',
    previewMetric: 'Clean Arch · SEO · Vitest',
    summary:
      'E-commerce especializado en cortes premium y charcutería artesanal bajo arquitectura limpia hexagonal, prerendering SEO y feeds comerciales.',
    problem:
      'Ofrecer una experiencia de compra de alta gama con posicionamiento SEO en SPA y lógica de catálogo desacoplada.',
    solution:
      'Clean Architecture hexagonal sobre React + Vite + Tailwind, generación automática de sitemap/Google Merchant feed, prerendering y Vitest.',
    highlights: [
      'Arquitectura hexagonal limpia y escalable',
      'Prerendering estático de fichas y feed Google Merchant',
      'Suite de pruebas unitarias con Vitest',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Clean Architecture', 'Vitest', 'Vercel'],
    githubUrl: 'https://github.com/Vega-coder/canres-viandes',
    liveUrl: 'https://canres-viandes.vercel.app',
  },
  {
    id: 'aroma-premium',
    code: '05',
    title: 'Aroma Premium',
    subtitle: 'E-commerce de Perfumería · Clean Architecture',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'clean-arch',
    previewAccent: 'from-fuchsia-600/25 via-purple-950/60 to-amber-500/20',
    previewDomain: 'aroma-premium.vercel.app',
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
    liveUrl: 'https://aroma-premium.vercel.app',
  },
  {
    id: 'onion',
    code: '06',
    title: 'ONION · Marketplace Multi-Rol',
    subtitle: 'Plataforma E-commerce con Roles, Geolocalización y App Android',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: true,
    year: '2026',
    demoType: 'pos',
    previewAccent: 'from-amber-500/30 via-purple-950/60 to-cyan-500/20',
    previewDomain: 'ocafood.vercel.app',
    previewMetric: 'React · Supabase · Capacitor',
    summary:
      'Marketplace completo con roles de Comprador, Vendedor y SuperAdmin, autenticación, geolocalización y compilación nativa Android.',
    problem:
      'Gestionar publicación de vendedores, órdenes de compradores y control global en una sola plataforma web y móvil.',
    solution:
      'React + Tailwind + Supabase (PostgreSQL/Auth) empaquetado con Capacitor Android y despliegue en Cloudflare/Vercel.',
    highlights: [
      'Sistema avanzado de roles: Comprador, Vendedor y SuperAdmin',
      'Integración con Capacitor Android y geolocalización',
      'Persistencia y reglas de seguridad en Supabase',
    ],
    tech: ['React', 'Tailwind CSS', 'Supabase', 'Capacitor Android', 'Vite'],
    githubUrl: null,
    liveUrl: 'https://ocafood.vercel.app',
  },
  {
    id: 'nasan-colombia',
    code: '07',
    title: 'NASAN Colombia',
    subtitle: 'E-commerce y Catálogo de Maquinaria para Reparación Móvil',
    category: 'Full Stack',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'catalog',
    previewAccent: 'from-sky-500/30 via-indigo-950/70 to-purple-600/25',
    previewDomain: 'nasan-colombia.vercel.app',
    previewMetric: 'React 19 · Catálogo Técnico',
    summary:
      'Tienda y catálogo oficial de prensadoras, laminadoras, autoclaves, insumos y baterías para laboratorios técnicos.',
    problem:
      'Presentar especificaciones técnicas de maquinaria especializada de forma clara para talleres en toda Colombia.',
    solution:
      'Aplicación SPA con React 19, Vite, Tailwind CSS, React Router, respaldo Supabase y pruebas con Vitest.',
    highlights: [
      'Catálogo técnico de maquinaria especializada e insumos',
      'Navegación SPA con React Router 7',
      'Arquitectura alineada con ESLint y Vitest',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase', 'React Router', 'Vitest'],
    githubUrl: 'https://github.com/Vega-coder/nasan-colombia',
    liveUrl: 'https://nasan-colombia.vercel.app',
  },
  {
    id: 'inversiones-beaver',
    code: '08',
    title: 'Inversiones Beaver',
    subtitle: 'Web Corporativa & Catálogo de Carpintería Arquitectónica',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'catalog',
    previewAccent: 'from-emerald-500/25 via-slate-900/70 to-purple-600/20',
    previewDomain: 'inversiones-beaver.vercel.app',
    previewMetric: 'Catálogo · S.A.S.',
    summary:
      'Portal corporativo y catálogo digital para exhibir proyectos de carpintería arquitectónica, acabados y contacto comercial.',
    problem:
      'Mostrar acabados y líneas de fabricación de forma ordenada y rápida para constructoras y clientes finales.',
    solution:
      'Catálogo modular en React y Tailwind con navegación directa por líneas arquitectónicas y carga inmediata.',
    highlights: [
      'Catálogo visual por tipo de proyecto y acabado',
      'Diseño responsive pensado para visitas en obra desde móvil',
      'Canales directos de cotización comercial',
    ],
    tech: ['JavaScript', 'React', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/Vega-coder/inversiones-beaver',
    liveUrl: 'https://inversiones-beaver.vercel.app',
  },
  {
    id: 'figueroa',
    code: '09',
    title: 'Gemberth Figueroa · Diario Editorial',
    subtitle: 'Recreación Editorial Moderna con Stack React 19',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'event',
    previewAccent: 'from-violet-600/30 via-slate-900/70 to-cyan-500/20',
    previewDomain: 'figueroa-eta.vercel.app',
    previewMetric: 'Blog · Editorial SPA',
    summary:
      'Diario editorial digital construido sobre React 19, Vite, React Router 7 y Tailwind CSS enfocado en lectura limpia.',
    problem:
      'Modernizar un blog editorial preservando jerarquía de lectura, rutas limpias y respuesta instantánea.',
    solution:
      'SPA optimizada con React 19, React Router DOM 7, React Icons y despliegue continuo en Vercel.',
    highlights: [
      'Diseño editorial optimizado para lectura prolongada',
      'Enrutamiento limpio con React Router 7',
      'Compilación ligera con Vite',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'React Router'],
    githubUrl: 'https://github.com/Vega-coder/Figueroa',
    liveUrl: 'https://figueroa-eta.vercel.app',
  },
  {
    id: 'oca-one',
    code: '10',
    title: 'OCA ONE',
    subtitle: 'Gestión de Inocuidad, BPM y Trazabilidad Alimentaria',
    category: 'Full Stack',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'foundation',
    previewAccent: 'from-emerald-500/30 via-indigo-950/70 to-cyan-500/20',
    previewDomain: 'oca-one-seven.vercel.app',
    previewMetric: 'BPM · Trazabilidad',
    summary:
      'Plataforma digital para gestión de inocuidad, Buenas Prácticas de Manufactura (BPM), trazabilidad y control de variables críticas.',
    problem:
      'Digitalizar registros sanitarios, variables críticas de proceso y trazabilidad en plantas de alimentos.',
    solution:
      'Frontend en React 19 + Vite + Bootstrap 5 conectado a esquema relacional en Supabase.',
    highlights: [
      'Control de variables críticas e inocuidad alimentaria',
      'Esquema SQL dedicado en Supabase',
      'Despliegue en producción sobre Vercel',
    ],
    tech: ['React 19', 'Vite', 'Supabase', 'Bootstrap 5'],
    githubUrl: 'https://github.com/Vega-coder/OCA-ONE',
    liveUrl: 'https://oca-one-seven.vercel.app',
  },
  {
    id: 'oca-fundacion',
    code: '11',
    title: 'OCA Fundación',
    subtitle: 'Sistema Web de Gestión y Consultas de Personas',
    category: 'Full Stack',
    visibility: 'Privado',
    featured: false,
    year: '2026',
    demoType: 'foundation',
    previewAccent: 'from-violet-600/30 via-indigo-950/70 to-pink-500/20',
    previewDomain: 'oca-fundation.vercel.app',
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
    liveUrl: 'https://oca-fundation.vercel.app',
  },
  {
    id: 'oca-inventario',
    code: '12',
    title: 'OCA Inventario Móvil',
    subtitle: 'App Multiplataforma Android / iOS / Web con Expo',
    category: 'Móvil & .NET',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'pos',
    previewAccent: 'from-purple-600/30 via-slate-900/70 to-emerald-500/20',
    previewDomain: 'expo · react-native',
    previewMetric: 'Expo 54 · Android/iOS',
    summary:
      'Aplicación móvil para control de inventario en campo con navegación por pestañas, audio feedback y sincronización Supabase.',
    problem:
      'Permitir conteos y consultas de inventario directamente desde teléfonos en bodega.',
    solution:
      'App en React Native con Expo 54, React Navigation 7 y cliente Supabase.',
    highlights: [
      'Compatible con Android, iOS y Web desde un solo código',
      'Navegación fluida con React Navigation 7',
      'Sincronización directa con Supabase',
    ],
    tech: ['React Native', 'Expo', 'Supabase', 'JavaScript'],
    githubUrl: 'https://github.com/Vega-coder/OCA-INVENTARIO',
    liveUrl: null,
  },
  {
    id: 'maui-app',
    code: '13',
    title: 'MauiApp1 · .NET MAUI',
    subtitle: 'Aplicación Móvil Multiplataforma en C#',
    category: 'Móvil & .NET',
    visibility: 'Privado',
    featured: false,
    year: '2026',
    demoType: 'vehicle',
    previewAccent: 'from-indigo-600/35 via-slate-900/70 to-purple-500/25',
    previewDomain: 'dotnet-maui · c#',
    previewMetric: 'C# · .NET MAUI',
    summary:
      'Aplicación nativa multiplataforma construida en el ecosistema .NET MAUI con interfaz XAML y lógica en C#.',
    problem:
      'Explorar e implementar interfaces móviles nativas dentro del stack .NET para flujos empresariales.',
    solution:
      'Proyecto estructurado en solución .NET MAUI compartiendo lógica de negocio en C#.',
    highlights: [
      'Compilación nativa multiplataforma desde C#',
      'Diseño de vistas en XAML',
      'Integración con ecosistema .NET',
    ],
    tech: ['C#', '.NET MAUI', 'XAML'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'unad-infancias',
    code: '14',
    title: 'UNAD · Infancias y Perspectivas',
    subtitle: 'Recurso Digital Educativo Interactivo (Reto 2)',
    category: 'Corporativo & Web',
    visibility: 'Público',
    featured: false,
    year: '2026',
    demoType: 'event',
    previewAccent: 'from-cyan-500/25 via-indigo-950/70 to-purple-500/25',
    previewDomain: 'unad-infancias-reto2.vercel.app',
    previewMetric: 'Educativo · Accesible',
    summary:
      'Recurso académico interactivo diseñado para la Escuela de Ciencias de la Educación (UNAD) con navegación clara y accesible.',
    problem:
      'Presentar contenidos académicos de forma interactiva, semántica y legible en cualquier dispositivo.',
    solution:
      'HTML5 semántico, CSS3 moderno y JavaScript puro sin dependencias pesadas, desplegado en Vercel.',
    highlights: [
      'Estructura semántica accesible y responsive',
      'Navegación por pestañas y contenidos interactivos',
      'Carga instantánea sin compiladores',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/Vega-coder/unad-infancias-reto2',
    liveUrl: 'https://unad-infancias-reto2.vercel.app',
  },
  {
    id: 'micarroaldia',
    code: '15',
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
    liveUrl: null,
  },
  {
    id: 'boda-daniela-lisandro',
    code: '16',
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
    liveUrl: null,
  },
];

export const TECH_STACK = [
  {
    group: 'Frontend & Móvil',
    description: 'Interfaces web y apps multiplataforma reactivas.',
    items: [
      { name: 'React 19', level: 'Principal' },
      { name: 'TypeScript', level: 'Avanzado' },
      { name: 'Tailwind CSS', level: 'Principal' },
      { name: 'Vite', level: 'Principal' },
      { name: 'React Native / Expo', level: 'Avanzado' },
      { name: 'Blazor & .NET MAUI', level: 'Avanzado' },
    ],
  },
  {
    group: 'Backend & Arquitectura',
    description: 'Sistemas multi-tenant, APIs y persistencia segura.',
    items: [
      { name: 'C# / .NET 10', level: 'Avanzado' },
      { name: 'Supabase (PostgreSQL)', level: 'Principal' },
      { name: 'Clean Architecture', level: 'Avanzado' },
      { name: 'GraphQL & SignalR', level: 'Intermedio' },
      { name: 'CQRS / EF Core', level: 'Avanzado' },
    ],
  },
  {
    group: 'Calidad & Despliegue',
    description: 'Pruebas automatizadas y entrega continua.',
    items: [
      { name: 'Vitest & MSTest', level: 'Avanzado' },
      { name: 'ESLint', level: 'Principal' },
      { name: 'Git & GitHub', level: 'Principal' },
      { name: 'Vercel', level: 'Principal' },
      { name: 'Capacitor Android', level: 'Avanzado' },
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
