# template-cleaning: Domestic & Commercial Cleaning Website Template

A fast, static, single-page website template for UK cleaning businesses, built by **WINJO Digital**. No build step, no framework: plain HTML, CSS and vanilla JavaScript.

- **Live preview:** https://template-cleaning-eight.vercel.app
- **Demo brand:** BrightCoast Cleaning Co. (example data only, marked as a WINJO Digital Template Preview)

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you normally edit.** Brand, colours, contact details, services, estimator rates, checklist, reviews, areas, FAQs and feature switches. |
| `index.html` | Page structure. Most text is filled in from `site-config.js`. |
| `styles.css` | All styling. Colours use CSS variables set from `site-config.js`. |
| `app.js` | Renders config content, runs the estimator, tabs, FAQ and mobile menu, and writes JSON-LD. |
| `assets/` | Logo, favicon, hero, map and social share illustrations (all SVG, so no broken images). |
| `vercel.json` | Static hosting settings and security headers. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search and AI-search basics. |

## Rebranding for a new client

1. Open `site-config.js` and change:
   - `brand`: name, suffix, full name, tagline
   - `colors`: primary, primaryDark, mint, ink, accent
   - `contact`: phone, WhatsApp (international format without +, e.g. `447...`), email, address, hours
   - `services`, `checklist`, `how`, `reviews`, `areas`, `faqs`
   - `estimator`: clean types, base rates, per-bedroom and per-bathroom rates, add-ons, days
   - `features`: turn WhatsApp, the estimator, reviews or the sticky mobile bar on or off
   - `template.isPreview`: set to `false` to hide the preview banner, and update `template.footerNote`
   - `template.siteUrl`: the client's live domain (used in structured data)
2. Update the `<title>`, meta description, canonical and Open Graph tags at the top of `index.html`.
3. Replace `assets/logo.svg`, `assets/favicon.svg` and `assets/og-image.svg` (a 1200×630 PNG is safest for social sharing).
4. Update the domain in `robots.txt`, `sitemap.xml` and `llms.txt`.
5. Add real photos of the team if the client has them.

## Features

- Clean, airy hero with DBS-checked and insured trust pills and a "Get Your Clean Estimate" button
- 5-step cleaning estimator: clean type, bedrooms and bathrooms, extras, preferred day, contact details **last**, then a WhatsApp summary. Prices are clearly marked as configurable example rates.
- Room-by-room checklist tabs (keyboard accessible)
- 6 service cards, trust bar, 4-step "How it works", reviews, areas covered, FAQ accordion
- Sticky mobile action bar (Call, WhatsApp, Get Estimate) that tucks away while the estimator is on screen
- JSON-LD `LocalBusiness` / `HomeAndConstructionBusiness` and `FAQPage`, generated from the config

## Estimator behaviour

The form does **not** send or store anything. On the final step it builds a summary the visitor can send on WhatsApp or read out on a call. To capture leads by email or database, connect the form to a backend (for example a Vercel Function or Formspree) before launch.

## Local preview

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy

Import this repo into Vercel as a static project (no framework, no build command). Pushes to `main` deploy to production.
