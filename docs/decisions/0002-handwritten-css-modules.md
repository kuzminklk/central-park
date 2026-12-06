# 0002. Hand-written CSS Modules and design tokens

## Context

The Park Editorial aesthetic relies on custom editorial proportions, asymmetric grids, and paired light/dark palettes shared across sibling projects.

## Decision

Use hand-written CSS Modules alongside `src/styles/tokens.css` and `src/styles/base.css` with zero utility CSS frameworks or third-party component kits.

## Consequences

Tiny CSS payloads, zero class conflicts, and full control over Daylight Park and Park After Dusk theme tokens.
