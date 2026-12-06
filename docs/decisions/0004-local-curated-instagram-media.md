# 0004. Curated local Instagram photography

## Context

Instagram CDN links expire quickly, and the initial sketch relied on generic Unsplash URLs.

## Decision

Inspect candidate photography from `@central.park.volkovysk`, select clean non-flyer photographs, resize and optimize them into `public/images/*.jpg`, and forbid external CDN or stock URLs in `tests/content.test.ts`.

## Consequences

Every image is served locally via `next/image` (AVIF/WebP) with verified dimensions, zero broken URLs, and documented Instagram provenance.
