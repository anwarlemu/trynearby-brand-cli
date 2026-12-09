import { ArrowRight } from 'lucide-react'
import { artSrc } from '@/lib/art'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

// A one-line ask (the home page's .share): a peach or lavender card in a 2px ink outline with the wide drawn corner and
// a 4px ink shadow; a drawing on the left, a Parkinsans title over a soft line, and two buttons on the right (the dark
// one with an arrow, then a white one). Stacks on phones.
export interface BannerProps {
  title: string
  text?: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string }
  /** The drawing (brand/art name). */
  art?: string
  tone?: 'peach' | 'lavender'
  artBase?: string
  className?: string
}

export function Banner({ title, text, primary, secondary, art, tone = 'peach', artBase, className }: BannerProps) {
  return (
    <aside data-ds="banner" className={cn('flex w-full items-center gap-6 rounded-container border-2 border-edge-strong px-7 py-5 shadow-ds-card max-md:flex-col max-md:items-start', tone === 'lavender' ? 'bg-surface-lavender' : 'bg-surface-peach', className)}>
      {art && <img src={artSrc(art, artBase)} alt="" className="block h-16 w-22 shrink-0 object-contain" />}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="type-heading-4 text-fg">{title}</h2>
        {text && <p className="type-ui text-fg-soft">{text}</p>}
      </div>
      {(primary || secondary) && (
        <div className="flex shrink-0 flex-wrap gap-3">
          {primary && <Button href={primary.href} size="sm">{primary.label}<ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} /></Button>}
          {secondary && <Button href={secondary.href} variant="secondary" size="sm">{secondary.label}</Button>}
        </div>
      )}
    </aside>
  )
}

export default Banner
