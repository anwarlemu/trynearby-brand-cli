---
name: label
title: Label
type: registry:ui
group: ui
description: "A field's label: DM Sans 600 in ink over the control it names. A soft hint can follow it."
use_for: "Naming a field or a control when Field's layout does not fit: a label beside a switch, over a slider, over a group of radios."
never:
  - "A placeholder in place of a label"
  - "Bold, color or a color accent on a label"
  - "Sentence case or long text in a label: say it in two or three words, and put the rest in a hint under the field"
source: "shadcn's label, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Label.tsx
examples:
  - "Fields | Over fields | center"
---
