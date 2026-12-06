# AGENTS.md - packages/landing

## Overview

Landing page for Open Bank. Next.js 16 (App Router) static-export site +
Tailwind CSS v4 + DaisyUI 5, deployed to GitHub Pages at
`https://hieudoanm.github.io/open.bank/` (project site —
`basePath: "/open.bank"`, `assetPrefix` likewise in production).

## Commands

```bash
pnpm install
pnpm run dev      # dev server (basePath applies)
pnpm run build    # static export → out/ (uploaded to Pages by CI)
pnpm run lint
pnpm run typecheck
pnpm run test         # vitest
pnpm run test:coverage  # vitest + v8, 80% thresholds enforced
```

## Structure

- `src/app/layout.tsx` — metadata, fonts, theme init script, and the global
  `Navbar`/`Footer`.
- `src/app/page.tsx` — landing content as props/data passed to the shared
  components, plus the install `Terminal` block and screenshot figures.
- `src/components/molecules/` — shared components (`Navbar`, `Hero`, `Features`,
  `CTA`, `Footer`, `SectionHead`, `ThemeToggle`). These files are
  **byte-identical across all `hieudoanm/*/packages/landing` repos** (only the
  theme names in `ThemeToggle` differ per repo) — do not fork them; pass content
  via props instead.
- `src/app/globals.css` — Tailwind v4 import + the custom DaisyUI
  `open-bank-light`/`open-bank-dark` themes.
- `public/` — `favicon.*`, `logo*.svg`, `og.png`, `dashboard.png`,
  `transactions.png`, `robots.txt`, `sitemap.xml`, `humans.txt`, `llms.txt`,
  served under `/open.bank/` in production.

## Conventions

- Keep `output: "export"` in `next.config.ts` — the site must build to static
  HTML in `out/`; no server features, no API routes, no `next/image`
  optimization (screenshots are plain `<img>`).
- `basePath`/`assetPrefix` are `/open.bank` in production only (`''` in dev —
  see `next.config.ts`); `next/link` and metadata get it automatically, raw
  asset URLs must include it (see `BASE` in `page.tsx`, `LOGO` in `layout.tsx`).
- Themes are `open-bank-light` and `open-bank-dark` (dark default);
  `ThemeToggle` persists the choice in `localStorage` under `open-bank-theme`,
  and the init script in `layout.tsx` must stay in sync with those names.
- Fonts: Inter via `next/font`; terminal/code uses DaisyUI `mockup-code`.
- Design follows the "AI unslop" rules: no filler badges, monospace only for
  code/commands, real UI screenshots instead of illustrations.
- Footer follows the shared contract: `© {year} {repo-name}` (lowercase repo
  name, dynamic year), a one-line tagline/license descriptor, and a
  right-aligned `<nav aria-label="Footer">` with exactly two links — `GitHub`
  (repo root) and `README` (`<repo>#readme`), both
  `target="_blank" rel="noreferrer"`.
- `#features`, `#security`, `#how-it-works`, and `#install` follow the shared
  template: centered `.section-head`-style blocks, card grids, and closing CTA
  buttons. Keep copy and link targets per-repo.
- Open Bank is a portfolio demonstration — synthetic data, no real money; keep
  that disclaimer visible.

## Validation

```bash
pnpm --filter @open.bank/landing typecheck
pnpm --filter @open.bank/landing lint
pnpm --filter @open.bank/landing test
pnpm --filter @open.bank/landing build   # inspect out/ for /open.bank/ paths
```

Keep test coverage at or above 80% for new and changed code.
