---
name: date-picker
title: Date picker
type: registry:ui
group: ui
description: "A date in a field: a button drawn as the text field that opens the calendar in a white panel with the ink outline and shadow. Opening puts focus on the picked day, picking closes it and returns focus, Escape closes it unchanged."
use_for: "A single date in a form: when a restaurant starts, when a review is due. The field reads the day in words."
never:
  - "A soft or blurred shadow: shadows are hard ink offsets"
  - "Typing a date into the button: it is picked from the calendar"
  - "A red edge for anything but an error"
source: "shadcn's date picker, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/DatePicker.tsx
examples:
  - "Field | In a form"
  - "Picked | A picked day, later days blocked"
---

The web component is form-associated: give it a `name` and the form sends the day as an ISO date (2026-11-03).
