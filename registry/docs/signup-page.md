---
name: signup-page
title: Sign-up page
type: registry:ui
group: pages
description: "The sign-up page in two halves: the lockup, the title with its second line in orange, a white provider button, an or rule, email and a password with an eye, the dark submit, the log-in and terms lines; beside it a peach half with a short head, three lines after orange dashes and the owner waving from his door."
use_for: "Sign-up and log-in for owners or creators: change lib/pages/signup.ts and wire onSubmit."
never:
  - "A third-party logo on the provider button: its name is the label"
  - "More than two fields before the account exists"
source: "The site's /signup: the 28px lockup, the title at 40 with an orange second line, the 48px fields and buttons, the 13px terms line, the peach half behind a hairline with ul.ticks and the owner-waving drawing."
files:
  - react/components/pages/SignupPage.tsx
  - lib/pages/signup.ts
examples:
  - "Signup | Sign up | bleed"
---
