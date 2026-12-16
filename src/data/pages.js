// ============================================================
// PÁGINAS DE PROYECTO
// Detalle de cada proyecto (reto → solución → resultado).
// Se combina con "projects" de portfolio.js por "slug" y se
// prerenderiza al compilar en /proyectos/<slug>/.
// ============================================================

export const projectPages = {
  'erp-sector-energetico': {
    title: 'Plataforma interna de gestión para Solare SAS · Proyecto',
    description: 'Plataforma de gestión en producción para Solare SAS: modelo entidad-relación, MySQL, API en Node.js con 327 endpoints, interfaz en React y Vite, panel de permisos y más de 1.000 archivos de pruebas.',
    problem: 'La empresa llevaba proveedores, materiales, presupuestos, proyectos, operaciones y cartera en herramientas separadas y hojas de cálculo. Cada área tenía su versión de los datos y armar una oferta para un cliente tomaba trabajo manual.',
    solution: 'Desarrollé la solución de punta a punta y elegí sus tecnologías: un modelo entidad-relación, una base de datos MySQL, una API en Node.js con 327 endpoints y una interfaz en React y Vite, todo en Docker. Tiene módulos de administración, un panel de permisos que controla el acceso por área, reportes PDF, notificaciones push y tareas programadas. Está cubierta por más de 1.000 archivos de pruebas automáticas, y la desarrollo con Claude Code (skills, subagentes y orquestación de agentes), Git, worktrees y GitHub Actions.',
    result: 'Diez módulos en producción que la empresa usa a diario, más una oferta web que el cliente final abre desde un enlace. Más de 1.880 commits, publicados por versiones sin detener la operación.',
  },
  'rpa-unad': {
    title: 'RPA institucional de la UNAD: de la versión 5 a la 7 · Proyecto',
    description: 'Actualización de un RPA institucional de la UNAD de la versión 5 a la 7: pasó de cubrir una o dos ofertas académicas a seis, con un solo código configurable y una arquitectura modular.',
    problem: 'La versión 5 del RPA institucional de la UNAD cubría solo una o dos ofertas académicas.',
    solution: 'Participé en la actualización a la versión 7 y contribuí a su arquitectura modular: un solo código configurable que permite agregar nuevas ofertas académicas.',
    result: 'La nueva versión cubre seis ofertas académicas con un solo código, y la arquitectura deja la puerta abierta para sumar más.',
  },
  'quickmin-vscode': {
    title: 'Quickmin: extensión de VS Code para minificar',
    description: 'Extensión de VS Code que minifica HTML y JavaScript moderno con un comando. Código abierto.',
    problem: 'Minificar un archivo suelto obligaba a instalar y configurar una herramienta de build.',
    solution: 'Un comando dentro de VS Code que detecta si el archivo es HTML o JavaScript, lo minifica con la especificación actual y quita los console.log, salvo que el archivo pida conservarlos con un comentario.',
    result: 'Minificado en un paso, sin salir del editor. Código abierto con licencia MIT.',
  },
};
