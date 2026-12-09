---
name: accordion
title: Accordion
type: registry:ui
group: ui
description: "A stack of disclosures: hairlines between the rows, a Parkinsans question, a soft answer that opens in place and a chevron that turns. One open at a time, or several."
use_for: "Questions on a contact or help page, filters a person opens one by one, settings that would crowd a view."
never:
  - "Hiding the one thing a person came for: put it on the page"
  - "A card per row: rows are hairlines"
  - "A chevron that moves on hover"
source: "shadcn's accordion, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Accordion.tsx
  - react/components/ui/AccordionItem.tsx
examples:
  - "Faq | Questions | center"
  - "Multiple | Several open | center"
---
