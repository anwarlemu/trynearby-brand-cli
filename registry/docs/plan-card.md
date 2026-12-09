---
name: plan-card
title: Plan card
type: registry:ui
group: site
description: "The pricing card: a billing switch with a sliding orange thumb and an ink badge on its corner, the price large with its unit and a note, a dashed rule, what is included after short orange dashes, and the dark button; a drawing can stand beside it."
use_for: "The one plan, near the end of the home page, under a closing head."
never:
  - "More than one card side by side: the brand sells one plan"
  - "Hidden fees in the note"
source: "The home page's .plan-card (2px ink, the wide drawn corner, a 6px shadow, 40px in), .toggle (2px ink, a 3px shadow, the orange thumb with an inset ink ring sliding in 220ms, the ink 'Save 17%' pill), p.plan-amount Parkinsans 64 (36 on phones), the dashed divider and ul.ticks (a 14 by 2 orange dash)."
files:
  - react/components/site/PlanCard.tsx
examples:
  - "Plan | The plan | center"
---
