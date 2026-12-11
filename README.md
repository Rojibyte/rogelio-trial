# CS Septic & Services — Homepage

Astro 7 static site for the CS Septic & Services homepage (390 / 768 / 1440 breakpoints, matching the Figma design). Content other than the phone number (555-010-0123) is placeholder. Forms and nav links are demo-only.

## Run

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/
```

Optional: set `SITE_URL` (e.g. `https://example.com`) for canonical/OG URLs. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically.

## Structure

```
src/
  assets/         logos, map art, optimized photos
  components/
    ui/           Icon, Button, Stars, GoogleG
    sections/     Header, Hero, TrustStrip, Services, HowItWorks, About,
                  Reviews, ServiceArea, Faq, EstimateForm, Footer, MobileCallBar
  data/           all page content (site, navigation, home, reviews, serviceArea, faq, icons)
  layouts/        BaseLayout (fonts, meta, OG, JSON-LD)
  lib/            image helpers
  pages/          index.astro
  scripts/        demo-form.ts
  styles/         tokens.css (design tokens), global.css
```

## Editing content

Text, links, phone number, reviews, FAQ items, service-area jobs and footer links live in `src/data/*.ts`. Change the phone number once in `src/data/site.ts`. Colours, type scale and spacing are CSS variables in `src/styles/tokens.css`. Add a new page by creating `src/pages/<name>.astro` that uses `BaseLayout` and the section components.

## Notes

- Fonts are self-hosted via `@fontsource` (Saira, Hanken Grotesk); no external requests.
- JS is limited to the mobile menu, review slider and demo form messages; the FAQ uses native `<details>`.
- Forms don't submit anywhere; they show a "not connected yet" message.

## Animations

Hero content fades up on load (`data-intro`, `--i` sets the order). Sections fade up once as they scroll into view: `data-reveal` on an element, or `data-reveal-stagger` on a container to stagger its children. Logic is in `src/scripts/reveal.ts`, styles at the end of `src/styles/global.css`. Only opacity and transform animate, content stays visible without JS, and `prefers-reduced-motion` disables all of it.
