import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

// A head beside a picture (the home page's "What you get every month"): on one side the title at the section size, a
// line of copy in soft ink, a list (each line after a short orange dash) and the dark button; on the other the media
// slot (a phone, a drawing). `flip` puts the media first.
export interface FeatureSplitProps {
  title: string
  text?: string
  points?: string[]
  action?: { label: string; href: string }
  /** The picture side. */
  media?: ReactNode
  flip?: boolean
  className?: string
}

export function FeatureSplit({ title, text, points = [], action, media, flip = false, className }: FeatureSplitProps) {
  return (
    <section data-ds="feature-split" className={cn('mx-auto grid w-full max-w-(--ds-layout-page) items-center gap-12 px-(--ds-layout-gutter) md:grid-cols-2 md:gap-20', className)}>
      <div className={cn('flex flex-col items-start gap-6', flip && 'md:order-2')}>
        <h2 className="type-section text-fg">{title}</h2>
        {text && <p className="max-w-115 type-body text-fg-soft">{text}</p>}
        {points.length > 0 && (
          <ul className="flex flex-col gap-2.5">
            {points.map((t) => <li key={t} className="relative max-w-80 pl-6 type-body text-fg before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent">{t}</li>)}
          </ul>
        )}
        {action && <Button href={action.href}>{action.label}<ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} /></Button>}
      </div>
      {media && <div className="flex justify-center">{media}</div>}
    </section>
  )
}

export default FeatureSplit
