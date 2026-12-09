import Link from "next/link";

import { ChalkRings } from "@/react/components/visuals/ChalkRings";
import { Button } from "@/react/components/ui/Button";
import { Command, PageBody, Section } from "@www/components/chrome";
import { CLI, INSTALL_COMMAND, REPO, grouped, items, registryName } from "@www/lib/registry";

export default function HomePage() {
  return (
    <>
      {/* The hero, as the site's lead sets one: the blinking pin on its chalk rings, the headline with its orange line. */}
      <section className="relative flex flex-col items-center overflow-hidden border-b border-edge px-6 pt-20 pb-16 text-center max-sm:px-4 max-sm:pt-12">
        <ChalkRings rings={5} start={130} gap={70} pin={96} ripples className="w-80 max-w-full" />
        <p className="mt-6 mb-4 type-ui text-fg-soft">{registryName} design system: {items.length} components</p>
        <h1 className="flex max-w-250 flex-col type-display-fluid"><span className="text-fg">The brand in one CLI.</span><span className="text-fg-accent">Drawn, not ruled.</span></h1>
        <p className="mt-6 max-w-160 type-body text-fg-soft">Tokens, the pin, the fonts, the chalk rings and the drawings, and every component in React and as web components, traced to trynearby.com.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/components">Browse components</Button>
          <Button href="/theme" variant="lavender">See the theme</Button>
        </div>
      </section>
      <PageBody className="max-w-250">
        <Section title="Install the CLI" description="Run once from the project root. init adds the brand stylesheet, the Tailwind theme, the fonts and the agent instructions.">
          <div className="grid gap-2">
            <Command command={INSTALL_COMMAND} />
            <Command command={`${CLI} init`} />
          </div>
        </Section>
        <Section title="Add components" description="React apps get the React files; every other stack gets web components that carry their own styles. Names resolve however they are typed.">
          <div className="grid gap-2">
            <Command command={`${CLI} add button site-header hero`} />
            <Command command={`${CLI} view hero`} />
          </div>
        </Section>
        <Section title="Draw the brand graphics" description="The chalk rings are generated, never pasted as an image, and the drawings come as files: the same rings and drawings in a page, a component and a post.">
          <div className="grid gap-2">
            <Command command={`${CLI} illustrate rings --size 1080`} />
            <Command command={`${CLI} image post-statement --headline "..." --body "..."`} />
          </div>
        </Section>
        <Section title="For agents" description="manifest lists every command, template, size, component, token and rule. A name that is not in it is an error, never a guess.">
          <Command command={`${CLI} manifest --json`} />
        </Section>
        {grouped.map((g) => (
          <Section key={g.id} title={g.label}>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3">
              {g.items.map((i) => (
                <li key={i.name}>
                  <Link href={`/components/${i.name}`} className="grid h-full content-start gap-2 rounded-container border-2 border-edge-strong bg-surface-raised p-5 shadow-ds-card transition-[translate,box-shadow] duration-150 ease-out hover:-translate-x-px hover:-translate-y-px hover:shadow-ds-panel">
                    <span className="type-heading-4">{i.title}</span>
                    <span className="line-clamp-3 type-ui text-fg-muted">{i.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        ))}
        <p className="type-caption text-fg-faint">
          Source: <a href={REPO} className="underline decoration-edge-strong underline-offset-4 transition-[text-decoration-color] duration-150 ease-standard hover:decoration-fg">{REPO.replace("https://", "")}</a>
        </p>
      </PageBody>
    </>
  );
}
