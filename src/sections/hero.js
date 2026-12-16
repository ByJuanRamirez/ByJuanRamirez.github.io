import { profile, hero, facts, contactHref } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { splitWords } from '../text.js';

const BADGE_TEXT = 'Desarrollador · Colombia · Full stack · ';

export function heroHTML() {
  return `
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero__meta mono">
        <span>${profile.role} · ${profile.focus}</span>
        ${profile.openToWork ? `<span class="status"><i aria-hidden="true"></i>Abierto a oportunidades</span>` : ''}
      </div>

      <div class="hero__grid">
        <div class="hero__copy">
          <h1 class="hero__title split" id="hero-title" aria-label="${hero.headline.replace(/\*/g, '')}">${splitWords(hero.headline)}</h1>
          <p class="hero__intro">${hero.intro}</p>
          <div class="hero__cta">
            <a href="${contactHref}" class="btn" data-lead="email">Escríbeme ${ICONS.arrow}</a>
            ${profile.cv ? `<a href="${profile.cv}" class="btn btn--ghost" download data-lead="cv">Descargar CV ${ICONS.download}</a>` : ''}
            <a href="#experiencia" class="link-under">Ver experiencia</a>
          </div>
        </div>

        <figure class="hero__photo" data-parallax="0.06">
          <div class="portrait" id="portrait">
            <div class="hero__glow" aria-hidden="true"></div>
            <div class="portrait__frame">
              <picture><source type="image/webp" srcset="/perfil-640.webp 640w, /perfil-1080.webp 1080w" sizes="(max-width: 760px) 80vw, 420px"><img class="portrait__img" src="${profile.avatar}" alt="${profile.name}, ${profile.role.toLowerCase()} en ${profile.location}" width="1254" height="1254" fetchpriority="high"></picture>
              <span class="portrait__grain" aria-hidden="true"></span>
            </div>
            <svg class="portrait__badge" viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="badgeCircle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
              <circle cx="60" cy="60" r="59" class="portrait__badge-bg"/>
              <text><textPath href="#badgeCircle" textLength="286">${BADGE_TEXT}</textPath></text>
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
