'use strict';
const site = require('../content/site');
const L = require('../lib/layout');
const { icon } = L;

// [value, label, fields]. A field is [id, LABEL, options[] | {type, placeholder}].
const o = (...labels) => labels.map((l) => (Array.isArray(l) ? l : [l.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), l]));
const SERVICES = [
    ['website', 'Website Design', [['websiteGoal', 'Website goal', o(['leads', 'Generate more leads'], ['showcase', 'Showcase services'], ['bookings', 'Take bookings online'], ['other', 'Other'])], ['websitePages', 'Estimated page count', o(['1-5', '1-5 pages'], ['6-10', '6-10 pages'], ['10+', 'More than 10 pages'])]]],
    ['redevelopment', 'Website Redevelopment', [['redevelopUrl', 'Current website URL', { type: 'url', placeholder: 'https://yourwebsite.com' }], ['redevelopFocus', 'Redevelopment focus', o(['design-refresh', 'Design refresh'], ['speed-seo', 'Speed and SEO improvements'], ['full-rebuild', 'Full rebuild'])]]],
    ['app', 'App Development', [['appType', 'App type', o(['ios-android', 'iOS and Android'], ['ios-only', 'iOS only'], ['android-only', 'Android only'], ['web-app', 'Web app'])], ['appStage', 'Project stage', o(['idea', 'New idea'], ['mvp', 'Need an MVP'], ['existing-app', 'Existing app needs upgrades'])]]],
    ['software', 'Custom Business Software', [['softwareNeed', 'What should it manage?', { type: 'text', placeholder: 'e.g. jobs, quotes, staff rotas' }], ['softwareUsers', 'How many people will use it?', o('1-5', '6-20', '21 or more', 'Customers as well as staff')]]],
    ['ecommerce', 'E-Commerce', [['ecommerceCatalog', 'How many products?', o(['1-25', '1-25 products'], ['26-100', '26-100 products'], ['100+', 'More than 100 products'])], ['ecommercePlatform', 'Preferred platform', o(['shopify', 'Shopify'], ['woocommerce', 'WooCommerce'], ['advice', 'Need advice'])]]],
    ['googleads', 'Google Ads Management', [['adsBudget', 'Monthly ads budget', o(['under-1000', 'Under GBP 1,000'], ['1000-3000', 'GBP 1,000 - GBP 3,000'], ['3000-plus', 'GBP 3,000+'])], ['adsGoal', 'Primary campaign goal', o(['leads', 'Lead generation'], ['calls', 'Phone calls'], ['sales', 'Online sales'], ['awareness', 'Brand awareness'])]]],
    ['metaads', 'Meta Ads Management', [['metaBudget', 'Monthly ads budget', o('Under GBP 1,000', 'GBP 1,000 - GBP 3,000', 'GBP 3,000+')], ['metaGoal', 'Primary campaign goal', o('Lead generation', 'Online sales', 'Messages and calls', 'Brand awareness')]]],
    ['marketing', 'Digital Marketing', [['marketingGoal', 'Main marketing goal', o('More enquiries', 'More online sales', 'Brand awareness', 'Not sure yet')], ['marketingChannels', 'Channels you use today', { type: 'text', placeholder: 'e.g. Instagram, email, Google' }]]],
    ['seo', 'SEO Services', [['seoGoal', 'SEO goal', o(['local', 'Local SEO'], ['national', 'National SEO'], ['technical', 'Technical SEO fixes'], ['content', 'Content-led SEO growth'])], ['seoTimeline', 'Expected results window', o(['3-months', 'Within 3 months'], ['6-months', 'Within 6 months'], ['long-term', 'Long-term growth plan'])]]],
    ['automation', 'Business Automation', [['automationTask', 'Task you want to automate', { type: 'text', placeholder: 'e.g. booking confirmations' }], ['automationTools', 'Tools you use now', { type: 'text', placeholder: 'e.g. spreadsheets, email' }]]],
    ['dashboard', 'Dashboards & Management Systems', [['dashboardFocus', 'What should it track?', { type: 'text', placeholder: 'e.g. orders, stock, invoices' }], ['dashboardData', 'Where is your data today?', o('Spreadsheets', 'Existing software', 'On paper', 'Starting fresh')]]],
    ['hosting', 'Website Hosting & Maintenance', [['hostingNeed', 'What do you need?', o('Hosting', 'Maintenance and updates', 'Both')], ['hostingSite', 'Website address', { type: 'text', placeholder: 'yourwebsite.com or "new site"' }]]],
    ['brand', 'Brand Design', [['brandScope', 'Brand package type', o(['logo-only', 'Logo only'], ['logo-guidelines', 'Logo + guidelines'], ['full-identity', 'Full visual identity'])], ['brandAssets', 'Do you have existing assets?', o('Yes', 'No')]]],
    ['posters', 'Posters & Flyers', [['posterType', 'Poster/flyer type', o(['print', 'Print only'], ['digital', 'Digital only'], ['both', 'Both print and digital'])], ['posterDeadline', 'When do you need it?', o(['1-week', 'Within 1 week'], ['2-weeks', 'Within 2 weeks'], ['flexible', 'Flexible'])]]],
    ['social', 'Social Media', [['socialPlatforms', 'Platforms needed', { type: 'text', placeholder: 'Instagram, TikTok, Facebook' }], ['socialFrequency', 'Posting frequency', o(['weekly', 'Weekly'], ['bi-weekly', 'Bi-weekly'], ['monthly', 'Monthly'])]]]
];

