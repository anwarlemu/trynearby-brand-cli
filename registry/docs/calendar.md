---
name: calendar
title: Calendar
type: registry:ui
group: ui
description: "A month to pick a day from: 40px day cells, the picked day in ink with a cream figure, today ringed in ink, the months either side faint. Arrows, Home, End and Page Up and Down move; Enter picks."
use_for: "Picking a kickoff, a launch day or a review on a page with room for the month. In a field, use the date picker."
never:
  - "A color for the picked day or today"
  - "Animating the change of month: it is pressed many times in a row"
  - "A calendar where a typed date would do (a birthday)"
source: "shadcn's calendar, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Calendar.tsx
examples:
  - "Single | A launch day | center"
  - "Window | Bounds, Monday start and blocked days | center"
---
