# 0007. Light and dark theme

## Context

The site needs both a sunlit daytime look matching the warm paper & meadow lime palette and an evening dark theme without first-paint flicker or cookie banners.

## Decision

Implement Daylight Park (`:root`) and Park After Dusk (`[data-theme='dark']`), persisted in `localStorage` (`cp-theme`) by a synchronous `<head>` `ThemeScript` and toggled via a `useSyncExternalStore`-backed `ThemeSwitcher`.

## Consequences

Zero FOUC on load, instant client switching without React 19 `set-state-in-effect` warnings, and zero cookie usage.
