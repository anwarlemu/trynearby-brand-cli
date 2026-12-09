import type { CSSProperties } from 'react'
import { artSrc } from '@/lib/art'
import { cn } from '@/react/lib/cn'

// The site's neighborhood (components/Neighborhood.tsx): a row of drawn houses standing on one line, their windows
// lighting up one house after another, as word gets around. Each house holds its lit twin over it; the lit one fades on
// for about two seconds of a 7.2s cycle, 1.2s after the house before it. With reduced motion every other house stays lit.
export type NeighborhoodHouse = 'house-left' | 'houses' | 'house-tall' | 'house-right'

export interface NeighborhoodProps {
  /** The houses, left to right. */
  houses?: NeighborhoodHouse[]
  /** Where the drawings are served. */
  artBase?: string
  className?: string
}

export function Neighborhood({ houses = ['house-left', 'houses', 'house-tall', 'house-right'], artBase, className }: NeighborhoodProps) {
  return (
    <div data-ds="neighborhood" aria-hidden="true" className={cn('flex w-full items-end justify-center gap-4', className)}>
      <style href="ds-neighborhood" precedence="ds">{css}</style>
      {houses.map((h, i) => (
        <div key={`${h}-${i}`} className="ds-home grid min-w-0 flex-[1_1_0]" style={{ '--n': i } as CSSProperties}>
          <img src={artSrc(h, artBase)} alt="" className="col-start-1 row-start-1 block h-auto w-full" />
          <img src={artSrc(`${h}-lit`, artBase)} alt="" className="ds-home-lit col-start-1 row-start-1 block h-auto w-full opacity-0" />
        </div>
      ))}
    </div>
  )
}

export default Neighborhood

const css = `
@media (prefers-reduced-motion: no-preference) {
  .ds-home-lit { animation: ds-home-lit 7.2s var(--ds-easing-out) infinite; animation-delay: calc(var(--n) * 1.2s); }
}
@media (prefers-reduced-motion: reduce) { .ds-home:nth-child(odd of .ds-home) .ds-home-lit { opacity: 1; } }
@keyframes ds-home-lit { 0% { opacity: 0; } 5%, 32% { opacity: 1; } 46%, 100% { opacity: 0; } }
`
