'use strict';
const site = require('../content/site');
const services = require('../content/services');
const projects = require('../content/projects.json');
const screens = require('../content/screens.json');

const VERSION = '20261129-8';

const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const serviceUrl = (s) => `/service-${s.slug}`;
const projectBySlug = (slug) => projects.find((p) => p.slug === slug);
const titleCase = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bUk\b/g, 'UK').replace(/\bKrb\b/g, 'KRB').replace(/\bCf\b/g, 'CF').replace(/\bRm\b/g, 'RM')
    .replace(/\bVoltex\b/g, 'VOLTex').replace(/\bLtd\b/g, 'LTD').replace(/\bAm\b/g, 'AM').replace('Plateverse', 'PlateVerse')
    .replace('Monacura', 'MONACURA').replace('Groundwrks', 'GROUNDWRKS').replace('Alasan', 'AlaSan').replace('Agriventures', 'AgriVentures');

/* ---------- icons ---------- */
const PATHS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    out: '<path d="M7 17L17 7M8 7h9v9"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    left: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    browser: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 6.6h.01M10 6.6h.01"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    bag: '<path d="M5 8h14l-1 12.5H6L5 8z"/><path d="M9 10V6.5a3 3 0 016 0V10"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    megaphone: '<path d="M3 10v4h4l9 5V5l-9 5H3zM19 9a4 4 0 010 6M7 14l1.5 6H11l-1-5"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-7M20 16V5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
    grid: '<rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
    pen: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19l-4 1zM14 7l3 3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    call: '<path d="M5 3h3.5l1.5 5-2.2 1.4a12 12 0 006.8 6.8L16 14l5 1.5V19a2 2 0 01-2.2 2A17 17 0 013 5.200 2 2 0 015 3z"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1121 11.5z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    sound: '<path d="M4 10v4h3l5 4V6l-5 4H4zM16 9.5a4 4 0 010 5M18.5 7a7.5 7.5 0 010 10"/>',
    play: '<path d="M8 5l11 7-11 7V5z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'
};
const icon = (name, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name] || ''}</svg>`;

/* ---------- Kavo mark (traced from public/kavologo.png) ---------- */
const MARK_PATH = 'M68 58H382V355L680 60L906 282L605 584H908V898H585C495 898 420 840 385 760V898H70V584H210C130 555 68 480 68 385Z';
const mark = (cls = 'mark') => `<svg class="${cls}" viewBox="68 58 840 842" aria-hidden="true"><path class="mark-base" d="${MARK_PATH}"/><path class="mark-accent" d="M68 58H382V355L680 60L906 282L605 584H210C130 555 68 480 68 385Z"/></svg>`;
const logo = () => `<a class="logo" href="/" aria-label="${site.name} home">${mark()}<span class="logo-word"><b>KAVO</b> TECH</span></a>`;
let gradients = 0;
const mark3d = (depth = 22) => {
    const grad = `chrome-${++gradients}`;
    let layers = '';
    for (let i = 0; i < depth; i++) {
        const face = i === depth - 1 ? ' is-face' : i === 0 ? ' is-back' : '';
        layers += `<svg class="m3-layer${face}" style="--z:${i}" viewBox="68 58 840 842"><path d="${MARK_PATH}"${face === ' is-face' ? ` fill="url(#${grad})"` : ''}/></svg>`;
    }
    return `<div class="m3" data-mark3d aria-hidden="true" style="--depth:${depth}"><svg width="0" height="0" style="position:absolute"><defs><linearGradient id="${grad}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".28" stop-color="#b9bcc6"/><stop offset=".46" stop-color="#f7f8fa"/><stop offset=".62" stop-color="#7d808c"/><stop offset=".82" stop-color="#e4e6ec"/><stop offset="1" stop-color="#9a9da8"/></linearGradient></defs></svg><div class="m3-spin">${layers}</div></div>`;
};