const select = (id, label, options, { required = false, placeholder = 'Select an option', attrs = '' } = {}) =>
    `<div class="field"><label for="${id}">${label}${required ? ' *' : ''}</label><select id="${id}" name="${id}"${required ? ' required' : ''} ${attrs}><option value="">${placeholder}</option>${options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
const input = (id, label, type, placeholder, extra = '') =>
    `<div class="field"><label for="${id}">${label}</label><input type="${type}" id="${id}" name="${id}" placeholder="${placeholder}" ${extra}></div>`;

module.exports = function contact() {
    const groups = SERVICES.map(([key, , fields]) => `<div class="service-fields form-row" data-service-fields="${key}" hidden>${fields.map(([id, label, spec]) =>
        Array.isArray(spec)
            ? select(id, label + ' *', spec, { attrs: 'data-required="true"' })
            : input(id, label + ' *', spec.type, spec.placeholder, 'data-required="true"')).join('')}</div>`).join('');

    const card = (ic, title, html) => `<li class="contact-card" data-spotlight>${icon(ic)}<h2>${title}</h2>${html}</li>`;

    const body = `
<section class="page-hero">
  <canvas class="grid-canvas" data-grid="room" aria-hidden="true"></canvas>
  <div class="wrap center">${L.eyebrow("Let's talk")}${L.heading('Get a free quote', 'h1', 'h1')}<p class="lead">Ready to transform your digital presence? Fill out the form and we will get back to you within 24 hours.</p></div>
</section>

<section class="section quote-section" id="quote">
  <div class="wrap contact-grid">
    <aside class="contact-aside">
      <ul>
        ${card('mail', 'Email', `<a href="mailto:${site.email}">${site.email}</a>`)}
        ${card('call', 'Phone', `<a href="tel:${site.phoneHref}">${site.phone}</a>`)}
        ${card('chat', 'WhatsApp', `<a href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">Message us now</a>`)}
        ${card('clock', 'Opening hours', `<p>${site.hours}</p>`)}
      </ul>
    </aside>
    <div>
      <form class="quote-form" novalidate>
        <input type="hidden" name="formStartedAt" id="formStartedAt">
        <input type="hidden" id="websiteTrap" name="websiteTrap" value="">
        <p class="form-step"><b>1</b> Select your service</p>
        ${select('service', 'What service are you interested in?', SERVICES.map(([v, t]) => [v, t]), { required: true, placeholder: 'Select a service' })}
        <div class="service-dynamic-fields">${groups}</div>
        <p class="form-step"><b>2</b> Your project and contact details</p>
        <div class="form-row">${input('name', 'Your name *', 'text', 'John Doe', 'required autocomplete="name" maxlength="120"')}${input('email', 'Email address *', 'email', 'john@example.com', 'required autocomplete="email" maxlength="160"')}</div>
        <div class="form-row">${input('phone', 'Phone number', 'tel', '+44 7XXX XXXXXX', 'autocomplete="tel" maxlength="40"')}${input('companyName', 'Company name', 'text', 'Your business name', 'autocomplete="organization" maxlength="120"')}</div>
        <div class="form-row form-row-3">
          ${select('budget', 'Estimated budget', [['under-1000', 'Under GBP 1,000'], ['1000-3000', 'GBP 1,000 - GBP 3,000'], ['3000-7000', 'GBP 3,000 - GBP 7,000'], ['7000-plus', 'GBP 7,000+']], { required: true, placeholder: 'Select a budget' })}
          ${select('timeline', 'Project timeline', [['asap', 'ASAP'], ['1-month', 'Within 1 month'], ['1-3-months', '1 to 3 months'], ['flexible', 'Flexible']], { required: true, placeholder: 'Select a timeline' })}
          ${select('referralSource', 'How did you hear about us?', [['Google', 'Google Search'], ['Social Media', 'Social Media'], ['Referral', 'Referral'], ['Returning Client', 'Returning Client'], ['Other', 'Other']])}
        </div>
        <div class="field"><label for="details">Project details *</label><textarea id="details" name="details" rows="6" placeholder="Tell us about your project..." required maxlength="5000"></textarea></div>
        <label class="check" for="consent"><input type="checkbox" id="consent" name="consent" required><span>I agree to be contacted by Kavo Tech about this enquiry. *</span></label>
        <button type="submit" class="btn btn-solid btn-lg"><span class="quote-submit-label">Send message</span>${icon('arrow')}</button>
        <p class="form-status" role="status" aria-live="polite"></p>
        <p class="fine">This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a> apply. The more detail you provide, the faster we can return an accurate proposal.</p>
      </form>
      <div class="form-success" id="formSuccessScreen" hidden tabindex="-1">
        <svg viewBox="0 0 64 64" class="success-tick" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M19 33l9 9 18-19"/></svg>
        <p class="eyebrow">Submission successful</p>
        <h2 class="h2">Message received!</h2>
        <p id="formSuccessBody">Thanks, we'll be in touch within 24 hours.</p>
        <div class="btn-row center">${L.button('/services', 'Explore our services')}${L.button('/', 'Back to home', 'ghost')}</div>
      </div>
    </div>
  </div>
</section>`;

    return L.page({
        key: 'contact', path: '/contact',
        title: 'Get a Quote - Contact Kavo Tech | UK Digital Agency',
        description: 'Contact Kavo Tech for a free quote on websites, mobile apps, business software, e-commerce, Google and Meta Ads, SEO, automation and hosting.',
        body,
        scripts: [`https://www.google.com/recaptcha/api.js?render=${site.recaptchaKey}`],
        head: `<meta name="kavo-recaptcha" content="${site.recaptchaKey}">`,
        schema: [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Kavo Tech', url: `${site.origin}/contact` }]
    });
};
module.exports.SERVICE_KEYS = SERVICES.map((s) => s[0]);
