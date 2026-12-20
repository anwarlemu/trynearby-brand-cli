---
name: flip-counter
title: Flip counter
type: registry:ui
group: visuals
description: "A number that flips digit by digit when it changes."
use_for: "A live count that grows (creator visits, votes so far), once per page, beside its label."
never:
  - "Every stat on tiles: the others are plain figures"
  - "Flipping without a change, or on a loop"
  - "Decimals or currency on the tiles"
source: "The hero's live counter (components/Counter.tsx; styles: .tile 36 by 48, peach, 2px ink, the small drawn corner, a 2px shadow, a line-strong hairline at the middle; .flap-fall 220ms and .flap-land 380ms with an overshoot to -8deg)."
files:
  - react/components/visuals/FlipCounter.tsx
examples:
  - "Live | Live counter | center"
---