/* ---------- iPhone 18 Pro Max frame ---------- */
const STATUS_ICONS = '<svg viewBox="0 0 68 14" fill="currentColor" aria-hidden="true"><rect x="0" y="9" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="8" rx="1"/><rect x="10" y="3" width="3" height="11" rx="1"/><rect x="15" width="3" height="14" rx="1"/><path d="M24 5.5a11 11 0 0115 0M27 9a6.500 6.500 0 019 0" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="31.500" cy="12.500" r="1.800"/><rect x="43.500" y="1" width="20" height="12" rx="3.500" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3"/><rect x="45.500" y="3" width="16" height="8" rx="2"/><rect x="65" y="5" width="2" height="4" rx="1" fill-opacity=".45"/></svg>';
const statusStyle = (folder) => { const c = screens[folder] || { bg: '#ffffff', fg: '#000000' }; return `--sb:${c.bg};--sbf:${c.fg}`; };
const phoneStatus = `<div class="phone-status" aria-hidden="true"><b>9:41</b><span class="phone-island"></span>${STATUS_ICONS}</div>`;
const phone = (folder, alt, { eager = false } = {}) => `<div class="phone-mock" style="${statusStyle(folder)}"><div class="phone-frame">${phoneStatus}<div class="phone-screen"><img src="/public/projects/${folder}/mobile-hero.jpg?v=${VERSION}" alt="${alt}" width="660" height="1341"${eager ? '' : ' loading="lazy"'} decoding="async"></div><span class="phone-home" aria-hidden="true"></span></div></div>`;

/* ---------- shared blocks ---------- */
const button = (href, label, kind = 'solid', extra = '') =>
    `<a class="btn btn-${kind}" href="${href}" data-magnetic ${extra}><span class="btn-label" data-text="${label}">${label}</span>${icon('arrow')}</a>`;
const eyebrow = (text) => `<p class="eyebrow">${icon('globe', 'eyebrow-globe')}<span>${text}</span></p>`;
const heading = (text, tag = 'h2', cls = 'h2') => `<${tag} class="${cls}" data-split>${text}</${tag}>`;

const faqBlock = (items, title = 'You have the questions, here are the answers') => `
<section class="section faq">
  <div class="wrap wrap-narrow">
    <div class="center">${eyebrow('FAQ')}${heading(title)}</div>
    <div class="accordion" data-accordion data-reveal>
      ${items.map(([q, a], i) => `<div class="acc-item${i === 0 ? ' is-open' : ''}">
        <h3><button type="button" class="acc-btn" id="faq-q${i}" aria-expanded="${i === 0}" aria-controls="faq-a${i}"><span>${q}</span><i aria-hidden="true"></i></button></h3>
        <div class="acc-panel" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${a}</p></div></div>
      </div>`).join('')}
    </div>
  </div>
</section>`;

const logoStrip = (label = 'We build websites for companies across the United Kingdom') => {
    const items = (hidden) => site.clients.map((c) => `<li class="logo-item"${hidden ? ' aria-hidden="true"' : ''}><img src="/public/img/${c.file}.webp?v=${VERSION}" alt="${hidden ? '' : c.name + ' logo'}" loading="lazy" decoding="async"></li>`).join('');
    return `<section class="logos" id="clients">
  <p class="logos-label">${label}</p>
  <div class="marquee" data-marquee><ul class="marquee-track">${items(false)}${items(true)}</ul><ul class="marquee-track" aria-hidden="true">${items(true)}${items(true)}</ul></div>
</section>`;
};

const reviewsBlock = () => `<section class="section reviews" data-reviews hidden>
  <div class="wrap">
    <div class="split-head"><div>${eyebrow('Client reviews')}${heading('What clients say')}</div><div class="reviews-summary" data-reviews-summary></div></div>
    <div class="reviews-grid" data-reviews-list></div>
  </div>
</section>`;

const ctaBlock = ({ title = 'Ready to start your project?', text = 'Tell us about your goals and we will get back to you within 24 hours with next steps.', href = '/contact', label = 'Get a free quote' } = {}) => `
<section class="cta">
  <div class="wrap">
    <div class="cta-panel" data-spotlight>
      <div class="cta-rings" aria-hidden="true"><i></i><i></i><i></i></div>
      <p class="cta-tag">Let's build something great</p>
      ${heading(title, 'h2', 'h1 cta-title')}
      <p class="lead">${text}</p>
      <div class="btn-row center">${button(href, label)}${button(site.whatsapp, 'WhatsApp us', 'ghost', 'target="_blank" rel="noopener noreferrer"')}</div>
    </div>
  </div>
</section>`;

/* ---------- header ---------- */
const themeSwitch = () => `<div class="theme-switch" role="group" aria-label="Brand colour"><button type="button" class="theme-dot theme-dot-blue" data-theme-set="blue" aria-label="Blue theme" aria-pressed="true"></button><button type="button" class="theme-dot theme-dot-red" data-theme-set="red" aria-label="Red theme" aria-pressed="false"></button></div>`;

