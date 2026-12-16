// ============================================================
// PÁGINAS DE PROYECTO
// Detalle de cada proyecto (reto → solución → resultado).
// Se combina con "projects" de portfolio.js por "slug" y se
// prerenderiza al compilar en /proyectos/<slug>/.
// ============================================================

export const projectPages = {
  'erp-sector-energetico': {
    title: 'ERP a medida para el sector energético · Proyecto',
    description: 'ERP en producción con 10 módulos, 327 endpoints y más de 1.000 archivos de pruebas, construido con Astro, React, Node.js, Express y MySQL.',
    problem: 'La empresa llevaba proveedores, materiales, presupuestos, proyectos, operaciones y cartera en herramientas separadas y hojas de cálculo. Cada área tenía su versión de los datos y armar una oferta para un cliente tomaba trabajo manual.',
    solution: 'Un panel en Astro con islas de React y una API REST en Node 24, Express 5 y MySQL, con roles por área, reportes PDF, mapas para visitas, notificaciones push, tareas programadas y un bot de Telegram para el planner de operaciones. Todo sigue un canon de arquitectura escrito y está cubierto por pruebas automáticas.',
    result: 'Diez módulos en producción que la empresa usa a diario, más una oferta web que el cliente final abre desde un enlace. Más de 1.880 commits en 13 meses, publicados por versiones sin detener la operación.',
  },
  'viernes-agente-telegram': {
    title: 'Viernes: agente de IA en Telegram que se autoprograma',
    description: 'Asistente de Telegram de código abierto que escribe y activa sus propias herramientas en caliente, con Gemini, OpenClaw, Drive, Calendar y Notion.',
    problem: 'Un asistente útil necesita conectarse a muchas herramientas distintas, y programar cada integración a mano no escala. Al mismo tiempo, un agente que toca código y APIs tiene que pedir permiso antes de hacer algo delicado.',
    solution: 'Un agente en Node.js que planea, usa herramientas y observa el resultado en un ciclo. Cuando le falta una capacidad, investiga la API, escribe la herramienta, la carga sin reiniciar y la usa. Tiene modos de permiso (apagado, con confirmación por botones o automático), un panel en React para decidir quién puede usarlo y memoria que se resume sola para no crecer sin límite.',
    result: 'Un asistente que maneja agenda, archivos, Notion y flujos de n8n desde el chat. El código es abierto: cualquiera puede clonarlo y correrlo con sus propias claves.',
  },
  'tcia-animaciones-con-claude': {
    title: 'TCIA: animaciones interactivas con Claude Code',
    description: 'plugin de Claude Code que convierte una historia en una animación 2D interactiva en un solo HTML, con guion JSON validado y motor propio.',
    problem: 'Pedirle a un modelo que dibuje una animación completa da resultados inconsistentes: cada vez cambian el estilo, los personajes y la lógica de las decisiones.',
    solution: 'Separar lo creativo de lo mecánico: Claude escribe solo un guion corto en JSON, un validador incluido lo revisa y un motor fijo lo dibuja con un estilo lowpoly constante. El resultado es un único archivo HTML que funciona sin conexión.',
    result: 'Historias de varias escenas con decisiones y varios finales, en español, inglés y portugués, instalables como plugin en Claude Code con un comando. Código abierto con licencia MIT.',
  },
  'reportes-de-obra-telegram': {
    title: 'Bot de reportes de obra por Telegram · Proyecto',
    description: 'bot de Telegram que registra reportes fotográficos de obra, los archiva en Google Drive y publica un enlace con el avance por fechas.',
    problem: 'Los avances de obra llegaban como fotos sueltas por chat. Nadie sabía dónde quedaban y el cliente tenía que pedirlas una por una.',
    solution: 'Un bot de Telegram y una API en Express: la cuadrilla manda la foto, la API registra el reporte, la archiva en Google Drive en una carpeta por obra y por mes, y responde con el enlace público del avance.',
    result: 'Cada obra tiene una página que el cliente abre cuando quiere y donde ve el trabajo contado por fechas, sin pedirle nada a nadie.',
  },
  'asistente-requerimientos-claude': {
    title: 'Pedidos del equipo que ya no se pierden en el chat · Proyecto',
    description: 'Mejora de procesos: los pedidos que llegaban sueltos por chat ahora quedan registrados como tareas claras y priorizadas, con aprobación por botón.',
    problem: 'Los pedidos del equipo llegaban como mensajes sueltos por chat, sin contexto ni prioridad, y se perdían antes de llegar a quien los tenía que resolver.',
    solution: 'Un flujo en Telegram que completa cada pedido con las preguntas que faltan (para qué sirve y a quién afecta), ubica en el sistema por dónde empezar y redacta el requerimiento. Al aprobarlo con un botón, queda registrado como tarea en GitHub con tipo, prioridad y repositorio. Por dentro usa Claude para entender los mensajes y revisar el código en solo lectura.',
    result: 'Cada pedido queda claro, priorizado y listo para trabajar, en vez de un mensaje perdido en un chat.',
  },
  'quickmin-vscode': {
    title: 'Quickmin: extensión de VS Code para minificar',
    description: 'Extensión de VS Code que minifica HTML y JavaScript moderno con un comando. Código abierto.',
    problem: 'Minificar un archivo suelto obligaba a instalar y configurar una herramienta de build.',
    solution: 'Un comando dentro de VS Code que detecta si el archivo es HTML o JavaScript, lo minifica con la especificación actual y quita los console.log, salvo que el archivo pida conservarlos con un comentario.',
    result: 'Minificado en un paso, sin salir del editor. Código abierto con licencia MIT.',
  },
};
