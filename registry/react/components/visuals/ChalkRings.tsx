'use client'
import { useEffect, useId } from 'react'
import { chalkFilter, ringCircles, ringList, startClickRipples } from '@/lib/rings'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

// The site's chalk rings (components/Rings.tsx, lib/chalk.ts): concentric circles in broken chalk dashes, each fainter
// than the last, roughened by a turbulence filter, in orange on cream (cream on a color). Two layers turn slowly the
// opposite way (160s and 120s a turn); with reduced motion they hold still. `pin` sets the blinking pin at the center,
// as the home page's hero does. It fills its box: give the box a width (it stays square). `ripples` also starts the
// click ripples: a click on bare page sends two chalk rings out from the pointer.
export interface ChalkRingsProps {
  /** How many rings. */
  rings?: number
  /** The first ring's radius, in a 1200-wide box. */
  start?: number
  /** The space between rings. */
  gap?: number
  /** The first ring's stroke (each ring out is thinner). */
  stroke?: number
  /** Cream rings for a colored ground. */
  onColor?: boolean
  /** The rings turn slowly. */
  turning?: boolean
  /** The blinking pin at the center, this many px tall. */
  pin?: number
  /** Start the click ripples on the page. */
  ripples?: boolean
  className?: string
}

export function ChalkRings({ rings = 7, start = 120, gap = 64, stroke = 16, onColor = false, turning = true, pin, ripples = false, className }: ChalkRingsProps) {
  const id = `ds-chalk-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const list = ringList({ rings, start, gap, stroke, onColor })
  useEffect(() => {
    if (!ripples) return
    return startClickRipples(getComputedStyle(document.documentElement).getPropertyValue('--ds-color-orange').trim() || undefined)
  }, [ripples])
  const color = onColor ? 'stroke-(--ds-color-cream)' : 'stroke-surface-accent'
  return (
    <div data-ds="chalk-rings" aria-hidden="true" className={cn('pointer-events-none relative aspect-square', className)}>
      <style href="ds-chalk-rings" precedence="ds">{css}</style>
      {([0, 1] as const).map((layer) => (
        <svg key={layer} viewBox="-600 -600 1200 1200" fill="none" className={cn('absolute inset-0 size-full', turning && (layer ? 'ds-rings-turn-back' : 'ds-rings-turn'))}>
          {layer === 0 && <defs dangerouslySetInnerHTML={{ __html: chalkFilter(id) }} />}
          <g filter={`url(#${id})`} strokeLinecap="round" className={color} dangerouslySetInnerHTML={{ __html: ringCircles(list, layer) }} />
        </svg>
      ))}
      {pin ? <span className="absolute inset-0 flex items-center justify-center"><Logo variant="mark" blink height={pin} label="TryNearby" /></span> : null}
    </div>
  )
}

export default ChalkRings

const css = `
@media (prefers-reduced-motion: no-preference) {
  .ds-rings-turn { animation: ds-rings-turn 160s linear infinite; }
  .ds-rings-turn-back { animation: ds-rings-turn 120s linear infinite reverse; }
}
@keyframes ds-rings-turn { to { rotate: 360deg; } }
`
