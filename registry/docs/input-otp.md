---
name: input-otp
title: Input OTP
type: registry:ui
group: ui
description: "A one-time code, one cell per character, each cell drawn as the input. It is one real field, so paste and the phone's code suggestion work."
use_for: "Sign-in and verification codes sent by email or text. Say under it where the code went."
never:
  - "Passwords or keys"
  - "Cells that move focus on their own: it is one field"
  - "A glowing cell for the one being typed: it takes the orange slab"
source: "shadcn's input otp, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/InputOtp.tsx
examples:
  - "Verify | Signing in | center"
  - "States | Invalid and disabled | center"
---
