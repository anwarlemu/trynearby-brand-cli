---
name: toggle-group
title: Toggle Group
type: registry:ui
group: ui
description: "Buttons that stay pressed, side by side on one drawn track. Each pressed one takes the peach fill. On a narrow visit the track scrolls with fading edges."
use_for: "Options that are on or off together in a filter row: which cuisines to show, a grid size. `multiple` for several at once."
never:
  - "Views of one thing: use Tabs"
  - "Actions: use Button"
  - "A soft or blurred shadow: shadows are hard ink offsets"
source: "shadcn's toggle group, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/ToggleGroup.tsx
examples:
  - "Disciplines | Several or one | center"
---
