import { profile, bookingHref } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { splitWords } from '../text.js';
import { serviceNav } from '../data/service-nav.js';

export function contactHTML() {
  const booking = profile.booking ? ' target="_blank" rel="noopener" data-lead="booking"' : '';

  return `
    <section class="contact" id="contacto" aria-labelledby="contact-title">
      <div class="wrap">
        <p class="mono contact__index"><span>09</span> Contacto</p>
        <h2 class="contact__title split reveal" id="contact-title" aria-label="¿Qué quieres resolver primero? Hablemos 20 minutos.">${splitWords('¿Qué quieres resolver primero?\n*Hablemos 20 minutos.*')}</h2>

        <a href="${bookingHref}" class="contact__link reveal"${booking}>
          <span class="contact__link-icon">${ICONS.calendar}</span>
          <span class="contact__link-text">Agenda una llamada de 20 min sin costo</span>
          <span class="contact__link-arrow">${ICONS.arrow}</span>
        </a>
        <a href="mailto:${profile.email}?subject=${encodeURIComponent('Proyecto: ')}" class="contact__alt reveal">
          ${ICONS.mail}<span>o escríbeme a ${profile.email}</span>
        </a>

        <div class="contact__bottom reveal">
          <p class="contact__steps-title mono">Qué pasa cuando me escribes</p>
          <ol class="contact__steps">
            <li><span class="mono">01</span><p><strong>Me cuentas qué necesitas.</strong> Tu página web, el proceso que le quita tiempo a tu equipo o el sistema que te falta. No necesitas saber de tecnología.</p></li>
            <li><span class="mono">02</span><p><strong>Hablamos 20 minutos.</strong> Sin costo. Entiendo quién lo va a usar y te digo si vale la pena y por dónde empezar.</p></li>
            <li><span class="mono">03</span><p><strong>Recibes una propuesta.</strong> Alcance, tiempos y costo por escrito, con lo que entra y lo que no. Sin compromiso.</p></li>
            <li><span class="mono">04</span><p><strong>Lo ves funcionando pronto.</strong> Una primera versión en línea para que la pruebe tu equipo real, no capturas de pantalla.</p></li>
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
              <li><a href="/#precios">Precios</a></li>
              <li><a href="/contratar-desarrollador-freelance-ia/">Cómo trabajo</a></li>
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
