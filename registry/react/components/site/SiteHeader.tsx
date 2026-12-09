'use client'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from '@/react/components/visuals/Logo'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

// The site's bar (components/sections/Nav.tsx, styles/nav.css): 68px on the cream page, an ink line under it once the
// page scrolls. Left: the 28px lockup, a short divider, then menus (16px, soft ink, a skeleton fill under the pointer
// and while open) that drop a white panel in a 2px ink outline with the drawn corner and a soft lift: a list of links
// (a Parkinsans title over a 13px line) beside a peach panel with a drawing. Right: quiet links, a divider, and the small
// dark button. Under 768 the menus and links fold into a toggle that opens them as one list under the bar. The chevron
// turns while its menu is open; nothing else moves.
export interface SiteHeaderLink {
  label: string
  href: string
  /** One line under the label, in a menu. */
  description?: string
}

export interface SiteHeaderMenu {
  label: string
  links: SiteHeaderLink[]
  /** A drawing beside the links (brand/art name), on peach. */
  art?: string
}

export interface SiteHeaderProps {
  /** Menus, left of the bar. */
  menus?: SiteHeaderMenu[]
  /** Quiet links, right. */
  links?: SiteHeaderLink[]
  /** The dark button, right. */
  primary?: SiteHeaderLink
  /** Where the lockup goes. */
  homeHref?: string
  /** Where the drawings are served (the brand's asset base). */
  artBase?: string
  /** Pinned to the top of the window, an ink line arriving as the page scrolls under it. */
  fixed?: boolean
  className?: string
}

const LINK = 'inline-flex h-control-sm items-center rounded-field px-3 type-ui text-fg-soft whitespace-nowrap transition-[background-color,color] duration-150 ease-out hover:bg-action-ghost-hover hover:text-fg active:text-fg active:transition-none'

export function SiteHeader({ menus = [], links = [], primary, homeHref = '/', artBase = '/trynearby-ds/art', fixed = false, className }: SiteHeaderProps) {
  const [open, setOpen] = useState<number | null>(null)
  const [phone, setPhone] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!fixed) return
    const read = () => setScrolled(window.scrollY > 8)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [fixed])
  useEffect(() => {
    if (open === null && !phone) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setPhone(false) } }
    const onDown = (e: PointerEvent) => { if (root.current && !e.composedPath().includes(root.current)) setOpen(null) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [open, phone])
  return (
    <header ref={root} data-ds="site-header" data-scrolled={scrolled ? 'true' : 'false'} className={cn('z-30 w-full border-b bg-surface transition-[border-color] duration-200 ease-out', scrolled ? 'border-edge' : 'border-transparent', fixed ? 'fixed inset-x-0 top-0' : 'relative', className)}>
      <div className="mx-auto flex h-(--ds-size-header) w-full max-w-(--ds-layout-page) items-center gap-6 px-(--ds-layout-gutter)">
        <a href={homeHref} aria-label="Home" className="flex shrink-0 items-center" onClick={() => setPhone(false)}>
          <Logo variant="horizontal" height={28} />
        </a>
        {menus.length > 0 && <span aria-hidden="true" className="h-6 w-px bg-edge-surface max-md:hidden" />}
        <nav aria-label="Sections" className="flex items-center gap-1 max-md:hidden">
          {menus.map((m, i) => (
            <div key={m.label} className="relative">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className={cn(LINK, 'cursor-pointer gap-1 pr-2', open === i && 'bg-action-ghost-hover text-fg')}>
                {m.label}
                <ChevronDown aria-hidden="true" size={16} strokeWidth={2} className={cn('transition-transform duration-200 ease-out motion-reduce:transition-none', open === i && 'rotate-180')} />
              </button>
              {open === i && (
                <div className="ds-header-panel absolute top-full left-0 mt-2 flex w-max gap-1 rounded-container border-2 border-edge-strong bg-surface-raised p-1 shadow-ds-float">
                  <ul className="grid w-80 content-start gap-1 p-1">
                    {m.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="grid gap-0.5 rounded-field p-3 transition-[background-color] duration-150 ease-out hover:bg-action-ghost-hover">
                          <span className="type-label text-fg">{l.label}</span>
                          {l.description && <span className="type-caption text-fg-soft">{l.description}</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                  {m.art && (
                    <div className="flex w-56 items-end justify-center rounded-field bg-surface-peach p-6">
                      <img src={`${artBase}/${m.art}.svg`} alt="" className="h-auto w-full" />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {links.map((l, i) => (
            <span key={l.href} className="flex items-center gap-2 max-md:hidden">
              {i > 0 && <span aria-hidden="true" className="h-6 w-px bg-edge-surface" />}
              <a href={l.href} className={LINK}>{l.label}</a>
            </span>
          ))}
          {primary && <Button href={primary.href} size="sm" className="ml-4 max-md:ml-0">{primary.label}</Button>}
          {(menus.length > 0 || links.length > 0) && (
            <div className="flex md:hidden">
              <Button variant="ghost" size="sm" icon aria-expanded={phone} aria-label={phone ? 'Close menu' : 'Menu'} onClick={() => setPhone(!phone)}>
                {phone ? <X aria-hidden="true" size={20} strokeWidth={2} /> : <Menu aria-hidden="true" size={20} strokeWidth={2} />}
              </Button>
            </div>
          )}
        </div>
      </div>
      {phone && (
        <nav aria-label="Menu" className="ds-header-panel border-t border-edge bg-surface px-(--ds-layout-gutter) pt-2 pb-6 md:hidden">
          {menus.map((m) => (
            <div key={m.label} className="border-b border-edge py-4">
              <p className="type-heading-4 text-fg">{m.label}</p>
              <ul className="mt-2 grid gap-1">
                {m.links.map((l) => <li key={l.href}><a href={l.href} className={cn(LINK, 'w-full')}>{l.label}</a></li>)}
              </ul>
            </div>
          ))}
          <ul className="grid gap-1 pt-4">
            {links.map((l) => <li key={l.href}><a href={l.href} className={cn(LINK, 'w-full')}>{l.label}</a></li>)}
          </ul>
        </nav>
      )}
      <style href="ds-site-header" precedence="ds">{css}</style>
    </header>
  )
}

export default SiteHeader

const css = `
@media (prefers-reduced-motion: no-preference) { .ds-header-panel { animation: ds-header-in var(--ds-duration-enter) var(--ds-easing-out); } }
@keyframes ds-header-in { from { opacity: 0; transform: translateY(-4px); } }
`
