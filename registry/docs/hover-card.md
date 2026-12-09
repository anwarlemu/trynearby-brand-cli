---
name: hover-card
title: Hover Card
type: registry:ui
group: ui
description: "More about a link while the pointer rests on it: a white card with the ink outline, the drawn corner and an ink shadow. The pointer can cross into it; on touch the link just works."
use_for: "A preview of a creator, a person or a restaurant named in text, with a few numbers. The link must lead to the same thing on its own."
never:
  - "The only way to reach what it shows: the link must work on its own"
  - "Actions someone has to take: use Popover or Dropdown Menu"
  - "A soft or blurred shadow: shadows are hard ink offsets"
source: "shadcn's hover card, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/HoverCard.tsx
examples:
  - "Client | A creator in a sentence | center"
---
