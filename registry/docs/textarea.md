---
name: textarea
title: Textarea
type: registry:ui
group: ui
description: "Several lines of text, drawn as the input is: white in a 2px ink outline with an 8px corner, cream under the pointer, an orange slab while focused. It grows by hand downward."
use_for: "Text longer than a line: a restaurant brief, a note on a visit, feedback. Label it, and say under it what the text is for."
never:
  - "A one-line answer: use Input"
  - "A red hairline before anything is wrong"
  - "Under 16px on phones (it switches to 16px there)"
source: "shadcn's textarea, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Textarea.tsx
examples:
  - "Brief | With a label | center"
  - "Invalid | Invalid | center"
---
