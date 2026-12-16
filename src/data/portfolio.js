// ============================================================
// DATOS DEL PERFIL — Juan Diego Cabrera Ramírez
// Edita este archivo para actualizar el contenido del sitio.
// ============================================================

// Datos del sitio para SEO, analítica y verificación de buscadores.
// Deja un campo vacío ('') para desactivarlo.
export const site = {
  url: 'https://byjuanramirez.com/',
  lang: 'es',
  locale: 'es_CO',
  title: 'Juan Diego Cabrera Ramírez · Desarrollador de software full stack en Colombia',
  description:
    'Desarrollador de software en Colombia con más de 2 años y medio de experiencia: aplicaciones web con Node.js, React y MySQL, automatización de procesos con Python y Google Apps Script, e integración de IA. Experiencia, proyectos y contacto.',
  shareTitle: 'Juan Diego Cabrera Ramírez — Desarrollador de software',
  shareDescription: 'Desarrollador full stack en Colombia: aplicaciones web, automatización de procesos e IA. Mantengo en producción el ERP de una empresa del sector energético.',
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
  handle: '@ByJuanRamirez',
  role: 'Desarrollador de software',
  focus: 'Full stack · Automatización · IA',
  avatar: '/perfil.jpeg',
  email: 'hola@byjuanramirez.com',
  linkedin: 'https://www.linkedin.com/in/byjuanramirez/',
  github: 'https://github.com/ByJuanRamirez',
  // Hoja de vida en PDF dentro de public/ (p. ej. '/cv-juan-diego-cabrera.pdf').
  // Vacío: no se muestra el botón "Descargar CV".
  cv: '',
  location: 'Colombia',
  timezone: 'UTC−5',
  yearsExperience: 'más de 2 años y medio',
  // true: muestra "Abierto a oportunidades" en la portada
  openToWork: true,
};

// Destino de los botones "Escríbeme"
export const contactHref = `mailto:${profile.email}?subject=${encodeURIComponent('Oportunidad laboral')}`;

export const hero = {
  // Las palabras entre *asteriscos* se resaltan con el color de acento
  headline: 'Desarrollador de software que convierte *procesos manuales* en *sistemas que se usan.*',
  intro:
    'Soy Juan Diego, desarrollador full stack en Colombia. Construyo aplicaciones web con Node.js, React y MySQL, automatizo procesos con Python, JavaScript y Google Apps Script, e integro IA donde aporta. Hoy mantengo en producción el ERP de una empresa del sector energético.',
};

// Cifras verificables (ERP en producción y experiencia)
export const facts = [
  { value: '2,5+', label: 'años de experiencia como desarrollador de software' },
  { value: '13', label: 'meses manteniendo en producción el ERP de una empresa del sector energético' },
  { value: '327', label: 'endpoints de API diseñados y cubiertos con pruebas en ese sistema' },
  { value: '1.880+', label: 'commits publicados por versiones, sin detener la operación' },
];

// Sección "Perfil profesional"
export const about = {
  paragraphs: [
    'Desarrollador de software con más de 2 años y medio de experiencia en desarrollo web y automatización de procesos. Me especializo en transformar tareas manuales en flujos de trabajo eficientes con Python, JavaScript y Google Apps Script, y en construir aplicaciones web completas: base de datos, API y la interfaz que usa el equipo.',
    'Empecé automatizando procesos internos en la UNAD y hoy trabajo como freelance, donde diseño y mantengo sistemas que empresas usan a diario. Me importa que el código quede probado, documentado y fácil de continuar por otra persona.',
    'Aprendo de forma continua en Platzi, con foco en integrar inteligencia artificial al desarrollo: prompt engineering, agentes y herramientas como Claude Code para escribir, revisar y depurar código más rápido.',
  ],
  details: [
    ['Rol', 'Desarrollador de software full stack'],
    ['Experiencia', 'Más de 2 años y medio'],
    ['Ubicación', 'Colombia (UTC−5)'],
    ['Fuerte en', 'Node.js, React, MySQL, Python, Google Apps Script, automatización e IA'],
    ['Disponibilidad', 'Abierto a ofertas de empleo y proyectos'],
  ],
};

