---
name: sidebar
title: Sidebar
type: registry:ui
group: ui
description: "The app's rail: cream with a hairline at its edge, the logo at the top, groups under small Parkinsans labels, the page you are on in ink with cream type, the account at the foot. It folds to icons with one button. Its body scrolls with fading edges."
use_for: "The main navigation of the product: search, work, creators, restaurants and settings. One per app, at the left."
never:
  - "A second level of rows: a page's own sections go in Tabs"
  - "A color for the page you are on: it takes ink with cream type, as the dark button does"
  - "Animating the fold: it is pressed many times a day"
source: "shadcn's sidebar, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Sidebar.tsx
  - react/components/ui/SidebarLabel.tsx
  - react/components/ui/SidebarLink.tsx
examples:
  - "App | The app's rail"
---
