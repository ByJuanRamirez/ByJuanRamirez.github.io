import { services } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

export function servicesHTML() {
  return `
    <section class="section wrap" id="servicios">
      ${sectionHead('02', 'Servicios', 'Menos desorden, más operación.', 'Tres formas de ordenar tu empresa, y un plan mensual para que lo que construimos siga funcionando y mejorando.')}
      <div class="services">
        ${services.map((s, i) => `
          <article class="service reveal">
            <span class="service__num mono">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="service__title">${s.page ? `<a href="/servicios/${s.page}/">${s.title}</a>` : s.title}</h3>
            <p class="service__text">${s.text}</p>
            <p class="service__tags mono">${s.tags.join(' · ')}</p>
          </article>
        `).join('')}
      </div>
      <p class="section-more"><a class="link-under" href="/servicios/">Ver todos los servicios</a></p>
    </section>
  `;
}
