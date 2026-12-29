// ============================================================
// DATOS DEL PERFIL — Juan Diego Cabrera Ramírez
// Fuente: hoja de vida (CV Juan Diego Cabrera Ramirez.pdf).
// Edita este archivo para actualizar el contenido del sitio.
// Sin números personales: el sitio solo publica correo, LinkedIn y GitHub.
// ============================================================

// Datos del sitio para SEO, analítica y verificación de buscadores.
// Deja un campo vacío ('') para desactivarlo.
export const site = {
  url: 'https://byjuanramirez.com/',
  lang: 'es',
  locale: 'es_CO',
  title: 'Juan Diego Cabrera Ramírez · Desarrollador web full stack, automatización e IA',
  description:
    'Desarrollador web full stack en Colombia con más de 3 años de experiencia: aplicaciones de punta a punta con React, Vite, Node.js y MySQL, automatización con Python, Google Apps Script y RPA, y desarrollo con Claude Code. Experiencia, proyectos y contacto.',
  shareTitle: 'Juan Diego Cabrera Ramírez — Desarrollador web full stack',
  shareDescription: 'Más de 3 años en desarrollo web y automatización de procesos. Construyo aplicaciones de punta a punta: modelo de datos, API e interfaz.',
  ogImage: 'og-image.jpg',
  github: 'https://github.com/ByJuanRamirez',
  // Google Analytics 4: ID de medición, p. ej. 'G-XXXXXXXXXX'
  ga4Id: 'G-48TM3CP4E5',
  // Google Search Console: valor del meta tag de verificación (solo el content)
  googleVerification: '',
  // Bing Webmaster Tools: valor del meta tag msvalidate.01 (solo el content)
  bingVerification: '',
};

export const profile = {
  name: 'Juan Diego Cabrera Ramírez',
  shortName: 'Juan Diego',
  // Nombre corto de la marca (navegación)
  brand: 'Juan Ramírez',
  handle: '@ByJuanRamirez',
  role: 'Desarrollador web full stack',
  focus: 'Automatización e IA',
  avatar: '/perfil.jpeg',
  email: 'hola@byjuanramirez.com',
  linkedin: 'https://www.linkedin.com/in/byjuanramirez/',
  github: 'https://github.com/ByJuanRamirez',
  // Hoja de vida en PDF dentro de public/ (p. ej. '/cv-juan-diego-cabrera.pdf').
  // Vacío: no se muestra el botón "Descargar CV". Usa una versión sin teléfono.
  cv: '',
  location: 'Colombia',
  city: 'Arbeláez, Cundinamarca',
  timezone: 'UTC−5',
  yearsExperience: 'más de 3 años',
};

// Meses transcurridos desde un mes de inicio (año, mes 1-12) hasta hoy, contando el mes en curso.
// Se calcula al compilar, así la duración de un trabajo en curso no queda desactualizada.
const monthsSince = (year, month) => {
  const now = new Date();
  return Math.max(1, (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month) + 1);
};
const monthsLabel = (n) => (n === 1 ? '1 mes' : `${n} meses`);

// Destino de los botones "Escríbeme"
export const contactHref = `mailto:${profile.email}?subject=${encodeURIComponent('Hola, Juan Diego')}`;

export const hero = {
  // Las palabras entre *asteriscos* se resaltan con el color de acento
  headline: 'Desarrollador de software que convierte *procesos manuales* en *sistemas que se usan.*',
  intro:
    'Soy Juan Diego, desarrollador web full stack en Colombia. Construyo aplicaciones de punta a punta, desde el modelo de datos y la API hasta la interfaz, y automatizo procesos con Python, Google Apps Script y RPA. Hoy desarrollo la plataforma interna de gestión de Solare SAS.',
};

// Cifras verificables
export const facts = [
  { value: '3+', label: 'años de experiencia en desarrollo web y automatización de procesos' },
  { value: '327', label: 'endpoints en la API de la plataforma de gestión de Solare SAS' },
  { value: '1.880+', label: 'commits publicados por versiones, sin detener la operación' },
];

// Sección "Perfil profesional"
export const about = {
  paragraphs: [
    'Desarrollador de software con más de 3 años de experiencia en desarrollo web y automatización de procesos. Construyo aplicaciones de punta a punta, desde el modelo de datos y la API hasta la interfaz.',
    'Hoy trabajo como contratista en Solare SAS, donde desarrollo la plataforma interna de gestión de la empresa: elegí las tecnologías, diseñé el modelo entidad-relación y construí la base de datos en MySQL, la API en Node.js y la interfaz en React y Vite. Antes, en la UNAD, participé en la actualización de un RPA institucional y automaticé procesos con Python y Google Apps Script.',
    'En mi día a día uso Claude Code para desarrollar con mayor agilidad, sin perder el control ni la calidad del código: trabajo con skills, subagentes y orquestación de agentes, y gestiono el código con Git, worktrees y GitHub Actions.',
  ],
  details: [
    ['Rol', 'Desarrollador web full stack · automatización e IA'],
    ['Experiencia', 'Más de 3 años'],
    ['Actualmente', 'Desarrollador de software (contratista) en Solare SAS'],
    ['Ubicación', 'Arbeláez, Cundinamarca, Colombia (UTC−5)'],
    ['Fuerte en', 'React, Vite, Node.js, MySQL, Python, Google Apps Script, RPA y Claude Code'],
  ],
};

