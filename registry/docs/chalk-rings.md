---
name: chalk-rings
title: Chalk rings
type: registry:ui
group: visuals
description: "The brand's signature: concentric rings in broken chalk dashes, each fainter than the last, in orange on cream or cream on a color, turning slowly around the blinking pin. With ripples on, a click on bare page sends two chalk rings out from the pointer."
use_for: "The hero, behind the pin; a colored block that needs a ground; posts, banners and the share image (the CLI draws the same rings)."
never:
  - "Solid or evenly dashed circles: the dashes are broken, the edge chalky"
  - "Rings in a color other than orange or cream"
  - "Fast turning, or turning with reduced motion"
  - "Ripples from a click on a link, button or field"
source: "components/Rings.tsx and lib/chalk.ts (the dash pattern, the strength per ring on cream and on color, the chalk filter: a 0.035 warp at 10 and a 0.85 grain mask), styles/hero.css .rings-layer (160s and 120s a turn, opposite ways), components/ClickRipples.tsx (two waves 320ms apart over 1700ms, out to 76px, a grain-textured 3px stroke) and the hero's pin (components/BlinkLogo.tsx)."
files:
  - react/components/visuals/ChalkRings.tsx
  - lib/rings.ts
examples:
  - "Pin | Pin and rings | center"
  - "OnColor | On a color | center"
---
