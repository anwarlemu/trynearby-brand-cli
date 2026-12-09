---
name: dropdown-menu
title: Dropdown menu
type: registry:ui
group: ui
description: "A button that opens a short list of actions or choices: a white panel in a 2px ink outline with the drawn corner and an ink shadow, rows with an 8px corner that take the skeleton fill under the pointer. Arrows, Home, End, Escape and Tab are handled."
use_for: "A restaurant's actions, a sort order, account actions: a handful of choices that don't need to stay on visit. Radio rows for one choice from a few."
never:
  - "Writing your own outside-click or arrow handling"
  - "A soft or blurred shadow: shadows are hard ink offsets"
  - "A color for a row or its marker"
  - "Two or three views of one thing (use tabs)"
source: "shadcn's dropdown menu, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/DropdownMenu.tsx
  - react/components/ui/MenuItem.tsx
  - react/components/ui/MenuLabel.tsx
  - react/components/ui/MenuSeparator.tsx
examples:
  - "Actions | A work's actions | center"
  - "Sort | Radio rows | center"
---

`MenuItem`, `MenuLabel` and `MenuSeparator` are the rows of every menu here (the context menu uses them too); they are
also exported under shadcn's names (`DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`).
