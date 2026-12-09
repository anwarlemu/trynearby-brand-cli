import type { CSSProperties } from 'react'
import { LOGO_PATHS, LOGO_SIZE, type LogoVariant } from '@/lib/logos'
import { cn } from '@/react/lib/cn'

// The logo, from the site's own paths (lib/logos.ts, split from components/Wordmark.tsx, never redrawn): the pin with
// its two ripples (the mark), or the pin and the lettering (the lockup the bar and the footer set). Color is the
// brand's: an orange pin and lettering with a peach outer ripple, the same on cream and on ink. Ink and cream are one
// color, for print and for reversing out of orange. `blink` closes the pin's eyes now and then (the site's blinking
// pin, every 4.2s; still with reduced motion). Size it by `height` (px; the bar's lockup is 28); its width follows.
export type LogoTone = 'color' | 'ink' | 'cream'

export interface LogoProps {
  /** mark (the pin) or horizontal (the pin and the lettering). */
  variant?: LogoVariant
  /** color (orange and peach), ink or cream. */
  tone?: LogoTone
  /** Height in px (28 is the bar's lockup). */
  height?: number
  /** Close the pin's eyes now and then. */
  blink?: boolean
  /** The accessible name. */
  label?: string
  className?: string
}

const TONES: Record<LogoTone, { outer: string; inner: string; eyes: string }> = {
  color: { outer: 'fill-surface-peach', inner: 'fill-surface-accent', eyes: 'fill-(--ds-color-cream)' },
  ink: { outer: 'fill-(--ds-color-ink)', inner: 'fill-(--ds-color-ink)', eyes: 'fill-(--ds-color-cream)' },
  cream: { outer: 'fill-(--ds-color-cream)', inner: 'fill-(--ds-color-cream)', eyes: 'fill-surface-accent' },
}

export function Logo({ variant = 'horizontal', tone = 'color', height = 28, blink = false, label = 'TryNearby', className }: LogoProps) {
  const size = LOGO_SIZE[variant] ?? LOGO_SIZE.horizontal
  const t = TONES[tone] ?? TONES.color
  const style: CSSProperties = { height: `${height}px`, width: `${Math.round(((height * size.width) / size.height) * 100) / 100}px` }
  return (
    <>
      {blink && <style href="ds-logo" precedence="ds">{css}</style>}
      <svg data-ds="logo" role="img" aria-label={label} viewBox={`0 0 ${size.width} ${size.height}`} style={style} className={cn('block shrink-0 overflow-visible', className)}>
        <path className={t.outer} d={LOGO_PATHS.ringOuter} />
        <path className={t.inner} d={LOGO_PATHS.ringInner} />
        {blink
          ? <><path className={t.inner} d={LOGO_PATHS.pin} /><path className={cn('ds-logo-eyes', t.eyes)} d={LOGO_PATHS.eyes} /></>
          : <path className={t.inner} fillRule="evenodd" d={LOGO_PATHS.pin + LOGO_PATHS.eyes} />}
        {variant === 'horizontal' && LOGO_PATHS.letters.map((d) => <path key={d.slice(0, 16)} className={t.inner} d={d} />)}
      </svg>
    </>
  )
}

export default Logo

const css = `
.ds-logo-eyes { transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: no-preference) { .ds-logo-eyes { animation: ds-logo-blink 4.2s var(--ds-easing-in-out) infinite; } }
@keyframes ds-logo-blink { 0%, 92%, 100% { transform: none; } 95% { transform: scaleY(0.12); } }
`
