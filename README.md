# deploy — Landing Page

RTL (Hebrew) marketing landing page for **deploy**, implemented from the Figma
design ([deploy-lp](https://www.figma.com/design/hWDk5Ks2oISdLhkLTdpvZp/deploy-lp?node-id=195-1157)).

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS 3**
- RTL via `dir="rtl"` on `<html>`, Hebrew font **Assistant** (Google Fonts) as a
  substitute for the design's commercial **Narkiss Tam** (kept as the preferred
  `font-family` fallback so the licensed font is used automatically where installed).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm run start   # production
```

## Structure

- `app/layout.tsx` — RTL document, font, metadata
- `app/page.tsx` — composes the sections top-to-bottom
- `components/sections/*` — one component per page section (Hero, SuccessStories,
  ModelSection, LogosSection, StatsSection, ComparisonSection, MosaicSection,
  ShowcaseSection, ReasonsSection, ServicesSection, ProcessSection,
  TestimonialsSection, FaqSection, ContactSection, Footer)
- `components/Nav.tsx`, `components/icons.tsx` — shared UI
- `public/assets/*` — images/illustrations exported from the Figma design

## Notes

- Layout, typography, colors, gradients, cards, buttons and tables are built in
  markup + Tailwind. Bespoke mockups, illustrations, app screenshots, brand logos
  and photos are exported from Figma as image assets.
- Interactive pieces (FAQ accordion, contact form) are client components.
- The portfolio mosaic auto-scrolls (respects `prefers-reduced-motion`).
- Carousels (success stories, testimonials) render their static arrows/dots from
  the design; wiring up slide behavior is a natural next step.
