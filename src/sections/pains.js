import { pains } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { sectionHead } from './section-head.js';

export function painsHTML() {
  return `
    <section class="section wrap" id="problemas">
      ${sectionHead('01', 'Problemas', '¿Te suena esto?', 'Tu empresa creció, pero los procesos siguen como cuando eran cinco personas.')}
      <ul class="pains reveal">
        ${pains.map((p, i) => `
          <li class="pains__item reveal-child">
            <span class="pains__num mono">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="pains__title">${p.title}</h3>
            <p class="pains__text">${p.text}</p>
          </li>
        `).join('')}
      </ul>
      <p class="section-more"><a class="link-under" href="#contacto">Cuéntame qué quieres resolver ${ICONS.arrow}</a></p>
    </section>
  `;
}
