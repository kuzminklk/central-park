# AGENTS.md

## Goal

Кафе «Централ Парк» (`Central Park`) is the website of a café, independent travel center, and community venue in Volkovysk City Park, Belarus (`ул. Панковой, 24`). The site presents the café’s breakfasts and house brioche bakery, Roman pizzas, main dishes, specialty coffee and seasonal drinks, author one-day and international travel routes, town events calendar, photo gallery, and direct phone/map booking. It is statically prerendered: no backend, no database, no analytics, no cookies, and no stored personal data.

The design system uses a **Park Editorial** visual language in two themes — **Daylight Park** (light) and **Park After Dusk** (dark) — with `Playfair Display` display headings, `Manrope` sans UI/body text, and real photography curated from `@central.park.volkovysk`.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- `next-intl` 4 for locale routing, metadata, and message catalogues. Locales are `ru` (default), `be`, and `en` with `localePrefix: 'always'` and `localeCookie: false`.
- Hand-written CSS Modules and CSS custom properties (`src/styles/tokens.css`, `src/styles/base.css`). No Tailwind CSS, no UI kits, no animation libraries.
- `Playfair Display` and `Manrope` loaded through `next/font/google` at build time with Latin + Cyrillic subsets.
- `next/image` over curated local photography in `public/images/`; `sharp` and Python Pillow are available for icon/OG card generation.
- Vitest for content integrity, formatting, SEO, and theme resolution tests.
- Deployment: Vercel, static prerender per locale.

## Commands

```bash
pnpm dev              # local development (/ redirects to /ru)
pnpm build            # production build for all locales
pnpm start            # serve production build
pnpm typecheck        # tsc --noEmit
pnpm lint             # eslint .
pnpm check:i18n       # verify ru/be/en message parity & non-empty keys
pnpm test             # vitest run
pnpm check            # typecheck + lint + check:i18n + test
pnpm format           # prettier --write .
pnpm format:check     # prettier --check .
```

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian, and English. Code, comments, commits, `README.md`, `AGENTS.md`, and `docs/` are English. Russian (`messages/ru/` and `ru` seeds in `src/content/`) is the primary source; every key must have natural, idiomatic `be` and `en` counterparts. Never ship a partially translated locale.

**Message catalogues are split per namespace.** Each JSON file in `messages/<locale>/` holds one top-level namespace (e.g. `messages/ru/menu.json` -> `{ "menu": { ... } }`). `src/lib/messages.ts` merges them and rejects duplicate namespaces.

**Facts are not invented.** Publish only facts traceable to `src/content/` and `docs/content/sources.md`: address (`г. Волковыск, ул. Панковой, 24 (Городской парк)`), coordinates (`53.163802, 24.460322`), café phone (`+375 33 917-44-49`), travel center phone (`+375 33 654-44-40`), opening hours (`09:00–22:00` daily; Fri–Sat & summer until `23:00`), opened late November 2024, and verified dishes, prices, trips, events, and merch. Never invent UNP numbers, email addresses, unverified prices, or reviews.

**Photography policy.** Use only visually inspected, locally committed derivatives under `public/images/` documented in `docs/content/image-credits.md`. Never hotlink Instagram CDN URLs (`cdninstagram.com`, `fbcdn.net`) or stock placeholder URLs; `tests/content.test.ts` enforces this.

**Design & themes.** Reference all colours, fonts, spacing, radii, and shadows from `src/styles/tokens.css` (`:root` and `[data-theme='dark']`). Never hardcode colours that break either Daylight Park or Park After Dusk. `ThemeScript` sets `data-theme` in `<head>` before paint; `ThemeSwitcher` uses `useSyncExternalStore` without `setState` inside `useEffect`.

**Server/client split.** Keep pages and sections as Server Components by default. Use `'use client'` only for interactive islands (`LocaleSwitcher`, `MobileNav`, `ThemeSwitcher`, `MenuExplorer`, `GalleryGrid`, `SectionReveal`).

**404 and unknown routes.** Keep `experimental.globalNotFound: true` in `next.config.ts`, `export const dynamicParams = false` in `src/app/[locale]/layout.tsx`, and `src/app/global-not-found.tsx`. Never add a `[...rest]` catch-all page.

**Accessibility.** Semantic landmarks, one `<h1>` per page, ordered headings, skip link (`#main`), keyboard-operable filters/drawers/lightbox (`Escape`, arrow keys, focus restoration), `alt` text on meaningful images, `aria-hidden="true"` on decorative icons, and `prefers-reduced-motion` support. Target WCAG 2.2 AA.

**Git.** Small, descriptive English commits, one change per commit, ending with trailers:
`Agent: Antigravity`
`Model: Gemini 4 Neon (High)`
(Earlier Antigravity orchestrator commits carry `Model: Gemini 4 Neon (High, Orchestrator)`; historical initial sketch commits carry `Agent: Codex` / `Model: ChatGPT 5.6 Terra`.)
Never put agent or model names into website copy, message catalogues, or application code.

## Documentation map

- `docs/specs` — feature behaviour and acceptance criteria.
- `docs/decisions` — architecture decision records.
- `docs/design` — visual language, light/dark palettes, typography.
- `docs/content` — verified content sources, image provenance, open client questions.
- `docs/ops` — Vercel project configuration and deployment runbook.