function header(page) {
    const g = services.groups;
    const cols = Object.keys(g).map((key) => `<div class="mega-col"><p class="mega-title">${g[key].label}<small>${g[key].line}</small></p><ul>${services.filter((s) => s.group === key).map((s) => `<li><a href="${serviceUrl(s)}">${icon(s.icon)}<span>${s.short}</span></a></li>`).join('')}</ul></div>`).join('');
    const featured = ['the-car-plug', 'breezyee-go', 'punjab-exotic-foods'].map(projectBySlug);
    const work = featured.map((p) => `<li><a class="mega-work" href="/project-${p.slug}"><img src="/public/projects/${p.folder}/desktop-hero.jpg?v=${VERSION}" alt="" loading="lazy" decoding="async" width="320" height="200"><span>${titleCase(p.name)}</span><small>${p.label}</small></a></li>`).join('');
    const cur = (k) => (page === k ? ' aria-current="page"' : '');
    const drop = (id, label, href, key, panel) => `<li class="nav-item has-drop"><a href="${href}"${cur(key)}>${label}</a><button type="button" class="drop-toggle" aria-expanded="false" aria-controls="${id}" aria-label="Open ${label} menu">${icon('chevron')}</button><div class="drop ${id}" id="${id}">${panel}</div></li>`;

    const mobileGroup = (label, items) => `<li class="m-group"><button type="button" class="m-toggle" aria-expanded="false">${label}${icon('chevron')}</button><div class="m-sub"><ul>${items.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div></li>`;

    return `<header class="header" data-header>
  <div class="header-inner">
    ${logo()}
    <nav class="nav" aria-label="Main">
      <ul class="nav-list">
        ${drop('drop-services', 'Services', '/services', 'services', `<div class="mega">${cols}<a class="mega-all" href="/services">All services ${icon('arrow')}</a></div>`)}
        ${drop('drop-work', 'Work', '/projects', 'projects', `<div class="mega mega-projects"><ul>${work}</ul><a class="mega-all" href="/projects">All ${projects.length} projects ${icon('arrow')}</a></div>`)}
        <li class="nav-item"><a href="/pricing"${cur('pricing')}>Pricing</a></li>
        ${drop('drop-company', 'Company', '/about', 'about', `<div class="mega mega-small"><ul><li><a href="/about">${icon('globe')}<span>Why us</span></a></li><li><a href="/#clients">${icon('grid')}<span>Clients</span></a></li><li><a href="/#process">${icon('bolt')}<span>How we work</span></a></li><li><a href="/contact">${icon('mail')}<span>Contact</span></a></li></ul></div>`)}
      </ul>
    </nav>
    <div class="header-actions">
      ${themeSwitch()}
      <a class="btn btn-ghost btn-sm header-cta" href="/contact" data-magnetic><span class="btn-label" data-text="Get a quote">Get a quote</span></a>
      <button type="button" class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button>
    </div>
  </div>
  <div class="progress" aria-hidden="true"><i></i></div>
</header>
<div class="mobile-menu" id="mobileMenu" hidden>
  <nav aria-label="Mobile">
    <ul>
      <li><a class="m-link" href="/">Home</a></li>
      ${mobileGroup('Services', [['/services', 'All services'], ...services.map((s) => [serviceUrl(s), s.short])])}
      ${mobileGroup('Work', [['/projects', 'All projects'], ...featured.map((p) => [`/project-${p.slug}`, titleCase(p.name)])])}
      <li><a class="m-link" href="/pricing">Pricing</a></li>
      ${mobileGroup('Company', [['/about', 'Why us'], ['/#clients', 'Clients'], ['/#process', 'How we work']])}
      <li><a class="m-link" href="/contact">Contact</a></li>
    </ul>
    <div class="mobile-foot">${button('/contact', 'Get a quote')}${themeSwitch()}</div>
  </nav>
</div>`;
}

