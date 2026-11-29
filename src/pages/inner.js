'use strict';
const site = require('../content/site');
const services = require('../content/services');
const projects = require('../content/projects.json');
const L = require('../lib/layout');
const home = require('./home');
const { icon, button, eyebrow, heading } = L;

const crumbs = (trail) => ({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...trail].map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.origin + url }))
});

const pageHero = ({ tag, title, text, extra = '', cls = '' }) => `
<section class="page-hero ${cls}">
  <canvas class="grid-canvas" data-grid="room" aria-hidden="true"></canvas>
  <div class="wrap center">${eyebrow(tag)}${heading(title, 'h1', 'h1')}<p class="lead">${text}</p>${extra}</div>
</section>`;

exports.services = () => {
    const g = services.groups;
    const body = `
${pageHero({ tag: 'What we do', title: 'Digital services that work together', text: 'Comprehensive digital solutions tailored for UK businesses, from first sketch to launch day and beyond.', extra: `<div class="btn-row center">${button('/contact', 'Get a free quote')}${button(site.whatsapp, 'WhatsApp us', 'ghost', 'target="_blank" rel="noopener noreferrer"')}</div>` })}
${Object.keys(g).map((k) => `<section class="section services-panel" id="${k}"><div class="wrap"><div class="split-head"><div>${eyebrow(g[k].label)}${heading(g[k].line)}</div></div>${home.serviceCards(services.filter((s) => s.group === k))}</div></section>`).join('')}
${home.processSection()}
${L.logoStrip()}
${L.faqBlock(site.faqs.map((f) => [f.q, f.a]))}
${L.ctaBlock({ title: 'Have a project in mind?' })}`;
    return L.page({
        key: 'services', path: '/services',
        title: 'Services - Websites, Apps, Software & Marketing | Kavo Tech',
        description: 'Website design, mobile apps, business software, e-commerce, Google Ads, Meta Ads, digital marketing, SEO, automation, dashboards and hosting from Kavo Tech.',
        body, schema: [crumbs([['Services', '/services']])]
    });
};

