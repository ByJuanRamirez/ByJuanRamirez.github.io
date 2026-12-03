import { process } from '../data/portfolio.js';
import { sectionHead } from './section-head.js';

const pad = (n) => String(n).padStart(2, '0');

// "19 tablas · 117 pruebas" → cifra principal + nota
const metric = (readout) => {
  const [main, ...rest] = readout.split(' · ');
  return { main, note: rest.join(' · ') };
};

const tile = (p, i) => {
  const m = metric(p.readout);
  return `
    <article class="bento__tile" data-area="${'abcdef'[i]}" tabindex="0" aria-label="${pad(i + 1)} ${p.step}: ${p.title}">
      <div class="bento__face" aria-hidden="true">
        <p class="bento__num mono"><span>${pad(i + 1)}</span> ${p.step}</p>
        <span class="bento__ghost">${pad(i + 1)}</span>
        <div class="bento__foot">
          <h3 class="bento__title">${p.title}</h3>
          <p class="bento__metric">${m.main}</p>
          ${m.note ? `<p class="bento__note mono">${m.note}</p>` : ''}
        </div>
      </div>
      <div class="bento__veil">
        <p class="bento__num mono"><span>${pad(i + 1)}</span> ${p.title}</p>
        <p class="bento__text">${p.text}</p>
        <dl class="bento__facts">
          <div><dt class="mono">Entregable</dt><dd>${p.output}</dd></div>
          <div><dt class="mono">Caso real</dt><dd>${p.example}</dd></div>
        </dl>
      </div>
    </article>
  `;
};

export function processHTML() {
  return `
    <section class="section wrap" id="proceso">
      ${sectionHead('04', 'Cómo trabajamos', 'Empezamos con un proyecto. Seguimos con un plan mensual.', 'Primero resolvemos lo que más te duele. Después lo mantengo, lo vigilo y lo mejoro cada mes para que no se quede viejo. Cada etapa trae un caso real.')}
      <div class="bento reveal">
        ${process.map(tile).join('')}
      </div>
      <p class="bento__hint mono">Pasa el cursor o toca una etapa para ver el detalle</p>
    </section>
  `;
}

// En pantallas táctiles no hay hover: un toque abre la tarjeta y cierra las demás
export function mountProcess() {
  const tiles = [...document.querySelectorAll('#proceso .bento__tile')];
  tiles.forEach((t) => t.addEventListener('click', () => {
    const open = !t.classList.contains('is-open');
    tiles.forEach((o) => o.classList.remove('is-open'));
    t.classList.toggle('is-open', open);
  }));
}
