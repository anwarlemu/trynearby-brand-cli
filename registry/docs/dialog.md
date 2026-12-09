---
name: dialog
title: Dialog
type: registry:ui
group: ui
description: "A modal window: a white panel in a 2px ink outline with the wide drawn corner and a 6px ink shadow over a dimmed page, a Parkinsans title, a line under it, a close button, a short form, and buttons at the foot."
use_for: "A short task that needs the whole attention for a moment: naming a new restaurant, a plan, a setting with a few fields. Escape, the close button and the scrim close it."
never:
  - "A long flow or a whole page in a window"
  - "Two primary buttons in the foot"
  - "A soft or blurred shadow: shadows are hard ink offsets"
  - "Opening one with the page"
source: "shadcn's dialog, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Dialog.tsx
examples:
  - "NewProject | A short form | center"
  - "Partnership | Buttons at the foot | center"
---
