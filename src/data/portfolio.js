// ============================================================
// DATOS DEL PORTAFOLIO — Juan Diego Cabrera Ramírez
// Edita este archivo para actualizar el contenido del sitio
// ============================================================

// Datos del sitio para SEO, analítica y verificación de buscadores.
// Deja un campo vacío ('') para desactivarlo.
export const site = {
  url: 'https://byjuanramirez.com/',
  lang: 'es',
  locale: 'es_CO',
  title: 'Páginas web y software a la medida en Colombia · Juan Diego Cabrera',
  description:
    'Páginas web a la medida, automatización de procesos y software web (ERP, CRM, paneles) para empresas en Colombia y Latam, con soporte mensual. Agenda una llamada de 20 min sin costo.',
  shareTitle: 'Juan Diego Cabrera — Páginas web y software a la medida',
  shareDescription: 'Menos Excel, WhatsApp y copiar y pegar. Páginas web, procesos automatizados y software a la medida para empresas en Colombia y Latam.',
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
  role: 'Desarrollador de software a la medida',
  avatar: '/perfil.jpeg',
  email: 'hola@byjuanramirez.com',
  // [DATO: enlace para agendar la llamada (Cal.com, Calendly, Google Calendar)].
  // Vacío: los botones "Agenda una llamada" abren un correo con el asunto ya escrito.
  booking: '',
  linkedin: 'https://www.linkedin.com/in/byjuanramirez/',
  location: 'Colombia',
  timezone: 'UTC−5',
  yearsExperience: '3+',
  available: true,
};

// Destino de todos los botones "Agenda una llamada"
export const bookingHref = profile.booking
  || `mailto:${profile.email}?subject=${encodeURIComponent('Agendar llamada de 20 min')}`;

export const hero = {
  // Las palabras entre *asteriscos* se resaltan con el color de acento
  headline: 'Páginas web y *software a la medida* para que tu empresa crezca *sin desorden.*',
  intro:
    'Para startups y empresas de 20 a 200 personas en Colombia y Latam. Creo tu página web, ordeno y automatizo tus procesos y construyo el sistema que tu equipo necesita. Lo dejo funcionando y lo sigo mejorando cada mes.',
};

// Dolores del cliente, en su lenguaje (sección "¿Te suena esto?")
export const pains = [
  {
    title: 'Tu página web no te trae clientes.',
    text: 'No explica bien lo que haces, no aparece en Google o no tienes una. Quien te busca no encuentra cómo escribirte.',
  },
  {
    title: 'Todo vive en Excel y WhatsApp.',
    text: 'Cada área tiene su versión de los datos. Para saber cómo va un proyecto hay que preguntar en tres chats.',
  },
  {
    title: 'Tu equipo pierde horas copiando y pegando.',
    text: 'Tus sistemas no se hablan. Alguien pasa datos a mano todos los días, arma reportes y a veces se equivoca.',
  },
];

export const services = [
  {
    title: 'Páginas web a la medida',
    page: 'paginas-web-a-la-medida',
    text: 'Una web que explica lo que haces, aparece en Google y convierte visitas en clientes. Diseño propio, rápida y fácil de actualizar.',
    tags: ['Diseño a la medida', 'SEO', 'Formularios', 'Agenda'],
  },
  {
    title: 'Mejora y automatización de procesos',
    page: 'automatizacion-con-ia',
    text: 'Reviso cómo trabaja tu equipo, conecto tus sistemas y elimino el copiar y pegar. Reportes que se generan solos y menos errores.',
    tags: ['Procesos', 'Integraciones', 'Reportes'],
  },
  {
    title: 'Software web a la medida',
    page: 'desarrollo-web-fullstack',
    text: 'Un ERP, CRM o panel que reemplaza las hojas de cálculo, con permisos por área y reportes listos.',
    tags: ['ERP', 'CRM', 'Paneles'],
  },
  {
    title: 'Soporte y mejora cada mes',
    page: '',
    text: 'Lo que construyo no se entrega y se olvida. Lo vigilo, corrijo lo que falle y agrego mejoras cada mes para que crezca con tu empresa.',
    tags: ['Monitoreo', 'Soporte', 'Mejoras'],
  },
];