exports.service = (s) => {
    const work = s.work.map(L.projectBySlug);
    const related = services.filter((x) => x.group === s.group && x.slug !== s.slug);
    const body = `
${pageHero({ tag: services.groups[s.group].label + ' · ' + s.short, title: s.headline, text: s.intro, extra: `<div class="btn-row center">${button(`/contact?service=${s.form}`, 'Get a free quote')}${button(site.whatsapp, 'WhatsApp us', 'ghost', 'target="_blank" rel="noopener noreferrer"')}</div>`, cls: 'page-hero-service' })}
<section class="section">
  <div class="wrap">
    <div class="split-head"><div>${eyebrow("What's included")}${heading(s.name)}</div><p class="lead">${s.card}</p></div>
    <ul class="cards cards-include">${s.includes.map(([t, d], i) => `<li data-reveal style="--d:${(i % 3) * 80}ms"><div class="card include-card" data-spotlight data-tilt><span class="why-num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul>
  </div>
</section>
${s.prices ? `<section class="section price-strip"><div class="wrap"><div class="price-box" data-reveal><div>${eyebrow('Pricing')}${heading('Starting prices', 'h2', 'h3')}</div><ul>${s.prices.map(([n, p]) => `<li><span>${n}</span><b>${p}</b></li>`).join('')}</ul>${button('/pricing', 'Full pricing', 'ghost')}</div></div></section>` : ''}
${work.length ? `<section class="section work"><div class="wrap"><div class="split-head"><div>${eyebrow('Related work')}${heading('See it in practice')}</div><div class="slider-nav"><button type="button" class="round-btn" data-slide-prev="work-slider" aria-label="Previous projects">${icon('left')}</button><button type="button" class="round-btn" data-slide-next="work-slider" aria-label="Next projects">${icon('arrow')}</button></div></div></div><div class="slider" id="work-slider" data-slider tabindex="0" aria-label="Related projects"><ul class="slider-track">${work.map(home.workCard).join('')}</ul></div><div class="wrap"><div class="slider-progress" data-progress-for="work-slider"><i></i></div></div></section>` : ''}
${home.processSection()}
${L.faqBlock(s.faqs, `${s.short}: common questions`)}
<section class="section more-services"><div class="wrap center">${eyebrow('Works well with')}<ul class="pill-row">${related.map((r) => `<li><a class="pill" href="${L.serviceUrl(r)}">${icon(r.icon)}${r.short}</a></li>`).join('')}<li><a class="pill" href="/services">All services ${icon('arrow')}</a></li></ul></div></section>
${L.ctaBlock({ href: `/contact?service=${s.form}` })}`;
    return L.page({
        key: 'services', path: L.serviceUrl(s),
        title: `${s.name} | Kavo Tech`, description: s.intro, body,
        schema: [
            { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.intro, areaServed: ['GB'], provider: { '@type': 'ProfessionalService', name: site.name, url: site.origin } },
            crumbs([['Services', '/services'], [s.name, L.serviceUrl(s)]])
        ]
    });
};

exports.pricing = () => {
    const tier = (name, price, features, popular) => `<li data-reveal><div class="card price-card${popular ? ' is-popular' : ''}" data-spotlight data-tilt>
      ${popular ? '<span class="badge">Popular</span>' : ''}<h2>${name}</h2><p class="price">${price}</p>
      <ul class="ticks">${features.map((f) => `<li>${icon('check')}${f}</li>`).join('')}</ul>
      <a href="${site.whatsapp}" class="btn ${popular ? 'btn-solid' : 'btn-ghost'} btn-block whatsapp-cta" data-service="${name}"><span class="btn-label" data-text="Get started on WhatsApp">Get started on WhatsApp</span>${icon('chat')}</a></div></li>`;
    const quoted = services.filter((s) => ['mobile-apps', 'custom-software', 'google-ads', 'meta-ads', 'seo', 'business-automation', 'dashboards', 'hosting-maintenance'].includes(s.slug));
    const body = `
${pageHero({ tag: 'Transparent pricing', title: 'Website pricing without surprises', text: 'All website packages include a free domain (.co.uk, .com, .uk, or .org.uk) with no hidden fees.' })}
<section class="section pricing"><div class="wrap"><ul class="cards cards-price">
${tier('Starter Website', '£25-80', ['Up to 5 pages', 'Mobile responsive', 'Free domain included', 'Basic SEO setup', 'Contact form'])}
${tier('E-Commerce Website', '£125-200', ['Full online store', 'Shopify/WooCommerce', 'Payment integration', 'Product management', 'Free domain included'], true)}
${tier('Business Website', '£150-200', ['Unlimited pages', 'Advanced SEO', 'Custom features', 'Free domain included', 'Priority support'])}
</ul>
<ul class="cards cards-addon">
  <li data-reveal><div class="card addon" data-spotlight><h2>Design services</h2><dl><div><dt>Basic (flyers, thumbnails)</dt><dd>£25</dd></div><div><dt>Standard</dt><dd>£50</dd></div><div><dt>Premium</dt><dd>£80</dd></div></dl>${button('/contact?service=posters', 'Request quote', 'ghost')}</div></li>
  <li data-reveal style="--d:90ms"><div class="card addon" data-spotlight><h2>Social media</h2><dl><div><dt>Management</dt><dd>Request quote</dd></div><div><dt>Analytics</dt><dd>£10<small>/mo</small></dd></div></dl>${button('/contact?service=social', 'Request quote', 'ghost')}</div></li>
</ul></div></section>
<section class="section"><div class="wrap center">${eyebrow('Quoted per project')}${heading('Apps, software, ads and support')}<p class="lead">These depend on scope, so we quote them individually.</p><ul class="pill-row">${quoted.map((s) => `<li><a class="pill" href="/contact?service=${s.form}">${icon(s.icon)}${s.short}</a></li>`).join('')}</ul></div></section>
${L.faqBlock(site.faqs.slice(1, 4).map((f) => [f.q, f.a]), 'Pricing questions')}
${L.ctaBlock({ title: "Let's find your perfect fit", text: "Tell us about your budget and goals and we'll recommend the right package for you." })}`;
    return L.page({
        key: 'pricing', path: '/pricing',
        title: 'Pricing - Website Packages & Design Services | Kavo Tech',
        description: 'Transparent Kavo Tech pricing: starter websites £25-80, e-commerce £125-200 and business websites £150-200, with a free domain included.',
        body, schema: [crumbs([['Pricing', '/pricing']])]
    });
};

exports.about = () => {
    const body = `
${pageHero({ tag: 'Why Kavo Tech', title: 'Why businesses choose us', text: 'The advantages of partnering with a modern UK digital agency.' })}
<section class="section"><div class="wrap">
  <p class="scrub-text" data-scrub>We design, build and launch high-performing digital experiences for ambitious brands that want to look sharper and grow faster.</p>
  <ul class="cards cards-why">${site.reasons.map((r, i) => `<li data-reveal style="--d:${i * 90}ms"><div class="card why-card" data-tilt data-spotlight><span class="why-num">0${i + 1}</span><h2>${r.title}</h2><p>${r.text}</p></div></li>`).join('')}</ul>
</div></section>
<section class="section rings-section" id="stats"><div class="wrap center">${eyebrow('In numbers')}${heading('A few stats')}
  <ul class="rings">${site.ringStats.map((s, i) => `<li data-reveal style="--d:${i * 90}ms"><div class="ring" data-ring="${s.value}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="ring-fill" cx="60" cy="60" r="52" pathLength="100" style="--v:${s.value}"/></svg><b data-num="${s.value}%">${s.value}%</b></div><p>${s.label}</p></li>`).join('')}</ul>
  <ul class="stat-row">${site.headlineStats.map((s) => `<li data-reveal><b data-num="${s.value}">${s.value}</b><span>${s.label}</span></li>`).join('')}</ul>
</div></section>
${home.processSection()}
${L.logoStrip()}
${L.ctaBlock({ title: "Let's work together", text: 'Join 150+ businesses who trusted Kavo Tech to bring their digital vision to life.' })}`;
    return L.page({
        key: 'about', path: '/about',
        title: 'Why Choose Us - About Kavo Tech | UK Digital Agency',
        description: 'Modern design, affordable UK pricing, fast delivery and scalable solutions. Discover why businesses choose Kavo Tech.',
        body, schema: [crumbs([['Why us', '/about']])]
    });
};

exports.projects = (grid) => {
    const body = `
${pageHero({ tag: 'Our portfolio', title: 'Projects we have shipped', text: 'Websites, platforms and apps we have built for clients, UK projects first.' })}
${grid}
${L.reviewsBlock()}
${L.ctaBlock({ title: "Let's work together", text: 'Join 150+ businesses who trusted Kavo Tech to bring their digital vision to life.' })}`;
    return L.page({
        key: 'projects', path: '/projects',
        title: 'Our Projects - Websites, Apps & Platforms | Kavo Tech',
        description: `Explore ${projects.length} websites, platforms and apps Kavo Tech has built for clients across the United Kingdom and overseas.`,
        body, scripts: ['/js/case.js', '/js/reviews.js'], schema: [crumbs([['Projects', '/projects']])]
    });
};

exports.project = (p, fragment, prev, next) => {
    const name = L.titleCase(p.name);
    const nav = (x, label) => `<a href="/project-${x.slug}"><span>${label}</span><strong>${L.titleCase(x.name)}</strong></a>`;
    // Previous / next links are regenerated so ordering stays correct.
    const content = fragment.replace(/<section class="case-nav">[\s\S]*?<\/section>/,
        `<section class="case-nav"><div class="wrap case-nav-inner">${nav(prev, '← Previous')}${nav(next, 'Next →')}</div></section>`);
    const body = `
${pageHero({ tag: p.tag, title: p.name, text: p.summary, cls: 'page-hero-case' })}
${content}
${L.ctaBlock({ title: "Let's work together", text: 'Join 150+ businesses who trusted Kavo Tech to bring their digital vision to life.' })}`;
    return L.page({
        key: 'projects', path: `/project-${p.slug}`, title: p.title.replace(/&amp;/g, '&'), description: p.description, body,
        scripts: ['/js/case.js'],
        schema: [crumbs([['Projects', '/projects'], [name, `/project-${p.slug}`]])]
    });
};

exports.review = () => {
    const stars = [5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" id="st${n}" value="${n}"><label for="st${n}" title="${n} star${n > 1 ? 's' : ''}"><span class="sr-only">${n} star${n > 1 ? 's' : ''}</span>&#9733;</label>`).join('');
    const body = `
${pageHero({ tag: 'Your feedback', title: 'Leave a review', text: 'Thanks for working with us. It takes a minute and helps other businesses find us.' })}
<section class="section review-page"><div class="wrap wrap-narrow">
  <div class="review-state" id="reviewState" hidden><h2></h2><p></p><a class="btn btn-ghost" href="/">Back to Kavo Tech</a></div>
  <noscript><p class="review-state">Please enable JavaScript to leave a review.</p></noscript>
  <form class="review-form form-card" id="reviewForm" hidden novalidate>
    <label class="field"><span>Company name *</span><input name="company" maxlength="80" required autocomplete="organization" placeholder="e.g. KRB Facilities Management"></label>
    <label class="field"><span>What did we build for you? *</span><select name="kind" required><option>Website</option><option>E-commerce store</option><option>Web app / platform</option><option>Mobile app</option><option>Branding / design</option><option>Other</option></select></label>
    <label class="field"><span>Project or website name</span><input name="project" maxlength="100" placeholder="e.g. Our new website"></label>
    <fieldset class="rf-stars"><legend>Your rating *</legend><div class="star-input">${stars}</div></fieldset>
    <label class="field"><span>Your review *</span><textarea name="text" rows="6" maxlength="1200" required placeholder="How was the process, and what difference has the new site made?"></textarea></label>
    <div class="form-row"><label class="field"><span>Your name *</span><input name="name" maxlength="60" required autocomplete="name"></label><label class="field"><span>Your role</span><input name="role" maxlength="60" placeholder="e.g. Owner" autocomplete="organization-title"></label></div>
    <input type="text" name="website2" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="fine">By submitting you agree that your review, name, role and company are published on kavotech.uk.</p>
    <p class="form-status" data-state="error" id="reviewMsg" role="alert"></p>
    <button class="btn btn-solid btn-lg" type="submit">Submit review</button>
  </form>
</div></section>`;
    return L.page({ path: '/review', title: 'Leave a Review | Kavo Tech', description: 'Share your experience of working with Kavo Tech.', body, scripts: ['/js/reviews.js'], noindex: true });
};

exports.notFound = () => L.page({
    path: '/404', title: 'Page not found | Kavo Tech', description: 'The page you were looking for could not be found.', noindex: true,
    body: pageHero({ tag: 'Error 404', title: 'This page has moved on', text: 'The link may be old or mistyped. Try one of these instead.', cls: 'page-hero-full', extra: `<div class="btn-row center">${button('/', 'Back to home')}${button('/projects', 'View our work', 'ghost')}${button('/contact', 'Contact us', 'ghost')}</div>` })
});
