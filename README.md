# Yash Malhotra Portfolio

An evidence-led static portfolio for AI systems, backend architecture, GPU/HPC, and research engineering work.

## Stack

Astro, TypeScript (strict), Tailwind CSS, Lucide icons, and Playwright. The site is statically generated into `dist/`.

## Local development

```bash
npm install
npm run dev
```

## Content editing

All primary portfolio content lives in `src/data/portfolio.ts`. Project detail pages are generated from this typed data. Add public links only after they have been approved and verified. Missing information is tracked in `CONTENT_TODO.md`.

## Validation

```bash
npm run format:check
npm run lint
npm run check
npm test
npm run build
```

## Cloudflare Pages

Connect the repository in Cloudflare Pages, set **Build command** to `npm run build`, **Build output directory** to `dist`, and use Node.js 20 or newer. No environment variables are required.

## Structure

`src/data` contains typed content; `src/components` reusable UI; `src/pages` routes; `src/styles` global styling; `tests` browser tests; `public` static assets.
