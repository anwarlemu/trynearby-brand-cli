---
name: item
title: Item
type: registry:ui
group: ui
description: "A row: media, a Parkinsans title with a soft line under it, and actions at the end. Bare, or in a drawn white card. ItemGroup puts a hairline between rows."
use_for: "A restaurant, a creator, a setting or a notification as one row; a list of them in a card. With href the whole row is a link."
never:
  - "Buttons inside a row that is a link"
  - "A chevron or arrow that moves on hover"
  - "A row of rows for many columns: use Table"
  - "A soft or blurred shadow: shadows are hard ink offsets"
source: "shadcn's item, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Item.tsx
  - react/components/ui/ItemGroup.tsx
examples:
  - "Variants | Variants | center"
  - "Projects | Rows in a card | center"
---
