---
name: command
title: Command
type: registry:ui
group: ui
description: "A search box over a list of actions and pages, like a command palette."
use_for: "Jumping anywhere and running anything from the keyboard: restaurants, creators, settings. CommandDialog for the app-wide Cmd+K menu."
never:
  - "Motion on opening or closing: it opens many times a day"
  - "Tab between rows: the field keeps focus and the arrows move"
  - "A color on the highlighted row"
  - "The only way to an action: keep it in the interface too"
source: "shadcn's command, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Command.tsx
  - react/components/ui/CommandDialog.tsx
examples:
  - "Menu | On the page | center"
  - "Palette | In a window with Cmd+K | center"
---

Rows are data: `groups` of `{ heading, items: [{ id, label, keywords, shortcut, icon, disabled }] }`. In the web
component, a row's icon is page content with `slot="icon-<id>"`.
