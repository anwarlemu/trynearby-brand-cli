# Site coverage

Every part of trynearby.com (github.com/anwarlemu/trynearby-website, branch pages/first-sketches, read 2026-12-09, as
deployed at trynearby-hero-preview.vercel.app) and where it lives in this system, or why it does not.

## Foundations

| Site source | Here |
| --- | --- |
| styles/tokens.css `:root` (orange, peach, lavender, cream, surface, ink, ink-soft, line, skeleton) | brand/tokens.css `--ds-color-*` and the semantic roles |
| styles/tokens.css type (--text-sm 16, --text-md 20, --text-lg 36 to 64) and the measured heads | `--ds-text-*`, `type-display-fluid`, `type-section`, `type-body`, `type-ui`, `type-label` |
| styles/tokens.css --drawn, --drawn-wide, --drawn-small, --drawn-bubble, --radius | `--ds-radius-*`, `rounded-control`, `rounded-container`, `rounded-ds-sm`, `rounded-ds-lg`, `rounded-field` |
| styles/controls.css (.btn, .btn-ink, .btn-accent, .btn-ghost, the 3px and 6px hard shadows) | `--ds-shadow-*`, `button` (primary, accent, lavender, secondary, ghost) |
| styles/tokens.css --ease-out, --ease-in-out, .rise | `--ds-easing-*`, `--ds-duration-*`, `--ds-rise` |
| styles/forms.css (fields: the inset ink ring, the orange focus slab) | `input`, `textarea`, `select`, the site forms |
| styles/base.css body grain | `--ds-grain`, brand/base.css |
| app/layout.tsx fonts (Parkinsans, DM Sans) | brand/fonts, brand.json `fonts` |
| components/Wordmark.tsx, BlinkLogo.tsx, public/trynearby-logomark.svg | brand/logo, `logo` (with `blink`) |
| public/illustrations | brand/art, `illustration`, `illustrate street` |
| components/Rings.tsx, lib/chalk.ts, ClickRipples.tsx | `chalk-rings` (registry/lib/rings.ts), `illustrate rings` |
| components/Counter.tsx (the tile counter) | `flip-counter` |
| components/Neighborhood.tsx (the lit windows) | `neighborhood` |

## Sections

| Site source | Item |
| --- | --- |
| components/sections/Nav.tsx | `site-header` |
| components/sections/Footer.tsx | `site-footer` |
| components/sections/Hero.tsx (the lead, the pin scene, the stats) | `hero`, `stats` |
| the owner quote | `quote` |
| section heads (.flow-head, .wom-head) and .kicker | `section-head` |
| components/sections/HowItWorks.tsx (.flow-steps) | `steps` |
| the vids section (what you get) and the phone feed | `feature-split`, `phone-frame` |
| the neighborhood comments (.wom-say) | `comment-bubble` |
| components/sections/Roles.tsx (.role) | `offer` |
| components/sections/Showcase.tsx (.stories) | `story-cards` |
| components/sections/Plan.tsx (.plan-card, .toggle) | `plan-card` |
| components/sections/Questions.tsx (.qa-list) | `qa-signs` |
| components/sections/Contact.tsx (.ask) | `ask-card` |
| components/sections/Share.tsx (.share) | `banner` |

## Pages

| Site route | Template |
| --- | --- |
| / | `home-page` |
| /creators | `creators-page` |
| /signup | `signup-page` |

## Not carried, and why

- The cities map (d3 over US atlas data) and the city vote API: a feature with live data, not a part. The city
  drawings are in brand/art.
- /refer and /creator-rewards: forms and copy of the referral and rewards programs; their parts are here (`banner`,
  `steps`, `qa-signs`, the form fields) and their drawings are in brand/art.
- The Y Combinator badge, the social network logos and the TikTok and Instagram post mockups with real creators:
  third-party marks and real people; `hero` takes any badge line and `phone-frame` takes Acme posts.
- Owner names, faces and restaurant names from the site's stories and quote: never shipped; examples use Acme.
- The portrait drawings of named people on the refer page: they may depict real people.
- Analytics, structured data and the APIs: site infrastructure.