// Experiencia laboral, en el orden de la hoja de vida
export const jobs = [
  {
    role: 'Desarrollador de software (contratista)',
    org: 'Solare SAS',
    place: 'Colombia',
    period: 'Ene 2026 — hoy',
    current: true,
    summary: 'Desarrollo la plataforma interna de gestión de la empresa, con módulos de administración y un panel de permisos que controla el acceso.',
    bullets: [
      'Desarrollé la solución de punta a punta: modelo entidad-relación, base de datos MySQL, API en Node.js e interfaz en React y Vite.',
      'Seleccioné las tecnologías del proyecto, entre ellas Docker.',
      'La API tiene 327 endpoints y el sistema más de 1.000 archivos de pruebas automáticas.',
      'Publico por versiones, sin detener la operación: más de 1.880 commits.',
      'Uso Claude Code a diario, con skills, subagentes y orquestación de agentes, y gestiono el código con Git, worktrees y GitHub Actions.',
    ],
    tech: ['React', 'Vite', 'Node.js', 'MySQL', 'Docker', 'Claude Code', 'Git', 'GitHub Actions'],
  },
  {
    role: 'Gestor y desarrollador de software',
    org: 'UNAD',
    orgFull: 'Universidad Nacional Abierta y a Distancia',
    place: 'Colombia',
    period: 'Mar 2024 — Dic 2025',
    summary: 'Automatización de procesos institucionales y desarrollo de herramientas internas.',
    bullets: [
      'Participé en la actualización de un RPA institucional, de la versión 5 a la 7. Antes cubría una o dos ofertas académicas; la nueva versión cubre seis con un solo código configurable.',
      'Contribuí a su arquitectura modular, que permite agregar nuevas ofertas.',
      'Automaticé procesos repetitivos con Python y Google Apps Script.',
      'Desarrollé interfaces web internas con HTML5, CSS3 y Bootstrap, y conecté datos institucionales de Google Workspace con JavaScript.',
      'Identifiqué cuellos de botella junto con los equipos internos, propuse soluciones y di mantenimiento a las herramientas existentes.',
    ],
    tech: ['RPA', 'Python', 'Google Apps Script', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Google Workspace'],
  },
  {
    role: 'Desarrollador de software freelance',
    org: 'Independiente',
    place: 'Remoto',
    period: '4 meses',
    summary: 'Desarrollo de software y soluciones web a la medida.',
    bullets: [],
    tech: [],
  },
];

// Habilidades técnicas, con las categorías de la hoja de vida
export const skills = [
  { name: 'JavaScript', category: 'Lenguajes y web' },
  { name: 'HTML',       category: 'Lenguajes y web' },
  { name: 'CSS',        category: 'Lenguajes y web' },
  { name: 'SQL',        category: 'Lenguajes y web' },

  { name: 'React',      category: 'Frontend y backend' },
  { name: 'Vite',       category: 'Frontend y backend' },
  { name: 'Node.js',    category: 'Frontend y backend' },
  { name: 'APIs',       category: 'Frontend y backend' },

  { name: 'MySQL',                 category: 'Bases de datos' },
  { name: 'Modelo entidad-relación', category: 'Bases de datos' },

  { name: 'Google Apps Script', category: 'Automatización' },
  { name: 'Python',             category: 'Automatización' },
  { name: 'RPA',                category: 'Automatización' },

  { name: 'Docker',         category: 'Herramientas' },
  { name: 'Git · worktrees', category: 'Herramientas' },
  { name: 'GitHub',         category: 'Herramientas' },
  { name: 'GitHub Actions', category: 'Herramientas' },

  { name: 'Claude Code',        category: 'Inteligencia artificial' },
  { name: 'Prompt engineering', category: 'Inteligencia artificial' },
  { name: 'Skills',             category: 'Inteligencia artificial' },
  { name: 'Subagentes',         category: 'Inteligencia artificial' },
  { name: 'Orquestación de agentes', category: 'Inteligencia artificial' },
];

// Formación
export const education = {
  school: 'Platzi',
  mode: 'Aprendizaje continuo',
  areas: [
    ['Inteligencia artificial', 'Claude Code y prompt engineering'],
    ['Datos', 'Bases de datos'],
  ],
  courses: [
    'Práctico de JavaScript',
    'Asincronismo con JavaScript',
    'ECMAScript 6+',
    'Programación Orientada a Objetos con JavaScript',
    'Vite.js',
    'Python',
    'Docker: Fundamentos',
    'CSS Grid y Flexbox',
    'Responsive Design',
  ],
};

// Sección "En qué puedo ayudar": lo que sé hacer, sin precios ni planes.
export const help = {
  title: 'En qué puedo ayudar.',
  lead: 'Lo mismo que hago a diario sirve a otros equipos. Si tienes un proceso manual que quieres convertir en sistema, o una idea que necesita salir a producción, conversemos.',
  items: [
    {
      title: 'Páginas web a la medida',
      text: 'Una web propia que explica lo que haces, carga rápido y aparece en los buscadores, fácil de actualizar.',
      tags: ['Diseño propio', 'SEO', 'Rendimiento'],
    },
    {
      title: 'Mejora y automatización de procesos',
      text: 'Reviso cómo se hace una tarea, conecto los sistemas que ya existen y quito el copiar y pegar, con Python, Google Apps Script o RPA.',
      tags: ['Procesos', 'Integraciones', 'Reportes'],
    },
    {
      title: 'Software web a la medida',
      text: 'Un panel o plataforma que reemplaza las hojas de cálculo, con base de datos, API, permisos por área y pruebas automáticas.',
      tags: ['React', 'Node.js', 'MySQL'],
    },
  ],
};

// Cómo trabajo (bloque inferior de contacto)
export const principles = [
  ['De punta a punta.', 'Del modelo entidad-relación y la base de datos a la API y la interfaz.'],
  ['Código probado.', 'Pruebas automáticas desde el principio: más de 1.000 archivos de pruebas en la plataforma de Solare SAS.'],
  ['En producción, no en prototipo.', 'Publico por versiones pequeñas y sin detener la operación de quien usa el sistema.'],
  ['IA con control.', 'Claude Code a diario, con skills, subagentes y orquestación de agentes, sin perder el control ni la calidad del código.'],
];

// Proyectos que se muestran. Solo trabajo de Solare SAS, UNAD y código abierto propio.
// confidential: true oculta nombres (sector, stack y cifras; sin URLs ni código).
// La plataforma de Solare SAS se nombra por la empresa, nunca por el nombre del producto.
// "case" (contexto → qué construí → resultado) es lo que se muestra en el inicio;
// solo aparecen ahí los que tienen featured: true.
export const projects = [
  // Del más relevante al menos relevante
  {
    slug: 'erp-sector-energetico',
    title: 'Plataforma interna de gestión para Solare SAS',
    homeTitle: 'De hojas de cálculo a una plataforma central en Solare SAS',
    date: 'Ene 2026 — hoy',
    duration: `${monthsLabel(monthsSince(2026, 1))} · en curso`,
    description: 'Plataforma de gestión hecha de punta a punta (modelo entidad-relación, MySQL, API en Node.js e interfaz en React y Vite) con módulos de administración y un panel de permisos que controla el acceso: proveedores, materiales, presupuestos, prospectos, proyectos, planner de operaciones, cartera y contabilidad. 327 endpoints y más de 1.000 archivos de pruebas.',
    case: {
      problem: 'Cada área llevaba sus datos en hojas de cálculo y herramientas sueltas. Armar una oferta para un cliente era trabajo manual.',
      built: 'Una sola plataforma, de punta a punta: modelo entidad-relación, base de datos MySQL, API en Node.js con 327 endpoints e interfaz en React y Vite, con módulos de administración y un panel de permisos por área.',
      result: 'Comercial, operaciones y contabilidad trabajan sobre los mismos datos. La empresa la usa a diario y la publico por versiones sin detener la operación.',
    },
    tech: ['React', 'Vite', 'Node.js', 'MySQL', 'Docker'],
    links: {},
    status: 'Producción',
    featured: true,
  },
  {
    slug: 'rpa-unad',
    title: 'RPA institucional de la UNAD: de una o dos ofertas a seis',
    homeTitle: 'Un RPA que pasó de una o dos ofertas académicas a seis',
    date: 'Mar 2024 — Dic 2025',
    duration: 'Versión 5 → 7',
    description: 'Participé en la actualización de un RPA institucional de la UNAD de la versión 5 a la 7, con una arquitectura modular y un solo código configurable que cubre seis ofertas académicas.',
    case: {
      problem: 'La versión 5 del RPA institucional cubría solo una o dos ofertas académicas.',
      built: 'Participé en la actualización a la versión 7 y contribuí a su arquitectura modular: un solo código configurable que permite agregar nuevas ofertas.',
      result: 'La nueva versión cubre seis ofertas académicas con un solo código.',
    },
    tech: ['RPA', 'Arquitectura modular'],
    links: {},
    status: 'Entregado',
    featured: true,
  },
  {
    slug: 'quickmin-vscode',
    title: 'Quickmin: extensión de VS Code',
    date: 'Ago 2025',
    duration: '',
    description: 'Extensión que minifica HTML y JavaScript moderno con un comando, y quita los console.log salvo que el archivo pida conservarlos.',
    tech: ['JavaScript', 'VS Code API'],
    links: { github: 'https://github.com/ByJuanRamirez/quickmin-vscode' },
    status: 'Código abierto',
    featured: true,
  },
];
