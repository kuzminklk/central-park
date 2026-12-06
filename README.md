## About

### Description

«Централ Парк» (`Central Park`) — the website of a café, independent travel center, and community venue in Volkovysk City Park, Belarus (`ул. Панковой, 24`). Built around the café’s three pillars — **Food, Travel, and City Events** — the site presents house-baked brioche breakfasts, sandwiches and pressed panini, Roman pizzas, beef dishes, weekend pies, specialty espresso and matcha, Balance Gym protein drinks, seasonal mulled wine and punches, one-day cultural trips departing from Volkovysk, ceramics and poetry gatherings, and artisan merch across the Park Cabin and the Ben summer street-food truck.

The site is statically prerendered in three languages — Russian (`ru`, default), Belarusian (`be`), and English (`en`) — with a **Park Editorial** design system featuring both a **Daylight Park** light theme and a **Park After Dusk** dark theme, real photography curated from `@central.park.volkovysk`, a filterable menu explorer, and an accessible photo lightbox.

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Stack: Next.js 16 (App Router), React 19, TypeScript (strict), next-intl 4  
Styling: CSS Modules, CSS custom properties (`data-theme="light|dark"`), no UI kit, no Tailwind  
Typography: Playfair Display, Manrope (Latin & Cyrillic subsets, self-hosted by `next/font`)  
Media: `next/image`, AVIF/WebP, curated photography from the café's public Instagram  
Testing: Vitest, custom i18n parity check (`scripts/check-i18n.mjs`)  
Deployment: Vercel, static prerender per locale  
Version Control: Git, GitHub

### Live

- Russian — https://central-park-volkovysk.vercel.app/ru
- Belarusian — https://central-park-volkovysk.vercel.app/be
- English — https://central-park-volkovysk.vercel.app/en

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — feature specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — visual language, light/dark palettes, typography
- [docs/content](docs/content) — verified content provenance and image credits
- [docs/ops](docs/ops) — Vercel deployment runbook

### Agent and model

- Current development:
  - Agent: `Antigravity`
  - Model: `Gemini 4 Neon (High)`
- Initial static sketch commits:
  - Agent: `Codex`
  - Model: `ChatGPT 5.6 Terra`

Every commit in this repository records its corresponding `Agent:` and `Model:` git trailers; agent and model attribution is kept strictly out of the website copy, message catalogues, and application code.

## State

### Path

1. Initial single-page static sketch (`HTML`, `CSS`, `JavaScript`) authored with `Codex` (`ChatGPT 5.6 Terra`)
2. Captured verified café, travel center, and event facts plus 120 newest posts from `@central.park.volkovysk` (via Composio MCP) and OpenStreetMap (`way/1363535127`); visually inspected and optimized 28 clean JPEG photographs into `public/images/`
3. Replaced the static sketch with a Next.js 16 + `next-intl` 4 + strict TypeScript workspace configured for pnpm 11 builds on Vercel
4. Built the trilingual content model (`ru`, `be`, `en`), 11 split message namespaces per locale, `CafeOrCoffeeShop` JSON-LD, `sitemap.xml`, `robots.txt`, web manifest, SVG/ICO/PNG icons, and per-locale Open Graph cards
5. Implemented the Park Editorial design system with Daylight Park (light) and Park After Dusk (dark) themes, sticky header, mobile drawer, `ThemeSwitcher`, and deep park-ink footer with Digital Belarus studio credits
6. Built all six localized routes (`Home`, `Menu`, `Travel & Events`, `Gallery` with keyboard lightbox, `About`, `Contacts`) plus the trilingual `global-not-found` page
7. Documented specifications, architecture decisions, content sources, image credits, and deployment runbook
8. Published rewritten history and Next.js build to GitHub and deployed to Vercel

### To-dos

- Confirm full menu and remaining dish prices with the café owners
- Confirm direct Telegram/Viber deep links for the travel desk and events registration
- Add automated visual regression checks (Playwright) for light/dark themes and the gallery lightbox

## Usage

### Clone

```bash
git clone https://github.com/kuzminklk/central-park
cd central-park
```

### Run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000); `/` redirects to `/ru`.

### Build

```bash
pnpm build
pnpm start
```

### Verify

```bash
pnpm check          # typecheck + lint + i18n parity + vitest
pnpm format:check   # prettier
```

### Deploy

Deployed on Vercel from this repository; see [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md).

## Licence

Code is MIT (see [LICENSE](LICENSE)). The café's photography, copy, and «Central Park» (Волковыск) brand remain the café's property and are not covered by the MIT licence.
