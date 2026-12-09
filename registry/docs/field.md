---
name: field
title: Field
type: registry:ui
group: ui
description: "A label over one control, with a description or an error under it. The label is DM Sans 600; the help is soft; an error takes the help's place in red."
use_for: "Every labeled control in a form: an email, a restaurant name, a note, a pick from a list. One Field per control."
never:
  - "A placeholder in place of the label"
  - "A red field before anything is wrong: errors show once a field is left or the form is sent"
  - "Fields under 16px on phones (the input switches to 16px there)"
source: "shadcn's field, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Field.tsx
examples:
  - "Fields | Help and errors | center"
---
