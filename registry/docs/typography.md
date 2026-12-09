---
name: typography
title: Typography
type: registry:ui
group: ui
description: "The brand's type scale as one part: Parkinsans 800 for the home headline, Parkinsans 600 for heads, labels and figures, DM Sans for copy, the system mono for code. Every variant is a type utility from the tokens."
use_for: "Any text: page and card titles, a lead under a hero, body copy, captions, the capital label over a field or a list, inline code. Pick the step by role, not by look."
never:
  - "A size, weight or line height outside the scale: every step comes from tokens.css"
  - "Bold DM Sans for heads: heads are Parkinsans"
  - "Capitals anywhere: the site is sentence case"
  - "Parkinsans for running copy, or DM Sans for heads"
  - "Colors on text beyond ink, soft ink and the orange accent line"
source: "shadcn's typography, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Text.tsx
examples:
  - "Scale | The scale"
  - "Article | An article"
---
