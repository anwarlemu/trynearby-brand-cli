---
name: form
title: Form
type: registry:ui
group: ui
description: "Fields stacked 24px apart, a failure from the server in a peach-washed box with the words in red, and the actions at the end, the main one last. Errors wait until a field is left or the form is sent."
use_for: "Any form with more than one field: a message, inviting a teammate, account settings. useForm holds the values, the rules and the send."
never:
  - "Errors while the first value is still being typed"
  - "The browser's own error bubbles"
  - "A red outline at rest"
  - "Two dark buttons: one, the rest white or ghost"
source: "shadcn's form, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/Form.tsx
  - react/hooks/useForm.ts
examples:
  - "Enquiry | Send a message | center"
---
