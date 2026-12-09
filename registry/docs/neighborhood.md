---
name: neighborhood
title: Neighborhood
type: registry:ui
group: visuals
description: "A row of drawn houses standing on one line whose windows light up one after another, as word gets around; with reduced motion every other house stays lit."
use_for: "A hero or a section about the neighbors who find a place; a loading or empty state that should feel warm."
never:
  - "More than one on a page"
  - "Speeding it up: it is ambient, a light every 1.2s"
source: "components/Neighborhood.tsx and styles/home.css (.hood-lit: the lit twin of each house fades on from 5% to 32% of a 7.2s cycle, 1.2s apart; public/illustrations/lit)."
files:
  - react/components/visuals/Neighborhood.tsx
examples:
  - "Street | Street | center"
---
