import type { HTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'

// shadcn's badge as the site's pills ("Live in Southern California", the footer's "Get $500", the plan's "Save 17%"):
// a short Parkinsans label in a 2px ink outline with round ends and a 2px ink shadow. default is peach, secondary
// lavender, outline white, destructive a peach wash with the word in deep red; ink is the small solid pill with no
// outline (the plan's saving). `dot` leads it with a small dot in an ink ring: orange (on, live) or white (off).
export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'ink'
export type BadgeDot = 'on' | 'off'

const VARIANTS: Record<BadgeVariant, string> = {
	default: 'border-edge-strong bg-surface-peach text-fg shadow-ds-tile',
	secondary: 'border-edge-strong bg-surface-lavender text-fg shadow-ds-tile',
	outline: 'border-edge-strong bg-surface-raised text-fg shadow-ds-tile',
	destructive: 'border-edge-strong bg-surface-danger text-fg-danger shadow-ds-tile',
	ink: 'border-transparent bg-surface-inverse text-fg-inverse',
}
const DOTS: Record<BadgeDot, string> = {
	on: 'bg-surface-accent ring-[1.5px] ring-(--ds-color-ink)',
	off: 'bg-surface-raised ring-[1.5px] ring-(--ds-color-ink)',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** default (peach), secondary (lavender), outline (white), destructive or ink. */
  variant?: BadgeVariant
  /** A small dot before the word: on (orange) or off (white). */
  dot?: BadgeDot
}

export function Badge({ variant = 'default', dot, className, children, ...rest }: BadgeProps) {
  return (
    <span data-ds="badge" className={cn('inline-flex h-7 shrink-0 items-center gap-2 rounded-full border-2 px-3 type-label whitespace-nowrap', VARIANTS[variant] ?? VARIANTS.default, className)} {...rest}>
      {dot && <span className={cn('size-2.5 shrink-0 rounded-full', DOTS[dot])} aria-hidden="true" />}
      {children}
    </span>
  )
}

export default Badge
