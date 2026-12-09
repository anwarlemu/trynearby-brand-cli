---
name: aspect-ratio
title: Aspect ratio
type: registry:ui
group: ui
description: "A box that keeps its shape as it grows: a 1:1 post, a 4:5 story, a 16:9 slide. It draws nothing itself; the drawn outline and a fill are classes on it."
use_for: "Work in a grid, previews of posts and stories, a video or a slide that must not reflow while it loads."
never:
  - "Stretching or cropping a logo to fit the box"
  - "Grading or filtering the work inside: show it as posted"
source: "shadcn's aspect ratio, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/AspectRatio.tsx
examples:
  - "Formats | The brand's canvases | center"
---
