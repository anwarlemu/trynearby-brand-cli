---
name: alert-dialog
title: Alert dialog
type: registry:ui
group: ui
description: "A question that needs an answer before anything else: a white panel in a 2px ink outline with the drawn corner and a 6px ink shadow over a dimmed page, a Parkinsans title, one line saying what happens, Cancel and the action (red for what removes something)."
use_for: "Confirming what can't be undone: archiving a restaurant, removing a teammate, ending a plan. Say exactly what goes away."
never:
  - "Confirming what can be undone: do it and offer undo"
  - "A scrim that closes it: only a choice does"
  - "A vague action label (\"OK\", \"Yes\"): name the action (\"Archive restaurant\")"
  - "A soft or blurred shadow: shadows are hard ink offsets"
source: "shadcn's alert dialog, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/AlertDialog.tsx
examples:
  - "Delete | Archive a restaurant | center"
---
