import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const supplied = process.argv[2];
let base;
try { base = new URL(supplied); } catch {}
if (!base || base.protocol !== 'https:' || base.search || base.hash || base.username || base.password || !base.pathname.endsWith('/')) {
  console.error('Usage: node prepare-publication.mjs https://YOUR-PUBLIC-SITE/PATH/');
  process.exit(1);
}

const pages = [
  'index.html', 'about.html', 'membership.html', 'products.html',
  'management.html', 'tools.html', 'assistant.html', 'app.html', 'contact.html', 'downloads.html', 'notices.html'
];
const root = new URL('./', import.meta.url);
const xmlEscape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const urlFor = file => new URL(file === 'index.html' ? './' : file, base).href;
const image = xmlEscape(new URL('assets/bunista-united-we-grow-premium.jpg', base).href);
const updates = pages.map(file => {
  const target = new URL(file, root);
  const address = xmlEscape(urlFor(file));
  let html = fs.readFileSync(target, 'utf8');
  html = html.replace(/\n?<link rel="canonical"[^>]*>|\n?<meta property="og:url"[^>]*>/g, '');
  html = html.replace(/<meta[^>]*property="og:image"[^>]*>/g, '<meta property="og:image" content="' + image + '"/>');
  html = html.replace('</head>', '<link rel="canonical" href="' + address + '"/>\n<meta property="og:url" content="' + address + '"/>\n</head>');
  return [target, html];
});
for (const [target, html] of updates) fs.writeFileSync(target, html);
const sitemapUrl = new URL('sitemap.xml', base);
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(file => '  <url><loc>' + xmlEscape(urlFor(file)) + '</loc></url>').join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(new URL('sitemap.xml', root), sitemap);
if (base.pathname === '/') {
  fs.writeFileSync(new URL('robots.txt', root), 'User-agent: *\nAllow: /\nSitemap: ' + sitemapUrl.href + '\n');
}
console.log('Publication URLs set in ' + fileURLToPath(root));
console.log('Sitemap: ' + sitemapUrl.href);