// Precios de referencia del proyecto inicial (COP). "price" en número para los datos estructurados.
export const pricing = {
  items: [
    {
      name: 'Página web a la medida',
      service: 'paginas-web-a-la-medida',
      from: '$3.000.000',
      price: 3000000,
      time: '2–4 semanas',
      text: 'Diseño propio, hasta 6 secciones, SEO básico, formulario y botón de WhatsApp.',
    },
    {
      name: 'Mejora de procesos',
      service: 'automatizacion-con-ia',
      from: '$4.000.000',
      price: 4000000,
      time: '2–4 semanas',
      text: 'Diagnóstico de un proceso + automatización: integraciones, reportes automáticos o flujos sin copiar y pegar.',
    },
    {
      name: 'Software web a la medida',
      service: 'desarrollo-web-fullstack',
      from: '$18.000.000',
      price: 18000000,
      time: '2–4 meses',
      text: 'ERP, CRM o panel, entregado por módulos.',
    },
  ],
  currency: 'COP',
  // [DATO: planes mensuales (nombre, precio y qué incluye)]. Mientras esté vacío se muestra solo la nota general.
  monthlyPlans: [],
  monthlyNote: 'Al terminar el proyecto sigue el plan mensual: monitoreo, soporte y mejoras para que el sistema crezca con tu empresa. Te lo detallo en la propuesta.',
  note: 'Los servidores y el dominio quedan a nombre de tu empresa.',
};

// Razones para confiar (sección "Por qué confiar en mí")
export const trust = [
  ['Un sistema en producción hace 13 meses.', 'No es un prototipo: una empresa del sector energético opera con él todos los días.'],
  ['Hablas con quien construye.', 'Sin intermediarios ni cuentas que pasan de mano en mano.'],
  ['Queda funcionando y documentado.', 'No te entrego una carpeta: te entrego algo que tu equipo ya usa.'],
  ['Todo queda a tu nombre.', 'El código es tuyo, y los servidores y el dominio quedan a nombre de tu empresa.'],
];

// [DATO: testimonios]. Formato: { quote: '...', name: '...', role: 'Cargo', company: 'Empresa o sector' }.
// El bloque solo aparece cuando hay al menos uno.
export const testimonials = [];

