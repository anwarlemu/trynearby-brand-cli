---
name: logo
title: Logo
type: registry:ui
group: visuals
description: "The pin with its ripples, alone or with the lettering, from the site's own paths: an orange pin and lettering with a peach ripple, or one color in ink or cream. The pin can blink."
use_for: "The bar (a 28px lockup), the footer, sign-offs, share cards, the favicon, and the hero's blinking pin."
never:
  - "Recoloring, outlining, stretching or rotating it"
  - "The lettering without the pin"
  - "Animating anything but the blink"
  - "Text, images or other marks inside its clear space"
source: "The site's wordmark (components/Wordmark.tsx, 475 by 88: the outer ripple in peach, the inner ripple, the pin and the letters in orange), its logomark (public/trynearby-logomark.svg) and the blinking pin (components/BlinkLogo.tsx: the eyes squash to 12% for a moment every 4.2s)."
files:
  - react/components/visuals/Logo.tsx
  - lib/logos.ts
examples:
  - "Lockups | Lockups | center"
  - "Tones | Tones | center"
  - "Blink | Blinking pin | center"
---
