# Anthony Zaino — Portfolio

Personal portfolio site for Anthony Zaino, a business-focused web developer
(front-end, WordPress & HubSpot CMS, technical SEO, and API-driven full-stack
work). It presents positioning, selected work with case studies, capabilities,
and contact details, and is optimized for search engines and AI answer engines.

## Tech stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- **UI:** React 19, JavaScript/JSX
- **Styling:** Tailwind CSS v4 (`@theme` design tokens in `src/app/globals.css`)
- **Fonts:** `next/font` — Bricolage Grotesque (display), Geist (sans), Geist Mono
- **SEO:** metadata + JSON-LD (`layout.jsx`), `robots.js`, `sitemap.js`,
  dynamic OG image (`opengraph-image.js`), `public/llms.txt`
- **Analytics:** Google Analytics (gtag) loaded via `next/script`
- **Deployment:** [Vercel](https://vercel.com)

## Local setup

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack)         |
| `npm run build` | Production build                         |
| `npm run start` | Serve the production build locally       |
| `npm run lint`  | Run ESLint (`next/core-web-vitals`)      |

> There is currently no automated test suite.

## Production build

```bash
npm run build
npm run start
```

## Deployment

The site is deployed on Vercel. Pushes to the default branch trigger a
production deployment; you can also deploy manually with the Vercel CLI:

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

## Content / data structure

All page content lives under `src/app`.

- **`src/app/site-config.js`** — single place for `siteUrl`, professional
  title, description, and profile data. Drives canonical URLs, metadata, Open
  Graph, JSON-LD, `robots`, and `sitemap`. Update `siteUrl` here when a custom
  domain goes live.
- **`src/app/data/projects.js`** — **the single source of truth for every
  project.** Homepage cards, the Work hierarchy, the `/work/[slug]` case-study
  pages, and the sitemap all read from this file, so dates, technologies,
  descriptions, metrics, and links cannot drift between components. Each project
  has a `group` (`flagship` | `featured` | `additional`); adding a `caseStudy`
  object automatically generates a case-study page and sitemap entry.
- **`src/app/page.jsx`** — homepage (hero, about, work, capabilities, log,
  contact).
- **`src/app/work/[slug]/page.jsx`** — reusable, data-driven case-study
  template. Renders only the sections that have data and works cleanly with no
  images.
- **`src/app/components/`** — `SiteNav`, `Reveal` (progressively enhanced
  scroll animation), `SiteFooter`.
- **`src/app/layout.jsx`** — root layout, global metadata, and site-wide JSON-LD.

## Accessibility & performance notes

- One `<h1>` per page, logical heading order, semantic landmarks, and a skip link.
- Keyboard-accessible nav with visible focus states.
- Reveal animations are progressively enhanced (gated behind a `.js` class) and
  respect `prefers-reduced-motion`; all content is visible if JavaScript or
  `IntersectionObserver` is unavailable.
- External links use `rel="noopener noreferrer"` and announce that they open in
  a new tab.
