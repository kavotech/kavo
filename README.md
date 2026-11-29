# Kavo Technologies website

Static multi-page site (no framework) with two serverless functions, deployed on Vercel.

## Run locally

```powershell
npm install
```

```powershell
npm run dev
```

Then open http://localhost:5000.

The preview server is safe by default: unless `RESEND_API_KEY` and `RECAPTCHA_SECRET_KEY` are set in `.env`,
the contact form is simulated (validated, logged, **not emailed**). Reviews are written to a temporary file,
never to the repository.

## Editing content

The `*.html` files in the root are **generated**. Edit the source, then rebuild with `npm run build` and commit both.

| What | Where |
| --- | --- |
| Contact details, stats, FAQs, process | `src/content/site.js` |
| Services (one page each) | `src/content/services.js` |
| Case studies | `src/content/projects.json`, `src/content/case/*.html`, `src/content/projects-grid.html` |
| Client logos / phone status colours | `public/img/*.webp` + `clients` in `src/content/site.js`, `src/content/screens.json` |
| Screenshots | `public/projects/<slug>/` (mobile 660px wide from a 440x894 viewport, desktop 1280px) |
| Header, footer, metadata | `src/lib/layout.js` |
| Pages | `src/pages/*.js` |
| Styles / behaviour | `css/site.css`, `js/site.js` (`js/case.js`, `js/reviews.js` for projects and reviews) |

After changing CSS or JS, bump `VERSION` in `src/lib/layout.js` to refresh browser caches.

## Environment variables (Vercel)

- `RESEND_API_KEY`, `RECAPTCHA_SECRET_KEY` for the contact form (`/api/contact`).
- Optional: `CONTACT_FROM_EMAIL`, `CONTACT_ADMIN_EMAIL`, `PUBLIC_SITE_URL`.
- `GITHUB_TOKEN` (Contents: read & write on this repo) for reviews. Optional `GITHUB_REPO`, `GITHUB_BRANCH`.

Netlify remains supported for the contact form via `netlify.toml`.

## Client reviews (no database)

- Clients open `/review?t=<code>` (old `/review.html?t=` links redirect). Each code works once; only its SHA-256 hash is stored in `data/review-invites.json`.
- Reviews are committed to `data/reviews.json` on `master`, so pull before merging other work.
- New links: `newCode()` / `inviteFor()` in `server/reviews-core.js`.
