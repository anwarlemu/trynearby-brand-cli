---
name: input-group
title: Input Group
type: registry:ui
group: ui
description: "A field with an icon, a prefix, a unit or a small button inside its 2px ink outline, drawn and sized as the input is. Focused, the whole group takes the orange slab."
use_for: "Fields that read better with their context attached: a search icon, a link's fixed start, a currency and its period, an invite button beside an email."
never:
  - "A field that needs no context: use Input"
  - "Icons that do nothing at the end of a field"
  - "More than one button inside a field"
source: "shadcn's input group, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/InputGroup.tsx
examples:
  - "Addons | Icons, text and buttons | center"
  - "Sizes | Sizes | center"
---
