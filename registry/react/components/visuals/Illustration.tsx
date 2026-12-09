import { ART, artSrc, type ArtName } from '@/lib/art'
import { cn } from '@/react/lib/cn'

// One of the brand's drawings (brand/art): hand-drawn places, people and things in a thick ink line, filled with the
// palette (orange, peach, lavender, a leaf green and a lamp yellow). It keeps its own proportions: give it a width (or
// a height) and the other follows. Decorative unless it says something the words beside it do not: then pass `alt`.
export interface IllustrationProps {
  /** The drawing (lib/art.ts lists them: shop, taco-stand, owner-waving, walker, phone...). */
  name: ArtName
  /** What it shows, when it carries meaning; empty for decoration. */
  alt?: string
  /** Where the drawings are served (the brand's asset base plus /art). */
  base?: string
  /** Load it right away (it is above the fold). */
  eager?: boolean
  className?: string
}

export function Illustration({ name, alt = '', base, eager = false, className }: IllustrationProps) {
  const a = ART[name]
  return <img data-ds="illustration" src={artSrc(name, base)} alt={alt} width={a?.width} height={a?.height} loading={eager ? 'eager' : 'lazy'} decoding="async" className={cn('block h-auto max-w-full', className)} />
}

export default Illustration
