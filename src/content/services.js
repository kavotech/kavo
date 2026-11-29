'use strict';
// One entry per service page. `form` matches an option value in the quote form.
// `work` lists case-study slugs that genuinely relate to the service (leave empty if none).
module.exports = [
    {
        slug: 'website-design', group: 'build', form: 'website', icon: 'browser',
        name: 'Website design & development', short: 'Website design',
        card: 'Custom, responsive websites built with modern technology and optimised for performance.',
        headline: 'Websites designed to look sharp and work hard',
        intro: 'We design and develop custom, responsive websites around your goals, whether that is generating leads, showcasing services or taking bookings online.',
        includes: [
            ['Bespoke design', 'Layouts, typography and colour built around your brand rather than an off-the-shelf look.'],
            ['Responsive build', 'Pages that adapt cleanly to phones, tablets and desktops.'],
            ['Performance first', 'Optimised images, lean code and fast loading.'],
            ['Search foundations', 'Page titles, descriptions, structure and sitemap set up from the start.'],
            ['Enquiries and bookings', 'Contact forms, WhatsApp links and booking flows where you need them.'],
            ['Redevelopment', 'Design refreshes, speed and SEO improvements, or a full rebuild of an existing site.']
        ],
        prices: [['Starter website', '£25-80'], ['Business website', '£150-200']],
        faqs: [
            ['Is a domain included?', 'Yes. Website packages include a free domain (.co.uk, .com, .uk or .org.uk).'],
            ['Can you rebuild my current site?', 'Yes. Choose "Website redevelopment" on the quote form and tell us what is not working today.']
        ],
        work: ['prestige-touches', 'the-car-plug', 'groundwrks', 'apex-auto-care', 'hausworks', 'pearl']
    },
    {
        slug: 'mobile-apps', group: 'build', form: 'app', icon: 'phone',
        name: 'Mobile app development', short: 'Mobile apps',
        card: 'iOS and Android apps, from first idea and MVP through to upgrades of an existing product.',
        headline: 'Mobile apps for iOS and Android, from idea to release',
        intro: 'We plan, design and build mobile and web apps with clear user journeys, secure accounts and the integrations your service depends on.',
        includes: [
            ['Product planning', 'User roles, journeys and the smallest useful first release.'],
            ['App design', 'Interfaces designed for thumbs, small screens and real tasks.'],
            ['Cross-platform build', 'One codebase for iOS and Android where it suits the project.'],
            ['Accounts and data', 'Sign-in, databases, storage and real-time updates.'],
            ['Payments and messaging', 'Payment integration, notifications and in-app chat.'],
            ['Upgrades', 'New features and fixes for an app you already run.']
        ],
        faqs: [
            ['Can you build an MVP first?', 'Yes. Tell us the core job your app needs to do and we will scope a first version around it.'],
            ['Do I need separate iOS and Android builds?', 'Often not. We will advise on the right approach once we understand your features.']
        ],
        work: ['breezyee-go']
    },
    {
        slug: 'custom-software', group: 'build', form: 'software', icon: 'code',
        name: 'Custom business software', short: 'Business software',
        card: 'Web applications shaped around the way your business actually runs.',
        headline: 'Software shaped around the way your business runs',
        intro: 'When spreadsheets and off-the-shelf tools stop fitting, we build web applications around your own process, roles and data.',
        includes: [
            ['Process mapping', 'We start with how work moves through your business today.'],
            ['Web applications', 'Secure, browser-based tools your team can use anywhere.'],
            ['Roles and permissions', 'Staff, customer and admin areas with the right access.'],
            ['Databases', 'Structured records in place of scattered files.'],
            ['Integrations', 'Connections to payment, email and other services you rely on.'],
            ['Ongoing development', 'Features added as your operation changes.']
        ],
        faqs: [
            ['What if I am not sure what to specify?', 'Describe the problem in your own words. We will turn it into a scope you can review.'],
            ['Can it replace spreadsheets?', 'That is a common starting point: we model the records and workflow, then build screens around them.']
        ],
        work: ['punjab-exotic-foods', 'the-car-plug', 'breezyee-go']
    },
    {
        slug: 'ecommerce', group: 'build', form: 'ecommerce', icon: 'bag',
        name: 'E-commerce development', short: 'E-commerce',
        card: 'Full online stores built on Shopify, WooCommerce and other platforms to maximise your revenue.',
        headline: 'Online stores built to sell',
        intro: 'We build full online stores on Shopify, WooCommerce and other platforms, with payments and product management you can run yourself.',
        includes: [
            ['Store design', 'A storefront that makes products easy to find and buy.'],
            ['Platform setup', 'Shopify or WooCommerce, with advice on which suits you.'],
            ['Payments', 'Payment integration so customers can check out securely.'],
            ['Product management', 'A catalogue you can update without a developer.'],
            ['Ordering flows', 'Delivery, collection and order requests that match how you trade.'],
            ['Search foundations', 'Structured product pages and clean metadata.']
        ],
        prices: [['E-commerce website', '£125-200']],
        faqs: [
            ['Which platform should I use?', 'It depends on your catalogue, budget and how you fulfil orders. Choose "Need advice" on the quote form.'],
            ['Is a domain included?', 'Yes, the e-commerce website package includes a free domain.']
        ],
        work: ['plateverse', 'rm-mangoes']
    },
    {
        slug: 'google-ads', group: 'grow', form: 'googleads', icon: 'target',
        name: 'Google Ads management', short: 'Google Ads',
        card: 'Search campaigns set up and managed around leads, calls, sales or awareness.',
        headline: 'Google Ads focused on the actions that matter',
        intro: 'We set up and manage Google Ads campaigns around a clear goal, whether that is leads, phone calls, online sales or brand awareness.',
        includes: [
            ['Account setup', 'Campaign structure, targeting and conversion tracking.'],
            ['Keyword research', 'Searches that match what you sell and where you sell it.'],
            ['Ad copy', 'Clear messages with a clear next step.'],
            ['Landing pages', 'Advice or builds so clicks arrive somewhere useful.'],
            ['Budget control', 'Spend aligned to the monthly budget you choose.'],
            ['Reporting', 'Plain-language updates on what is working and what changes next.']
        ],
        faqs: [
            ['Is ad spend included?', 'Your advertising budget is separate from our work. We will confirm both before anything goes live.'],
            ['Can you guarantee results?', 'No honest agency can. We set tracking up so decisions are based on your own data.']
        ],
        work: []
    },
    {
        slug: 'meta-ads', group: 'grow', form: 'metaads', icon: 'megaphone',
        name: 'Meta Ads management', short: 'Meta Ads',
        card: 'Facebook and Instagram campaigns with audiences, creative and tracking handled together.',
        headline: 'Facebook and Instagram ads with creative to match',
        intro: 'We plan and manage Meta Ads across Facebook and Instagram, pairing audience targeting with creative designed for the feed.',
        includes: [
            ['Account and pixel setup', 'Business settings and conversion tracking configured properly.'],
            ['Audience planning', 'Local, interest and retargeting audiences suited to your offer.'],
            ['Ad creative', 'Static and short-form designs made for social feeds.'],
            ['Testing', 'Variations compared so budget moves to what performs.'],
            ['Budget control', 'Spend kept to the monthly figure you approve.'],
            ['Reporting', 'Regular, readable summaries and next actions.']
        ],
        faqs: [
            ['Do I need existing followers?', 'No. Paid campaigns can reach new audiences from the start.'],
            ['Is ad spend included?', 'Advertising spend is separate from our work and agreed with you first.']
        ],
        work: []
    },
    {
        slug: 'digital-marketing', group: 'grow', form: 'marketing', icon: 'chart',
        name: 'Digital marketing', short: 'Digital marketing',
        card: 'Strategic social media management, content and analytics to grow your online presence.',
        headline: 'Marketing that keeps your business visible',
        intro: 'Strategic social media management, content and analytics, planned together so your channels support the same goals.',
        includes: [
            ['Channel strategy', 'Where your customers are and what to say to them there.'],
            ['Social media management', 'Planned, consistent posting on the platforms you need.'],
            ['Content design', 'Graphics, flyers and thumbnails that stay on brand.'],
            ['Campaigns', 'Coordinated pushes for launches, offers and seasons.'],
            ['Analytics', 'Tracking reach, engagement and enquiries.'],
            ['Review and adjust', 'The plan changes as the numbers come in.']
        ],
        prices: [['Social media management', 'Request quote'], ['Analytics', '£10/mo']],
        faqs: [
            ['Which platforms do you cover?', 'Tell us where you want to be active, for example Instagram, TikTok or Facebook, and we will scope it.'],
            ['How often do you post?', 'Weekly, bi-weekly or monthly schedules are all options on the quote form.']
        ],
        work: []
    },
    {
        slug: 'seo', group: 'grow', form: 'seo', icon: 'search',
        name: 'SEO services', short: 'SEO',
        card: 'Local, national and technical SEO so the right people can find you.',
        headline: 'SEO that helps the right people find you',
        intro: 'Local SEO, national SEO, technical fixes and content-led growth, built on a site search engines can read properly.',
        includes: [
            ['Technical audit', 'Crawlability, speed, mobile experience and indexing issues.'],
            ['On-page SEO', 'Titles, descriptions, headings and internal links.'],
            ['Local SEO', 'Location pages, listings and consistent business details.'],
            ['Content planning', 'Topics based on what your customers search for.'],
            ['Structured data', 'Markup that describes your business to search engines.'],
            ['Measurement', 'Search Console and analytics set up to track progress.']
        ],
        faqs: [
            ['How long does SEO take?', 'It is gradual. You can choose a 3-month, 6-month or long-term plan, and rankings are never guaranteed.'],
            ['Do websites include SEO?', 'Starter packages include basic SEO setup and the business package includes advanced SEO.']
        ],
        work: []
    },
    {
        slug: 'business-automation', group: 'operate', form: 'automation', icon: 'bolt',
        name: 'Business automation', short: 'Automation',
        card: 'Replace repetitive admin with automated emails, bookings, notifications and workflows.',
        headline: 'Less repetitive admin, more time for the work',
        intro: 'We connect your forms, bookings, email and records so routine steps happen automatically and nothing gets lost between tools.',
        includes: [
            ['Workflow review', 'Finding the tasks that are repeated, slow or easy to miss.'],
            ['Automated email', 'Confirmations, reminders and follow-ups sent at the right moment.'],
            ['Booking flows', 'Requests captured online and routed to the right person.'],
            ['Tool integrations', 'Systems that share information instead of retyping it.'],
            ['Notifications', 'Alerts when something needs a human decision.'],
            ['Handover', 'Documentation so your team understands what runs automatically.']
        ],
        faqs: [
            ['Do I need new software?', 'Not always. We first check whether your current tools can be connected.'],
            ['What should I send you?', 'A short description of a task you repeat every week is a good place to start.']
        ],
        work: ['am-tints', 'the-car-plug', 'breezyee-vans', 'cf-hub']
    },
    {
        slug: 'dashboards', group: 'operate', form: 'dashboard', icon: 'grid',
        name: 'Dashboards & management systems', short: 'Dashboards',
        card: 'Admin panels for orders, stock, customers, invoices and payments in one place.',
        headline: 'Run the business from one clear screen',
        intro: 'Custom dashboards and management systems that bring orders, stock, customers, invoices and payments together.',
        includes: [
            ['Dashboard design', 'The figures and actions you need, readable at a glance.'],
            ['Orders and stock', 'Track what is coming in, going out and running low.'],
            ['Customers', 'Accounts, history and communication in one record.'],
            ['Invoices and payments', 'See what has been billed and what is outstanding.'],
            ['Staff access', 'Permissions that match each role.'],
            ['Works on mobile', 'Usable on the shop floor as well as at a desk.']
        ],
        faqs: [
            ['Can it import my existing data?', 'Usually, if it can be exported. Send us a sample and we will confirm.'],
            ['Who can access it?', 'Only the accounts you authorise, with permissions by role.']
        ],
        work: ['punjab-exotic-foods', 'the-car-plug']
    },
    {
        slug: 'hosting-maintenance', group: 'operate', form: 'hosting', icon: 'server',
        name: 'Website hosting & maintenance', short: 'Hosting & care',
        card: 'Hosting, domains, updates and support to keep your site online and current.',
        headline: 'Keep your website online, current and cared for',
        intro: 'We look after hosting, domains, updates and content changes so your website keeps working after launch day.',
        includes: [
            ['Hosting setup', 'Deployment on modern, secure hosting.'],
            ['Domains and DNS', 'Connection, renewal guidance and configuration.'],
            ['Security basics', 'HTTPS, dependency updates and sensible access control.'],
            ['Content updates', 'Changes to text, images and pages when you need them.'],
            ['Fixes', 'Problems investigated and resolved.'],
            ['Performance checks', 'Keeping load times healthy as the site grows.']
        ],
        faqs: [
            ['Can you maintain a site you did not build?', 'Send us the address and how it is hosted, and we will tell you what we can take on.'],
            ['How is it priced?', 'It depends on the site and how often it changes, so we quote it individually.']
        ],
        work: []
    },
    {
        slug: 'brand-design', group: 'grow', form: 'brand', icon: 'pen',
        name: 'Brand & creative design', short: 'Brand design',
        card: 'Logos, visual identities, posters and flyers that capture your brand and resonate with customers.',
        headline: 'A brand people recognise',
        intro: 'Distinctive logos and visual identities, plus eye-catching print and digital designs for your promotional material.',
        includes: [
            ['Logo design', 'A mark that works from a favicon to a shop sign.'],
            ['Visual identity', 'Colour, type and usage guidelines.'],
            ['Posters and flyers', 'Print and digital promotional designs.'],
            ['Social graphics', 'Templates and thumbnails that keep your feed consistent.'],
            ['Website alignment', 'Identity carried through to your site.'],
            ['Asset handover', 'Files supplied in the formats you need.']
        ],
        prices: [['Basic design (flyers, thumbnails)', '£25'], ['Standard design', '£50'], ['Premium design', '£80']],
        faqs: [
            ['Can you work with our existing logo?', 'Yes. Tell us what assets you already have on the quote form.'],
            ['Do you design for print?', 'Yes, print only, digital only, or both.']
        ],
        work: []
    }
];
module.exports.groups = {
    build: { label: 'Build', line: 'Websites, apps, stores and software' },
    grow: { label: 'Grow', line: 'Ads, SEO, marketing and brand' },
    operate: { label: 'Operate', line: 'Automation, dashboards and hosting' }
};
