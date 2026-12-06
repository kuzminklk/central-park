# Site structure

## Overview

Central Park presents its café, travel center, and city events across six localized routes under `/[locale]/` (`ru`, `be`, `en`), plus a root redirect (`/ -> /ru`), XML sitemap, robots rules, web manifest, and trilingual `global-not-found`.

## Routes

- `/[locale]` — Home: Hero, Three Pillars, Menu Preview, Travel & Events Spotlight (including Universal Gift Certificate), Spaces & Moments strip, Visit Band.
- `/[locale]/menu` — Filterable menu explorer across seven categories.
- `/[locale]/travel-events` — One-day Volkovysk departures, international/multi-day tours callout, recurring city events, and Gift Certificate band.
- `/[locale]/gallery` — Curated Instagram photography grid with topic filter and lightbox.
- `/[locale]/about` — Story since late 2024, founders Evgeny & Maria, and four spaces/facets.
- `/[locale]/contacts` — Café booking (`+375 33 917-44-49`), Travel Center (`+375 33 654-44-40`), hours, City Park address (`ул. Панковой, 24`), coordinates, and Yandex/Google/OSM links.

## Acceptance criteria

- All 18 localized HTML routes prerender statically (`generateStaticParams`).
- Unknown routes return HTTP 404 via `src/app/global-not-found.tsx`.
- Footer links include localized Digital Belarus (`https://digital-belarus.vercel.app/<locale>`), Daniil Kuzmin (`https://kuzminklk.vercel.app/about`), and GitHub source (`https://github.com/kuzminklk/central-park`).
