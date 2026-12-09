import { cn } from '@/react/lib/cn'

// Questions and answers as hanging signs (the home page's .qa-list): each question is a little board on a string from
// an orange nail, cream inside an orange inner border and a 2px ink outline with a 3px ink shadow, tipped a degree one
// way or the other; the answer sits under it in soft ink. Three across, stacked on phones.
export interface Qa { q: string; a: string }

export interface QaSignsProps {
  items: Qa[]
  className?: string
}

const TILT = ['-rotate-1', 'rotate-1', '-rotate-[0.5deg]']

export function QaSigns({ items, className }: QaSignsProps) {
  return (
    <ul data-ds="qa-signs" className={cn('grid w-full gap-x-12 gap-y-14 md:grid-cols-3', className)}>
      {items.map((it, i) => (
        <li key={it.q} className="flex flex-col items-start gap-4">
          <div className="relative pt-6">
            <svg aria-hidden="true" viewBox="0 0 64 28" fill="none" className="absolute top-0 left-1/2 w-16 -translate-x-1/2 stroke-(--ds-color-ink)">
              <path d="M6 27 L32 7 L58 27" strokeWidth="2" strokeLinecap="round" />
              <circle cx="32" cy="6" r="4.5" strokeWidth="1.5" className="fill-surface-accent" />
            </svg>
            <h3 className={cn('rounded-control border-2 border-edge-strong bg-surface px-5 py-3 type-label text-fg shadow-[inset_0_0_0_4px_var(--ds-color-orange),var(--ds-shadow-control)]', TILT[i % 3])}>{it.q}</h3>
          </div>
          <p className="max-w-80 type-ui text-fg-soft">{it.a}</p>
        </li>
      ))}
    </ul>
  )
}

export default QaSigns
