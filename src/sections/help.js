import { help, contactHref } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

// Lo que sé hacer, contado como capacidades y no como una oferta con precios
export function helpHTML() {
  return `
    <section class="section wrap" id="ayuda">
      ${sectionHead('04', 'Colaboración', help.title, help.lead)}
      <div class="services">
        ${help.items.map((s, i) => `
          <article class="service reveal">
            <span class="service__num mono">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="service__title">${s.title}</h3>
            <p class="service__text">${s.text}</p>
            <p class="service__tags mono">${s.tags.join(' · ')}</p>
          </article>
        `).join('')}
      </div>
      <p class="section-more"><a class="link-under" href="${contactHref}" data-lead="email">Cuéntame tu idea</a></p>
    </section>
  `;
}
