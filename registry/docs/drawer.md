---
name: drawer
title: Drawer
type: registry:ui
group: ui
description: "A panel that slides in from an edge over a dimmed page: white, its inner edge in a 2px ink line, from the bottom with the drawn corner on its top edge and a grab handle, or from the left or right at full height. The body's edges fade while there is more to scroll."
use_for: "A choice or a short list on a phone (a cuisine, a sort, the pages), where a dropdown would be cramped. The scrim, Escape and the close button close it."
never:
  - "A long form: use a page"
  - "A soft or blurred shadow: shadows are hard ink offsets"
  - "Corners on the edge it slides from"
source: "shadcn's drawer, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Drawer.tsx
examples:
  - "Format | From the bottom | center"
  - "Navigation | From the left | center"
---
