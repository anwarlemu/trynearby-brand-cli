# Using this CLI

`trynearby-ds` is the TryNearby brand system, the component library and the brand graphics. An agent that has the CLI
does not invent tokens, components, templates, sizes or rules. Query them, then use the names the CLI returns.

From a checkout, build once (`bun run build`) and run `node bin.js`. When the package is installed, the same commands
are `npx trynearby-ds`. Below, `trynearby-ds` means that command.

## Start here

```sh
trynearby-ds manifest --json
```

`describe` is the same command. The JSON document lists every command, flag, brand section, token name, principle,
group, component (with parts, states and examples), image, deck, video and merch template, slide, item and size, illustrate style, subject and preset, and figma action. If a name is not in the
document, the command exits 1 and names what is allowed. Do not substitute a nearby value.

## Designs you revise

```sh
trynearby-ds design new banner-statement --headline "Product design thinking and implementation." --size x-banner -o banner.design.json
trynearby-ds design revise banner.design.json "bigger headline"
trynearby-ds design edit banner.design.json --layer headline.anchor=bottom-right --size linkedin-banner
trynearby-ds design undo banner.design.json
trynearby-ds design variants banner.design.json --by template --count 4
trynearby-ds design sizes banner.design.json --to og,square,story
```

A design is a small JSON file (template, size, theme, the copy you wrote, pictures, layer edits, history). Every write
is checked (whole words, nothing invented, overlap, contrast, safe areas, the logo's clear space and size) and errors
change nothing. Look at the PNG after each step; never edit it by hand.

## Brand

```sh
trynearby-ds brand --json
trynearby-ds brand --section color
trynearby-ds brand --token --ds-color-surface-raised
trynearby-ds principles --surface website --json
```

The page is cream with ink type; orange is the one loud color (the pin, a headline's second line, the slab under the
dark button), peach and lavender the quiet fills. Parkinsans at 600 for every heading, button, label and figure (800
for the home headline), DM Sans for copy; sentence case, nothing in capitals. Controls and cards are drawn: a 2px ink
outline, a drawn corner and a hard ink shadow; under the pointer they lift a pixel, pressed they drop. The voice is
neighborly and plain: short sentences ending in a period, concrete facts about neighbors, visits and posts.

## Components

```sh
trynearby-ds list --json
trynearby-ds view hero --json
trynearby-ds component emit button --state variant:secondary
trynearby-ds add button card --dry-run
```

React apps get React; everything else gets web components (`<tn-button>`). Read `view` before using an item.

## Graphics

```sh
trynearby-ds illustrate --list
trynearby-ds illustrate rings
trynearby-ds illustrate rings-color --width 1080 --height 1350
trynearby-ds illustrate street --art shop --art walker --art cafe
trynearby-ds figma tokens
trynearby-ds figma push asset imagery/post-statement.svg
```

`illustrate` follows `brand/illustration.md` (each rule with its source). `figma` never calls Figma: it writes files and
prints the MCP calls in order; `figma check` flags off-brand values in saved Figma output.

The chalk rings are generated; never paste them as an image or draw them by hand. Drawings are the files in
`brand/art` (the `illustration` component names them); never redraw or recolor them, and never put a photo where a
drawing belongs. Logos are the files `brand --section logos` lists; never redraw, recolor or stretch them.

## Check

```sh
trynearby-ds check --json
```

Exit 0 means no values off the brand. Register `trynearby-ds hook` as an edit hook to check each edit as it is made.
