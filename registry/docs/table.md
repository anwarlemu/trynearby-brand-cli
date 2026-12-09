---
name: table
title: Table
type: registry:ui
group: ui
description: "Rows of one kind of thing: heads in Parkinsans, cells in DM Sans, hairlines between rows and the skeleton fill under the pointer. Framed, it sits in a drawn white box. It scrolls sideways with fading edges inside the frame."
use_for: "Restaurants, creators, hours with a few columns to compare. Numbers right-aligned in tabular figures; a total in the footer; a caption under it."
never:
  - "A table for one record: use Item or a card"
  - "Zebra stripes, colored rows or shadows: the hairline separates"
  - "A scroll box a keyboard can't reach: give a framed table a label"
  - "Heads in capitals: heads are Parkinsans in sentence case"
source: "shadcn's table, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Table.tsx
examples:
  - "Projects | Boards with a total"
  - "Clients | Framed with actions"
---
