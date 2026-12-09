---
name: tooltip
title: Tooltip
type: registry:ui
group: ui
description: "A control's name, for icon buttons: an ink fill with cream caption text and the small corner. It waits 300ms under the pointer, shows at once on keyboard focus, and the next one in a row shows at once."
use_for: "Naming icon buttons in a row of tools: share, copy link, download. The button still carries its aria-label."
never:
  - "Anything someone needs to read or act on: put it on the page"
  - "A tooltip on a button that already shows its label"
  - "Showing on touch: a tap presses the button"
source: "shadcn's tooltip, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Tooltip.tsx
examples:
  - "Tools | Icon buttons in a row | center"
---
