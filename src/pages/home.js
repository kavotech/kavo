'use strict';
const site = require('../content/site');
const services = require('../content/services');
const L = require('../lib/layout');
const { icon, button, eyebrow, heading } = L;

const floats = ['the-car-plug', 'apex-auto-care', 'hausworks', 'krb'];
const featured = ['plateverse', 'the-car-plug', 'prestige-touches', 'am-tints', 'monacura', 'breezyee-go', 'punjab-exotic-foods', 'gaec', 'apex-auto-care', 'rm-mangoes'];

const serviceCards = (list) => `<ul class="cards cards-services">${list.map((s, i) => `
  <li data-reveal style="--d:${(i % 4) * 70}ms"><a class="card service-card" href="${L.serviceUrl(s)}" data-spotlight>
    <span class="card-icon">${icon(s.icon)}</span>
    <h3>${s.short}</h3>
    <p>${s.card}</p>
    <span class="more">Read more ${icon('arrow')}</span>
  </a></li>`).join('')}</ul>`;

const workCard = (p) => `<li class="work-card"><a href="/project-${p.slug}" data-cursor="View">
  <figure>
    <div class="work-desk"><img src="/public/projects/${p.folder}/desktop-hero.jpg?v=${L.VERSION}" alt="${L.titleCase(p.name)} website on desktop" loading="lazy" decoding="async" width="1280" height="800"></div>
    <div class="work-phone">${L.phone(p.folder, '')}</div>
  </figure>
  <span class="work-meta">${p.label}</span>
  <h3>${L.titleCase(p.name)}</h3>
  <p>${p.summary}</p>
</a></li>`;

const ART = {
    orbit: '<svg viewBox="0 0 320 240" class="art art-orbit"><g class="spin"><circle cx="160" cy="120" r="92" fill="none" stroke="currentColor" stroke-dasharray="3 6" opacity=".6"/><circle cx="252" cy="120" r="16" fill="var(--accent)"/><circle cx="104" cy="47" r="10" fill="#a78bfa"/></g><circle cx="160" cy="120" r="44" fill="url(#ag)"/><circle cx="160" cy="120" r="62" fill="none" stroke="currentColor" opacity=".25"/><defs><radialGradient id="ag" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#6d5bd0"/></radialGradient></defs></svg>',
    frames: '<svg viewBox="0 0 320 240" class="art art-frames" fill="none" stroke="currentColor"><g class="float-a"><rect x="42" y="48" width="164" height="120" rx="10" fill="rgba(255,255,255,.06)"/><path d="M42 74h164M60 96h74M60 112h110M60 140h46"/></g><g class="float-b"><rect x="176" y="84" width="86" height="132" rx="16" fill="rgba(20,20,22,.9)"/><rect x="188" y="104" width="62" height="44" rx="6" fill="var(--accent)" stroke="none"/><path d="M188 164h62M188 178h40"/></g></svg>',
    code: '<svg viewBox="0 0 320 240" class="art art-code" fill="none" stroke="currentColor"><rect x="36" y="36" width="248" height="168" rx="14" fill="rgba(0,0,0,.3)"/><path d="M36 66h248"/><circle cx="54" cy="51" r="4"/><circle cx="68" cy="51" r="4"/><g class="type" stroke-width="7" stroke-linecap="round"><path d="M60 94h70" stroke="var(--accent)"/><path d="M78 116h124"/><path d="M78 138h86" stroke="#fb923c"/><path d="M96 160h112"/><path d="M60 182h40" stroke="var(--accent)"/></g></svg>',
    launch: '<svg viewBox="0 0 320 240" class="art art-launch" fill="none" stroke="currentColor"><path d="M40 200C110 196 150 160 178 120" stroke-dasharray="4 8" class="trail"/><g class="rocket"><path d="M176 122c8-46 36-72 82-82-8 46-36 74-72 88l-10-6z" fill="rgba(255,255,255,.08)"/><circle cx="224" cy="74" r="12" fill="var(--accent)"/><path d="M186 108l-30 4 20 16M200 132l-4 30-14-26"/></g><g class="stars" fill="currentColor" stroke="none"><circle cx="80" cy="60" r="3"/><circle cx="130" cy="36" r="2"/><circle cx="270" cy="150" r="3"/><circle cx="238" cy="196" r="2"/></g></svg>'
};