export const skills = [
  { name: 'JavaScript',   category: 'Frontend' },
  { name: 'TypeScript',   category: 'Frontend' },
  { name: 'React',        category: 'Frontend' },
  { name: 'Astro',        category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },

  { name: 'Node.js',      category: 'Backend' },
  { name: 'Express',      category: 'Backend' },
  { name: 'MySQL',        category: 'Backend' },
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
// "case" (problema → qué construí → resultado) es lo que se muestra en el inicio;
// solo aparecen ahí los que tienen featured: true.
export const experience = [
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

// Preguntas frecuentes: se muestran en la página y como datos estructurados (FAQPage).
export const faq = [
  {
    q: '¿Cuánto cuesta?',
    a: 'Una página web a la medida arranca desde $3.000.000 COP, una mejora de procesos desde $4.000.000 COP y un software web a la medida desde $18.000.000 COP. Después de la llamada recibes el costo exacto por escrito, sin sorpresas.',
  },
  {
    q: '¿Cuánto se demora?',
    a: 'Una página web o una mejora de procesos toma de 2 a 4 semanas. Un software web a la medida, de 2 a 4 meses, y se entrega por módulos: tu equipo lo empieza a usar antes de que esté completo.',
  },
  {
    q: '¿Qué pasa cuando termina el proyecto?',
    a: 'No desaparezco. Con el plan mensual vigilo que todo funcione, corrijo errores y agrego mejoras. Y si algún día quieres seguir con otro equipo, todo queda documentado y el código es tuyo.',
  },
  {
    q: '¿Puedes mejorar la página que ya tenemos?',
    a: 'Sí. Reviso lo que tienes y te digo si conviene mejorarla o hacerla de nuevo.',
  },
  {
    q: 'No sé de tecnología. ¿Igual puedo trabajar contigo?',
    a: 'Sí. Tú me explicas cómo funciona tu operación y yo me encargo de lo técnico. Hablamos de horas, errores y clientes, no de código.',
  },
  {
    q: '¿Mis datos están seguros?',
    a: 'Sí. Los servidores tienen acceso restringido y copias de seguridad, las cuentas quedan a nombre de tu empresa y el código es tuyo.',
  },
  {
    q: '¿Trabajas con empresas fuera de Colombia?',
    a: 'Sí. Trabajo en remoto con empresas de toda Latinoamérica, en horario de Colombia (UTC−5).',
  },
];

// Cómo trabajamos: proyecto inicial + plan mensual.
// Los "caso real" salen del ERP para el sector energético (ver experience).
// readout: "cifra principal · nota"
export const process = [
  {
    step: 'Diagnóstico',
    title: 'Llamada de diagnóstico',
    text: 'Me cuentas qué proceso te quita más tiempo o qué necesitas de tu web. Te digo si vale la pena y cómo lo resolvería.',
    output: 'Una idea clara de qué se puede hacer, qué no y por dónde empezar.',
    example: 'En el ERP, los 10 módulos se definieron con las áreas comercial, de operaciones y contable.',
    readout: '20 min · sin costo',
  },
  {
    step: 'Propuesta',
    title: 'Propuesta por escrito',
    text: 'Lo que entra, lo que no, cuánto cuesta y cuándo lo ves funcionando. Sin letra pequeña.',
    output: 'Alcance, tiempos y costo por escrito.',
    example: 'Diez módulos definidos y priorizados antes de empezar: proveedores, materiales, presupuestos, prospectos, proyectos, planner, cartera, contabilidad, usuarios y la oferta web.',
    readout: 'Por escrito · alcance, tiempos y costo',
  },
  {
    step: 'Construcción',
    title: 'Avances que puedes probar',
    text: 'Ves el sistema funcionando desde las primeras semanas, no capturas de pantalla.',
    output: 'Versiones en línea que tu equipo puede abrir y usar.',
    example: 'Más de 15 pantallas y reportes PDF, con un entorno de prueba en línea desde el principio.',
    readout: '2–4 semanas · páginas web y procesos',
  },
  {
    step: 'Lanzamiento',
    title: 'Sin detener la operación',
    text: 'Lo pongo en marcha mientras tu equipo sigue trabajando y dejo todo documentado.',
    output: 'Sistema en uso y documentación de cómo funciona.',
    example: 'El ERP se publica por versiones, sin detener la operación diaria de la empresa.',
    readout: 'Por módulos · sin parar la operación',
  },
  {
    step: 'Plan mensual',
    title: 'Soporte y monitoreo',
    text: 'Vigilo que todo funcione, corrijo errores y resuelvo las dudas de tu equipo.',
    output: 'Un sistema que no se queda solo después de la entrega.',
    example: 'En el ERP, las tareas programadas y el bot del equipo de campo corren todos los días junto al sistema.',
    readout: 'Cada mes · soporte y monitoreo',
  },
  {
    step: 'Plan mensual',
    title: 'Mejoras continuas',
    text: 'Cada mes agregamos lo que tu equipo pide: un reporte, un proceso más, una integración.',
    output: 'Versiones pequeñas con notas de lo nuevo.',
    example: '13 meses de mejoras continuas en el ERP: más de 1.880 cambios publicados sin detener la operación.',
    readout: '13 meses · mejorando el mismo sistema',
  },
];
