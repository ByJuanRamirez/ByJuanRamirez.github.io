import { about } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

export function aboutHTML() {
  return `
    <section class="section wrap" id="perfil">
      ${sectionHead('01', 'Perfil', 'Perfil profesional.')}
      <div class="about">
        <div class="about__prose reveal">
          ${about.paragraphs.map((p) => `<p class="reveal-child">${p}</p>`).join('')}
        </div>
        <dl class="page-list about__details reveal">
          ${about.details.map(([t, d]) => `<div class="reveal-child"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}
        </dl>
      </div>
    </section>
  `;
}
