// Convierte dist/ en un sitio de redirecciones para GitHub Pages.
// El sitio vive en byjuanramirez.com (Railway); byjuanramirez.github.io solo reenvía,
// página por página, para no perder enlaces compartidos ni lo que Google ya indexó.
// Uso (en el workflow, después del build): node scripts/pages-redirect.mjs
import fs from 'node:fs';
import path from 'node:path';

const TARGET = 'https://byjuanramirez.com';
const dist = path.join(process.cwd(), 'dist');

const page = (to) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Juan Diego Cabrera — byjuanramirez.com</title>
<link rel="canonical" href="${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(TARGET)} + location.pathname + location.search + location.hash)</script>
</head>
<body><p>El sitio se mudó a <a href="${to}">${to}</a>.</p></body>
</html>
`;

const htmlFiles = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) htmlFiles.push(p);
  }
})(dist);

const out = path.join(process.cwd(), 'dist-pages');
fs.rmSync(out, { recursive: true, force: true });
for (const file of htmlFiles) {
  const rel = '/' + path.relative(dist, file).split(path.sep).join('/');
  const route = rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
  // 404.html no tiene ruta propia: el script usa la ruta que pidió el visitante
  const to = TARGET + (rel === '/404.html' ? '/' : route);
  const dest = path.join(out, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, page(to));
}
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${TARGET}/sitemap.xml\n`);
console.log(`Redirecciones generadas: ${htmlFiles.length} páginas → ${TARGET}`);
