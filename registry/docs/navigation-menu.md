---
name: navigation-menu
title: Navigation Menu
type: registry:ui
group: ui
description: "A site's top navigation: soft links and triggers that take the skeleton fill, each trigger opening a white panel of links in the ink outline with a soft lift. It opens under a resting pointer, switches at once between triggers, and opens at once from the keyboard."
use_for: "The website's header: for restaurants, for creators, cities and refer. A few entries, each panel a handful of links with a line each."
never:
  - "App navigation: use the Sidebar"
  - "Actions: use Dropdown Menu or Menubar"
  - "A chevron that turns or moves on hover"
source: "shadcn's navigation menu, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/NavigationMenu.tsx
  - react/components/ui/NavigationMenuItem.tsx
  - react/components/ui/NavigationMenuLink.tsx
examples:
  - "Site | The site's header"
---
