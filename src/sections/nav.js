import { profile, bookingHref } from '../data/portfolio.js';
import { ICONS } from '../icons.js';

const LINKS = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/proyectos/', label: 'Casos' },
  { href: '/#proceso',   label: 'Cómo trabajo' },
  { href: '/#precios',   label: 'Precios' },
  { href: '/#preguntas', label: 'Preguntas' },
];

export function navHTML() {
  return `
    <header class="nav" id="top">
      <a class="skip-link" href="#contenido">Saltar al contenido</a>
      <span class="nav__progress" aria-hidden="true"></span>
      <div class="nav__inner wrap">
        <a href="/" class="nav__brand" title="Inicio">
          <img class="nav__logo" src="/logo-nav.webp" width="182" height="96" alt="" aria-hidden="true" />
          <span class="nav__name">${profile.name}</span>
        </a>
        <nav class="nav__links" aria-label="Secciones">
          ${LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
        </nav>
        <div class="nav__actions">
          <a class="icon-btn search-btn" href="/buscar/" data-search-open aria-label="Buscar en el sitio" title="Buscar (Ctrl + K)">${ICONS.search}</a>
          <button class="icon-btn" id="themeToggle" type="button" aria-label="Cambiar tema">
            <span class="icon-btn__sun">${ICONS.sun}</span>
            <span class="icon-btn__moon">${ICONS.moon}</span>
          </button>
          <a href="${bookingHref}" class="btn btn--small"${profile.booking ? ' target="_blank" rel="noopener" data-lead="booking"' : ''}>Agendar llamada</a>
        </div>
      </div>
    </header>
  `;
}
