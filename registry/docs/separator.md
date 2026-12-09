---
name: separator
title: Separator
type: registry:ui
group: ui
description: "The hairline: 1px in ink at 12%, across or down; dashed where the site divides a card."
use_for: "Splitting a card's head from its body, or links in a row. Decorative by default; mark it semantic when it splits content a visit reader should hear as split."
never:
  - "A soft or blurred shadow: shadows are hard ink offsets"
  - "A rule where spacing already separates"
  - "A colored or glowing line: lines are ink"
source: "shadcn's separator, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Separator.tsx
examples:
  - "Profile | Across and down | center"
---
