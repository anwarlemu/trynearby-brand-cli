---
name: sonner
title: Sonner
type: registry:ui
group: ui
description: "The corner where notes from toast() show: the newest in front, two more peeking out above, each a drawn white card. Pointing at the stack spreads it out and holds their time. A note rises in from below and leaves faster."
use_for: "Saying something just happened, for a moment: a restaurant shared, a message sent, a link copied. Mount one Toaster per app and call toast(title, { description, action }) from anywhere."
never:
  - "Errors that need an answer: keep them where they happened"
  - "What the page already shows"
  - "Notes that leave while someone is reading them: the time holds while the stack is pointed at"
source: "shadcn's sonner, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Sonner.tsx
  - lib/sonner.ts
examples:
  - "Project | Share a restaurant"
---
