---
name: button-group
title: Button group
type: registry:ui
group: ui
description: "Buttons that belong together, joined into one drawn block: the outline and shadow around the whole, the drawn corner on the outer corners only and the ink outline as the seam between them."
use_for: "Paging, a pair of views, share with its options, an email field with its Invite button."
never:
  - "Unrelated actions in one group"
  - "Two primary buttons in one group"
  - "A border around the whole group"
source: "shadcn's button group, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/ButtonGroup.tsx
examples:
  - "Toolbar | Toolbar | center"
  - "Field | A field and a stack | center"
---
