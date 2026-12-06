# Accessibility

## Overview

All pages and interactive controls target WCAG 2.2 Level AA.

## Acceptance criteria

- Skip link (`#main`), semantic `<header>`, `<nav>`, `<main>`, and `<footer>` landmarks on every route.
- Exactly one `<h1>` per page with ordered heading levels.
- Keyboard-operable `MobileNav`, `MenuExplorer` filter buttons, `GalleryGrid` lightbox (`Escape`, `ArrowLeft`, `ArrowRight`, focus restoration), and `ThemeSwitcher`.
- Descriptive `alt` attributes on all content photography; `aria-hidden="true"` on decorative icons and stamps.
- Reduced-motion support (`@media (prefers-reduced-motion: reduce)`).
