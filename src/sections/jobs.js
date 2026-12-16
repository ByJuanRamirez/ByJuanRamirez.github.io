import { jobs } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

export function jobsHTML() {
  return `
    <section class="section wrap" id="experiencia">
      ${sectionHead('02', 'Experiencia', 'Experiencia laboral.', 'De automatizar procesos en una universidad a construir, de punta a punta, la plataforma de gestión de una empresa.')}
      <ol class="jobs">
        ${jobs.map((j) => `
          <li class="job reveal">
            <p class="job__period mono">${j.current ? '<i aria-hidden="true"></i>' : ''}${j.period}</p>
            <div class="job__main">
              <h3 class="job__role">${j.role}</h3>
              <p class="job__org">${j.orgFull ? `<abbr title="${j.orgFull}">${j.org}</abbr> · ${j.orgFull}` : j.org}<span class="mono"> · ${j.place}</span></p>
              <p class="job__summary">${j.summary}</p>
              ${j.bullets.length ? `<ul class="page-bullets job__bullets">${j.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
              ${j.tech.length ? `<ul class="project__tech job__tech mono" aria-label="Tecnologías">${j.tech.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
            </div>
          </li>
        `).join('')}
      </ol>
    </section>
  `;
}
