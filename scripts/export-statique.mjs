// Run while the existing site preview is available: bun run export:statique.
// This captures server-rendered pages, not an animated browser snapshot.
import { mkdir, writeFile, copyFile, cp } from 'node:fs/promises';
import path from 'node:path';

const origin = process.env.EXPORT_ORIGIN || 'http://localhost:8080';
const output = path.resolve('statique');
const siteUrl = (process.env.SITE_URL || 'https://cecile-couture.vercel.app').replace(/\/$/, '');
const assetMap = new Map();
async function download(url, destination) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Ressource indisponible (${response.status}): ${url}`);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, Buffer.from(await response.arrayBuffer()));
}
async function localImage(url) {
  const pathname = new URL(url, origin).pathname;
  if (assetMap.has(pathname)) return assetMap.get(pathname);
  const local = `/assets/images/${path.basename(pathname)}`;
  await download(new URL(pathname, origin), path.join(output, local));
  assetMap.set(pathname, local);
  return local;
}
await mkdir(output, { recursive: true });
await cp('public/assets', path.join(output, 'assets'), { recursive: true });
await copyFile('public/favicon.svg', path.join(output, 'favicon.svg'));
await copyFile('public/robots.txt', path.join(output, 'robots.txt'));

// Vite's direct endpoint supplies compiled CSS, including Tailwind's base styles.
const cssResponse = await fetch(`${origin}/@oj-start/fs${process.cwd()}/src/styles.css?direct`);
if (!cssResponse.ok) throw new Error('Les styles compilés sont indisponibles. Lancez le site avant l’export.');
const css = (await cssResponse.text()).replace(/\/\*[#@] sourceMappingURL=.*?\*\//gs, '');
if (css.includes('@import "tailwindcss"') || css.startsWith('import ')) throw new Error('Les styles ne sont pas compilés.');
await writeFile(path.join(output, 'assets/site.css'), css);

const fontUrl = 'https://fonts.googleapis.com/css2?family=Sofia+Sans+Condensed:wght@400..700&family=Sofia+Sans:wght@400..600&display=swap';
const fontResponse = await fetch(fontUrl, { headers: { 'User-Agent': 'Mozilla/5.0 Chrome/120.0.0.0 Safari/537.36' } });
if (!fontResponse.ok) throw new Error('Les polices sont indisponibles.');
let fonts = await fontResponse.text();
let fontIndex = 0;
for (const url of new Set([...fonts.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]))) {
  const local = `/assets/fonts/sofia-${++fontIndex}${path.extname(new URL(url).pathname)}`;
  await download(url, path.join(output, local));
  fonts = fonts.replaceAll(url, local);
}
await writeFile(path.join(output, 'assets/fonts.css'), fonts);

for (const [route, file] of [['/', 'index.html'], ['/credits-photos', 'credits-photos/index.html']]) {
  const response = await fetch(new URL(route, origin));
  if (!response.ok) throw new Error(`La page ${route} est indisponible.`);
  let html = await response.text();
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<link\b[^>]*rel="(?:modulepreload|preconnect)"[^>]*>/gi, '')
    .replace(/\sdata-tsd-[\w-]+="[^"]*"/g, '')
    .replace(/\sdata-precedence="[^"]*"/g, '')
    .replace(/<!--[^]*?-->/g, '')
    .replaceAll('data-ready="false"', 'data-ready="true"');
  html = html.replace(/<link\b[^>]*href="https:\/\/fonts\.googleapis\.com[^>]*>/g, '<link rel="stylesheet" href="/assets/fonts.css">')
    .replace(/<link\b[^>]*href="\/@oj-start\/[^>]*>/g, '<link rel="stylesheet" href="/assets/site.css">');
  for (const match of html.matchAll(/(?:src|href|content)="([^"]*\/__l5e\/assets-v1\/[^"]+)"/g)) {
    const original = match[1];
    const local = await localImage(original);
    const replacement = original.startsWith('https:') && siteUrl ? siteUrl + local : local;
    html = html.replaceAll(original, replacement);
  }
  html = html.replace('href="/credits-photos"', 'href="/credits-photos/"');
  html = html.replace('</head>', '<meta name="theme-color" content="#fff8f4"></head>');
  if (route === '/') {
    html = html.replace('</body>', '<script defer src="/assets/site.js"></script><script defer src="/assets/openings/openings.js"></script><script defer src="/assets/architecture/architecture.js"></script></body>');
  }
  if (/\/@oj-start\/|\/__l5e\/|data-tsr|\$_TSR/.test(html)) throw new Error(`Une dépendance au serveur reste dans ${route}.`);
  const destination = path.join(output, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html);
}
await copyFile('scripts/statique-runtime.js', path.join(output, 'assets/site.js'));
await writeFile(path.join(output, 'vercel.json'), JSON.stringify({ version: 2, framework: null, buildCommand: '', installCommand: '', outputDirectory: '.', trailingSlash: true }, null, 2) + '\n');
await writeFile(path.join(output, 'README.txt'), `CECILE COUTURE — EXPORT STATIQUE AUTONOME\n\nDans Vercel :\n- Root Directory : statique\n- Framework Preset : Other\n- Build Command : vide (Override activé)\n- Install Command : vide (Override activé)\n- Output Directory : .\n\nLes pages, photos, image de partage, polices et animations sont locales.\nAucun serveur Node ni fonction serveur n’est nécessaire à l’hébergement.\nLes liens WhatsApp et les sources CC0 sont volontairement externes.\n\nTest local : python3 -m http.server 8000 --directory statique\nPuis ouvrir http://localhost:8000 (ne pas ouvrir le HTML via file://).\n\nCet export est une copie figée du site. Après une modification :\n1. Démarrer le site avec bun run dev.\n2. Exécuter bun run export:statique.\nOption : SITE_URL=https://votre-domaine bun run export:statique\npour rendre les adresses de l’image de partage absolues.\n\nDocumentation Vercel : https://vercel.com/docs/builds/configure-a-build\n`);
console.log(`Export terminé : statique/ — 2 pages, ${assetMap.size} images, ${fontIndex} fichiers de polices. Aucun serveur requis pour l’hébergement.`);
