---
name: select
title: Select
type: registry:ui
group: ui
description: "One choice from a short list, drawn as the field is: white in a 2px ink outline, a chevron, the orange slab while open. The list opens in a white panel with the ink outline and shadow, the chosen row checked. A long list scrolls with fading edges."
use_for: "Picking one of a few known values in a form or a filter: a cuisine, an order, a stage. Label it as any field."
never:
  - "A list that needs a filter: use Combobox"
  - "Options that do something at once: use Dropdown Menu"
  - "A glowing focus ring: focus drops the orange slab"
source: "shadcn's select, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Select.tsx
examples:
  - "Filters | Two filters"
---