// Experiencia laboral, de la más reciente a la más antigua
export const jobs = [
  {
    role: 'Desarrollador de software freelance',
    org: 'Independiente',
    place: 'Remoto',
    period: '2025 — hoy',
    current: true,
    summary: 'Desarrollo de proyectos independientes de software y soluciones web a la medida para empresas.',
    bullets: [
      'Diseño y mantengo el ERP de una empresa del sector energético: 10 módulos, 327 endpoints y más de 1.000 archivos de pruebas, en uso diario desde hace 13 meses.',
      'Construí un sistema de reportes de obra por Telegram que archiva cada foto en Google Drive por obra y por mes, y le da al cliente un enlace con el avance por fechas.',
      'Automaticé la recepción de pedidos internos con Claude y Telegram: cada pedido se completa con las preguntas que faltan y queda como tarea en GitHub con tipo y prioridad.',
      'Publico herramientas de código abierto: un agente de Telegram que escribe sus propias integraciones, un plugin de Claude Code y una extensión de VS Code.',
    ],
    tech: ['Node.js', 'Express', 'React', 'Astro', 'MySQL', 'Docker', 'Claude API', 'Telegram'],
  },
  {
    role: 'Gestor y desarrollador de software',
    org: 'UNAD',
    orgFull: 'Universidad Nacional Abierta y a Distancia',
    place: 'Colombia',
    period: 'Mar 2024 — Dic 2025',
    summary: 'Desarrollo de herramientas internas y automatización de procesos institucionales.',
    bullets: [
      'Automaticé procesos repetitivos con Python y Google Apps Script, agilizando la operación interna.',
      'Desarrollé interfaces web internas e intuitivas con HTML5, CSS3 y Bootstrap.',
      'Integré las herramientas de Google Workspace con JavaScript para centralizar y conectar datos institucionales.',
      'Trabajé con equipos internos para identificar cuellos de botella operativos y proponer soluciones de software.',
      'Me encargué del mantenimiento preventivo y la optimización del código de las herramientas existentes.',
    ],
    tech: ['Python', 'Google Apps Script', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
];

// Habilidades técnicas, agrupadas por categoría
export const skills = [
  { name: 'JavaScript',   category: 'Frontend' },
  { name: 'TypeScript',   category: 'Frontend' },
  { name: 'React',        category: 'Frontend' },
  { name: 'Astro',        category: 'Frontend' },
  { name: 'HTML5 · CSS3', category: 'Frontend' },
  { name: 'Tailwind CSS · Bootstrap', category: 'Frontend' },

  { name: 'Node.js',      category: 'Backend' },
  { name: 'Express',      category: 'Backend' },
  { name: 'APIs REST',    category: 'Backend' },
  { name: 'MySQL',        category: 'Backend' },
  { name: 'Jest · Vitest', category: 'Backend' },

  { name: 'Python',             category: 'Automatización' },
  { name: 'Google Apps Script', category: 'Automatización' },
  { name: 'Google Workspace APIs', category: 'Automatización' },
  { name: 'Notion API',         category: 'Automatización' },
  { name: 'Bots de Telegram',   category: 'Automatización' },

  { name: 'Claude API',   category: 'IA' },
  { name: 'Claude Code',  category: 'IA' },
  { name: 'Gemini',       category: 'IA' },
  { name: 'Prompt engineering', category: 'IA' },
  { name: 'Agentes de IA', category: 'IA' },

  { name: 'Git · GitHub',  category: 'Infra' },
  { name: 'Docker',        category: 'Infra' },
  { name: 'Linux · Bash',  category: 'Infra' },
  { name: 'Railway',       category: 'Infra' },
  { name: 'GitHub Actions', category: 'Infra' },
];

// Formación académica y certificados
export const education = {
  title: 'Desarrollo web e IA',
  school: 'Platzi',
  mode: 'Aprendizaje activo y continuo',
  bullets: [
    'Certificaciones en JavaScript (incluido asincronismo), HTML, CSS, Mobile First, ingeniería de software y diseño para programadores.',
    'Enfoque actual: prompt engineering y uso avanzado de herramientas de inteligencia artificial para escribir código y depurar más rápido.',
  ],
  courses: [
    'Curso de Vite.js',
    'Curso de Python',
    'Curso de Docker: Fundamentos',
    'Curso de Configuración de Entorno de Desarrollo en Windows',
    'Curso Básico de Programación Orientada a Objetos con JavaScript',
    'Curso de Closures y Scope en JavaScript',
    'Curso Práctico de JavaScript',
    'Curso de Gestión de Dependencias y Paquetes con NPM',
    'Curso de Asincronismo con JavaScript',
    'Curso de ECMAScript 6+',
    'Curso de Transformaciones y Transiciones en CSS',
    'Curso de Diseño para Developers',
    'Curso de Diseño Web con CSS Grid y Flexbox',
    'Curso Básico de JavaScript',
    'Curso Práctico de HTML y CSS',
    'Curso de Introducción a la Terminal y Línea de Comandos',
    'Curso de Responsive Design: Maquetación Mobile First',
  ],
};

// Cómo trabajo (bloque inferior de contacto)
export const principles = [
  ['Código probado.', 'Pruebas automáticas desde el principio: el ERP tiene más de 1.000 archivos de pruebas.'],
  ['En producción, no en prototipo.', 'Publico por versiones pequeñas y sin detener la operación de quien usa el sistema.'],
  ['Documentado para el equipo.', 'Arquitectura escrita y decisiones explicadas, para que cualquiera pueda continuar el trabajo.'],
  ['IA como herramienta.', 'Uso Claude Code y prompt engineering para escribir, revisar y depurar código más rápido.'],
];

// Proyectos. Los de empresa van anonimizados (sector, stack y cifras;
// sin nombres, clientes, URLs ni código): confidential: true.
// "case" (contexto → qué construí → resultado) es lo que se muestra en el inicio;
// solo aparecen ahí los que tienen featured: true.
export const projects = [
  // Del más relevante al menos relevante
  {
    slug: 'erp-sector-energetico',
    title: 'ERP a medida para una empresa del sector energético',
    homeTitle: 'De hojas de cálculo a un sistema central, en una empresa del sector energético',
    date: 'Nov 2025 — hoy',
    duration: '13 meses · en curso',
    description: 'Panel y API que llevan la operación completa: proveedores, materiales, presupuestos, prospectos comerciales, proyectos, planner de operaciones, cartera y contabilidad, más una oferta web que ve el cliente final. 327 endpoints, más de 1.000 archivos de pruebas y un bot de Telegram para el equipo de campo.',
    case: {
      problem: 'Cada área llevaba sus datos en hojas de cálculo y herramientas sueltas. Armar una oferta para un cliente era trabajo manual.',
      built: 'Un solo sistema con 10 módulos, de proveedores y presupuestos a cartera y contabilidad, más una oferta web que el cliente final abre desde un enlace y un bot para el equipo de campo.',
      // [DATO: tiempo para armar una oferta antes vs. ahora, u otro ahorro medible]
      result: 'Comercial, operaciones y contabilidad trabajan sobre los mismos datos. La empresa lo usa a diario hace 13 meses.',
    },
    tech: ['Astro', 'React 19', 'Node.js', 'Express 5', 'MySQL', 'Docker'],
    links: {},
    status: 'Producción',
    confidential: true,
    featured: true,
  },
  {
    slug: 'reportes-de-obra-telegram',
    title: 'Reportes de obra por Telegram',
    homeTitle: 'Reportes de obra que le llegan solos al cliente',
    date: 'Ago 2026',
    duration: '4 semanas',
    description: 'La cuadrilla manda una foto por Telegram; el sistema registra el reporte, archiva la imagen en Google Drive por obra y por mes, y devuelve un enlace donde el cliente ve el avance contado por fechas.',
    case: {
      problem: 'Las fotos de avance llegaban sueltas por chat. Nadie sabía dónde quedaban y el cliente las pedía una por una.',
      built: 'La cuadrilla manda la foto por Telegram y queda registrada y archivada en Google Drive, por obra y por mes.',
      // [DATO: número de obras o de reportes al mes]
      result: 'El cliente ve el avance por fechas desde un enlace, sin pedirle nada a nadie.',
    },
    tech: ['Node.js', 'Express', 'Telegraf', 'Google Drive API', 'MySQL'],
    links: {},
    status: 'Entregado',
    confidential: true,
    featured: true,
  },
  {
    slug: 'asistente-requerimientos-claude',
    title: 'Pedidos del equipo que ya no se pierden en el chat',
    homeTitle: 'Los pedidos del equipo dejaron de perderse en el chat',
    date: 'Oct 2026',
    duration: '',
    description: 'Mejora de un proceso interno: los pedidos que llegaban como mensajes sueltos ahora se completan con las preguntas correctas y, con un botón de aprobación, quedan registrados como tareas con tipo y prioridad.',
    case: {
      problem: 'Los pedidos llegaban como mensajes sueltos por chat, sin contexto ni prioridad, y se perdían antes de llegar a quien los tenía que resolver.',
      built: 'Un flujo en Telegram que hace las preguntas que faltan (para qué, a quién afecta) y, al aprobarlo con un botón, registra el pedido como tarea con tipo y prioridad.',
      // [DATO: pedidos procesados o tiempo ahorrado]
      result: 'Cada pedido queda claro, priorizado y listo para trabajar, en vez de un mensaje perdido.',
    },
    tech: ['Telegram', 'GitHub', 'Claude'],
    links: {},
    status: 'Uso interno',
    confidential: true,
    featured: true,
  },
  {
    slug: 'viernes-agente-telegram',
    title: 'Viernes: asistente de Telegram que se programa a sí mismo',
    date: 'Sep 2026',
    duration: '1 semana',
    description: 'Asistente personal por Telegram que, cuando le pides algo que no sabe hacer, investiga la API, escribe la herramienta, la activa en caliente y la usa en el mismo mensaje. Se conecta a Drive, Calendar, Notion y n8n, y pide confirmación con botones antes de cada acción delicada.',
    tech: ['Node.js', 'React', 'Gemini', 'OpenClaw', 'Telegram', 'Docker'],
    links: { github: 'https://github.com/ByJuanRamirez/viernes-ia' },
    status: 'Código abierto',
    featured: true,
  },
  {
    slug: 'tcia-animaciones-con-claude',
    title: 'TCIA: de una historia a una animación interactiva con Claude',
    date: 'Nov 2026',
    duration: '',
    description: 'Plugin de Claude Code que convierte una idea en un solo archivo HTML: una animación 2D con globos de diálogo, decisiones y varios finales. Claude escribe un guion en JSON, un validador lo revisa y un motor propio lo dibuja. Funciona sin conexión.',
    tech: ['Claude Code', 'Node.js', 'JavaScript', 'SVG'],
    links: {},
    status: 'Código abierto',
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
  },
];
