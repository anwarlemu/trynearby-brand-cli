---
name: direction
title: Direction
type: registry:ui
group: ui
description: "Sets the reading direction for what is inside it, so logical spacing and the components follow right-to-left text. Code stays left to right."
use_for: "An interface in Arabic or Hebrew, or one block of right-to-left text inside a left-to-right page."
never:
  - "Mirroring the logo"
  - "Flipping code, IDs or numbers"
source: "shadcn's direction, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Direction.tsx
examples:
  - "Rtl | Left to right and right to left | center"
---
