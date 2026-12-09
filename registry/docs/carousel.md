---
name: carousel
title: Carousel
type: registry:ui
group: ui
description: "Slides in a row 16px apart, one to three in view, with white drawn arrow buttons and the place in tabular figures. Native scroll snap: a swipe, a trackpad, the arrows and the arrow keys all move it. It never plays on its own. The track's edges fade while there are slides past them."
use_for: "A row of recent work or quotes that would crowd the page side by side. One slide in view on phones."
never:
  - "Autoplay"
  - "Icons that move when the arrows are hovered"
  - "Dots in colors: the place reads in figures"
  - "Hiding the only copy of something important on a later slide"
source: "shadcn's carousel, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Carousel.tsx
examples:
  - "Work | Saved work, three in view"
  - "Quotes | One at a time | center"
---
