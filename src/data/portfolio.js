// ============================================================
// DATOS DEL PORTAFOLIO — Juan Diego Cabrera Ramírez
// Edita este archivo para actualizar el contenido del sitio
// ============================================================

// Datos del sitio para SEO, analítica y verificación de buscadores.
// Deja un campo vacío ('') para desactivarlo.
export const site = {
  url: 'https://byjuanramirez.github.io/',
  lang: 'es',
  locale: 'es_CO',
  title: 'Desarrollador freelance de IA en Colombia · Juan Diego Cabrera',
  description:
    'Desarrollador freelance de IA en Colombia: agentes de IA, chatbots e integraciones con Claude y Gemini listos para producción, con API, base de datos y deploy.',
  shareTitle: 'Juan Diego Cabrera — Desarrollador freelance de IA',
  shareDescription: 'Agentes de IA, chatbots e integraciones con LLMs que llegan a producción. Freelance desde Colombia, horario compatible con EE. UU.',
  ogImage: 'og-image.jpg',
  github: 'https://github.com/ByJuanRamirez',
  // Google Analytics 4: ID de medición, p. ej. 'G-XXXXXXXXXX'
  ga4Id: '',
  // Google Search Console: valor del meta tag de verificación (solo el content)
  googleVerification: '',
  // Bing Webmaster Tools: valor del meta tag msvalidate.01 (solo el content)
  bingVerification: '',
};

export const profile = {
  name: 'Juan Diego Cabrera Ramírez',
  shortName: 'Juan Diego',
  handle: '@ByJuanRamirez',
  role: 'Desarrollador freelance de IA',
  avatar: '/perfil.jpeg',
  initials: 'JDC',
  email: 'juanchoramirez2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/byjuanramirez/',
  location: 'Colombia',
  timezone: 'UTC−5',
  yearsExperience: '3+',
  available: true,
};

export const hero = {
  // Las palabras entre *asteriscos* se resaltan con el color de acento
  headline: 'Construyo *agentes de IA* y productos web, de la primera línea al *deploy*.',
  intro:
    'Soy Juan Diego, desarrollador freelance de IA en Colombia. Integro modelos como Claude y Gemini en productos reales: agentes que trabajan solos, chatbots y automatizaciones, con su interfaz, su API, su base de datos y todo corriendo en producción.',
};

export const services = [
  {
    title: 'Agentes e IA aplicada',
    page: 'agentes-de-ia',
    text: 'Asistentes que atienden por Telegram o tu web, ejecutan tareas y se conectan a tus herramientas (Drive, Calendar, Notion, GitHub) con Claude o Gemini. Menos trabajo manual para tu equipo.',
    tags: ['Agentes de IA', 'Claude', 'Gemini', 'Telegram'],
  },
  {
    title: 'Sistemas a medida',
    page: 'desarrollo-web-fullstack',
    text: 'ERP, CRM y paneles internos que reemplazan hojas de cálculo: presupuestos, proyectos, inventario y cartera en un solo lugar, con roles, reportes PDF y pruebas automáticas.',
    tags: ['Astro', 'React', 'Tailwind', 'Vitest'],
  },
  {
    title: 'APIs y backend',
    page: 'apis-y-backend',
    text: 'APIs REST seguras en Node y Express con autenticación, validación y MySQL, documentadas y probadas para que tu producto crezca sin reescribirse.',
    tags: ['Node.js', 'Express', 'MySQL', 'JWT'],
  },
  {
    title: 'Despliegue y operación',
    page: 'desarrollo-web-fullstack',
    text: 'Contenedores con Docker en Railway o servidores Linux, tareas programadas y versiones controladas. Lo que entrego queda en línea y documentado, no en una carpeta.',
    tags: ['Docker', 'Railway', 'Linux', 'Cron'],
  },
];

