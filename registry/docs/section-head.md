---
name: section-head
title: Section head
type: registry:ui
group: site
description: "A section's head: a Parkinsans title at the section size, tracked in, with an intro line in soft ink under it; centered, or left beside a picture, with an optional kicker (an orange dot and a label)."
use_for: "The top of every home page section: how it works, what you get, stories, questions."
never:
  - "A title in capitals or in bold DM Sans"
  - "More than one kicker dot, or a kicker in orange text"
source: "styles/home.css .flow-head, .wom-head (h2.h2: Parkinsans 600 at --text-lg, 64 at 1440 and 36 at 390, -0.025em; the intro at 20/32 in ink-soft, max 720) and .kicker (Parkinsans 600 16px after a 12px orange dot in a 1.5px ink ring)."
files:
  - react/components/site/SectionHead.tsx
examples:
  - "Head | Heads | center"
---
