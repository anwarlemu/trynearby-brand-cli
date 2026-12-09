import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

// A section's head (the site's .flow-head, .wom-head and the others): a Parkinsans title at the section size (64px,
// 36 on phones), tracked in, and an intro line in soft ink at 20px under it. Centered by default; `align="left"` for a
// head beside a picture. A kicker (a small orange dot and a Parkinsans label) can sit above the title.
export interface SectionHeadProps {
  title: ReactNode
  intro?: ReactNode
  /** A small label above the title, after an orange dot. */
  kicker?: string
  align?: 'center' | 'left'
  /** The heading level. */
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

export function SectionHead({ title, intro, kicker, align = 'center', as: H = 'h2', className }: SectionHeadProps) {
  return (
    <header data-ds="section-head" className={cn('flex flex-col gap-4', align === 'center' ? 'items-center text-center' : 'items-start text-left', className)}>
      {kicker && <p className="flex items-center gap-2 type-label text-fg"><span aria-hidden="true" className="size-3 rounded-full border-[1.5px] border-edge-strong bg-surface-accent" />{kicker}</p>}
      <H className="max-w-4xl type-section text-fg">{title}</H>
      {intro && <p className="max-w-(--ds-layout-measure-wide) type-body text-fg-soft">{intro}</p>}
    </header>
  )
}

export default SectionHead
