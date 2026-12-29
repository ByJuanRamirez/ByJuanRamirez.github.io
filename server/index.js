// Servidor único: portafolio estático + SGP (React con SSR) + API + tiempo real.
// Reemplaza a Caddy y conserva su comportamiento: compresión, caché, cabeceras, 404 y www → raíz.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import express from 'express';
import compression from 'compression';
import { config } from './config.js';
import { migrate } from './db.js';
import { attachUser, ensureAdmin, cleanupSessions } from './auth.js';
import { api } from './api.js';
import { initRealtime } from './realtime.js';
import { initPush, startReminderLoop } from './push.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const PORTFOLIO = path.join(ROOT, 'dist');
const SGP_CLIENT = path.join(ROOT, 'dist-sgp/client');
const dev = !config.isProd && process.env.SGP_DEV === '1';

await migrate();
await ensureAdmin();
await initPush();

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((req, res, next) => {
  if (req.hostname === `www.${config.canonicalHost}`) {
    return res.redirect(301, `https://${config.canonicalHost}${req.originalUrl}`);
  }
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  });
  next();
});
app.use(compression());

app.get('/healthz', (_req, res) => res.json({ ok: true }));

app.use('/api', express.json({ limit: '3mb' }), attachUser, api);

// ---------- SGP: React con SSR ----------
let vite = null;
if (dev) {
  const { createServer } = await import('vite');
  vite = await createServer({
    configFile: path.join(ROOT, 'sgp/vite.config.js'),
    server: { middlewareMode: true, hmr: { port: 24679 } },
    appType: 'custom',
  });
  app.use(vite.middlewares);
} else {
  const immutable = { maxAge: '1y', immutable: true, index: false };
  app.use('/sgp-assets', express.static(path.join(SGP_CLIENT, 'sgp-assets'), immutable));
  app.use(express.static(SGP_CLIENT, {
    index: false,
    setHeaders(res, file) {
      if (file.endsWith('sgp-sw.js')) res.set({ 'Cache-Control': 'no-cache', 'Service-Worker-Allowed': '/' });
    },
  }));
}

const prodTemplate = dev ? null : fs.readFileSync(path.join(SGP_CLIENT, 'index.html'), 'utf8');
const prodRender = dev ? null : (await import(path.join(ROOT, 'dist-sgp/server/entry-server.js'))).render;

const serialize = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

async function renderSgp(req, res, next) {
  try {
    const url = req.originalUrl;
    const isLogin = req.path === '/login';
    if (!req.user && !isLogin) return res.redirect(302, `/login?next=${encodeURIComponent(url)}`);
    if (req.user && isLogin) return res.redirect(302, '/app');

    let template = prodTemplate;
    let render = prodRender;
    if (dev) {
      template = await vite.transformIndexHtml(url, fs.readFileSync(path.join(ROOT, 'sgp/index.html'), 'utf8'));
      render = (await vite.ssrLoadModule('/src/entry-server.jsx')).render;
    }
    const state = { user: req.user };
    const html = template
      .replace('<!--ssr-outlet-->', render(url, state))
      .replace('<!--ssr-state-->', `<script>window.__SGP__=${serialize(state)}</script>`);
    res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }).end(html);
  } catch (err) {
    vite?.ssrFixStacktrace(err);
    next(err);
  }
}
app.get(['/login', '/app', '/app/*splat'], attachUser, renderSgp);

// ---------- Portafolio estático ----------
// El sitio dejó de ofrecer servicios: las páginas viejas (servicios y contratación) van al perfil
app.get(['/servicios', '/servicios/*splat', '/contratar-desarrollador-freelance-ia', '/contratar-desarrollador-freelance-ia/*splat'],
  (_req, res) => res.redirect(301, '/'));
// El blog se retiró: sus páginas van a la portada
app.get(['/blog', '/blog/*splat'], (_req, res) => res.redirect(301, '/'));
// Proyectos que ya no se muestran
app.get(['reportes-de-obra-telegram', 'asistente-requerimientos-claude', 'viernes-agente-telegram', 'tcia-animaciones-con-claude']
  .flatMap((slug) => [`/proyectos/${slug}`, `/proyectos/${slug}/*splat`]), (_req, res) => res.redirect(301, '/proyectos/'));

app.use('/assets', express.static(path.join(PORTFOLIO, 'assets'), { maxAge: '1y', immutable: true, index: false }));
app.use(express.static(PORTFOLIO, { extensions: ['html'] }));

app.use((req, res) => {
  const notFound = path.join(PORTFOLIO, '404.html');
  if (req.path.startsWith('/api/') || !fs.existsSync(notFound)) return res.status(404).json({ error: 'No encontrado' });
  res.status(404).sendFile(notFound);
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Error interno del servidor' : err.message });
});

const server = http.createServer(app);
initRealtime(server);
startReminderLoop();
setInterval(() => cleanupSessions().catch(() => {}), 6 * 3600_000);

server.listen(config.port, () => {
  console.log(`[sgp] escuchando en http://localhost:${config.port}${dev ? ' (desarrollo)' : ''}`);
});
