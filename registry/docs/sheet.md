---
name: sheet
title: Sheet
type: registry:ui
group: ui
description: "A modal panel at an edge of the visit: white with a 2px ink line on its inner edge, a Parkinsans title, the body scrolling on its own and buttons at the foot. It slides in on the drawer curve; Escape closes it at once. The body's edges fade while there is more to scroll."
use_for: "Details, filters or settings beside what someone is doing: a list's filters, a creator's details. Right is the default; left, top and bottom when the layout asks for it."
never:
  - "A short question or a confirmation: use Dialog or Alert Dialog"
  - "A soft or blurred shadow: shadows are hard ink offsets"
  - "Two sheets open at once"
source: "shadcn's sheet, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Sheet.tsx
examples:
  - "Filters | Filters at the right edge"
  - "Sides | The four sides"
---
