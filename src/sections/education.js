import { education } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

export function educationHTML() {
  return `
    <section class="section wrap" id="formacion">
      ${sectionHead('05', 'Formación', 'Formación y certificados.', 'Aprendo de forma continua: cada curso termina en algo que uso en proyectos reales.')}
      <div class="edu">
        <article class="edu__main reveal">
          <p class="edu__school mono">${education.school} · ${education.mode}</p>
          <h3 class="edu__title">${education.title}</h3>
          <ul class="page-bullets">${education.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
        </article>
        <div class="edu__certs reveal">
          <h3 class="edu__certs-title mono">Certificados · ${education.courses.length} cursos</h3>
          <ul class="certs">
            ${education.courses.map((c) => `<li class="reveal-child">${c}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
}
