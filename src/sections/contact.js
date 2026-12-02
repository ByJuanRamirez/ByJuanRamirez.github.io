import { profile } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { splitWords } from '../text.js';
import { serviceNav } from '../data/service-nav.js';

export function contactHTML() {
  const handle = profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return `
    <section class="contact" id="contacto" aria-labelledby="contact-title">
      <div class="wrap">
        <p class="mono contact__index"><span>06</span> Contacto</p>
        <h2 class="contact__title split reveal" id="contact-title" aria-label="¿Tienes algo en mente? Hablemos.">${splitWords('¿Tienes algo en mente?\n*Hablemos.*')}</h2>

        <a href="${profile.linkedin}" data-mail="${profile.emailCode}" class="contact__link reveal">
          <span class="contact__link-icon">${ICONS.mail}</span>
          <span class="contact__link-text" data-mail-text>Escríbeme por correo</span>
          <span class="contact__link-arrow">${ICONS.arrow}</span>
        </a>
        <a href="${profile.linkedin}" target="_blank" rel="noopener" class="contact__alt reveal">
          ${ICONS.linkedin}<span>o por LinkedIn: ${handle}</span>
        </a>

        <div class="contact__bottom reveal">
          <p class="contact__steps-title mono">Qué pasa cuando me escribes</p>
          <ol class="contact__steps">
            <li><span class="mono">01</span><p><strong>Me cuentas el proyecto.</strong> Qué quieres construir, para cuándo y con qué presupuesto. Si hay algo que ya existe, el enlace o una captura ayudan.</p></li>
            <li><span class="mono">02</span><p><strong>Lo aterrizamos.</strong> Te respondo con preguntas concretas o te propongo una llamada corta para entender quién lo va a usar.</p></li>
            <li><span class="mono">03</span><p><strong>Recibes una propuesta.</strong> Alcance, entregables, tiempos y costo por escrito, con lo que queda dentro y lo que queda fuera. Sin compromiso.</p></li>
            <li><span class="mono">04</span><p><strong>Empezamos en línea.</strong> Publico una primera versión lo antes posible para que pruebes el producto real, no capturas.</p></li>
          </ol>
        </div>
      </div>

      <footer class="wrap">
        <nav class="footer-map" aria-label="Mapa del sitio">
          <div>
            <p class="footer-map__title mono">Servicios</p>
            <ul>${serviceNav.map((s) => `<li><a href="/servicios/${s.slug}/">${s.nav}</a></li>`).join('')}</ul>
          </div>
          <div>
            <p class="footer-map__title mono">Sitio</p>
            <ul>
              <li><a href="/proyectos/">Proyectos</a></li>
              <li><a href="/contratar-desarrollador-freelance-ia/">Contratar un freelance de IA</a></li>
              <li><a href="/#preguntas">Preguntas frecuentes</a></li>
              <li><a href="/buscar/">Buscar</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-map__title mono">En otros sitios</p>
            <ul>
              <li><a href="${profile.linkedin}" target="_blank" rel="noopener me">LinkedIn</a></li>
              <li><a href="https://github.com/ByJuanRamirez" target="_blank" rel="noopener me">GitHub</a></li>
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

// El correo solo existe ya decodificado en el navegador: sin JS el enlace lleva a LinkedIn.
export function mountContact() {
  document.querySelectorAll('[data-mail]').forEach((a) => {
    const email = atob(a.dataset.mail).split('').reverse().join('');
    a.href = `mailto:${email}?subject=${encodeURIComponent('Proyecto: ')}`;
    const text = a.querySelector('[data-mail-text]');
    if (text) text.innerHTML = email.replace('@', '<wbr>@');
  });
}
