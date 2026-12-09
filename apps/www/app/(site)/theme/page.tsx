import { readFileSync } from "node:fs";
import path from "node:path";

import { ChalkRings } from "@/react/components/visuals/ChalkRings";
import { FlipCounter } from "@/react/components/visuals/FlipCounter";
import { Illustration } from "@/react/components/visuals/Illustration";
import { Neighborhood } from "@/react/components/visuals/Neighborhood";
import { Logo } from "@/react/components/visuals/Logo";
import { Code, Command, PageBody, PageHead, Section } from "@www/components/chrome";
import { CLI, assetBase } from "@www/lib/registry";

export const metadata = { title: "Theme" };

type Token = { value: string; light: string; dark: string };
const tokens = (JSON.parse(readFileSync(path.join(process.cwd(), "../../build/tokens.json"), "utf8")) as { tokens: Record<string, Token> }).tokens;
const all = Object.entries(tokens);
const value = (name: string) => tokens[name]?.light ?? "";

const BASE = ["--ds-color-orange", "--ds-color-orange-soft", "--ds-color-lavender", "--ds-color-lavender-soft", "--ds-color-lavender-deep", "--ds-color-cream", "--ds-color-white", "--ds-color-ink", "--ds-color-ink-soft", "--ds-color-skeleton"];
const ROLES = all.filter(([k, v]) => k.startsWith("--ds-color-") && v.value.startsWith("var("));

const TYPE = [
  ["type-display-fluid", "Parkinsans 800, 72 (32 on phones), -0.03em: the home headline"],
  ["type-section", "Parkinsans 600, 64 (36 on phones), -0.025em: every section head"],
  ["type-heading-2", "Parkinsans 600, 40 (24 on phones): a big quote"],
  ["type-heading-3", "Parkinsans 600, 32 (20 on phones): a story's result, a card's head"],
  ["type-heading-4", "Parkinsans 600, 20: a step's title"],
  ["type-label", "Parkinsans 600, 16: buttons, kickers, pills"],
  ["type-body", "DM Sans 400, 20, leading 1.6: running copy"],
  ["type-ui", "DM Sans 400, 16: nav links, fields, most of the interface"],
  ["type-caption", "DM Sans 400, 13: legal lines, a menu item's line"],
  ["type-code", "System mono 16"],
] as const;

const LOCKUPS = [
  ["horizontal", 48],
  ["mark", 64],
] as const;

function Swatch({ name, big }: { name: string; big?: boolean }) {
  return (
    <div className="grid min-w-0 gap-2">
      <div className={big ? "h-24 rounded-control border border-edge" : "h-14 rounded-control border border-edge"} style={{ background: `var(${name})` }} />
      <div className="min-w-0">
        <p className="truncate type-code text-fg">{name.replace("--ds-color-", "")}</p>
        <p className="truncate type-code text-fg-muted">{value(name)}</p>
      </div>
    </div>
  );
}

