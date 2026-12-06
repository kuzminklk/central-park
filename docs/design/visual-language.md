# Visual language

## Concept — Daylight Park & Park After Dusk

The visual identity evolves the initial Central Park editorial sketch — warm paper, meadow lime, park forest ink, and bright coral — into two accessible, paired themes:

- **Daylight Park (light theme)** — warm paper (`#F4F1E9`), sunlit cream (`#FFFDF7`), sage foliage (`#E4EBD9`), deep park ink (`#203327`), meadow lime (`#C9ED63`), and terracotta coral (`#C84B22` for WCAG AA text, `#FA6D3D` for decorative stamps).
- **Park After Dusk (dark theme)** — deep park night (`#0F1913`), cabin night (`#15231B`), canopy (`#1B2C22`), warm cream ink (`#F1EDE2`), muted foliage secondary ink (`#AEBFA2`), meadow lime primary actions (`#C9ED63` on `#132119`), and warm coral highlights (`#F0764C`).

## Palette (`src/styles/tokens.css`)

| Role           | Light (`:root`) | Dark (`[data-theme='dark']`) | Usage                              |
| -------------- | --------------- | ---------------------------- | ---------------------------------- |
| Paper canvas   | `#F4F1E9`       | `#0F1913`                    | Page background                    |
| Cream surface  | `#FFFDF7`       | `#15231B`                    | Header bands, cards                |
| Sage surface   | `#E4EBD9`       | `#1B2C22`                    | Menu preview band, callouts        |
| Forest anchor  | `#203327`       | `#0A120D`                    | Gift certificate band, footer      |
| Canopy surface | `#314D3C`       | `#22382B`                    | Hero visual frame, secondary hover |
| Primary ink    | `#1C2E23`       | `#F1EDE2`                    | Headings and body text             |
| Muted ink      | `#4B5F52`       | `#AEBFA2`                    | Supporting copy and metadata       |
| Meadow lime    | `#C9ED63`       | `#C9ED63`                    | Visit band, hours card, primary UI |
| Coral accent   | `#C84B22`       | `#F0764C`                    | Kickers, price callouts, active    |

## Typography (`src/lib/fonts.ts`)

- **Display**: `Playfair Display` (weights `500`, `600`, `700`, normal + italic, Latin + Cyrillic) for hero statements, section titles, and dish names.
- **UI & Body**: `Manrope` (weights `400`, `500`, `600`, `700`, Latin + Cyrillic) with tabular numerals (`tabular-nums`) for hours (`09:00–22:00`), coordinates, and BYN prices.

## Theme Switching

`ThemeScript` (`src/components/theme/ThemeScript.tsx`) sets `data-theme` and `color-scheme` synchronously in `<head>` from `localStorage` (`cp-theme`) or `prefers-color-scheme: dark` before first paint. `ThemeSwitcher` (`src/components/theme/ThemeSwitcher.tsx`) lets visitors switch between Daylight Park and Park After Dusk from the header and global 404 document without cookies.

## Brand Mark & Social Cards

- `src/components/ui/BrandMark.tsx` and `src/app/icon.svg` carry forward the botanical leaf emblem from the initial sketch.
- `scripts/generate-brand-assets.py` renders typography-only Open Graph cards (`public/og/og-{ru,be,en}.jpg`) in the same park-ink and warm-paper split.
