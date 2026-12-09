import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

// The site's footer (components/sections/Footer.tsx): an ink line, then the brand on the left (the 32px lockup, a short
// line about the company in soft ink, the social links and the legal line at 13px) and columns of links on the right,
// each under a 13px Parkinsans head; a link can carry a peach badge ("Get $500"). Links are soft ink and turn ink under
// the pointer. Below, a street of drawings stands on the page's bottom edge (the site's noodle bar, taco truck and cafe).
export interface SiteFooterLink {
  label: string
  href: string
  /** A small peach badge after the label. */
  badge?: string
}

export interface SiteFooterColumn {
  title: string
  links: SiteFooterLink[]
}

export interface SiteFooterProps {
  /** A line or two about the company, under the lockup. */
  about?: string
  /** Columns of links, right. */
  columns?: SiteFooterColumn[]
  /** Social links under the about line (their names are the links). */
  social?: SiteFooterLink[]
  /** The legal line: the first item is plain text (the copyright), the rest links. */
  legal?: SiteFooterLink[]
  /** Drawings along the bottom edge (brand/art names), left to right. */
  street?: string[]
  /** Where the drawings are served. */
  artBase?: string
  homeHref?: string
  className?: string
}

const LINK = 'inline-flex min-h-8 items-center gap-2 type-ui text-fg-soft transition-[color] duration-150 ease-out hover:text-fg active:text-fg active:transition-none'

export function SiteFooter({ about, columns = [], social = [], legal = [], street = [], artBase = '/trynearby-ds/art', homeHref = '/', className }: SiteFooterProps) {
  return (
    <footer data-ds="site-footer" className={cn('w-full overflow-hidden border-t border-edge bg-surface', className)}>
      <div className="mx-auto grid w-full max-w-(--ds-layout-page) gap-12 px-(--ds-layout-gutter) pt-16 pb-12 md:grid-cols-[minmax(0,344px)_1fr] md:justify-between">
        <div className="flex flex-col items-start gap-4">
          <a href={homeHref} aria-label="Home" className="flex"><Logo variant="horizontal" height={32} /></a>
          {about && <p className="max-w-86 type-ui text-fg-soft">{about}</p>}
          {social.length > 0 && (
            <ul className="flex flex-wrap gap-x-6">
              {social.map((l) => <li key={l.href + l.label}><a href={l.href} className={LINK}>{l.label}</a></li>)}
            </ul>
          )}
          {legal.length > 0 && (
            <p className="flex flex-wrap gap-x-4 gap-y-1 type-caption text-fg-soft">
              {legal.map((l, i) => (i === 0 ? <span key={l.label}>{l.label}</span> : <a key={l.href + l.label} href={l.href} className="transition-[color] duration-150 ease-out hover:text-fg">{l.label}</a>))}
            </p>
          )}
        </div>
        {columns.length > 0 && (
          <nav aria-label="Footer" className="flex flex-wrap gap-x-16 gap-y-10 md:justify-end">
            {columns.map((c) => (
              <div key={c.title} className="flex flex-col gap-2">
                <h2 className="type-caption font-(--ds-font-heading) font-(--ds-font-weight-heading) text-fg">{c.title}</h2>
                <ul className="flex flex-col">
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <a href={l.href} className={LINK}>
                        {l.label}
                        {l.badge && <span className="rounded-full bg-surface-peach px-2 type-small font-(--ds-font-weight-medium) text-fg">{l.badge}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
      </div>
      {street.length > 0 && (
        <div aria-hidden="true" className="mx-auto flex w-full max-w-(--ds-layout-page-wide) items-end justify-between gap-4 px-4 pt-8">
          {street.map((name, i) => <img key={name + i} src={`${artBase}/${name}.svg`} alt="" className="block h-auto min-w-0 flex-1 basis-0 max-h-96 object-contain object-bottom" />)}
        </div>
      )}
    </footer>
  )
}

export default SiteFooter
