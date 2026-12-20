---
name: signup-page
title: Sign-up page
type: registry:ui
group: pages
description: "The sign-up page template."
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
