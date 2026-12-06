# 0005. Root global-not-found document

## Context

The root layout resides inside `src/app/[locale]/layout.tsx`, leaving unmatched non-locale paths without a root shell.

## Decision

Enable `experimental.globalNotFound: true` in `next.config.ts`, `export const dynamicParams = false` in `src/app/[locale]/layout.tsx`, and render unmatched routes via `src/app/global-not-found.tsx` instead of a `[...rest]` catch-all.

## Consequences

Unmatched URLs return proper HTTP 404 status codes with a themed, trilingual navigation recovery screen.
