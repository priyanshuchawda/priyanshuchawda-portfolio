# Priyanshu Chawda Portfolio

Phase 1 of a custom personal portfolio built with Next.js 16, React 19, and Tailwind CSS 4.

The site is intentionally editorial instead of template-like:

- strong typography with `Archivo` + `Space Grotesk`
- a warm paper / ink / signal-green visual system inspired by GitHub activity
- SEO-first App Router setup with metadata, `robots.ts`, `sitemap.ts`, `manifest.ts`, JSON-LD, and a generated Open Graph image
- content-driven structure in [`src/data/portfolio.ts`](src/data/portfolio.ts)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

## Content Updates

Most personal content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- profile metadata
- links
- featured projects
- GitHub activity snapshot
- principles and toolbox sections

## Deployment Notes

Set `NEXT_PUBLIC_SITE_URL` in production so canonical URLs, sitemap entries, and Open Graph metadata use the final domain.
