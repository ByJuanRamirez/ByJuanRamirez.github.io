# byjuanramirez.com

Perfil profesional de **Juan Diego Cabrera Ramírez**, desarrollador de software: perfil, experiencia laboral, proyectos, habilidades, formación y contacto.
Sitio estático hecho con Vite y servido en Railway por un servidor Node (`Dockerfile`, `server/`) que además aloja el SGP en [byjuanramirez.com](https://byjuanramirez.com). Railway se redespliega con cada push a `main`; GitHub Pages (`byjuanramirez.github.io`) solo redirige al dominio, página por página (`scripts/pages-redirect.mjs`), y el workflow avisa a IndexNow.

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/ (lo mismo que se publica)
npm run preview  # sirve dist/ en local
```

## Dónde se edita cada cosa

| Qué | Dónde |
| --- | --- |
| Perfil, cifras, experiencia laboral (`jobs`), proyectos, habilidades, formación y certificados, enlace al CV (`profile.cv`) | `src/data/portfolio.js` |
| Detalle de cada proyecto (reto, solución, resultado) | `src/data/pages.js` |
| Título, descripción, imagen para redes, IDs de analítica | `site` en `src/data/portfolio.js` |
| Secciones (HTML) | `src/sections/*.js` |
| Estilos | `src/style.css` |

## SEO

Todo se genera al compilar, desde `src/data/portfolio.js` (ver `vite.config.js`):

- **HTML prerenderizado**: el contenido completo llega en el HTML, sin depender de JavaScript. Google, Bing y los rastreadores de IA (ChatGPT, Perplexity, Claude) lo leen directamente.
- **`<head>`**: title, description, canonical, Open Graph y Twitter Card con imagen 1200×630 (`public/og-image.jpg`).
- **Datos estructurados (JSON-LD)**: `Person` (con ocupación, habilidades y formación), `WebSite` y `ProfilePage`.
- **Páginas por proyecto** (`src/data/pages.js`, `src/pages/render.js`): se generan como HTML estático en `/proyectos/…/`. Las antiguas `/servicios/…` y `/contratar-desarrollador-freelance-ia/` redirigen (301) a la portada desde `server/index.js`.
- **Buscador** (`src/search.js`): `Ctrl/⌘ + K` o `/` en cualquier página, y `/buscar/?q=…`. El índice `search-index.json` se genera al compilar. Con GA4 activo, cada búsqueda se registra como evento `search`.
- **`sitemap.xml`** (todas las páginas, con la fecha de cada compilación), **`robots.txt`** y **`404.html`**.

### Activar Search Console y analítica

1. **Google Search Console** → [search.google.com/search-console](https://search.google.com/search-console): agrega la propiedad *Prefijo de URL* `https://byjuanramirez.com/`, elige el método **Etiqueta HTML** y copia solo el valor de `content="..."` en `site.googleVerification`. Publica, pulsa *Verificar* y envía `sitemap.xml` en *Sitemaps*.
2. **Google Analytics 4** → [analytics.google.com](https://analytics.google.com): crea una propiedad con un flujo web para la URL del sitio y copia el ID de medición (`G-…`) en `site.ga4Id`. Los clics en correo, CV o LinkedIn se registran como el evento `generate_lead`; márcalo como *evento clave* para medir contactos.
3. **Bing Webmaster Tools** (opcional) → [bing.com/webmasters](https://www.bing.com/webmasters): puedes importar el sitio desde Search Console o pegar el valor de `msvalidate.01` en `site.bingVerification`.

Cada push a `main` vuelve a compilar y publica.

## SGP · Sistema de Gestión Personal (`/login`, `/app`)

Tableros de ahorro y presupuesto personal, individuales o compartidos. React 19 con SSR, PWA con recordatorios push, MySQL y tiempo real (Socket.IO).

```bash
npm run up          # = docker compose up --build: MySQL + portafolio + SGP en http://localhost:8080
npm run down        # detiene los contenedores (los datos quedan en el volumen sgp-mysql)
```

- **Sin registro abierto.** El primer administrador se crea al arrancar si la base está vacía, con `SGP_ADMIN_EMAIL` y `SGP_ADMIN_PASSWORD` (en local: `admin@sgp.local` / `cambia-esta-clave`; cámbialos en `.env`, ver `.env.example`). Después, los usuarios los crea un administrador en `/app/admin`, o desde la terminal: `docker compose exec app npm run sgp:user -- --email ana@correo.com --name "Ana"`.
- **Flujo:** iniciar sesión → crear tablero → anclar usuarios validados (se salta si eres la única persona; se pueden anclar después) → elegir ahorro, presupuesto o ambos → meta, plazo y cuotas, o ingresos, gastos y egresos.
- **Recordatorios:** cada cuota de ahorro se avisa en su fecha, a la hora elegida, por Web Push (PWA) y dentro de la app. Cada persona los activa en «Mi cuenta». Las llaves VAPID se generan y guardan en la base la primera vez.
- **Notas:** cada movimiento (ingreso, gasto, egreso) y cada cuota de ahorro puede llevar una nota opcional, editable en el lugar.
- **En vivo:** con dos o más personas en el mismo tablero se ven los punteros de los demás y los cambios aparecen al instante.

| Parte | Dónde |
| --- | --- |
| App React (SSR + hidratación) | `sgp/` (`src/entry-server.jsx`, `src/entry-client.jsx`, `src/views/`) |
| PWA | `sgp/public/sgp.webmanifest`, `sgp/public/sgp-sw.js` |
| API, sesiones, push, tiempo real | `server/` (`api.js`, `auth.js`, `push.js`, `realtime.js`) |
| Esquema de la base | `server/migrations/*.sql` (se aplican solas al arrancar) |

Desarrollo con recarga en caliente (necesita una MySQL, por ejemplo `docker compose up db -d` y exponer su puerto): `DATABASE_URL=mysql://… npm run sgp:dev`.

**Railway:** el servicio usa el `Dockerfile` (`railway.json`) y la MySQL del proyecto mediante `DATABASE_URL=${{MySQL.MYSQL_URL}}`. Antes del primer despliegue, define `SGP_ADMIN_EMAIL` y `SGP_ADMIN_PASSWORD` en las variables del servicio.
