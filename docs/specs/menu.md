# Menu explorer

## Overview

`MenuExplorer` (`src/components/sections/MenuExplorer/MenuExplorer.tsx`) renders all seven verified categories: Breakfasts & Brioche, Brioche & Panini, Roman Pizza, Mains & Salads, Bakery & Desserts, Coffee, Matcha & Bar, and Seasonal Drinks & Bar.

## Acceptance criteria

- Filter pills switch visible categories and expose `aria-pressed`.
- Deep links such as `/[locale]/menu?category=pizza` pre-select the matching category cleanly without triggering React 19 `set-state-in-effect` lint violations.
- Only verified BYN prices are shown; unpriced dishes remain visible with a clear note to confirm current pricing on site.
