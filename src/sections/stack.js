import { skills } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

export function stackHTML() {
  const groups = skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s.name);
    return acc;
  }, {});

  return `
    <section class="section wrap" id="stack">
      ${sectionHead('04', 'Habilidades', 'Habilidades técnicas.', 'Herramientas que uso en producción. Prefiero tecnología conocida para lo crítico, así cualquier desarrollador del equipo puede continuar el trabajo, y uso IA para automatizar y moverme más rápido.')}
      <div class="stack reveal">
        ${Object.entries(groups).map(([cat, names]) => `
          <div class="stack__col reveal-child">
            <h3 class="stack__cat mono">${cat}</h3>
            <ul>${names.map(n => `<li>${n}</li>`).join('')}</ul>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
