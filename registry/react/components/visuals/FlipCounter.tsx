'use client'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/react/lib/cn'

// The site's live counter (components/Counter.tsx, the hero's "creator visits"): each digit on its own peach tile in a
// 2px ink outline with the small drawn corner and a 2px shadow, a hairline across its middle like a split-flap board.
// When the number changes, each digit that changed flips: the old top half falls away in 220ms and the new bottom half
// lands with a little overshoot in 380ms. With reduced motion the digits change in place. Commas sit between the tiles;
// a suffix ("+") follows in orange. Screen readers hear the number once, not the tiles.
export interface FlipCounterProps {
  /** The number. */
  value: number
  /** After the number, in orange ("+"). */
  suffix?: string
  /** Group thousands with commas. */
  group?: boolean
  className?: string
}

const TILE = 'relative block h-12 w-9 overflow-hidden rounded-ds-sm border-2 border-edge-strong bg-surface-peach text-center shadow-ds-tile [perspective:160px] after:absolute after:inset-x-0 after:top-1/2 after:z-1 after:h-px after:bg-edge-surface'

export function FlipCounter({ value, suffix, group = true, className }: FlipCounterProps) {
  const text = group ? Math.round(value).toLocaleString('en-US') : String(Math.round(value))
  const prev = useRef(text)
  const [from, setFrom] = useState(text)
  useEffect(() => {
    setFrom(prev.current)
    prev.current = text
  }, [text])
  const old = from.padStart(text.length, ' ')
  return (
    <span data-ds="flip-counter" className={cn('inline-flex items-end type-figure text-fg tabular-nums', className)}>
      <style href="ds-flip-counter" precedence="ds">{css}</style>
      <span className="sr-only">{text}{suffix}</span>
      <span aria-hidden="true" className="inline-flex items-end gap-1">
        {[...text].map((ch, i) => {
          if (ch === ',') return <span key={i} className="-mx-0.5 block">,</span>
          const was = old[i] ?? ch
          const flip = was !== ch
          return (
            <span key={`${i}-${ch}-${was}`} className={TILE}>
              <span className="absolute inset-0 leading-11">{ch}</span>
              {flip && <span className="ds-flap-fall absolute inset-0 bg-surface-peach leading-11 [clip-path:inset(0_0_50%)]">{was}</span>}
              {flip && <span className="ds-flap-land absolute inset-0 bg-surface-peach leading-11 [clip-path:inset(50%_0_0)]">{ch}</span>}
            </span>
          )
        })}
        {suffix && <span className="block text-fg-accent">{suffix}</span>}
      </span>
    </span>
  )
}

export default FlipCounter

const css = `
@media (prefers-reduced-motion: no-preference) {
  .ds-flap-fall { transform-origin: 50%; backface-visibility: hidden; animation: ds-flap-fall var(--ds-duration-glide) var(--ds-easing-in-out) both; }
  .ds-flap-land { transform-origin: 50%; backface-visibility: hidden; animation: ds-flap-land var(--ds-duration-land) var(--ds-easing-out) var(--ds-duration-glide) both; }
}
@media (prefers-reduced-motion: reduce) { .ds-flap-fall, .ds-flap-land { display: none; } }
@keyframes ds-flap-fall { from { transform: rotateX(0); } to { transform: rotateX(-90deg); filter: brightness(0.8); } }
@keyframes ds-flap-land { from { transform: rotateX(90deg); filter: brightness(0.8); } 70% { transform: rotateX(-8deg); filter: none; } to { transform: rotateX(0); } }
`
