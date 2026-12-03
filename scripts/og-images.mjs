// Genera public/og/<ruta>.jpg (1200×630) para cada página interna indexable.
// Uso: npm run build && npm run og   (requiere Playwright: npm i -D playwright && npx playwright install chromium)
// Lee título y tipo de cada página desde dist/, así que corre después del build.
import fs from 'node:fs';
import path from 'node:path';

let chromium;
try { ({ chromium } = await import('playwright')); }
catch { console.error('Falta Playwright: npm i -D playwright && npx playwright install chromium'); process.exit(1); }

const root = process.cwd();
const dist = path.join(root, 'dist');
const out = path.join(root, 'public', 'og');
fs.mkdirSync(out, { recursive: true });

// Recursos incrustados en base64: setContent no puede leer archivos locales
const inline = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;
const sans = inline(path.join(root, 'node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2'), 'font/woff2');
const mono = inline(path.join(root, 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'), 'font/woff2');
const photo = inline(path.join(root, 'public', 'perfil-640.webp'), 'image/webp');

// La portada va primero y se guarda como public/og-image.jpg
const pages = [path.join(dist, 'index.html')];
for (const dir of ['servicios', 'proyectos', 'contratar-desarrollador-freelance-ia']) {
  const walk = (d) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, f.name);
      if (f.isDirectory()) walk(full);
      else if (f.name === 'index.html') pages.push(full);
    }
  };
  if (fs.existsSync(path.join(dist, dir))) walk(path.join(dist, dir));
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  if (/name="robots" content="noindex/.test(html)) continue;
  const rel = path.relative(dist, path.dirname(file)).split(path.sep).join('/');
  const home = rel === '';
  const slug = rel.replace(/\//g, '-');
  const h1 = (home ? decode(html.match(/<h1[^>]*aria-label="([^"]*)"/)[1]) : decode(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1])).replace(/\.$/, '');
  const kicker = home ? 'Freelance · Colombia y Latam' : rel.startsWith('servicios/') ? 'Servicio' : rel.startsWith('proyectos/') ? 'Caso de estudio' : rel === 'servicios' ? 'Servicios' : rel === 'proyectos' ? 'Proyectos' : 'Contratar';
  const size = h1.length > 48 ? 58 : h1.length > 30 ? 68 : 80;
  await tab.setContent(`<!doctype html><meta charset="utf-8"><style>
    @font-face{font-family:S;src:url(${sans}) format('woff2');font-weight:100 900}
    @font-face{font-family:M;src:url(${mono}) format('woff2')}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;background:#060b16;color:#e7eef9;font-family:S;position:relative;overflow:hidden;padding:72px 80px}
    body::before{content:'';position:absolute;right:-200px;top:-220px;width:900px;height:900px;background:radial-gradient(circle at 50% 50%,rgba(79,140,255,.30),transparent 62%)}
    body::after{content:'';position:absolute;left:0;right:0;bottom:0;height:6px;background:linear-gradient(90deg,#1f5eff,#22d3ee)}
    .k{font-family:M;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#4f8cff}
    h1{position:relative;margin-top:28px;max-width:1000px;font-size:${size}px;line-height:1.05;font-weight:700;letter-spacing:-.03em}
    .f{position:absolute;left:80px;right:80px;bottom:64px;display:flex;align-items:center;gap:18px}
    .f img{width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:50% 22%;box-shadow:0 0 0 2px rgba(79,140,255,.6)}
    .f b{display:block;font-size:24px;font-weight:600}
    .f span{font-family:M;font-size:18px;color:#a7b4c9}
    .u{margin-left:auto;font-family:M;font-size:18px;color:#a7b4c9}
  </style><body><p class="k">${kicker}</p><h1>${esc(h1)}</h1>
  <div class="f"><img src="${photo}"><div><b>Juan Diego Cabrera Ramírez</b><span>Páginas web y software a la medida · Colombia</span></div><span class="u">byjuanramirez.com</span></div></body>`);
  await tab.evaluate(() => document.fonts.ready);
  await tab.waitForTimeout(150);
  await tab.screenshot({ path: home ? path.join(root, 'public', 'og-image.jpg') : path.join(out, `${slug}.jpg`), type: 'jpeg', quality: 86 });
  console.log('og:', home ? 'og-image (portada)' : slug);
}
await browser.close();
