'use client'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { artSrc } from '@/lib/art'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

// The pricing card (the home page's .plan-card): a white card in a 2px ink outline with the wide drawn corner and a 6px
// ink shadow. Left: a two-way switch between billing periods (an orange thumb with an ink ring slides under the chosen
// one in 220ms; a small ink badge, "Save 17%", hangs off its corner), the price at 64px (36 on phones), its unit and a
// note. A dashed rule. Right: the head, what is included (each line after a short orange dash) and the dark button. A
// drawing can stand beside the card.
export interface Plan {
  /** The switch's label ("Monthly"). */
  label: string
  /** The figure ("$399"). */
  price: string
  /** Under it ("/mo per location"). */
  unit?: string
  note?: string
  /** A small badge on the switch for this option ("Save 17%"). */
  badge?: string
}

export interface PlanCardProps {
  plans: Plan[]
  title?: string
  included?: string[]
  action?: { label: string; href: string }
  /** A drawing beside the card (brand/art name). */
  art?: string
  artBase?: string
  className?: string
}

export function PlanCard({ plans, title, included = [], action, art, artBase, className }: PlanCardProps) {
  const [at, setAt] = useState(0)
  const plan = plans[at] ?? plans[0]
  const badge = plans.find((p) => p.badge)?.badge
  return (
    <div data-ds="plan-card" className={cn('flex w-full items-center gap-12', className)}>
      <style href="ds-plan-card" precedence="ds">{css}</style>
      {art && <img src={artSrc(art, artBase)} alt="" className="block h-auto w-48 shrink-0 max-lg:hidden" />}
      <div className="grid flex-1 gap-10 rounded-container border-2 border-edge-strong bg-surface-raised p-10 shadow-ds-panel max-md:p-6 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-start gap-4 md:pr-12">
          {plans.length > 1 && (
            <div role="radiogroup" aria-label="Billing" className="relative grid w-60 grid-cols-2 rounded-control border-2 border-edge-strong bg-surface-raised p-1 shadow-ds-control">
              <span aria-hidden="true" className="ds-plan-thumb absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-(--ds-radius-thumb) bg-surface-accent shadow-[inset_0_0_0_2px_var(--ds-color-ink)]" style={{ transform: `translateX(${at * 100}%)` }} />
              {plans.map((p, i) => (
                <button key={p.label} type="button" role="radio" aria-checked={at === i} onClick={() => setAt(i)} className="relative z-1 h-control-sm cursor-pointer px-2 type-label text-fg active:opacity-70 active:transition-none">{p.label}</button>
              ))}
              {badge && <span className="absolute -top-3 -right-2 z-2 rotate-3 rounded-full bg-surface-inverse px-2 type-small font-(--ds-font-weight-medium) text-fg-inverse">{badge}</span>}
            </div>
          )}
          <p className="flex flex-col">
            <span className="type-display text-fg">{plan.price}</span>
            {plan.unit && <small className="type-ui text-fg-soft">{plan.unit}</small>}
          </p>
          {plan.note && <p className="type-ui text-fg-soft">{plan.note}</p>}
        </div>
        <div className="flex flex-col items-start gap-6 border-edge-surface max-md:border-t-2 max-md:border-dashed max-md:pt-8 md:border-l-2 md:border-dashed md:pl-12">
          {title && <h3 className="type-heading-3 text-fg">{title}</h3>}
          {included.length > 0 && (
            <ul className="flex flex-col gap-2.5">
              {included.map((t) => <li key={t} className="relative pl-6 type-body text-fg before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent">{t}</li>)}
            </ul>
          )}
          {action && <Button href={action.href}>{action.label}<ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} /></Button>}
        </div>
      </div>
    </div>
  )
}

export default PlanCard

const css = `
.ds-plan-thumb { transition: transform var(--ds-duration-glide) var(--ds-easing-out); }
@media (prefers-reduced-motion: reduce) { .ds-plan-thumb { transition: none; } }
`
