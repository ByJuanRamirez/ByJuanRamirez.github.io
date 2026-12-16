import { education } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

export function educationHTML() {
  return `
    <section class="section wrap" id="formacion">
      ${sectionHead('05', 'Formación', 'Formación.', 'Aprendo de forma continua y llevo cada curso a proyectos reales.')}
      <div class="edu">
        <article class="edu__main reveal">
          <p class="edu__school mono">Áreas de formación</p>
          <dl class="page-list edu__areas">
            ${education.areas.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}
          </dl>
        </article>
        <div class="edu__certs reveal">
          <h3 class="edu__certs-title mono">Cursos en ${education.school} · ${education.courses.length} cursos · ${education.mode.toLowerCase()}</h3>
          <ul class="certs">
            ${education.courses.map((c) => `<li class="reveal-child">${c}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
}