const processSection = () => `<section class="section process" id="process">
  <div class="wrap">
    <div class="split-head">
      <div>${eyebrow('How we work')}${heading('A clear path from idea to live product')}</div>
      <div class="slider-nav"><button type="button" class="round-btn" data-slide-prev="process-slider" aria-label="Previous step">${icon('left')}</button><button type="button" class="round-btn" data-slide-next="process-slider" aria-label="Next step">${icon('arrow')}</button></div>
    </div>
  </div>
  <div class="slider" id="process-slider" data-slider tabindex="0" aria-label="Our process">
    <ol class="slider-track">${site.process.map((s, i) => `<li class="step step-${s.tone}">
      <span class="step-num">${i + 1}</span>${ART[s.art]}
      <div class="step-copy"><h3>${s.title}</h3><p>${s.text}</p></div></li>`).join('')}</ol>
  </div>
  <div class="wrap"><div class="slider-progress" data-progress-for="process-slider"><i></i></div></div>
</section>`;

module.exports = function home() {
    const projects = require('../content/projects.json');
    const groups = services.groups;
    const body = `
<section class="hero" data-hero>
  <canvas class="grid-canvas" data-grid="room" aria-hidden="true"></canvas>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="hero-floats">${floats.map((slug, i) => { const p = L.projectBySlug(slug); return `<a href="/project-${slug}" class="float float-${i + 1}" data-depth="${[1.2, 0.7, 1, 1.4][i]}">${L.phone(p.folder, `${L.titleCase(p.name)} website on mobile`, { eager: true })}<span>${L.titleCase(p.name)}</span></a>`; }).join('')}</div>
  <div class="wrap hero-inner">
    ${L.mark3d(24)}
    <p class="hero-eyebrow">Craft digital excellence</p>
    <h1 class="hero-title" data-split="hero">Websites, apps and marketing for companies across the United Kingdom</h1>
    <p class="hero-typed"><span>We build</span> <strong data-typed data-words="websites|mobile apps|online stores|business software|dashboards|ad campaigns" aria-hidden="true">websites</strong><i aria-hidden="true"></i><span class="sr-only">websites, mobile apps, online stores, business software, dashboards and ad campaigns</span></p>
    <p class="lead hero-lead">Kavo Tech is a UK digital agency. We design, build and market digital products that help your business grow.</p>
    <div class="btn-row center">${button('/contact', 'Get started now')}${button('/projects', 'View our work', 'ghost')}</div>
  </div>
  <a class="scroll-cue" href="#intro" aria-label="Scroll to content"><span></span></a>
</section>

<div id="intro">${L.logoStrip('Trusted by businesses we have built for')}</div>

<section class="section stats-band">
  <div class="wrap">
    <ul class="stat-row">${site.headlineStats.map((s, i) => `<li data-reveal style="--d:${i * 80}ms"><b data-num="${s.value}">${s.value}</b><span>${s.label}</span></li>`).join('')}</ul>
    <p class="scrub-text" data-scrub>We transform businesses through stunning websites, powerful e-commerce, useful software and marketing that brings the right people to your door.</p>
  </div>
</section>

<section class="section orbit-section" data-orbit>
  <div class="wrap center">
    ${eyebrow('What we do')}
    ${heading('One team to build it, grow it and run it')}
    <p class="lead">Choose a discipline to see where we can help.</p>
  </div>
  <div class="orbit">
    <div class="orbit-glow" aria-hidden="true"></div>
    <div class="orbit-ring" aria-hidden="true"></div>
    <canvas class="globe-canvas" data-globe aria-hidden="true"></canvas>
    <div class="orbit-tabs" role="tablist" aria-label="Disciplines">
      ${Object.keys(groups).map((k, i) => `<button type="button" role="tab" id="tab-${k}" aria-controls="panel-${k}" aria-selected="${i === 0}" class="orbit-tab orbit-tab-${k}">${groups[k].label}</button>`).join('')}
    </div>
  </div>
  <div class="wrap">
    ${Object.keys(groups).map((k, i) => `<div class="orbit-panel" id="panel-${k}" role="tabpanel" aria-labelledby="tab-${k}"${i ? ' hidden' : ''}><p>${groups[k].line}</p><ul>${services.filter((s) => s.group === k).map((s) => `<li><a class="pill" href="${L.serviceUrl(s)}">${icon(s.icon)}${s.short}</a></li>`).join('')}</ul></div>`).join('')}
  </div>
</section>

<section class="section services-panel" id="services">
  <div class="wrap">
    <div class="split-head"><div>${eyebrow('Services')}${heading('Everything your business needs online')}</div><p class="lead">Design, development and marketing under one roof, so your website, adverts and systems work together.</p></div>
    ${serviceCards(services)}
    <div class="btn-row center">${button('/services', 'View all services', 'ghost')}</div>
  </div>
</section>

<section class="section showreel">
  <div class="wrap showreel-grid">
    <div>
      ${eyebrow('Showreel')}
      ${heading('See the work in motion')}
      <p class="lead">A short film from our studio: live sites on real screens, the services behind them and how to start yours.</p>
      <div class="btn-row">${button('/projects', 'Explore projects')}</div>
    </div>
    <div class="reel" data-reel data-reveal>
      <video muted loop playsinline preload="none" poster="/public/img/showreel-poster.jpg" aria-label="Kavo Tech showreel"><source data-src="/public/video/showreel.mp4" type="video/mp4"></video>
      <div class="reel-controls"><button type="button" class="round-btn" data-reel-play aria-label="Play video">${icon('play')}</button><button type="button" class="round-btn" data-reel-sound aria-pressed="false" aria-label="Turn sound on">${icon('sound')}</button></div>
    </div>
  </div>
</section>

<section class="section work" id="work">
  <div class="wrap">
    <div class="split-head">
      <div>${eyebrow('Case studies')}${heading('Selected work, live on the web')}</div>
      <div class="slider-nav"><button type="button" class="round-btn" data-slide-prev="work-slider" aria-label="Previous projects">${icon('left')}</button><button type="button" class="round-btn" data-slide-next="work-slider" aria-label="Next projects">${icon('arrow')}</button></div>
    </div>
  </div>
  <div class="slider" id="work-slider" data-slider tabindex="0" aria-label="Featured projects"><ul class="slider-track">${featured.map((s) => workCard(L.projectBySlug(s))).join('')}</ul></div>
  <div class="wrap"><div class="slider-progress" data-progress-for="work-slider"><i></i></div><div class="btn-row center">${button('/projects', `View all ${projects.length} projects`, 'ghost')}</div></div>
</section>

${L.reviewsBlock()}
${processSection()}

<section class="section why">
  <div class="wrap">
    <div class="center">${eyebrow('Why us')}${heading('A modern agency without the agency baggage')}</div>
    <ul class="cards cards-why">${site.reasons.map((r, i) => `<li data-reveal style="--d:${i * 90}ms"><div class="card why-card" data-tilt data-spotlight><span class="why-num">0${i + 1}</span><h3>${r.title}</h3><p>${r.text}</p></div></li>`).join('')}</ul>
    <div class="price-teaser" data-reveal><div><h3 class="h3">Transparent pricing</h3><p>Website packages from £25, with a free domain included.</p></div>${button('/pricing', 'See pricing')}</div>
  </div>
</section>

${L.faqBlock(site.faqs.map((f) => [f.q, f.a]))}
${L.ctaBlock()}`;

    return L.page({
        key: 'home', path: '/', bodyClass: 'is-home',
        title: 'Kavo Tech | Websites, Apps, Software & Digital Marketing Agency',
        description: site.description,
        body,
        scripts: ['/js/reviews.js'],
        head: '<link rel="preload" as="image" href="/public/img/logo1.webp">',
        schema: [{
            '@context': 'https://schema.org', '@type': 'ProfessionalService', name: site.name, alternateName: site.legalName,
            url: site.origin, logo: `${site.origin}/public/kavologo.png`, image: `${site.origin}/public/img/og.jpg`,
            description: site.description, email: site.email, telephone: site.phoneHref, priceRange: '££', areaServed: ['GB', 'UG'],
            openingHours: 'Mo-Fr 09:00-18:00', serviceType: services.map((s) => s.name), sameAs: [site.instagram, site.linkedin]
        }, {
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: site.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
        }]
    });
};
module.exports.serviceCards = serviceCards;
module.exports.workCard = workCard;
module.exports.processSection = processSection;
