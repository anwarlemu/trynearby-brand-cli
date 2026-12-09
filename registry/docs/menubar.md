---
name: menubar
title: Menubar
type: registry:ui
group: ui
description: "Menu triggers in a row in a white strip with the ink outline, each opening a white panel of rows with the ink outline and shadow. Arrow keys move along the bar and through the rows."
use_for: "A tool's commands grouped under a few words, as in an editor: a restaurant's actions, its view, its sharing. Three to five menus."
never:
  - "Site or app navigation: use the Sidebar or Navigation Menu"
  - "One menu alone: use Dropdown Menu"
  - "A color for the open trigger: it takes the skeleton fill"
source: "shadcn's menubar, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Menubar.tsx
  - react/components/ui/MenubarMenu.tsx
  - react/components/ui/MenubarItem.tsx
  - react/components/ui/MenubarLabel.tsx
  - react/components/ui/MenubarSeparator.tsx
examples:
  - "Project | A restaurant's tools"
---
