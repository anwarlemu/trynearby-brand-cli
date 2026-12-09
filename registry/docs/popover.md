---
name: popover
title: Popover
type: registry:ui
group: ui
description: "A panel for any content, opened from a button: white in a 2px ink outline with the drawn corner and an ink shadow. It grows from its trigger and flips to the side with room."
use_for: "A short form or a few settings beside the button that opens them: share a restaurant, a filter with two fields. Focus moves into it; Escape closes it and returns focus."
never:
  - "A list of actions: use Dropdown Menu"
  - "Content someone must read to go on: put it on the page"
  - "A soft or blurred shadow: shadows are hard ink offsets"
source: "shadcn's popover, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Popover.tsx
  - react/components/ui/PopoverPanel.tsx
  - react/hooks/usePopover.ts
examples:
  - "Project | Share a restaurant | center"
---