function Table({ rows }: { rows: [string, string, string?][] }) {
  return (
    <div className="overflow-hidden rounded-control border border-edge">
      <div className="overflow-x-auto fade-x">
        <table className="w-full border-collapse type-ui">
          <tbody>
            {rows.map(([name, v, note]) => (
              <tr key={name}>
                <td className="border-b border-edge px-4 py-2.5 type-code text-fg">{name}</td>
                <td className="border-b border-edge px-4 py-2.5 type-code text-fg-soft">{v}</td>
                <td className="border-b border-edge px-4 py-2.5 type-caption text-fg-muted">{note ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ThemePage() {
  const pick = (prefix: string) => all.filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k, v.value] as [string, string]);
  return (
    <>
      <PageHead eyebrow="Brand" title="Theme" description="Every token, the logo set, the chalk rings, the drawings and the moving pieces. Components already use these; use the same names for anything new." />
      <PageBody className="max-w-250">
        <Section id="logo" title="Logo" description="The pin with its ripples, alone or with the lettering, from the site's own paths: an orange pin and lettering with a peach ripple, the same on cream and on ink. One color in ink or cream where color cannot go. The pin blinks.">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="grid content-start gap-8 rounded-container border-2 border-edge-strong bg-surface-raised p-8 shadow-ds-card max-sm:p-5">
              {LOCKUPS.map(([v, h]) => <Logo key={v} variant={v} height={h} blink={v === "mark"} label={`TryNearby ${v}`} />)}
            </div>
            <div data-theme="dark" className="grid content-start gap-8 rounded-container border-2 border-edge-strong bg-surface p-8 shadow-ds-card max-sm:p-5">
              {LOCKUPS.map(([v, h]) => <Logo key={v} variant={v} height={h} label={`TryNearby ${v} on ink`} />)}
            </div>
          </div>
          <p className="type-ui text-fg-muted">Files: <span className="type-code text-fg-soft">{assetBase}/logo/&lt;lockup&gt;-color.svg</span>, <span className="type-code text-fg-soft">-ink.svg</span> and <span className="type-code text-fg-soft">-cream.svg</span> for mark and horizontal, plus favicon.svg and the avatars. <span className="type-code text-fg-soft">{CLI} brand --section logos</span> lists them.</p>
        </Section>

        <Section id="color" title="Color" description="A warm cream page, ink type and outlines, orange for the pin, the accent words and the dark button's slab, peach and lavender for cards and blocks. The drawings add a leaf green and a lamp yellow; controls never do.">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">{BASE.map((n) => <Swatch key={n} name={n} big />)}</div>
          <div className="grid gap-2">
            <p className="type-label text-fg-muted">Roles (cream, the default)</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{ROLES.map(([n]) => <Swatch key={n} name={n} />)}</div>
          </div>
        </Section>

        <Section id="type" title="Type" description="Two families: Parkinsans at 600 sets every heading, button, label and figure (the home headline at 800); DM Sans sets the copy. Sentence case everywhere; headings tracked in.">
          <div className="divide-y divide-edge rounded-control border border-edge px-5">
            {TYPE.map(([cls, note]) => (
              <div key={cls} className="grid items-baseline gap-2 py-5 md:grid-cols-[14rem_1fr]">
                <div><p className="type-code text-fg">{cls}</p><p className="type-caption text-fg-muted">{note}</p></div>
                <p className={`${cls} min-w-0 text-fg`}>Word of mouth for local businesses.</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="rings" title="The chalk rings" description="Concentric rings in broken chalk dashes, each fainter than the last, turning slowly around the blinking pin. A click on bare page sends chalk ripples out from the pointer.">
          <div className="flex justify-center overflow-hidden rounded-container border-2 border-edge-strong bg-surface-raised p-6 shadow-ds-card"><ChalkRings rings={5} start={130} gap={70} pin={88} className="w-full max-w-md" /></div>
          <Command command={`${CLI} illustrate rings --size 1080`} />
        </Section>

        <Section id="drawings" title="The drawings" description="Shops, stands and trucks, the neighbors who walk, film and eat, and what they carry, in a thick ink line over the palette. Each keeps its proportions; a scene is several standing on one line.">
          <div className="flex flex-wrap items-end justify-center gap-6 rounded-container border-2 border-edge-strong bg-surface-raised p-8 shadow-ds-card">
            {(["shop", "walker", "taco-stand", "couple", "food-truck", "phone", "owner-waving"] as const).map((n) => <Illustration key={n} name={n} className="h-32 w-auto" />)}
          </div>
        </Section>

        <Section id="moving" title="What moves" description="The pin blinks, the rings turn, a live count flips over, and the windows of the neighborhood light up one after another. Everything else holds still; a button lifts a pixel under the pointer and drops when pressed.">
          <div className="grid items-center gap-6 rounded-container border-2 border-edge-strong bg-surface-raised p-8 shadow-ds-card md:grid-cols-2">
            <div className="flex justify-center"><FlipCounter value={4589} /></div>
            <Neighborhood />
          </div>
        </Section>

        <Section id="shape" title="Space, size, corners and borders" description="Drawn corners: every corner of a control or card a slightly different radius, so outlines read as drawn. A 2px ink outline and a hard ink shadow (3px on controls, 4 on cards, 6 on panels) set things on the page like cut paper.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {pick("--ds-radius-").map(([n, v]) => (
              <div key={n} className="grid gap-2"><div className="h-16 border-2 border-edge-strong bg-surface-raised shadow-ds-control" style={{ borderRadius: `var(${n})` }} /><p className="type-code text-fg">{n.replace("--ds-radius-", "radius-")} <span className="text-fg-muted">{v}</span></p></div>
            ))}
          </div>
          <Table rows={[...pick("--ds-shadow-"), ...pick("--ds-space-"), ...pick("--ds-size-"), ...pick("--ds-layout-"), ...pick("--ds-border-")]} />
        </Section>

        <Section id="motion" title="Motion" description="One strong ease-out. A control lifts a pixel in 150ms under the pointer and drops on the first frame of a press; a menu opens in 200ms; the switch's thumb slides in 220ms; a section rises 14px in 700ms. Icons never move on hover.">
          <Table rows={[...pick("--ds-duration-"), ...pick("--ds-easing-")]} />
        </Section>

        <Section id="canvas" title="The 1080 canvas" description="Posts 1080x1080, ads 1080x1350, stories 1080x1920, decks 1920x1080: the site's sizes at 1.5 (a post is read on a phone at about 720 site pixels), on the 4px grid.">
          <Table rows={pick("--ds-asset-")} />
        </Section>

        <Section id="import" title="Import the theme" description="init writes the brand stylesheet and the Tailwind theme beside the app's main stylesheet and imports them.">
          <Command command={`${CLI} init`} />
          <Code title="app/globals.css" code={`@import "tailwindcss";\n@import "./trynearby-ds/brand.css";\n@import "./trynearby-ds/theme.css";`} />
        </Section>
      </PageBody>
    </>
  );
}
