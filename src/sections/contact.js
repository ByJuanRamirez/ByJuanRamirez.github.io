import { profile, contactHref, principles, projects } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { splitWords } from '../text.js';

export function contactHTML() {
  const others = [
    [profile.linkedin, ICONS.linkedin, 'LinkedIn'],
    [profile.github, ICONS.github, 'GitHub'],
  ];

  return `
    <section class="contact" id="contacto" aria-labelledby="contact-title">
      <div class="wrap">
        <p class="mono contact__index"><span>07</span> Contacto</p>
        <h2 class="contact__title split reveal" id="contact-title" aria-label="¿Tienes una idea o un proyecto en mente? Hablemos.">${splitWords('¿Tienes una idea o un proyecto\nen mente? *Hablemos.*')}</h2>

        <a href="${contactHref}" class="contact__link reveal" data-lead="email">
          <span class="contact__link-icon">${ICONS.mail}</span>
          <span class="contact__link-text">${profile.email}</span>
          <span class="contact__link-arrow">${ICONS.arrow}</span>
        </a>
        <p class="contact__alts reveal">
          ${others.map(([href, icon, label]) => `<a href="${href}" class="contact__alt" target="_blank" rel="noopener me">${icon}<span>${label}</span></a>`).join('')}
          ${profile.cv ? `<a href="${profile.cv}" class="contact__alt" download data-lead="cv">${ICONS.download}<span>Descargar CV</span></a>` : ''}
        </p>

        <div class="contact__bottom reveal">
          <p class="contact__steps-title mono">Cómo trabajo</p>
          <ol class="contact__steps">
            ${principles.map(([t, d], i) => `<li><span class="mono">${String(i + 1).padStart(2, '0')}</span><p><strong>${t}</strong> ${d}</p></li>`).join('')}
          </ol>
        </div>
      </div>

      <footer class="wrap">
        <nav class="footer-map" aria-label="Mapa del sitio">
          <div>
            <p class="footer-map__title mono">Perfil</p>
            <ul>
              <li><a href="/#perfil">Perfil profesional</a></li>
              <li><a href="/#experiencia">Experiencia</a></li>
              <li><a href="/#ayuda">En qué puedo ayudar</a></li>
              <li><a href="/#stack">Habilidades</a></li>
              <li><a href="/#formacion">Formación</a></li>
              <li><a href="/blog/">Blog</a></li>
              <li><a href="/buscar/">Buscar</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-map__title mono">Proyectos</p>
            <ul>${projects.filter((p) => p.slug).map((p) => `<li><a href="/proyectos/${p.slug}/">${p.title.split(':')[0]}</a></li>`).join('')}</ul>
          </div>
          <div>
            <p class="footer-map__title mono">En otros sitios</p>
            <ul>
              <li><a href="${profile.linkedin}" target="_blank" rel="noopener me">LinkedIn</a></li>
              <li><a href="${profile.github}" target="_blank" rel="noopener me">GitHub</a></li>
            </ul>
          </div>
        </nav>
        <div class="footer mono">
          <span>© ${new Date().getFullYear()} ${profile.name}</span>
          <a href="#top">Volver arriba ↑</a>
        </div>
      </footer>
    </section>
  `;
}
