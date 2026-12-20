---
name: aspect-ratio
title: Aspect ratio
type: registry:ui
group: ui
description: "Keeps its content at a fixed shape, such as 1:1, 4:5 or 16:9."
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
