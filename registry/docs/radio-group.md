---
name: radio-group
title: Radio Group
type: registry:ui
group: ui
description: "One of a few, all in view: round marks in a 2px ink ring, the picked one filled orange with an ink dot. Arrows move the pick."
use_for: "A pick of one from two to five choices that each need a word of explanation: who can see a restaurant, how often to send a digest."
never:
  - "More than five options: use Native Select or Select"
  - "Views of one thing: use Tabs"
  - "A color for the picked mark"
source: "shadcn's radio group, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/RadioGroup.tsx
examples:
  - "Visibility | With hints"
  - "Inline | In a row | center"
---
