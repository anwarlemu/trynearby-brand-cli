import { artSrc } from '@/lib/art'
import { cn } from '@/react/lib/cn'

// How it works, in drawings (the home page's .flow-steps): each step a drawing over a Parkinsans title and a short line
// in soft ink, centered; dotted orange curves join the drawings, dipping and rising in turn. On phones the steps stack
// and the curves go.
export interface Step {
  /** The drawing (brand/art name). */
  art?: string
  title: string
  text?: string
}

export interface StepsProps {
  steps: Step[]
  artBase?: string
  className?: string
}

export function Steps({ steps, artBase, className }: StepsProps) {
  return (
    <ol data-ds="steps" className={cn('flex w-full items-start justify-center max-md:flex-col max-md:items-center max-md:gap-12', className)}>
      {steps.map((s, i) => (
        <li key={s.title} className="contents">
          {i > 0 && (
            <svg aria-hidden="true" viewBox="0 0 120 40" fill="none" className="mt-12 w-24 shrink-0 stroke-surface-accent max-md:hidden">
              <path d={i % 2 ? 'M4 8 C 40 4, 80 36, 116 32' : 'M4 32 C 40 36, 80 4, 116 8'} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" />
            </svg>
          )}
          <div className="flex max-w-64 min-w-0 flex-1 flex-col items-center gap-3 text-center">
            {s.art && <img src={artSrc(s.art, artBase)} alt="" className="mb-3 block h-36 w-auto" />}
            <h3 className="type-heading-4 text-fg">{s.title}</h3>
            {s.text && <p className="type-ui text-fg-soft">{s.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default Steps
