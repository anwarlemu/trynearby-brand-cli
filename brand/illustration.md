# TryNearby imagery

What the brand's own imagery is, as the site draws it. Each rule names where it comes from; nothing here goes beyond
it. `illustrate` follows these rules, and `brand/assets/illustrate.json` holds its styles.

Sources: **site** = the TryNearby website (github.com/anwarlemu/trynearby-website, branch pages/first-sketches);
**tokens** = `brand/tokens.css` and `brand/brand.json`.

## The drawings

1. **Hand-drawn places, people and things in a thick, slightly wobbly ink line, filled with the palette: orange, peach,
   lavender, cream and white, with a leaf green and a lamp yellow for plants and lamps.** (site, public/illustrations;
   the curated set in `brand/art`, named in `brand/art/index.json`)
2. **A scene is several drawings standing on one line, at one scale, with a gap between them; the footer ends on a
   street of them.** (site, components/sections/Footer.tsx, the home page's neighborhood and owner scenes)
3. **Little motion marks go over a drawing as separate files (the sparks over a sign, the lines behind a runner).**
   (site, the `-marks` and `-lines` files beside the pieces)
4. **People are drawn, never photographed, and never a real person.** (site: every person on the site is a drawing)
5. **A drawing keeps its proportions; never recolor, crop, outline or redraw one, and never mix in drawings of another
   style.** (site)

## The chalk rings

6. **Concentric rings in broken chalk dashes, each fainter and thinner than the one inside it, roughened by a grain:
   orange on cream, cream on a color.** (site, components/Rings.tsx, lib/chalk.ts; `registry/lib/rings.ts`)
7. **On a page they turn slowly, two layers the opposite way (160s and 120s a turn), and hold still with reduced
   motion; a click on bare page sends two chalk ripples out from the pointer.** (site, styles/hero.css .rings-layer,
   components/ClickRipples.tsx)
8. **Under words they stay faint (about a third strong), so the words keep their contrast.** (site, the hero's ground
   ripples at 25%)
9. **`rings` draws them on cream, `rings-color` on orange; `--time` turns them.** The same inputs draw the same
   picture. (`registry/lib/rings.ts`)

## The pin

10. **The pin with its two ripples is the mark: orange with a peach outer ripple, the same on cream and on ink; ink or
    cream where one color must do.** Never recolored or distorted. (site, components/Wordmark.tsx)
11. **The pin blinks: its closed eyes squash for a moment every 4.2s; nothing else in the mark moves.** (site,
    components/BlinkLogo.tsx)

## Never

- Photos or stock pictures where a drawing belongs.
- Soft shadows, gradients as decoration, glows or neon.
- Third-party logos (the social networks are named, not drawn).
- Rings in another color, evenly dashed, or turning fast.
