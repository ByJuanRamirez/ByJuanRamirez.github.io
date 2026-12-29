// ============================================================
// BLOG — artículos del sitio
// Cada artículo genera /blog/<slug>/ al compilar (src/pages/render.js),
// entra al sitemap, al buscador y a llms.txt.
// "body": cada elemento es un párrafo; los que empiezan con "## " son subtítulos.
// Del más reciente al más antiguo.
// ============================================================

export const blog = {
  title: 'Blog',
  h1: 'Notas sobre *software*, procesos e IA.',
  lead: 'Lo que aprendo construyendo sistemas en producción, automatizando procesos y programando con IA.',
  description: 'Blog de Juan Diego Cabrera Ramírez: notas sobre desarrollo web, automatización de procesos y programación con IA, a partir de proyectos reales.',
};

export const posts = [
  {
    slug: 'claude-code-sin-perder-el-control',
    title: 'Cómo uso Claude Code sin perder el control del código',
    description: 'La IA escribe rápido, pero el código sigue siendo mi responsabilidad. Así trabajo con Claude Code: contexto claro, tareas pequeñas, pruebas y revisión antes de publicar.',
    date: '2026-12-29',
    tags: ['Claude Code', 'IA', 'Git', 'Pruebas'],
    body: [
      'Uso Claude Code todos los días. Me ayuda a moverme más rápido, pero no le entrego el proyecto: el código que llega a producción sigue siendo mi responsabilidad. Estas son las reglas que me funcionan.',
      '## Primero el contexto, después la tarea',
      'La IA no conoce tu proyecto si no se lo explicas. Antes de pedir un cambio, le doy las convenciones del repositorio, el modelo de datos y lo que no se puede romper. Con buen contexto, la primera propuesta suele estar cerca de lo que necesito.',
      '## Tareas pequeñas y verificables',
      'Pedir "haz el módulo completo" produce mucho código difícil de revisar. Prefiero pasos cortos: un endpoint, una pantalla, una migración. Cada paso se puede probar y, si algo sale mal, se deshace sin arrastrar lo demás.',
      '## Skills, subagentes y worktrees',
      'Guardo en skills las instrucciones que repito, como la forma de escribir pruebas o de nombrar ramas. Para trabajos que avanzan en paralelo uso subagentes, cada uno en su propio worktree de Git, así no se pisan entre ellos.',
      '## Las pruebas deciden, no la confianza',
      'Que el código se vea bien no significa que funcione. Cada cambio pasa por pruebas automáticas y por GitHub Actions antes de unirse a la rama principal. Si una prueba falla, se corrige el código, nunca se desactiva la prueba.',
      '## Publicar por versiones',
      'Publico en versiones pequeñas y sin detener la operación de quien usa el sistema. Así, cuando algo falla, sé exactamente qué cambio lo causó.',
      'La IA no reemplaza el criterio de quien desarrolla: lo hace más valioso. Bien usada, deja más tiempo para lo que importa, que es entender el problema.',
    ],
  },
  {
    slug: 'de-hojas-de-calculo-a-una-plataforma',
    title: 'De hojas de cálculo a una plataforma: qué aprendí',
    description: 'Lecciones de llevar los datos de una empresa desde hojas de cálculo sueltas a una plataforma central con base de datos, API y permisos por área.',
    date: '2026-12-22',
    tags: ['Procesos', 'MySQL', 'Node.js', 'React'],
    body: [
      'Muchas empresas funcionan sobre hojas de cálculo. Al principio es rápido y flexible, pero cuando cada área tiene su propio archivo, los datos se duplican, nadie sabe cuál versión es la correcta y armar algo tan simple como una oferta se vuelve trabajo manual.',
      '## Empezar por el modelo de datos',
      'Antes de la primera pantalla dibujé el modelo entidad-relación: qué es un proveedor, un material, un presupuesto, un proyecto, y cómo se relacionan. Es la parte menos visible y la que más decide si el sistema crece bien o se enreda.',
      '## Reemplazar un proceso, no una hoja',
      'No se trata de copiar las hojas de cálculo en una aplicación. La pregunta útil es qué decisión toma cada persona con esos datos y qué le falta para tomarla rápido. A veces la respuesta es una pantalla nueva; otras, un reporte que se genera solo.',
      '## Permisos desde el principio',
      'Cuando todas las áreas trabajan sobre los mismos datos, no todas deben ver o cambiar lo mismo. Un panel de permisos por área evita errores y da tranquilidad para abrir el sistema a más personas.',
      '## Entregar mientras se usa',
      'Una plataforma interna no se termina y se entrega: se usa mientras se construye. Por eso publico por versiones pequeñas, con pruebas automáticas, sin detener la operación. Cada versión resuelve algo concreto y la siguiente se decide con lo que la gente realmente usa.',
      'El cambio más grande no es técnico. Es que comercial, operaciones y contabilidad por fin hablan de los mismos números.',
    ],
  },
];
