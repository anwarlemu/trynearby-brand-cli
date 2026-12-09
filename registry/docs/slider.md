---
name: slider
title: Slider
type: registry:ui
group: ui
description: "A value on a range: a track in a 2px ink outline, orange up to the value, and a white thumb in an ink ring. It follows the hand without easing."
use_for: "A rough value where the range matters more than the digit: how long a restaurant ran, a share, hours per week. Show the value beside it."
never:
  - "Exact values a person would rather type: use Input"
  - "A round, glowing or growing thumb"
  - "Animating the thumb: it follows the hand"
source: "shadcn's slider, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Slider.tsx
examples:
  - "Filter | As a filter | center"
  - "States | States | center"
---
