import { FlipCounter } from '@/react/components/visuals/FlipCounter'
import { cn } from '@/react/lib/cn'

// The hero's figures (the site's dl.stats): a row of numbers in Parkinsans (32px, 24 on phones), each over a 16px
// line in soft ink, centered in equal columns. One of them can be live: it sits on the flip counter's tiles.
export interface Stat {
  /** The figure as written ("200+"). */
  value?: string
  /** A live count on flip tiles, in place of `value`. */
  live?: number
  label: string
}

export interface StatsProps {
  stats: Stat[]
  className?: string
}

export function Stats({ stats, className }: StatsProps) {
  return (
    <dl data-ds="stats" className={cn('grid w-full grid-cols-3 gap-6 text-center max-sm:grid-cols-1 max-sm:gap-8', className)}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-2">
          <dd className="order-1 flex min-h-12 items-end type-figure text-fg">{typeof s.live === 'number' ? <FlipCounter value={s.live} /> : s.value}</dd>
          <dt className="order-2 type-ui text-fg-soft">{s.label}</dt>
        </div>
      ))}
    </dl>
  )
}

export default Stats