export const skills = [
  { name: 'JavaScript',   category: 'Frontend' },
  { name: 'TypeScript',   category: 'Frontend' },
  { name: 'React',        category: 'Frontend' },
  { name: 'Astro',        category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },

  { name: 'Node.js',      category: 'Backend' },
  { name: 'Express',      category: 'Backend' },
  { name: 'MySQL',        category: 'Backend' },
  { name: 'Python',       category: 'Backend' },
  { name: 'Jest · Vitest', category: 'Backend' },

  { name: 'Claude API',   category: 'IA' },
  { name: 'Claude Code',  category: 'IA' },
  { name: 'Gemini',       category: 'IA' },
  { name: 'OpenClaw',     category: 'IA' },
  { name: 'Bots de Telegram', category: 'IA' },

  { name: 'Docker',       category: 'Infra' },
  { name: 'Railway',      category: 'Infra' },
  { name: 'Linux',        category: 'Infra' },
  { name: 'GitHub Actions', category: 'Infra' },

  { name: 'Google Drive API', category: 'Integraciones' },
  { name: 'Google Calendar',  category: 'Integraciones' },
  { name: 'Notion API',       category: 'Integraciones' },
  { name: 'GitHub API',       category: 'Integraciones' },
];

// Proyectos reales. Los de empresa van anonimizados (sector, stack y cifras;
// sin nombres, clientes, URLs ni código): confidential: true.
export const experience = [
  // Del más relevante al menos relevante
  {
    slug: 'erp-sector-energetico',
    title: 'ERP a medida para una empresa del sector energético',
    date: 'Nov 2025 — hoy',
    duration: '13 meses · en curso',
    description: 'Panel y API que llevan la operación completa: proveedores, materiales, presupuestos, prospectos comerciales, proyectos, planner de operaciones, cartera y contabilidad, más una oferta web que ve el cliente final. 327 endpoints, más de 1.000 archivos de pruebas y un bot de Telegram para el equipo de campo.',
    tech: ['Astro', 'React 19', 'Node.js', 'Express 5', 'MySQL', 'Docker'],
    links: {},
    status: 'Producción',
    confidential: true,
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
    slug: 'reportes-de-obra-telegram',
    title: 'Reportes de obra por Telegram',
    date: 'Ago 2026',
    duration: '4 semanas',
    description: 'La cuadrilla manda una foto por Telegram; la API registra el reporte, archiva la imagen en Google Drive por obra y por mes, y devuelve un enlace público donde el cliente ve el avance contado por fechas.',
    tech: ['Node.js', 'Express', 'Telegraf', 'Google Drive API', 'MySQL'],
    links: {},
    status: 'Entregado',
    confidential: true,
  },
  {
    slug: 'generador-informes-red-electrica',
    title: 'Generador de informes técnicos de calidad de red',
    date: 'May 2026',
    duration: '11 semanas',
    description: 'Convierte las mediciones de un analizador de red (Excel) en un informe técnico en PDF con gráficas y cálculos. Corre en el navegador sin que los datos salgan del equipo, o en servidor detrás del inicio de sesión del ERP.',
    tech: ['Python', 'Pandas', 'Streamlit', 'Pyodide', 'ReportLab'],
    links: {},
    status: 'Producción',
    confidential: true,
  },
  {
    slug: 'asistente-requerimientos-claude',
    title: 'Asistente de requerimientos con Claude',
    date: 'Oct 2026',
    duration: '',
    description: 'Bot de Telegram para convertir una conversación en requerimientos claros: Claude pregunta el porqué, lee el código en solo lectura para ubicar el punto de partida y, al aprobar el borrador con un botón, crea el issue en GitHub con tipo, prioridad y repositorio.',
    tech: ['Claude Code', 'OpenClaw', 'Telegram', 'GitHub API'],
    links: {},
    status: 'Uso interno',
    confidential: true,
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

// Preguntas frecuentes: se muestran en la página y como datos estructurados (FAQPage).
export const faq = [
  {
    q: '¿Qué tipo de proyectos de IA desarrollas?',
    a: 'Agentes de IA que ejecutan tareas por su cuenta, chatbots con contexto para Telegram y otros canales, y automatizaciones que procesan texto con modelos como Claude o Gemini. También integro IA en aplicaciones web que ya existen.',
  },
  {
    q: '¿Solo haces la parte de IA o también el resto del producto?',
    a: 'El producto completo: interfaz, API, base de datos, contenedores y despliegue. Un agente o un chatbot necesita un backend fiable, autenticación y un servidor donde correr, y me encargo de todo eso.',
  },
  {
    q: '¿Trabajas de forma remota con clientes fuera de Colombia?',
    a: 'Sí. Trabajo en remoto desde Colombia (UTC−5), un horario compatible con Estados Unidos y Latinoamérica, y publico versiones que puedes abrir y probar desde las primeras semanas.',
  },
  {
    q: '¿Cómo empezamos un proyecto?',
    a: 'Escríbeme al correo o por LinkedIn contándome qué quieres construir, para cuándo y con qué presupuesto. Con eso preparo una propuesta concreta con alcance, entregables, tiempos y costo.',
  },
];

// Proceso de un producto desde cero con un cliente.
// Cada ejemplo sale del ERP para el sector energético (ver experience).
export const process = [
  {
    step: 'Planear',
    title: 'Plan y requerimientos',
    text: 'Una conversación para aterrizar el problema: quién usa el sistema, qué puede hacer cada rol y qué significa "terminado".',
    output: 'Alcance, roles, requerimientos y propuesta con tiempos y costo.',
    example: 'Diez módulos definidos con las áreas comercial, de operaciones y contable: proveedores, materiales, presupuestos, prospectos, proyectos, planner, cartera, contabilidad, usuarios y la oferta web para el cliente.',
    readout: '10 módulos · 3 áreas',
  },
  {
    step: 'Mapear',
    title: 'Arquitectura y reglas',
    text: 'Antes de escribir código definimos los datos, las reglas de negocio y cómo se conectan las piezas.',
    output: 'Modelo de datos y reglas de arquitectura por escrito.',
    example: 'Un canon de arquitectura de 11 secciones, igual para el panel y la API: capas, contrato de respuesta, errores, autenticación, validación y pruebas. Cualquier persona o agente de IA que toque el código lo sigue.',
    readout: '11 reglas · panel y API',
  },
  {
    step: 'Diseñar',
    title: 'Diseño y maquetación',
    text: 'De las reglas a pantallas reales: jerarquía, estados vacíos, errores y cómo se ve en cada tamaño.',
    output: 'Guía de marca y UI, y pantallas navegables.',
    example: 'Una guía de marca y de interfaz propia antes de las pantallas. Más de 15 vistas en Astro con islas de React, mapas para las visitas y reportes PDF del planner y la oferta.',
    readout: '15+ vistas · reportes PDF',
  },
  {
    step: 'Construir',
    title: 'Implementación',
    text: 'API, base de datos y app, con pruebas desde el primer día y avances que el cliente puede abrir y tocar.',
    output: 'Código, pruebas y un entorno de prueba en línea.',
    example: 'Una API en Node 24 y Express 5 sobre MySQL con 327 endpoints, y más de 1.000 archivos de pruebas automáticas entre el panel (Vitest) y la API (Jest).',
    readout: '327 endpoints · 1.000+ pruebas',
  },
  {
    step: 'Lanzar',
    title: 'Despliegue',
    text: 'Producción desde temprano: el cliente usa la versión real, no capturas de pantalla.',
    output: 'Sistema en producción y documentación de operación.',
    example: 'Panel y API en contenedores Docker en Railway, con la versión de Node fijada en la imagen para que ningún parche llegue a producción sin control. Tareas programadas y un bot de Telegram corren junto a la API.',
    readout: 'Docker · Railway',
  },
  {
    step: 'Iterar',
    title: 'Iterar con el cliente',
    text: 'Cada comentario del cliente entra como una versión nueva, pequeña y publicada sin detener la operación.',
    output: 'Versiones cortas con notas de lo nuevo.',
    example: 'Más de 1.880 commits en 13 meses, publicados por versiones con nombre y sin detener la operación diaria de la empresa.',
    readout: '1.880+ commits en 13 meses',
  },

];