/* ---------- footer ---------- */
function footer() {
    const link = (h, t) => `<li><a href="${h}">${t}</a></li>`;
    return `<footer class="footer">
  <div class="footer-stage" aria-hidden="true">
    <canvas class="grid-canvas" data-grid="floor"></canvas>
    ${mark3d(16)}
  </div>
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-intro">
        <p class="h3">We design, build and launch high-performing digital experiences for ambitious brands.</p>
        ${button('/contact', 'Start your project')}
      </div>
      <div class="footer-cols">
        <div><h2>Services</h2><ul>${services.map((s) => link(serviceUrl(s), s.short)).join('')}</ul></div>
        <div><h2>Explore</h2><ul>${link('/', 'Home')}${link('/projects', 'Projects')}${link('/pricing', 'Pricing')}${link('/about', 'Why us')}${link('/#clients', 'Clients')}${link('/contact', 'Contact')}</ul></div>
        <div><h2>Get in touch</h2><ul>
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li><a href="tel:${site.phoneHref}">${site.phone}</a></li>
          <li><a href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a href="${site.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href="${site.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li>${site.hours}</li>
        </ul></div>
      </div>
    </div>
    <p class="footer-word" aria-hidden="true" data-footer-word>KAVO TECH</p>
    <div class="footer-bottom"><p>&copy; <span data-year>2026</span> ${site.name}. All rights reserved.</p><button type="button" class="link-btn" data-cookie-open>Cookie settings</button></div>
  </div>
</footer>
<button type="button" class="to-top" aria-label="Back to top">${icon('up')}</button>
<div class="cookie-popup" id="cookiePopup" role="dialog" aria-labelledby="cookieTitle" aria-describedby="cookieDesc" hidden>
  <button class="cookie-close" id="cookieClose" type="button" aria-label="Close cookie dialog">&#10005;</button>
  <h2 id="cookieTitle">Cookie settings</h2>
  <p id="cookieDesc">We use cookies and similar technologies to help personalise content, tailor and measure ads, and provide a better experience.</p>
  <div class="cookie-actions"><button type="button" class="btn btn-solid btn-sm" id="cookieAccept">Accept</button><button type="button" class="btn btn-ghost btn-sm" id="cookiePrefs" aria-expanded="false" aria-controls="cookiePrefsPanel">Preferences</button></div>
  <div class="cookie-prefs" id="cookiePrefsPanel" hidden>
    <p>Manage preferences for analytics and marketing cookies.</p>
    <label><input type="checkbox" id="prefAnalytics"> Analytics</label>
    <label><input type="checkbox" id="prefMarketing"> Marketing</label>
    <div class="cookie-actions"><button type="button" class="btn btn-solid btn-sm" id="prefsSave">Save</button><button type="button" class="btn btn-ghost btn-sm" id="prefsCancel">Cancel</button></div>
  </div>
</div>`;
}

/* ---------- document ---------- */
function page({ key = '', path, title, description, body, scripts = [], schema = [], noindex = false, head = '', bodyClass = '' }) {
    const url = site.origin + (path === '/' ? '/' : path);
    const og = `${site.origin}/public/img/og.jpg`;
    const ld = schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`).join('\n');
    return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#141416">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${og}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" type="image/png" href="/public/kavo-logo-blue.png" id="siteFavicon">
<link rel="apple-touch-icon" href="/public/kavo-logo-blue.png">
<script>(function(d){var c=d.classList;try{if(localStorage.getItem('kavo-theme')==='red')d.setAttribute('data-theme','red')}catch(e){}c.add('js');['pagereveal','pageswap'].forEach(function(n){addEventListener(n,function(e){var v=e.viewTransition;if(v){v.ready.catch(function(){});v.finished.catch(function(){})}})});try{if(!sessionStorage.getItem('kavo-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('is-loading')}catch(e){}setTimeout(function(){if(!window.__kavo){c.remove('js');c.remove('is-loading')}},4000)})(document.documentElement)</script>
<style>@view-transition{navigation:auto}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}</style>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..800&family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/css/site.css?v=${VERSION}">
${head}
${ld}
</head>
<body class="${bodyClass}" data-page="${key}">
<a class="skip" href="#main">Skip to content</a>
<div class="loader" aria-hidden="true">${mark('mark loader-mark')}<span class="loader-bar"><i></i></span><span class="loader-count">0</span></div>
<div class="curtain" aria-hidden="true"></div>
${header(key)}
<main id="main">
${body}
</main>
${footer()}
<script src="/js/site.js?v=${VERSION}" defer></script>
${scripts.map((s) => `<script src="${s}${s.startsWith('/') ? '?v=' + VERSION : ''}" ${s.startsWith('/') ? 'defer' : 'async defer'}></script>`).join('\n')}
</body>
</html>
`;
}

module.exports = { phone, phoneStatus, statusStyle, VERSION, esc, icon, mark, mark3d, button, eyebrow, heading, faqBlock, logoStrip, reviewsBlock, ctaBlock, page, serviceUrl, projectBySlug, titleCase };
