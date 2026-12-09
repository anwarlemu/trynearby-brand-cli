'use client'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { artSrc } from '@/lib/art'
import { FOOTER, HEADER } from '@/lib/pages/chrome'
import { CREATORS } from '@/lib/pages/creators'
import { Button } from '@/react/components/ui/Button'
import { QaSigns } from '@/react/components/site/QaSigns'
import { SectionHead } from '@/react/components/site/SectionHead'
import { SiteFooter } from '@/react/components/site/SiteFooter'
import { SiteHeader } from '@/react/components/site/SiteHeader'
import { Steps } from '@/react/components/site/Steps'
import { cn } from '@/react/lib/cn'

// The creators page (the site's /creators): the bar with a lavender call; a lead beside a creator at a table; how it
// works in four drawings; the join form; what you get beside the food truck; questions; a lavender closing card with
// the open sign; the footer. Content from lib/pages/creators.ts. onJoin gets the form's values.
export interface CreatorsPageProps {
  onJoin?: (values: { email: string; password: string }) => void
  artBase?: string
  className?: string
}

const SECTION = 'py-(--ds-layout-section)'
const WRAP = 'mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)'
const FIELD = 'h-control-field w-full rounded-field border-0 bg-surface-raised px-4 type-input text-fg shadow-[inset_0_0_0_2px_var(--ds-color-ink)] outline-none transition-[box-shadow,background-color] duration-150 ease-out placeholder:text-fg-faint hover:not-focus:bg-surface-hover focus:shadow-[inset_0_0_0_2px_var(--ds-color-ink),var(--ds-shadow-field-focus)]'

export function CreatorsPage({ onJoin, artBase, className }: CreatorsPageProps) {
  const c = CREATORS
  const join = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    onJoin?.({ email: String(f.get('email') ?? ''), password: String(f.get('password') ?? '') })
  }
  return (
    <div data-ds="creators-page" className={cn('min-h-screen bg-surface text-fg', className)}>
      <SiteHeader menus={HEADER.menus} links={HEADER.links} primary={{ label: 'Join free', href: '#join' }} artBase={artBase} />
      <main>
        <section className={cn(WRAP, 'grid items-center gap-12 py-16 md:grid-cols-2')}>
          <div className="flex flex-col items-start gap-6">
            <h1 className="type-display-fluid text-fg">{c.hero.title}</h1>
            <p className="max-w-115 type-body text-fg-soft">{c.hero.lead}</p>
            <Button href={c.hero.action.href} variant="lavender">{c.hero.action.label}<ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} /></Button>
          </div>
          <img src={artSrc(c.hero.art, artBase)} alt="" className="mx-auto block h-auto w-full max-w-90" />
        </section>
        <section id="how" className={cn(SECTION, WRAP, 'flex flex-col gap-14')}>
          <SectionHead title={c.how.title} intro={c.how.intro} />
          <Steps steps={c.how.steps} artBase={artBase} />
        </section>
        <section id="join" className={cn(SECTION, WRAP, 'flex flex-col items-center gap-6')}>
          <SectionHead title={c.join.title} intro={c.join.intro} />
          <div className="flex w-full max-w-100 flex-col gap-4">
            <Button variant="secondary" size="form" className="w-full">{c.join.provider}</Button>
            <p className="flex items-center gap-4 type-ui text-fg-soft before:h-px before:flex-1 before:bg-edge after:h-px after:flex-1 after:bg-edge">or</p>
            <form onSubmit={join} className="flex flex-col gap-4">
              <label className="flex flex-col gap-2 type-ui-strong text-fg">Email<input name="email" type="email" autoComplete="email" required className={FIELD} /></label>
              <label className="flex flex-col gap-2 type-ui-strong text-fg">Password<input name="password" type="password" autoComplete="new-password" minLength={8} required className={FIELD} /></label>
              <Button type="submit" size="form" className="mt-2 w-full">{c.join.submit}</Button>
            </form>
          </div>
        </section>
        <section id="rewards" className={cn(SECTION, WRAP, 'grid items-center gap-12 md:grid-cols-[2fr_3fr]')}>
          <img src={artSrc(c.perks.art, artBase)} alt="" className="mx-auto block h-auto w-full max-w-90" />
          <div className="flex flex-col gap-8">
            <h2 className="type-section text-fg">{c.perks.title}</h2>
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {c.perks.items.map((p) => (
                <li key={p.title} className="relative flex flex-col gap-1 pl-6 before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent">
                  <span className="type-heading-4 text-fg">{p.title}</span>
                  <span className="type-ui text-fg-soft">{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="questions" className={cn(SECTION, WRAP, 'flex flex-col gap-14')}>
          <SectionHead title={c.questions.title} />
          <QaSigns items={c.questions.items} />
        </section>
        <div className={cn(WRAP, 'pb-(--ds-layout-section)')}>
          <aside className="grid items-center gap-8 rounded-container border-2 border-edge-strong bg-surface-lavender p-10 shadow-ds-panel max-md:p-6 md:grid-cols-[auto_1fr_auto]">
            <img src={artSrc(c.closing.art, artBase)} alt="" className="block h-auto w-40" />
            <div className="flex flex-col gap-3">
              <h2 className="type-heading-2 text-fg">{c.closing.title}</h2>
              <p className="type-body text-fg-soft">{c.closing.text}</p>
            </div>
            <Button href={c.closing.action.href} variant="lavender">{c.closing.action.label}<ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} /></Button>
          </aside>
        </div>
      </main>
      <SiteFooter {...FOOTER} artBase={artBase} />
    </div>
  )
}

export default CreatorsPage
