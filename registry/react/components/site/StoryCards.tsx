import { cn } from '@/react/lib/cn'

// Results from owners (the home page's .stories): cards in a 2px ink outline with the wide drawn corner and a 4px ink
// shadow, in peach, lavender or white in turn. Each: a round face in an ink ring with the name in Parkinsans and the
// place in soft ink, the result as a Parkinsans head (32px, 20 on phones), the owner's words in soft ink, then a dashed
// rule and two figures.
export interface Story {
  name: string
  /** Where ("Acme Tacos · Pasadena"). */
  place?: string
  /** The result, as a head. */
  result: string
  /** Their words, without marks. */
  quote?: string
  stats?: { value: string; label: string }[]
  face?: string
  tone?: 'peach' | 'lavender' | 'white'
}

export interface StoryCardsProps {
  stories: Story[]
  className?: string
}

const TONES = ['peach', 'lavender', 'white'] as const
const FILL = { peach: 'bg-surface-peach', lavender: 'bg-surface-lavender-soft', white: 'bg-surface-raised' }

export function StoryCards({ stories, className }: StoryCardsProps) {
  return (
    <ul data-ds="story-cards" className={cn('grid w-full gap-5 md:grid-cols-3', className)}>
      {stories.map((s, i) => (
        <li key={s.name + i} className={cn('flex flex-col gap-5 rounded-container border-2 border-edge-strong p-5 shadow-ds-card', FILL[s.tone ?? TONES[i % 3]])}>
          <div className="flex items-center gap-3">
            {s.face
              ? <img src={s.face} alt="" className="size-14 shrink-0 rounded-full border-2 border-edge-strong bg-surface-raised object-cover" />
              : <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-edge-strong bg-surface-raised type-heading-4 text-fg">{s.name.slice(0, 1)}</span>}
            <span className="flex flex-col">
              <span className="type-label text-fg">{s.name}</span>
              {s.place && <span className="type-ui text-fg-soft">{s.place}</span>}
            </span>
          </div>
          <p className="type-heading-3 text-fg">{s.result}</p>
          {s.quote && <blockquote className="type-body text-fg-soft">“{s.quote}”</blockquote>}
          {s.stats && s.stats.length > 0 && (
            <dl className="mt-auto flex gap-8 border-t-2 border-dashed border-edge-surface pt-4">
              {s.stats.map((t) => (
                <div key={t.label} className="flex flex-col">
                  <dd className="order-1 type-heading-4 text-fg">{t.value}</dd>
                  <dt className="order-2 type-ui text-fg-soft">{t.label}</dt>
                </div>
              ))}
            </dl>
          )}
        </li>
      ))}
    </ul>
  )
}

export default StoryCards
