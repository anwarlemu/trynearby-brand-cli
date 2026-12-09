'use client'
import { X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { useControllable } from '@/react/hooks/useControllable'
import { useSheet } from '@/react/hooks/useSheet'

// A panel at an edge of the screen over the page, for details, filters or settings beside what someone is doing: the
// card's white fill with a 2px ink outline on its inner edge, no shadow. 384px wide at the right (the default) or
// left, the screen on a phone; full width at the top or bottom. A Parkinsans title and a muted line, a close
// button, the body scrolling on its own, and buttons at the foot. It is modal: the page dims under the scrim and stays
// inert, focus stays inside. It slides in from its edge over 360ms on the drawer curve and leaves in 240ms; Escape
// closes it at once; focus returns to what opened it. Reduced motion fades it instead. `open` with `onOpenChange`.
export type SheetSide = 'right' | 'left' | 'top' | 'bottom'

export interface SheetProps {
  /** The title, and the panel's name. */
  title: string
  /** A line under the title. */
  description?: string
  /** The edge it comes from. */
  side?: SheetSide
  /** Whether it is showing (with onOpenChange). */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Buttons at the foot. */
  foot?: ReactNode
  /** The body. */
  children?: ReactNode
}

export function Sheet({ title, description, side = 'right', open: given, defaultOpen = false, onOpenChange, foot, children }: SheetProps) {
  const [open, setOpen] = useControllable(given, defaultOpen, onOpenChange)
  const dialog = useRef<HTMLDialogElement | null>(null)
  const { shown, onCancel, onClick } = useSheet(dialog, open, setOpen)
  return (
    <dialog data-ds="sheet" ref={dialog} className="ds-sheet" data-side={side} data-shown={shown || undefined} aria-label={title} tabIndex={-1} onCancel={onCancel} onClick={onClick}>
      <style href="ds-sheet" precedence="ds">{css}</style>
      <div className="flex shrink-0 items-start gap-4 px-6 pt-6 pb-4">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h2 className="type-heading-4 text-fg">{title}</h2>
          {description && <p className="type-ui text-fg-muted">{description}</p>}
        </div>
        <button type="button" className="-mt-1.5 -mr-2 inline-flex size-control-sm shrink-0 cursor-pointer items-center justify-center rounded-control text-fg-muted transition-[background-color,color] duration-150 ease-standard hover:bg-action-ghost-hover hover:text-fg max-md:size-control-touch" aria-label="Close" onClick={() => setOpen(false)}><X size={16} strokeWidth={1.5} aria-hidden="true" /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 fade-y" data-sheet-body="">
        {children}
      </div>
      {foot && <div className="flex shrink-0 justify-end gap-2 border-t border-edge px-6 py-4">{foot}</div>}
    </dialog>
  )
}

export default Sheet

const css = `
.ds-sheet { position: fixed; margin: 0; padding: 0; max-width: none; max-height: none; border: 0 solid var(--ds-color-ink); background: var(--ds-color-surface-raised); color: var(--ds-color-fg); font-family: var(--ds-font-text); font-size: var(--ds-text-ui); line-height: var(--ds-text-ui-leading); transition: transform var(--ds-duration-enter) var(--ds-easing-drawer), opacity var(--ds-duration-enter) var(--ds-easing-drawer); }
.ds-sheet[open] { display: flex; flex-direction: column; }
.ds-sheet:focus { outline: none; }
.ds-sheet[data-side="right"] { inset: 0 0 0 auto; width: min(24rem, 100vw); height: 100dvh; border-left-width: var(--ds-border-ink); transform: translateX(100%); }
.ds-sheet[data-side="left"] { inset: 0 auto 0 0; width: min(24rem, 100vw); height: 100dvh; border-right-width: var(--ds-border-ink); transform: translateX(-100%); }
.ds-sheet[data-side="top"] { inset: 0 0 auto 0; width: 100vw; max-height: 100dvh; border-bottom-width: var(--ds-border-ink); transform: translateY(-100%); }
.ds-sheet[data-side="bottom"] { inset: auto 0 0 0; width: 100vw; max-height: 100dvh; border-top-width: var(--ds-border-ink); transform: translateY(100%); }
.ds-sheet[data-shown] { transform: none; transition-duration: var(--ds-duration-entrance); }
.ds-sheet::backdrop { background: var(--ds-color-scrim); opacity: 0; transition: opacity var(--ds-duration-enter) var(--ds-easing-standard); }
.ds-sheet[data-shown]::backdrop { opacity: 1; transition-duration: var(--ds-duration-entrance); }
@media (prefers-reduced-motion: reduce) {
  .ds-sheet[data-side] { transform: none; opacity: 0; }
  .ds-sheet[data-side][data-shown] { opacity: 1; }
}
`
