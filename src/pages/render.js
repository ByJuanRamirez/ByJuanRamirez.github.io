// Páginas internas: proyectos, índice de proyectos y buscador.
// Devuelve, para cada página, su marcado y sus metadatos SEO.
// No depende del navegador: se usa al compilar (vite.config.js).
import { profile, site, projects as projectData, jobs, skills, about, education, contactHref, help } from '../data/portfolio.js';
import { projectPages } from '../data/pages.js';
import { blog, posts } from '../data/posts.js';
import { navHTML } from '../sections/nav.js';
import { contactHTML } from '../sections/contact.js';
import { ICONS } from '../icons.js';

const em = (s) => s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
const plain = (s) => s.replace(/\*/g, '');
const abs = (path) => new URL(path, site.url).href;

// Proyectos con página: los de "experience" que tienen slug
export const projects = projectData.filter((p) => p.slug).map((p) => ({
  ...p, ...projectPages[p.slug], name: p.title, summary: p.description,
}));
const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

const projectPath = (slug) => `/proyectos/${slug}/`;

// ── Piezas comunes ─────────────────────────────────────────
function crumbsHTML(trail) {
  return `
    <nav class="crumbs mono" aria-label="Ruta de navegación">
      <ol>
        ${trail.map((c, i) => i < trail.length - 1
          ? `<li><a href="${c.path}">${c.name}</a></li>`
          : `<li><span aria-current="page">${c.name}</span></li>`).join('')}
      </ol>
    </nav>`;
}

