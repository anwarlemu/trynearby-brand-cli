import { artSrc } from '@/lib/art'
import { cn } from '@/react/lib/cn'

// An owner's word, big (the home page's .oq): a drawn scene above (the drawings stand on one line), the quote in
// Parkinsans at 40px (24 on phones) with its turn in orange on a line of its own, then the person: a round face in a 2px
// ink ring (or their initial on peach), their name in Parkinsans and their role in soft ink.
export interface QuoteProps {
  /** The quote, without its marks. */
  quote: string
  /** The line that turns it, in orange. */
  turn?: string
  name: string
  role?: string
  /** Their picture. */
  face?: string
  /** Drawings above the quote (brand/art names). */
  scene?: string[]
  artBase?: string
  className?: string
}

export function Quote({ quote, turn, name, role, face, scene = [], artBase, className }: QuoteProps) {
  return (
    <figure data-ds="quote" className={cn('mx-auto flex w-full max-w-(--ds-layout-content) flex-col items-center gap-8 px-(--ds-layout-gutter) text-center', className)}>
      {scene.length > 0 && (
        <div aria-hidden="true" className="flex h-56 items-end justify-center gap-10 max-sm:h-32 max-sm:gap-4">
          {scene.map((n, i) => <img key={n + i} src={artSrc(n, artBase)} alt="" className="block h-full w-auto" />)}
        </div>
      )}
      <blockquote className="flex flex-col gap-4 type-heading-2 text-fg">
        <p>“{quote}{turn ? '' : '”'}</p>
        {turn && <p className="text-fg-accent">{turn}”</p>}
      </blockquote>
      <figcaption className="flex flex-col items-center gap-1">
        {face
          ? <img src={face} alt="" className="mb-2 size-12 rounded-full border-2 border-edge-strong bg-surface-raised object-cover" />
          : <span aria-hidden="true" className="mb-2 flex size-12 items-center justify-center rounded-full border-2 border-edge-strong bg-surface-peach type-label text-fg">{name.slice(0, 1)}</span>}
        <strong className="type-heading-4 text-fg">{name}</strong>
        {role && <span className="type-ui text-fg-soft">{role}</span>}
      </figcaption>
    </figure>
  )
}

export default Quote
