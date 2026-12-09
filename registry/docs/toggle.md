---
name: toggle
title: Toggle
type: registry:ui
group: ui
description: "A button that stays pressed: bare or drawn in a white outline at rest, peach while it is on. Sizes match the button's."
use_for: "One option that is on or off in a row of filters or tools: product only, saved only, show comments."
never:
  - "A setting saved at once: use Switch"
  - "A pick of one from several: use Toggle Group or Tabs"
  - "A color for the pressed state"
source: "shadcn's toggle, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Toggle.tsx
examples:
  - "Toolbar | Filters | center"
  - "Sizes | Sizes | center"
---