function breadcrumbLd(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

function pageHero({ trail, kicker, h1, lead, cta = true }) {
  return `
    <header class="page-hero wrap">
      ${crumbsHTML(trail)}
      <p class="page-hero__kicker mono">${kicker}</p>
      <h1 class="page-hero__title">${em(h1)}</h1>
      ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
      ${cta ? `<div class="hero__cta page-hero__cta">
        <a href="${contactHref}" class="btn" data-lead="email">Escríbeme ${ICONS.arrow}</a>
        <a href="/#experiencia" class="link-under">Ver experiencia</a>
      </div>` : ''}
    </header>`;
}

function block(label, title, body) {
  return `
    <section class="page-block wrap">
      <p class="page-block__label mono">${label}</p>
      <div class="page-block__body">
        ${title ? `<h2 class="page-block__title">${title}</h2>` : ''}
        ${body}
      </div>
    </section>`;
}

const defList = (items) => `
  <dl class="page-list">
    ${items.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}
  </dl>`;

const cardList = (cards) => `
  <ul class="cards">
    ${cards.map((c) => `
      <li class="card">
        <a href="${c.path}" class="card__link">
          <span class="card__meta mono">${c.meta}</span>
          <span class="card__title">${c.title}</span>
          ${c.text ? `<span class="card__text">${c.text}</span>` : ''}
          <span class="card__arrow" aria-hidden="true">${ICONS.arrow}</span>
        </a>
      </li>`).join('')}
  </ul>`;

const projectCard = (p) => ({ path: projectPath(p.slug), meta: `Proyecto · ${p.date}`, title: p.name, text: p.summary });

const shell = (body) => `
  ${navHTML()}
  <main class="page" id="contenido">${body}</main>
  ${contactHTML()}
`;

const HOME = { name: 'Inicio', path: '/' };
const PROJECTS = { name: 'Proyectos', path: '/proyectos/' };
const BLOG = { name: 'Blog', path: '/blog/' };

// ── Páginas ────────────────────────────────────────────────
function projectPage(p) {
  const path = projectPath(p.slug);
  const trail = [HOME, PROJECTS, { name: p.name, path }];

  const facts = [
    ['Estado', p.status],
    ['Fecha', p.date],
    p.duration && ['Duración', p.duration],
    ['Tecnologías', (p.tech || []).join(', ')],
  ].filter(Boolean);

  const links = [
    p.links?.live && p.links.live !== '#' && `<a class="link-under" href="${p.links.live}" target="_blank" rel="noopener">Ver sitio</a>`,
    p.links?.github && p.links.github !== '#' && `<a class="link-under" href="${p.links.github}" target="_blank" rel="noopener">Ver código</a>`,
  ].filter(Boolean).join(' ');

  const body = [
    pageHero({ trail, kicker: `Proyecto · ${p.date}`, h1: `${p.name}.`, lead: p.summary }),
    block('Ficha', null, `${defList(facts)}${links ? `<p class="page-links">${links}</p>` : ''}`),
    block('El reto', 'Qué había que resolver.', `<p class="page-prose">${p.problem}</p>`),
    block('La solución', 'Cómo lo construí.', `<p class="page-prose">${p.solution}</p>`),
    p.result ? block('El resultado', 'Qué cambió.', `<p class="page-prose">${p.result}</p>`) : '',
    p.confidential ? `<p class="wrap page-nda mono">Proyecto bajo confidencialidad: sin nombres, clientes, enlaces ni código.</p>` : '',
    block('Más proyectos', 'Otros proyectos.', cardList(projects.filter((o) => o.slug !== p.slug).map(projectCard))),
  ].join('');

  return {
    path, type: 'Proyecto', title: p.title, description: p.description, h1: p.name,
    keywords: p.tech || [],
    text: [p.summary, p.problem, p.solution, p.result].filter(Boolean).join(' '),
    html: shell(body),
    jsonLd: [
      {
        '@type': 'CreativeWork',
        '@id': `${abs(path)}#work`,
        name: p.name,
        description: p.description,
        url: abs(path),
        author: { '@id': `${site.url}#person` },
        keywords: (p.tech || []).join(', '),
        inLanguage: 'es',
      },
      breadcrumbLd(trail),
    ],
  };
}

function projectsIndex() {
  const path = PROJECTS.path;
  const trail = [HOME, PROJECTS];
  const body = [
    pageHero({ trail, kicker: `${profile.role} · ${profile.focus}`, h1: '*Proyectos*.', lead: 'Sistemas en producción, procesos automatizados y herramientas de código abierto que construí.' }),
    block('Todos', null, cardList(projects.map(projectCard))),
  ].join('');
  return {
    path, type: 'Página', title: 'Proyectos · Juan Diego Cabrera Ramírez, desarrollador de software',
    description: 'Proyectos de Juan Diego Cabrera Ramírez: la plataforma de gestión de Solare SAS, el RPA institucional de la UNAD y herramientas de código abierto.',
    h1: 'Proyectos', keywords: ['proyectos', 'portafolio', 'código abierto'], text: projects.map((p) => p.name).join(' '),
    html: shell(body),
    jsonLd: [
      breadcrumbLd(trail),
      { '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(projectPath(p.slug)), name: p.name })) },
    ],
  };
}

function searchPage() {
  const path = '/buscar/';
  const trail = [HOME, { name: 'Buscar', path }];
  const body = `
    ${pageHero({ trail, kicker: 'Buscador', h1: 'Buscar en el sitio.', lead: 'Proyectos, artículos, experiencia y habilidades.', cta: false })}
    <section class="wrap search-page">
      <form class="search-page__form" action="/buscar/" method="get" role="search">
        <label class="sr-only" for="searchPageInput">Buscar</label>
        <input id="searchPageInput" class="search-input" type="search" name="q" placeholder="Ej.: ERP, Node.js, Python" autocomplete="off" />
        <button class="btn" type="submit">Buscar</button>
      </form>
      <ul class="search-results" id="searchPageResults" aria-live="polite"></ul>
      <noscript><p class="page-prose">El buscador necesita JavaScript. Puedes ver todos los <a class="link-under" href="/proyectos/">proyectos</a>.</p></noscript>
    </section>`;
  return {
    path, type: 'Página', title: 'Buscar · Juan Diego Cabrera', description: 'Busca proyectos, experiencia y habilidades.',
    h1: 'Buscar', noindex: true, skipIndex: true, html: shell(body), jsonLd: [],
  };
}


// ── Blog ───────────────────────────────────────────────────
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const postPath = (slug) => `/blog/${slug}/`;
const postCard = (a) => ({ path: postPath(a.slug), meta: `Artículo · ${fmtDate(a.date)}`, title: a.title, text: a.description });

function postBody(a) {
  return a.body.map((b) => b.startsWith('## ')
    ? `<h2 class="post__h2">${b.slice(3)}</h2>`
    : `<p class="page-prose">${b}</p>`).join('');
}

function postPage(a) {
  const path = postPath(a.slug);
  const trail = [HOME, BLOG, { name: a.title, path }];
  const others = posts.filter((o) => o.slug !== a.slug);
  const body = [
    pageHero({ trail, kicker: `Artículo · <time datetime="${a.date}">${fmtDate(a.date)}</time>`, h1: `${a.title}.`, lead: a.description, cta: false }),
    `<article class="wrap post">${postBody(a)}
      <p class="post__tags mono">${a.tags.join(' · ')}</p>
      <p class="post__cta">¿Te sirvió o tienes un caso parecido? <a class="link-under" href="${contactHref}" data-lead="email">Escríbeme</a>.</p>
    </article>`,
    others.length ? block('Más artículos', 'Sigue leyendo.', cardList(others.map(postCard))) : '',
  ].join('');
  return {
    path, type: 'Artículo', title: `${a.title} · Juan Diego Cabrera`, description: a.description, h1: a.title,
    keywords: a.tags,
    text: [a.description, ...a.body].join(' '),
    html: shell(body),
    jsonLd: [
      {
        '@type': 'BlogPosting',
        '@id': `${abs(path)}#post`,
        headline: a.title,
        description: a.description,
        url: abs(path),
        mainEntityOfPage: abs(path),
        datePublished: a.date,
        dateModified: a.updated || a.date,
        author: { '@id': `${site.url}#person` },
        publisher: { '@id': `${site.url}#person` },
        image: `${site.url}${site.ogImage}`,
        keywords: a.tags.join(', '),
        inLanguage: 'es',
        isPartOf: { '@id': `${abs(BLOG.path)}#blog` },
      },
      breadcrumbLd(trail),
    ],
  };
}

function blogIndex() {
  const path = BLOG.path;
  const trail = [HOME, BLOG];
  const body = [
    pageHero({ trail, kicker: 'Blog', h1: blog.h1, lead: blog.lead, cta: false }),
    block('Artículos', null, cardList(posts.map(postCard))),
  ].join('');
  return {
    path, type: 'Página', title: `Blog · ${profile.name}`, description: blog.description,
    h1: 'Blog', keywords: ['blog', 'artículos', 'notas'], text: posts.map((a) => a.title).join(' '),
    html: shell(body),
    jsonLd: [
      { '@type': 'Blog', '@id': `${abs(path)}#blog`, url: abs(path), name: `Blog · ${profile.name}`, description: blog.description, inLanguage: 'es', author: { '@id': `${site.url}#person` },
        blogPost: posts.map((a) => ({ '@id': `${abs(postPath(a.slug))}#post` })) },
      breadcrumbLd(trail),
    ],
  };
}

export function renderPages() {
  return [
    ...projects.map(projectPage),
    projectsIndex(),
    ...posts.map(postPage),
    blogIndex(),
    searchPage(),
  ];
}

// Entradas del buscador para la página de inicio (secciones)
export function homeSearchEntries() {
  return [
    { path: '/', type: 'Inicio', title: `${profile.name} — ${profile.role}`, text: site.description, keywords: [profile.focus] },
    { path: '/#perfil', type: 'Sección', title: 'Perfil profesional', text: [...about.paragraphs, ...about.details.flat()].join(' '), keywords: ['sobre mí', 'perfil', 'cv', 'hoja de vida'] },
    ...jobs.map((j) => ({ path: '/#experiencia', type: 'Experiencia', title: `${j.role} · ${j.org}`, text: [j.period, j.summary, ...j.bullets].join(' '), keywords: j.tech })),
    { path: '/#ayuda', type: 'Sección', title: 'En qué puedo ayudar', text: [help.lead, ...help.items.map((h) => `${h.title}. ${h.text}`)].join(' '), keywords: ['servicios', 'colaborar', 'páginas web', 'procesos', 'software a la medida'] },
    { path: '/#stack', type: 'Sección', title: 'Habilidades técnicas', text: skills.map((s) => s.name).join(' '), keywords: ['stack', 'tecnologías'] },
    { path: '/#formacion', type: 'Sección', title: 'Formación', text: [education.school, ...education.areas.flat(), ...education.courses].join(' '), keywords: ['estudios', 'cursos', 'certificados', 'Platzi'] },
  ];
}

export { projectPath };
