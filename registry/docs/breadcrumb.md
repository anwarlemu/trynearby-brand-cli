---
name: breadcrumb
title: Breadcrumb
type: registry:ui
group: ui
description: "Where you are: each step back a soft link that turns ink under the pointer, a small chevron between, the page itself in ink."
use_for: "A visit inside a restaurant, a setting inside a section: two or more levels deep."
never:
  - "A breadcrumb on a page one level deep"
  - "Colors for the links"
  - "Icons that move on hover"
source: "shadcn's breadcrumb, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Breadcrumb.tsx
examples:
  - "Project | A visit in a restaurant | center"
---
