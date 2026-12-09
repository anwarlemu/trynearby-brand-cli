---
name: input
title: Input
type: registry:ui
group: ui
description: "A text field as the site's forms draw it: white in a 2px ink outline with an 8px corner, DM Sans, a soft placeholder; cream under the pointer, and an orange slab drops under it while it has focus. Sizes match the button's."
use_for: "Free text in forms and filters: an email, a company, a restaurant name. Label every field (a visible label, or aria-label)."
never:
  - "A placeholder as the only label"
  - "A glowing focus ring: focus drops the orange slab"
  - "A gray field: fields are white in the ink outline"
source: "shadcn's input, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Input.tsx
examples:
  - "Field | With a label | center"
  - "Sizes | Sizes | center"
  - "Invalid | Invalid | center"
---
