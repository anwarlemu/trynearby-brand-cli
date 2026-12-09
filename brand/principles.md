# TryNearby: what good looks like

TryNearby is word of mouth for local businesses: every month a new group of local creators visits a restaurant, eats,
films and posts, and the people who live around it walk in. Owners pay one monthly plan; creators join free. The site
speaks to owners first and creators second, and every page ends in a way to start. How it looks comes from the site
(github.com/anwarlemu/trynearby-website, branch pages/first-sketches: styles/tokens.css, controls.css, forms.css and
the drawings in public/illustrations).

## Product

- The page is warm cream (#FFFBF5) with a little grain, the type ink (#191919), running copy and quiet links in soft ink
  (#4A4642). Cards, fields and menus are white. Hairlines are ink at 12%; dashed rules ink at 35%.
- Orange (#FF8A3A) is the one loud color: the pin, the accent line of a headline, the slab under the dark button, a
  focused field's slab, the submit of a form. Peach (#FFCEAB) and lavender (#CECDFC) are the quiet fills for cards,
  banners, pills and the second button. Use them to group, never to decorate everything.
- Two font families: Parkinsans for every heading, button, label and figure at 600 (the home headline at 800), tracked
  in to -0.025em at heading sizes; DM Sans for copy at 400, 600 for names. Copy is 20px at leading 1.6, the interface
  16px. Sentence case everywhere; nothing in capitals.
- Things are drawn, not ruled: controls and cards wear a 2px ink outline (2.5px on the big button), a drawn corner
  (each corner a slightly different radius) and a hard ink shadow offset down and right, 3px on controls, 4px on cards,
  6px on panels. Fields keep a true 8px corner and drop an orange slab while focused.
- The dark button: ink with cream Parkinsans, an orange slab inside its shadow, 48px tall (40 in the bar). Orange is a
  form's submit, lavender the second audience's call, white the rest. One dark button per view.
- Under the pointer a control lifts 1px up and left in 150ms and its shadow grows; pressed it drops 2px onto a 1px
  shadow on the first frame. Hover only where a fine pointer hovers. Icons never move on hover.
- Motion by frequency: things used all day never move; a menu opens in 200ms; the switch's thumb slides in 220ms; a
  section rises 14px in 700ms, 60ms apart. One strong ease-out, cubic-bezier(0.23, 1, 0.32, 1). Never ease-in.

## Website and assets

- The headline is the brand's voice in type: Parkinsans 800, its first line ink and its second in orange ("Word of
  mouth / for local businesses."), a soft lead line under it, the dark button beside a lavender one.
- The pin blinks: the orange pin with its peach ripple stands at the center of chalk rings, broken dashes each fainter
  than the last, turning slowly. A click on bare page sends chalk ripples out from the pointer.
- The drawings carry the argument: shops, stands and trucks, the neighbors who walk, film and eat, in a thick ink line
  over the palette. A scene is several standing on one line; the footer ends on a street of them.
- Proof is concrete: a live count on split-flap tiles, an owner's words with their turn in orange, results in peach,
  lavender and white cards, one plan with one price and no contract.
- Logo: the pin with its ripples, alone or with the lettering, orange and peach on cream or ink; ink or cream where one
  color must do. Never recolor, outline or stretch it; the lettering never goes without the pin. The bar's lockup is
  28px tall.
- People are real neighbors with consent. Examples use Acme names and drawn people, never a real creator's handle or an
  owner's name without permission.

## Always

- Keep each view's principal objective the most prominent thing; layer the rest so it is still reachable.
- Touch targets at least 44px on phones; visible focus where the page allows it.
- Feedback on pointer down; the drawn outline and its shadow on every control and card.

## Refuse

- Soft or blurred shadows (the brand's are hard ink offsets), gradients as decoration, a dark page, capitals, bold DM
  Sans for heads, a third font family, sizes off the scale, square or perfectly even corners on controls and cards,
  icons that move on hover, other companies' logos, recolored or distorted marks, photos where a drawing belongs, stock
  imagery, emoji, invented owners, creators, figures or testimonials.

## Voice (for any text an agent writes)

Neighborly and plain: warm, direct, specific. Short sentences that end with a period ("We bring your neighbors in."),
sentence case, concrete facts ("$399 a month per location, no contract"), American spelling, no em dashes. Talk about
neighbors, visits and posts, not reach or impressions; never promise results the business cannot stand behind.

Never: seamless, revolutionary, cutting-edge, supercharge, next-generation, robust, powerful, leverage, empower, unlock, delve, elevate, game-changing, best-in-class, world-class, viral, influencer marketing.
