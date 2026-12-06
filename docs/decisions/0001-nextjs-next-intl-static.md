# 0001. Static trilingual Next.js and next-intl architecture

## Context

Central Park Café began as a single-page Russian static HTML/CSS/JS sketch and needed to grow into a maintainable trilingual (`ru`, `be`, `en`) site consistent with sibling Digital Belarus projects.

## Decision

Adopt Next.js 16 (App Router) with `next-intl` 4, `localePrefix: 'always'`, `localeCookie: false`, and `generateStaticParams` so all 18 localized routes prerender statically on Vercel with zero database or cookie overhead.

## Consequences

Fast static edge delivery, clean `hreflang` SEO across all three languages, and zero runtime backend maintenance.
