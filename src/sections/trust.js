import { trust, testimonials, site } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

export function trustHTML() {
  return `
    <section class="section wrap" id="confianza">
      ${sectionHead('06', 'Confianza', 'Por qué confiar en mí.', `Proyectos reales, en uso, y código abierto que puedes revisar en <a class="link-under" href="${site.github}" target="_blank" rel="noopener">GitHub</a>.`)}
      <dl class="page-list reveal">
        ${trust.map(([t, d]) => `<div class="reveal-child"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}
      </dl>
      ${testimonials.length ? `
      <ul class="quotes reveal">
        ${testimonials.map((t) => `
          <li class="quotes__item reveal-child">
            <blockquote><p>“${t.quote}”</p></blockquote>
            <p class="quotes__who mono">${t.name} · ${t.role}${t.company ? `, ${t.company}` : ''}</p>
          </li>
        `).join('')}
      </ul>` : ''}
    </section>
  `;
}
