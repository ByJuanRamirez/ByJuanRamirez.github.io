import { pricing, bookingHref, profile } from '../data/portfolio.js';
import { ICONS } from '../icons.js';
import { sectionHead } from './section-head.js';

export function pricingHTML() {
  const plans = pricing.monthlyPlans;
  return `
    <section class="section wrap" id="precios">
      ${sectionHead('05', 'Precios', 'Precios claros desde el principio.', 'Precios de referencia del proyecto inicial. Después de la llamada recibes el costo exacto por escrito.')}
      <ul class="pricing reveal">
        ${pricing.items.map((p) => `
          <li class="pricing__item reveal-child">
            <h3 class="pricing__name">${p.service ? `<a href="/servicios/${p.service}/">${p.name}</a>` : p.name}</h3>
            <p class="pricing__price"><span class="mono">desde</span> ${p.from} <span class="mono">${pricing.currency}</span></p>
            <p class="pricing__time mono">${p.time}</p>
            <p class="pricing__text">${p.text}</p>
          </li>
        `).join('')}
      </ul>
      ${plans.length ? `
      <ul class="pricing pricing--plans reveal">
        ${plans.map((p) => `
          <li class="pricing__item reveal-child">
            <h3 class="pricing__name">${p.name}</h3>
            <p class="pricing__price">${p.price}</p>
            <p class="pricing__text">${p.text}</p>
          </li>
        `).join('')}
      </ul>` : `<p class="pricing__monthly reveal"><strong>Plan mensual.</strong> ${pricing.monthlyNote}</p>`}
      <p class="pricing__note mono">${pricing.note}</p>
      <div class="hero__cta">
        <a href="${bookingHref}" class="btn"${profile.booking ? ' target="_blank" rel="noopener" data-lead="booking"' : ''}>Agenda una llamada de 20 min sin costo ${ICONS.arrow}</a>
      </div>
    </section>
  `;
}
