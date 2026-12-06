# @open.bank/landing

Landing page for [Open Bank](https://github.com/hieudoanm/open.bank) — "Instant
transfers, no waiting". Next.js 16 static export + Tailwind CSS v4 + DaisyUI,
deployed to GitHub Pages at <https://hieudoanm.github.io/open.bank/>
(`basePath: /open.bank` in production).

## Commands

```bash
pnpm install
pnpm dev        # next dev on :3000 (no basePath in dev)
pnpm build      # static export → out/
pnpm typecheck && pnpm lint && pnpm test
```

## Structure

- `src/app/layout.tsx` — metadata, Inter font, theme init script, Navbar/Footer
- `src/app/page.tsx` — hero, features, security, how-it-works, install
- `src/app/globals.css` — Tailwind + custom DaisyUI `open-bank`/`open-bank-dark`
  themes
- `src/components/molecules/` — shared
  Navbar/Hero/Features/CTA/Footer/SectionHead/ThemeToggle (byte-identical across
  `hieudoanm/*/packages/landing` repos — do not fork)
- `public/` — favicon, logo, og.png, screenshots, robots/sitemap/humans/llms.txt

## Conventions

- Static export only (`output: "export"`); no server features or API routes.
- Themes are `open-bank` (light, default) and `open-bank-dark` via `data-theme`
  on `<html>`; `ThemeToggle` persists to `localStorage` under `open-bank-theme`.
- Inter via `next/font`; screenshots are plain `<img>` (`images.unoptimized`).
