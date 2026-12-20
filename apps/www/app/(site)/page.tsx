import Link from "next/link";

import { ChalkRings } from "@/react/components/visuals/ChalkRings";
import { Button } from "@/react/components/ui/Button";
import { Command, PageBody, Section } from "@www/components/chrome";
import { CLI, INSTALL_COMMAND, REPO, grouped, items, registryName } from "@www/lib/registry";

export default function HomePage() {
  return (
    <>
      {/* What this is and how to start. */}
      <section className="relative flex flex-col items-center overflow-hidden border-b border-edge px-6 pt-20 pb-16 text-center max-sm:px-4 max-sm:pt-12">
        <ChalkRings rings={5} start={130} gap={70} pin={96} ripples className="w-80 max-w-full" />
        <h1 className="mt-6 max-w-250 type-display-fluid text-fg">{registryName} design system</h1>
        <p className="mt-6 max-w-160 type-body text-fg-soft">Colors, fonts, logos, illustrations and {items.length} components (React and web components) for {registryName} projects, with a CLI to install them and keep projects on brand.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/components">Browse components</Button>
          <Button href="/theme" variant="lavender">See the theme</Button>
        </div>
      </section>
      <PageBody className="max-w-250">
        <Section title="Install the CLI" description="Run these once in the project folder. init adds the stylesheet, fonts and instructions for coding agents.">
          <div className="grid gap-2">
            <Command command={INSTALL_COMMAND} />
            <Command command={`${CLI} init`} />
          </div>
        </Section>
        <Section title="Add components" description="React projects get React files. Other projects get web components.">
          <div className="grid gap-2">
            <Command command={`${CLI} add button site-header hero`} />
            <Command command={`${CLI} view hero`} />
          </div>
        </Section>
        <Section title="Make graphics" description="Social posts, ads, slides and illustrations in the brand.">
          <div className="grid gap-2">
            <Command command={`${CLI} illustrate rings --size 1080`} />
            <Command command={`${CLI} image post-statement --headline "..." --body "..."`} />
          </div>
        </Section>
        <Section title="For agents" description="Lists every command, template, component and token as JSON.">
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
