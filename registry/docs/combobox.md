---
name: combobox
title: Combobox
type: registry:ui
group: ui
description: "A trigger drawn as the field that opens a list to pick one option from, with a filter over it, in a white panel with the ink outline and shadow: the menus' rows, the skeleton fill on the row the arrows or the pointer are on, the pick checked at the end. The list scrolls with fading edges."
use_for: "One choice from a list long enough to filter: a cuisine, a creator, a restaurant. With the filter off it is a plain listbox for a handful of options."
never:
  - "Many picks at once: it holds one value"
  - "Writing your own arrow, Escape or outside-press handling"
  - "A soft or blurred shadow: shadows are hard ink offsets"
source: "shadcn's combobox, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Combobox.tsx
examples:
  - "Category | With a filter | center"
  - "Format | A plain listbox | center"
---

The value is `value` with `onValueChange` (React) or the `value` property with `change` (web component). `pinned`
options stay above a hairline and are never filtered ("All formats").
