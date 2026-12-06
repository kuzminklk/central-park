# Light and dark theme

## Overview

The site supports two themes — **Daylight Park** (light) and **Park After Dusk** (dark) — implemented via CSS custom properties on `:root` and `[data-theme='dark']` in `src/styles/tokens.css`.

## Behaviour

- `ThemeScript` executes synchronously inside `<head>` before paint, reading `localStorage` (`cp-theme`) or falling back to `prefers-color-scheme: dark`.
- `ThemeSwitcher` uses `useSyncExternalStore` to subscribe to theme changes and cross-tab `storage` events without calling `setState` inside `useEffect`.

## Acceptance criteria

- Zero theme flash on initial load regardless of stored choice or OS preference.
- Every text/surface/button pair meets WCAG 2.2 AA contrast in both themes.
