# {{brand}} design system
- Read `.ds/agent-guide.md` before changing UI, pages or assets. It covers setup, component discovery, composition and
  verification.
- Start from `{{cli}} manifest --json` (`describe` is the same command). It lists every command, template, size,
  component, token and rule. If a name is not in that document, the command exits 1. Do not invent a substitute.
- Follow the user's brief. When only restyling, preserve existing content, links, order and behavior.
- Find components with `{{cli}} search <words>`, `{{cli}} list --json` or `{{cli}} component list --json`, and add them
  with `{{cli}} add <names...>` (`--dry-run` first). React apps get the React components; every other stack (and React
  apps without Tailwind) gets the web components, `<tn-*>` tags that carry their own styles
  (`--framework react|elements` to choose). Read `{{cli}} view <name> --json` for props, events, slots and examples in
  that flavor; do not guess them. Web components take properties for lists, fire DOM events and name `title` as
  `heading`.
{{appNote}}
- To restyle existing screens, run `{{cli}} apply` with what the user named (`apply button card`, `apply /settings`,
  `apply <page file>`), `--dry-run --json` first. It changes style values only, in any file type; `.ds/state.json`
  records the scope and `{{cli}} check` checks it.
- Style with brand tokens only: with Tailwind, the utilities from the installed theme (bg-surface, bg-surface-raised,
  text-fg, text-fg-muted, border-edge, bg-action-primary, text-action-primary-fg, rounded-control, type-body,
  type-label...); without Tailwind, `var(--ds-*)` in CSS and the `ds-*` classes from kinds.css. `{{cli}} brand --json`
  lists color, type, spacing, radii, motion, fonts, logos and voice; `{{cli}} principles --json` is the guidance.
- The page is cream and the type ink; orange is the one loud color (the pin, a headline's second line, the slab under
  the dark button), peach and lavender the quiet fills. Controls and cards are drawn: a 2px ink outline, the drawn
  corner (`rounded-control`, `rounded-container`) and a hard ink shadow (`shadow-ds-control`, `shadow-ds-card`), never a
  soft one. Parkinsans for heads, buttons and labels, DM Sans for copy; sentence case, nothing in capitals. Under the
  pointer a control lifts a pixel; pressed it drops. No ease-in, no transition-all, icons never move on hover.
- A headline's first line is ink and its second orange (`hero`, `section-head`); a section ends in a way to start.
- The chalk rings are generated, never pasted as an image: use the `chalk-rings` component, or
  `{{cli}} illustrate rings` for a file. Drawings come from the `illustration` component (`brand/art`), never photos
  in their place. Brand imagery comes from `{{cli}} illustrate`, following `brand/illustration.md`; social posts,
  decks, video and merch from `image`, `deck`, `video` and `merch`. Figma work goes through `{{cli}} figma` (tokens,
  push, pull, check): it writes files and prints the Figma MCP calls. Use the logo files from
  `{{cli}} brand --section logos` (or the `logo` component); never redraw, recolor, stretch or outline them.
- To make a graphic the user will react to, use `{{cli}} design new`, show the PNG, and change it with `design edit` or
  `design revise` until they are happy; never edit the PNG or SVG by hand. Only copy the user wrote is drawn.
- Nothing is cut off by a hard edge: a box that scrolls takes `fade-y` (down), `fade-x` (across) or `fade-xy` (both
  ways) from brand.css, so its edges fade while there is more past them.
- Icons are Lucide at a 2 stroke.
- Example and sample data use Acme. Never use another brand's photos, a real owner's name or a real creator's handle.
- Run the project's checks and build, then `{{cli}} check --json`, and fix what it reports.
