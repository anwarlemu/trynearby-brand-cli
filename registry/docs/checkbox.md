---
name: checkbox
title: Checkbox
type: registry:ui
group: ui
description: "A checkbox with a label and an optional hint."
use_for: "Filters a person combines, consent in a form, picking rows. A setting that takes effect at once is a switch."
never:
  - "A color for the checked box"
  - "A checkbox that acts at once without a form or an apply step"
  - "Faded labels for disabled: they go to the faint neutral"
source: "shadcn's checkbox, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Checkbox.tsx
examples:
  - "States | States | center"
  - "Group | A filter group | center"
---
