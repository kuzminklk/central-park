# 0003. Split message namespaces

## Context

Monolithic translation files grow hard to review across three languages (`ru`, `be`, `en`).

## Decision

Split each locale under `messages/<locale>/` into one JSON file per namespace (`a11y`, `about`, `common`, `contacts`, `footer`, `gallery`, `home`, `menu`, `nav`, `seo`, `travelEvents`), merged by `src/lib/messages.ts` and validated by `scripts/check-i18n.mjs`.

## Consequences

Independent features stay isolated and missing or empty keys fail `pnpm check:i18n` immediately.
