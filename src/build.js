'use strict';
// Static site generator. Run `npm run build`; the generated HTML in the project root is what gets deployed.
const fs = require('fs');
const path = require('path');
const site = require('./content/site');
const services = require('./content/services');
const projects = require('./content/projects.json');
const L = require('./lib/layout');
const home = require('./pages/home');
const contact = require('./pages/contact');
const inner = require('./pages/inner');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(__dirname, 'content', f), 'utf8');

// Old content uses "page.html" links; the live site serves clean URLs.
const cleanLinks = (html) => html.replace(/href="(?!https?:|mailto:|tel:)\/?([a-z0-9-]+)\.html(#[\w-]*)?"/g,
    (m, p, hash = '') => `href="/${p === 'index' ? '' : p}${hash}"`);

// Dress every phone mock-up in the iPhone frame, using the status bar colour sampled from its screenshot.
const phones = (html) => html
    .replace(/<div class="(phone-mock[^"]*)">\s*<div class="phone-frame">\s*<span class="phone-island" aria-hidden="true"><\/span>(?=[\s\S]*?(?:data-src|src)="([^"]+)")/g,
        (m, cls, src) => {
            const folder = (src.match(/projects\/([a-z0-9-]+)\//) || [])[1];
            const app = src.includes('/app/') ? ' is-app' : '';
            return `<div class="${cls}" style="${L.statusStyle(folder)}"><div class="phone-frame${app}">${L.phoneStatus}`;
        })
    .replace(/(\/public\/projects\/[a-z0-9\/-]+\.jpg)(\?v=[\d-]+)?/g, `$1?v=${L.VERSION}`)
    .replace(/(mobile-(?:hero|full)\.jpg[^>]*?) width="590"(?: height="1278")?/g, '$1 width="660"');

const out = new Map();
out.set('index.html', home());
out.set('contact.html', contact());
out.set('services.html', inner.services());
out.set('pricing.html', inner.pricing());
out.set('about.html', inner.about());
out.set('review.html', inner.review());
out.set('404.html', inner.notFound());
out.set('projects.html', inner.projects(read('projects-grid.html')));
services.forEach((s) => out.set(`service-${s.slug}.html`, inner.service(s)));
projects.forEach((p, i) => out.set(`project-${p.slug}.html`, inner.project(p, read(`case/${p.slug}.html`),
    projects[(i + projects.length - 1) % projects.length], projects[(i + 1) % projects.length])));

for (const [file, html] of out) fs.writeFileSync(path.join(root, file), cleanLinks(phones(html)));

const urls = ['/', '/services', '/projects', '/pricing', '/about', '/contact',
    ...services.map(L.serviceUrl), ...projects.map((p) => `/project-${p.slug}`)];
fs.writeFileSync(path.join(root, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) =>
        `  <url><loc>${site.origin}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
console.log(`Built ${out.size} pages and sitemap (${urls.length} URLs).`);
