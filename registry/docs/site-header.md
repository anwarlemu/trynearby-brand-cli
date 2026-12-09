---
name: site-header
title: Site header
type: registry:ui
group: site
description: "The site's bar: the lockup, a divider and menus that drop a white panel in a drawn ink outline (links over a peach drawing), quiet links and the small dark button; a hairline under it once the page scrolls, and one list behind a toggle on phones."
use_for: "The top of every marketing page."
never:
  - "A second dark button: one loud call, the rest quiet"
  - "Moving the bar or its links on hover: color and a skeleton fill only"
  - "A panel without its outline"
source: "components/sections/Nav.tsx and styles/nav.css: a 68px bar, the 28px lockup, a 1 by 24 divider in line-strong, 16px triggers and links in ink-soft (40px, 8px radius, the skeleton fill under the pointer and while open), the panel (2px ink, the wide drawn corner, the soft lift), items with a Parkinsans title over a 13px line, the peach art panel, and the small .btn-ink."
files:
  - react/components/site/SiteHeader.tsx
  - lib/pages/chrome.ts
examples:
  - "Bar | The bar | bleed"
---
