---
name: empty
title: Empty
type: registry:ui
group: ui
description: "What shows where a list has nothing in it yet: a dashed outline with the drawn corner, a Lucide icon on a peach tile, a Parkinsans title, one soft line and the actions that fill it."
use_for: "A new restaurant, a search with no results, a list before the first item."
never:
  - "Big drawings inside it: a small one in the panel's art space at most"
  - "An empty state with no way forward"
  - "A color for the icon"
source: "shadcn's empty, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Empty.tsx
examples:
  - "Project | An empty restaurant | center"
  - "Search | No results | center"
---
