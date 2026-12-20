---
name: tabs
title: Tabs
type: registry:ui
group: ui
description: "Tabs for switching between views."
use_for: "Two to six views of the same thing: kinds of work, a restaurant's sections. Arrow keys move between tabs; the panel follows."
never:
  - "Actions: use Button"
  - "More than six views: use a Select or a menu"
  - "Bold or a color on the current tab: the ink fill or the orange line marks it"
  - "A sliding or bouncing indicator"
source: "shadcn's tabs, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Tabs.tsx
examples:
  - "Segmented | Segmented control | center"
  - "Line | Line tabs | center"
---
