# Symbiux — website

Single-page marketing site for Symbiux (data & business operations solutions).
Hand-written HTML, CSS and vanilla JavaScript: no framework, no CDN,
no runtime calls to third-party services.

## Run locally

Requires Node.js 16+.

```bash
npm install               # once: installs esbuild (build tool only)
npm run build             # src/ -> minified site at the repo root
npm start                 # http://localhost:8080  (PORT=3000 npm start for another port)
```

## Layout

```
src/                     EDIT HERE: readable source
  index.html             all page content and sections
  assets/css/site.css    design tokens, layout, components, animations, responsive rules
  assets/js/site.js      services data, dashboard demo data, reveals, header, menu, form
index.html, assets/css, assets/js
                         BUILD OUTPUT (minified, comments stripped): don't edit by hand
assets/fonts/*.woff2     Instrument Serif (display) + Inter (text), OFL, self-hosted
assets/img/              logo and app icons
favicon.*, apple-touch-icon.png, robots.txt, site.webmanifest
build.js                 minifies src/ into the root with esbuild
server.js                static server: serves only the site files, with caching +
                         security headers (CSP etc.) and fallback to index.html
_config.yml              keeps src/ and the tooling files off GitHub Pages
```

**Workflow:** edit files in `src/`, run `npm run build`, then commit both `src/` and the built files.

## Editing content

- **Services** (cards, "Learn more" lists, form dropdown, footer list): `SERVICES` in `src/assets/js/site.js`.
- **Dashboard preview numbers**: `DASH` in `src/assets/js/site.js` (illustrative demo data).
- **Contact details**: `CONTACT` in `src/assets/js/site.js`, plus the `wa.me` / `mailto:` / `tel:` links in `src/index.html`.
- **Social profiles**: the LinkedIn / Instagram entries in the footer "Connect" list are commented out
  in `src/index.html` — add the real URLs and uncomment them.
- Colours, fonts, radii and shadows are CSS variables at the top of `src/assets/css/site.css`.

## Contact form

The site is static, so the form has no backend: after validation it opens WhatsApp (new tab)
or the visitor's email app with the enquiry pre-filled, depending on the "Send via" choice.
It includes a honeypot field to drop simple bots.

## GitHub Pages

All asset paths are relative, so the same files work at a domain root or under `/<repo>/`.
Pages serves the built files at the repo root. `_config.yml` excludes `src/`, `server.js`,
`build.js`, `package*.json` and this README from the published site (files without front
matter are copied as-is, so nothing else is processed).

## Features

Sticky header that turns frosted on scroll and hides while scrolling down · scroll progress bar ·
scroll-spy nav · animated mobile menu · line-by-line hero headline reveal · animated SVG hub
illustration with floating chips · keyword marquee · staggered scroll reveals · animated CSS
service illustrations with expandable details · interactive tabbed dashboard with count-up KPIs
and animated bars · count-up stats · process timeline line-draw · FAQ accordion · CTA band with
drifting glows · validated contact form · floating WhatsApp button · back-to-top ·
`prefers-reduced-motion` support · skip link, keyboard-navigable tabs, ARIA states.
