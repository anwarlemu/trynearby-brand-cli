---
name: pagination
title: Pagination
type: registry:ui
group: ui
description: "Previous, next and page number links."
use_for: "Pages of a long list people come back to by place: a restaurant's visits, an archive of articles."
never:
  - "A filled current page: one primary per view, and this is not it"
  - "Infinite scroll for a list people need to come back to"
  - "Pages for a short list that fits on one screen"
source: "shadcn's pagination, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Pagination.tsx
examples:
  - "Results | Pages | center"
---
