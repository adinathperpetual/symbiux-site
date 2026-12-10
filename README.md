# Symbiux — website

Single-page marketing site for Symbiux (data & business operations solutions).
Hand-written HTML, CSS and vanilla JavaScript: no framework, no build step, no CDN,
no runtime calls to third-party services.

## Run locally

Requires Node.js 16+ (no `npm install` — the server has zero dependencies).

```bash
node server.js            # http://localhost:8080
PORT=3000 node server.js  # custom port
```

Or serve `public/` with any static host (Netlify, Vercel, GitHub Pages, nginx, cPanel,
`npx serve public`, `python3 -m http.server -d public`).

## Layout

```
public/
  index.html             all page content and sections
  assets/css/site.css    design tokens, layout, components, animations, responsive rules
  assets/js/site.js      services data, dashboard demo data, reveals, header, menu, form
  assets/fonts/*.woff2   Instrument Serif (display) + Inter (text), OFL, self-hosted
  favicon.png, robots.txt, site.webmanifest
server.js                static server with caching + security headers (CSP etc.), fallback to index.html
build-pages.py           copies public/ to dist/ for GitHub Pages (adds .nojekyll, 404.html)
```

## Editing content

- **Services** (cards, "Learn more" lists, form dropdown, footer list): `SERVICES` in `assets/js/site.js`.
- **Dashboard preview numbers**: `DASH` in `assets/js/site.js` (illustrative demo data).
- **Contact details**: `CONTACT` in `assets/js/site.js`, plus the `wa.me` / `mailto:` / `tel:` links in `index.html`.
- **Social profiles**: the LinkedIn / Instagram entries in the footer "Connect" list are commented out
  in `index.html` — add the real URLs and uncomment them.
- Colours, fonts, radii and shadows are CSS variables at the top of `assets/css/site.css`.

## Contact form

The site is static, so the form has no backend: after validation it opens WhatsApp (new tab)
or the visitor's email app with the enquiry pre-filled, depending on the "Send via" choice.
It includes a honeypot field to drop simple bots.

## GitHub Pages

All asset paths are relative, so the same files work at a domain root or under `/<repo>/`.

```bash
python3 build-pages.py    # writes dist/
```

The built site is also committed at the repo root so Pages can serve it from the branch root.
After changing anything in `public/`, rebuild and copy `dist/` over the repo root.

## Features

Sticky header that turns frosted on scroll and hides while scrolling down · scroll progress bar ·
scroll-spy nav · animated mobile menu · line-by-line hero headline reveal · animated SVG hub
illustration with floating chips · keyword marquee · staggered scroll reveals · animated CSS
service illustrations with expandable details · interactive tabbed dashboard with count-up KPIs
and animated bars · count-up stats · process timeline line-draw · FAQ accordion · CTA band with
drifting glows · validated contact form · floating WhatsApp button · back-to-top ·
`prefers-reduced-motion` support · skip link, keyboard-navigable tabs, ARIA states.
