---
name: resizable
title: Resizable
type: registry:ui
group: ui
description: "Two panes and the line between them. The line is the handle: it turns ink under the pointer, while dragged and when focused, and can carry a small grip. Arrow keys move it too. A pane that overflows scrolls with fading edges."
use_for: "A list beside the thing that is open (restaurants and a visit), or results over notes, where people want to choose how much room each gets."
never:
  - "A thick or colored divider: the line is the handle"
  - "Panes that can close to nothing: set a minimum"
  - "Easing on the drag: the split follows the hand"
source: "shadcn's resizable, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Resizable.tsx
examples:
  - "Panes | Side by side, with a grip | center"
  - "Vertical | One over the other | center"
---
