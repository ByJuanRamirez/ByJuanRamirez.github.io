import { projects } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { sectionHead } from './section-head.js';

const STATUS = { 'Producción': 'live', 'Código abierto': 'oss', 'Entregado': 'done', 'Uso interno': 'done', 'En desarrollo': 'wip' };
const hasLink = (url) => url && url !== '#';

export function workHTML() {
  const rows = projects.filter((p) => p.featured).map((p) => {
    const links = [
      hasLink(p.links?.live)   && `<a href="${p.links.live}" target="_blank" rel="noopener">Ver sitio ${ICONS.arrow}</a>`,
      hasLink(p.links?.github) && `<a href="${p.links.github}" target="_blank" rel="noopener">Código ${ICONS.arrow}</a>`,
    ].filter(Boolean).join('');

    return `
      <li class="project reveal">
        <span class="project__year mono">${p.date}</span>
        <div class="project__main">
          <h3 class="project__title">${p.slug ? `<a href="/proyectos/${p.slug}/">${p.homeTitle || p.title}</a>` : p.homeTitle || p.title}</h3>
          ${p.case ? `<dl class="project__case">
            <div><dt class="mono">Contexto</dt><dd>${p.case.problem}</dd></div>
            <div><dt class="mono">Qué construí</dt><dd>${p.case.built}</dd></div>
            <div><dt class="mono">Resultado</dt><dd>${p.case.result}</dd></div>
          </dl>` : `<p class="project__desc">${p.description}</p>`}
          ${links ? `<div class="project__links">${links}</div>` : ''}
          ${p.confidential ? `<p class="project__nda mono">Cliente confidencial · sin nombres por acuerdo</p>` : ''}
        </div>
        <ul class="project__tech mono" aria-label="Tecnologías">
          ${p.tech.map(t => `<li>${t}</li>`).join('')}
        </ul>
        <div class="project__aside mono">
          <span class="badge badge--${STATUS[p.status] || 'live'}">${p.status}</span>
          <span class="project__duration">${p.duration}</span>
        </div>
      </li>
    `;
  }).join('');

  return `
    <section class="section wrap" id="proyectos">
      ${sectionHead('03', 'Proyectos', 'Proyectos destacados.', 'Sistemas en producción y proyectos de código abierto. Los de empresa van sin nombre por confidencialidad.')}
      <ol class="projects">${rows}</ol>
      <p class="section-more"><a class="link-under" href="/proyectos/">Ver todos los proyectos</a></p>
    </section>
  `;
}
