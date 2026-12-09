---
name: avatar
title: Avatar
type: registry:ui
group: ui
description: "Who something belongs to, in a circle with a 2px ink ring: a picture cropped round, or the name's initial in Parkinsans on peach. Three sizes."
use_for: "A restaurant's team, the account in a header, who left a comment."
never:
  - "A real person's photo or name in examples: use Acme"
  - "A color behind the initials"
  - "The logomark as an avatar for anything but the brand itself"
source: "shadcn's avatar, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Avatar.tsx
examples:
  - "Sizes | Sizes and a stack | center"
---
