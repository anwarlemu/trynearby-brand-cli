import { ArrowRight } from 'lucide-react'
import { artSrc } from '@/lib/art'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

// The offer to one audience (the home page's .role, "For restaurant owners"): a big drawing on one side; on the other a
// kicker (an orange dot and a label), the title at 48px, the price in Parkinsans with a soft note under it, a small head
// and numbered steps (each number in an orange circle with an ink ring, a Parkinsans title over a 14px line), then the
// dark button. `flip` puts the drawing on the right.
export interface OfferStep { title: string; text?: string }

export interface OfferProps {
  kicker?: string
  title: string
  /** The price line ("$399/month per location"). */
  price?: string
  /** Under the price ("No contract, cancel anytime"). */
  note?: string
  /** A small head over the steps ("Your first month"). */
  stepsTitle?: string
  steps?: OfferStep[]
  action?: { label: string; href: string }
  /** The drawing (brand/art name). */
  art?: string
  flip?: boolean
  artBase?: string
  className?: string
}

export function Offer({ kicker, title, price, note, stepsTitle, steps = [], action, art, flip = false, artBase, className }: OfferProps) {
  return (
    <section data-ds="offer" className={cn('mx-auto grid w-full max-w-(--ds-layout-page) items-center gap-12 px-(--ds-layout-gutter) md:grid-cols-2 md:gap-20', className)}>
      {art && <img src={artSrc(art, artBase)} alt="" className={cn('mx-auto block h-auto w-full max-w-100', flip && 'md:order-2')} />}
      <div className="flex flex-col items-start gap-4">
        {kicker && <p className="flex items-center gap-2 type-label text-fg"><span aria-hidden="true" className="size-3 rounded-full border-[1.5px] border-edge-strong bg-surface-accent" />{kicker}</p>}
        <h2 className="type-display-s text-fg md:text-(length:--ds-text-heading-2)">{title}</h2>
        {(price || note) && (
          <p className="flex flex-col">
            {price && <span className="type-heading-4 text-fg">{price}</span>}
            {note && <span className="type-body text-fg-soft">{note}</span>}
          </p>
        )}
        {steps.length > 0 && (
          <div className="mt-4 flex flex-col gap-4">
            {stepsTitle && <h3 className="type-heading-4 text-fg">{stepsTitle}</h3>}
            <ol className="flex flex-col gap-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex items-start gap-4">
                  <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-edge-strong bg-surface-accent type-label text-fg-on-accent">{i + 1}</span>
                  <span className="flex flex-col">
                    <span className="type-heading-4 text-fg">{s.title}</span>
                    {s.text && <span className="type-ui text-fg-soft">{s.text}</span>}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
        {action && (
          <Button href={action.href} className="mt-6">{action.label}<ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} /></Button>
        )}
      </div>
    </section>
  )
}

export default Offer
