---
name: progress
title: Progress
type: registry:ui
group: ui
description: "How far a task has got: an orange bar on a peach track in a 2px ink outline with round ends, sliding to each new value. Without a value, a short bar sweeps across at a steady pace."
use_for: "An import, an upload or a scan that can be counted, with the number in text beside it; a long build with no known end."
never:
  - "Percentages with no label or number beside the bar"
  - "A striped, glowing or colored bar"
  - "Work that ends in under a second: show nothing"
source: "shadcn's progress, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Progress.tsx
examples:
  - "Import | Counted and open-ended | center"
---
