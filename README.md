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
| `assets/` | Logo, favicon and map illustration (SVG). |
| `assets/images/` | Local royalty-free photos (JPEG, 1300px wide, under 300KB each) used in the hero and gallery. Paths are set in `site-config.js` → `images`. |
| `og-image.png` | 1200×630 PNG social share image. |
| `api/enquiry.js` | Vercel Serverless Function that emails estimator enquiries via Resend (demo mode when not configured). |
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
3. Replace `assets/logo.svg`, `assets/favicon.svg` and `og-image.png` (keep the share image at 1200×630 PNG).
4. Replace the photos in `assets/images/` and update `images` in `site-config.js` (keep the paths in sync).
5. Update the domain in `robots.txt`, `sitemap.xml` and `llms.txt`.
6. Add real photos of the team if the client has them.

## Features

- Clean, airy hero with DBS-checked and insured trust pills and a "Get Your Clean Estimate" button
- 5-step cleaning estimator: clean type, bedrooms and bathrooms, extras, preferred day, contact details **last**, then a WhatsApp summary. Prices are clearly marked as configurable example rates.
- Room-by-room checklist tabs (keyboard accessible)
- 6 service cards, trust bar, 4-step "How it works", reviews, areas covered, FAQ accordion
- Sticky mobile action bar (Call, WhatsApp, Get Estimate) that tucks away while the estimator is on screen
- JSON-LD `LocalBusiness` / `HomeAndConstructionBusiness` and `FAQPage`, generated from the config

## Estimator behaviour and email enquiries

When the visitor submits the estimator, `app.js` POSTs the details as JSON to `/api/enquiry`. The WhatsApp and Call buttons on the confirmation step stay available either way.

- **Demo mode (default):** if `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is not set, the function sends nothing and returns HTTP 200 ```{ "ok": true, "mode": "demo" }```. The confirmation step tells the visitor the preview is in demo mode.
- **Live mode:** with both variables set, the function sends a tidy HTML lead email through Resend and returns ```{ "ok": true, "mode": "sent" }```. If the customer gave an email, it is set as the reply-to address.
- **Spam trap:** a hidden honeypot field `_hp`. If it is filled in, the function returns success but sends nothing.
- **Validation:** name, phone and postcode are required, and the email must be valid if given. Invalid requests get HTTP 400. Anything other than POST gets HTTP 405.
- If sending fails, the confirmation step asks the visitor to use WhatsApp or call instead.

### Environment variables

Set these in Vercel under **Project → Settings → Environment Variables**, then redeploy:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For live email | API key from [resend.com](https://resend.com). |
| `ENQUIRY_TO_EMAIL` | For live email | The inbox that receives enquiries. Separate several with commas. |
| `ENQUIRY_FROM_EMAIL` | Optional | Sender, e.g. `BrightCoast Cleaning <website`yourdomain.co.uk>`. The domain must be verified in Resend. Defaults to `Website Enquiry <beth.t`example.com>`, which Resend only delivers to the account owner's own address. |

## Local preview

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy

Import this repo into Vercel as a static project (no framework, no build command). Pushes to `main` deploy to production.
