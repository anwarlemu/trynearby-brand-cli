---
name: offer
title: Offer
type: registry:ui
group: site
description: "The offer to one audience: a big drawing beside a kicker, the title, the price with a soft note, numbered steps (each number in an orange circle with an ink ring) and the dark button."
use_for: "The section that tells owners (or creators) what they get and what happens next."
never:
  - "More than one price, or a price without its terms"
  - "Steps without a number, or numbers in another color"
source: "The home page's .role (img.role-illo 400 wide, p.kicker, the title at 48, p.role-price Parkinsans 20 over 20px ink-soft, h3.role-sub, ol.guide-steps with 36px orange numbers in a 2px ink ring, the .btn-ink with its arrow)."
files:
  - react/components/site/Offer.tsx
examples:
  - "Owners | For owners | center"
---
