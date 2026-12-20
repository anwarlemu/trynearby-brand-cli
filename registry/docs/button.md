---
name: button
title: Button
type: registry:ui
group: ui
description: "Buttons in five styles (primary, accent, lavender, secondary, ghost) and four sizes."
use_for: "Any action: start growing, join free, refer a restaurant, send a message. One dark button per view or asset; the rest white, lavender or ghost. 48px tall, as the site sets it (40px in the bar)."
never:
  - "Two primary buttons in one view"
  - "A color as a button fill"
  - "An orange button for the main action: the main action is the dark one"
  - "A press that scales the button: the site's buttons hold still"
  - "An icon that moves on hover, or a size change on hover"
source: "shadcn's button, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Button.tsx
examples:
  - "Variants | Variants | center"
  - "Sizes | Sizes | center"
  - "States | States and links | center"
---
