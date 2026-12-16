# Amarjeet Srivastava — Developer Portfolio

Personal developer portfolio for **Amarjeet Srivastava**, Senior Flutter / Full-Stack Developer (`https://harshitAmar.github.io/`).

## Overview

A statically exported Next.js portfolio featuring:
- Centralized light and dark theme design tokens (`src/styles/tokens.css`, `src/design-system/tokens.ts`)
- Responsive layout shell with accessible keyboard navigation and skip links
- Professional profile sections: Hero, About, Technical Skills, Experience Timeline, Domain Highlights, Open Source packages, and Contact
- Curated project archive (`/projects/`) and 19 statically generated project pages (`/projects/[slug]/`)
- SEO metadata, Open Graph & Twitter cards, SVG favicon, `sitemap.xml`, and `robots.txt`

## Technology Stack

- **Framework:** Next.js 15 (App Router, `output: "export"`)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS + CSS custom property design tokens
- **Linting:** ESLint (`eslint-config-next`)
- **Hosting & CI/CD:** GitHub Pages via GitHub Actions

## Local Development

Requirements: Node.js 20+ and npm 10+.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

Quality checks:

```bash
npm run lint
npm run typecheck
```

## Static Export

Production builds export a complete static website to `out/`:

```bash
npm run build
```

Configuration notes (`next.config.ts`):
- `output: "export"` generates static HTML, CSS, JS, and metadata routes into `out/`
- `trailingSlash: true` produces directory index files (e.g., `out/projects/index.html`) compatible with GitHub Pages
- `images: { unoptimized: true }` ensures `next/image` compatibility without a server image optimizer
- `public/.nojekyll` ensures GitHub Pages serves `_next/` static assets without Jekyll processing
- `PHASE_DEVELOPMENT_SERVER` isolates `next dev` artifacts into `.next-dev/` so development and production builds do not conflict

## GitHub Pages Deployment

Deployment is automated by `.github/workflows/deploy.yml`:
1. Triggers on pushes to `main` or manual `workflow_dispatch`.
2. Installs dependencies with `npm ci`.
3. Runs `npm run lint`, `npm run typecheck`, and `npm run build` (`NEXT_PUBLIC_SITE_URL=https://harshitAmar.github.io`).
4. Uploads `./out` as a GitHub Pages artifact and deploys with `actions/deploy-pages@v4`.

In repository settings under **Settings → Pages**, set **Source** to **GitHub Actions**.

## Repository Structure

```text
.
├── .github/workflows/deploy.yml   # CI quality checks & GitHub Pages deployment
├── public/
│   └── .nojekyll                  # Copied to out/.nojekyll for GitHub Pages
├── src/
│   ├── app/                       # App Router pages, metadata routes, and icons
│   ├── components/                # Layout, theme, section, and project UI components
│   ├── config/site.ts             # Site navigation, metadata, and canonical URL helpers
│   ├── data/
│   │   ├── portfolio.ts           # About, skills, experience, highlights, and contact data
│   │   └── projects.ts            # 19 project entries and case studies
│   ├── design-system/tokens.ts    # Typed design token mappings
│   └── styles/tokens.css          # Light & dark CSS custom property tokens
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Updating Content and Projects

- **Site info, navigation, and canonical origin:** edit `src/config/site.ts`
- **About, skills, experience, highlights, and contact copy:** edit `src/data/portfolio.ts`
- **Projects and case studies:** edit `projectCategories` and `projectCaseStudies` in `src/data/projects.ts`
- **Colors, spacing, typography, and theme tokens:** edit `src/styles/tokens.css` and `src/design-system/tokens.ts`

After editing, verify locally before pushing:

```bash
npm run lint
npm run typecheck
npm run build
```
