import { profile, hero, bookingHref } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { splitWords } from '../text.js';

const BADGE_TEXT = 'Disponible · Freelance · Colombia · ';

export function heroHTML() {
  // Cifras verificables del ERP en producción (ver experience y process)
  const facts = [
    { value: '13', label: 'meses operando el sistema central de una empresa del sector energético' },
    { value: '10', label: 'procesos que salieron de hojas de cálculo a un solo sistema' },
    { value: '3', label: 'áreas (comercial, operaciones y contabilidad) sobre los mismos datos' },
    { value: profile.timezone, label: 'En tu mismo horario: Colombia y Latam' },
  ];

  return `
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero__meta mono">
        <span>Páginas web · Procesos · Software a la medida</span>
        ${profile.available ? `<span class="status"><i aria-hidden="true"></i>Disponible para proyectos</span>` : ''}
      </div>

      <div class="hero__grid">
        <div class="hero__copy">
          <h1 class="hero__title split" id="hero-title" aria-label="${hero.headline.replace(/\*/g, '')}">${splitWords(hero.headline)}</h1>
          <p class="hero__intro">${hero.intro}</p>
          <div class="hero__cta">
            <a href="${bookingHref}" class="btn"${profile.booking ? ' target="_blank" rel="noopener" data-lead="booking"' : ''}>Agenda una llamada de 20 min ${ICONS.arrow}</a>
            <a href="#proyectos" class="link-under">Ver casos reales</a>
          </div>
        </div>

        <figure class="hero__photo" data-parallax="0.06">
          <div class="portrait" id="portrait">
            <div class="hero__glow" aria-hidden="true"></div>
            <div class="portrait__frame">
              <picture><source type="image/webp" srcset="/perfil-640.webp 640w, /perfil-1080.webp 1080w" sizes="(max-width: 760px) 80vw, 420px"><img class="portrait__img" src="${profile.avatar}" alt="${profile.name}, ${profile.role.charAt(0).toLowerCase() + profile.role.slice(1)} en ${profile.location}" width="1254" height="1254" fetchpriority="high"></picture>
              <span class="portrait__grain" aria-hidden="true"></span>
            </div>
            <svg class="portrait__badge" viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="badgeCircle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
              <circle cx="60" cy="60" r="59" class="portrait__badge-bg"/>
              <text><textPath href="#badgeCircle" textLength="286">${BADGE_TEXT.repeat(1)}</textPath></text>
              <path d="M52 68 68 52M56 52h12v12" class="portrait__badge-arrow"/>
            </svg>
          </div>
          <figcaption class="mono">
            <span>${profile.shortName}</span>
            <span id="localTime">${profile.location}</span>
          </figcaption>
        </figure>
      </div>

      <dl class="facts reveal">
        ${facts.map(f => `
          <div class="facts__item reveal-child">
            <dt class="facts__value" data-count>${f.value}</dt>
            <dd class="facts__label">${f.label}</dd>
          </div>
        `).join('')}
      </dl>
    </section>
  `;
}
