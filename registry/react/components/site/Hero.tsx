import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button, type ButtonVariant } from '@/react/components/ui/Button'
import { ChalkRings } from '@/react/components/visuals/ChalkRings'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

// The home page's lead (components/sections/Hero.tsx, styles/hero.css .lead): centered on the cream page, a small line
// above (a badge or a note), the headline in Parkinsans 800 at 72px (32 on phones), its second line in orange, the
// lead line in soft ink at 20px, then the dark button and a second one side by side. Under them the blinking pin
// stands on chalk rings flattened into the ground. Children go under it all (the stats).
export interface HeroAction {
  label: string
  href: string
  variant?: ButtonVariant
  /** An arrow after the label. */
  arrow?: boolean
}

export interface HeroProps {
  /** The headline's first line. */
  title: string
  /** Its second line, in orange. */
  accent?: string
  /** The line under the headline. */
  lead?: string
  /** A small line above the headline. */
  badge?: ReactNode
  actions?: HeroAction[]
  /** The pin on its rings under the actions. */
  pin?: boolean
  children?: ReactNode
  className?: string
}

export function Hero({ title, accent, lead, badge, actions = [], pin = true, children, className }: HeroProps) {
  return (
    <section data-ds="hero" className={cn('relative w-full overflow-hidden pt-16 pb-6', className)}>
      <div className="mx-auto flex w-full max-w-(--ds-layout-page) flex-col items-center px-(--ds-layout-gutter) text-center">
        {badge && <p className="mb-4 type-ui text-fg-soft">{badge}</p>}
        <h1 className="flex flex-col type-display-fluid text-fg">
          <span>{title}</span>
          {accent && <span className="text-fg-accent">{accent}</span>}
        </h1>
        {lead && <p className="mt-6 max-w-(--ds-layout-measure) type-body text-balance text-fg-soft">{lead}</p>}
        {actions.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {actions.map((a, i) => (
              <Button key={a.href + a.label} href={a.href} variant={a.variant ?? (i === 0 ? 'primary' : 'lavender')}>
                {a.label}
                {a.arrow && <ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} />}
              </Button>
            ))}
          </div>
        )}
      </div>
      {pin && (
        <div aria-hidden="true" className="relative mx-auto -mt-2 h-40 w-full max-w-5xl">
          <div className="absolute top-1/2 left-1/2 w-[1010px] -translate-x-1/2 -translate-y-1/2 scale-y-[0.32] opacity-25">
            <ChalkRings rings={5} start={130} gap={70} className="w-full" />
          </div>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2"><Logo variant="mark" blink height={110} label="TryNearby" /></span>
        </div>
      )}
      {children && <div className="mx-auto mt-10 w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)">{children}</div>}
    </section>
  )
}

export default Hero
