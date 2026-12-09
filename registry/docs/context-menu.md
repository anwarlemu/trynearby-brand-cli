---
name: context-menu
title: Context menu
type: registry:ui
group: ui
description: "The dropdown menu's rows in a white panel with the ink outline and shadow, opened where the pointer right-clicks, or under the focused row with Shift+F10 or the menu key. Arrows, Home, End and Escape are handled; focus returns to what was clicked."
use_for: "Shortcuts for a row in a dense list (open, copy a link, move, remove), alongside a visible way to do the same."
never:
  - "The only way to an action: right-clicks are hidden; keep a dropdown menu or a button in the row"
  - "Destructive actions that don't confirm: confirm with an alert dialog"
  - "A soft or blurred shadow: shadows are hard ink offsets"
source: "shadcn's context menu, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/ContextMenu.tsx
examples:
  - "Project | A restaurant's visits"
---

Put `data-context="<id>"` on each row; `onOpen` (React) or the `open` event (web component) gets the id of the row
that was clicked, so one menu serves the list. `PopoverPanel` is the floating panel every overlay here draws (the
context menu, the combobox, the date picker): portalled, placed beside its anchor or the pointer, flipped to the side
with room.
