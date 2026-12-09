import { FOOTER, HEADER } from '@/lib/pages/chrome'
import { HOME } from '@/lib/pages/home'
import { AskCard } from '@/react/components/site/AskCard'
import { Banner } from '@/react/components/site/Banner'
import { FeatureSplit } from '@/react/components/site/FeatureSplit'
import { Hero } from '@/react/components/site/Hero'
import { Offer } from '@/react/components/site/Offer'
import { PhoneFrame } from '@/react/components/site/PhoneFrame'
import { PlanCard } from '@/react/components/site/PlanCard'
import { QaSigns } from '@/react/components/site/QaSigns'
import { Quote } from '@/react/components/site/Quote'
import { SectionHead } from '@/react/components/site/SectionHead'
import { SiteFooter } from '@/react/components/site/SiteFooter'
import { SiteHeader } from '@/react/components/site/SiteHeader'
import { Stats } from '@/react/components/site/Stats'
import { Steps } from '@/react/components/site/Steps'
import { StoryCards } from '@/react/components/site/StoryCards'
import { cn } from '@/react/lib/cn'

// The home page as the site lays it out (app/page.tsx): the bar; the lead with the pin on its rings and the figures;
// an owner's word; how it works; what you get every month beside a phone; the offer to owners; owners' results; the
// plan; questions and answers; the contact card; the two asks; the footer with its street. Content from
// lib/pages/home.ts: replace it with yours. Sections sit 104px apart (56 on phones).
export interface HomePageProps {
  /** Where the drawings are served. */
  artBase?: string
  className?: string
}

const SECTION = 'py-(--ds-layout-section)'
const WRAP = 'mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)'

export function HomePage({ artBase, className }: HomePageProps) {
  const h = HOME
  return (
    <div data-ds="home-page" className={cn('min-h-screen bg-surface text-fg', className)}>
      <SiteHeader {...HEADER} artBase={artBase} />
      <main>
        <Hero badge={h.hero.badge} title={h.hero.title} accent={h.hero.accent} lead={h.hero.lead} actions={h.hero.actions}>
          <Stats stats={h.hero.stats} />
        </Hero>
        <div className={SECTION}><Quote {...h.quote} artBase={artBase} /></div>
        <section id="how" className={cn(SECTION, WRAP, 'flex flex-col gap-14')}>
          <SectionHead title={h.how.title} intro={h.how.intro} />
          <Steps steps={h.how.steps} artBase={artBase} />
        </section>
        <div className={SECTION}>
          <FeatureSplit title={h.monthly.title} text={h.monthly.text} points={h.monthly.points} action={h.monthly.action} media={<PhoneFrame post={h.monthly.post} note={h.monthly.note} />} />
        </div>
        <div className={SECTION}><Offer {...h.offer} artBase={artBase} /></div>
        <section id="results" className={cn(SECTION, WRAP, 'flex flex-col gap-10')}>
          <SectionHead title={h.stories.title} intro={h.stories.intro} />
          <StoryCards stories={h.stories.items} />
        </section>
        <section id="pricing" className={cn(SECTION, WRAP, 'flex flex-col gap-10')}>
          <SectionHead title={h.plan.title} />
          <PlanCard plans={h.plan.plans} title={h.plan.head} included={h.plan.included} action={h.plan.action} art={h.plan.art} artBase={artBase} />
        </section>
        <section id="questions" className={cn(SECTION, WRAP, 'flex flex-col gap-14')}>
          <SectionHead title={h.questions.title} />
          <QaSigns items={h.questions.items} />
        </section>
        <div id="ask" className={cn(SECTION, WRAP)}><AskCard text={h.ask.text} /></div>
        <div className={cn(WRAP, 'flex flex-col gap-6 pb-(--ds-layout-section)')}>
          {h.banners.map((b) => <Banner key={b.title} {...b} artBase={artBase} />)}
        </div>
      </main>
      <SiteFooter {...FOOTER} artBase={artBase} />
    </div>
  )
}

export default HomePage
