// Marcado completo del sitio. Sin dependencias del navegador:
// se usa en el cliente (main.js) y al compilar (vite.config.js) para prerenderizar.
import { navHTML } from './sections/nav.js';
import { heroHTML } from './sections/hero.js';
import { aboutHTML } from './sections/about.js';
import { jobsHTML } from './sections/jobs.js';
import { workHTML } from './sections/work.js';
import { helpHTML } from './sections/help.js';
import { stackHTML } from './sections/stack.js';
import { educationHTML } from './sections/education.js';
import { contactHTML } from './sections/contact.js';

export function renderApp() {
  return `
  ${navHTML()}
  <main id="contenido">
    ${heroHTML()}
    ${aboutHTML()}
    ${jobsHTML()}
    ${workHTML()}
    ${helpHTML()}
    ${stackHTML()}
    ${educationHTML()}
  </main>
  ${contactHTML()}
`;
}
