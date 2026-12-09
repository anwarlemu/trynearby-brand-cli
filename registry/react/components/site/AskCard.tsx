'use client'
import type { FormEvent } from 'react'
import { artSrc } from '@/lib/art'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

// "Still have a question?" (the home page's .ask): a lavender card in a 2px ink outline with the wide drawn corner and a
// 6px ink shadow. Left: a drawing, the title at the section size and a line of copy. Right: name and email side by side,
// a message, and the orange submit across the full width. Fields are white with a 2px ink ring and an 8px corner; under
// the pointer they turn cream; focused, an orange slab drops under them. onSubmit gets the values; the page sends them.
export interface AskCardProps {
  title?: string
  text?: string
  /** A drawing above the title (brand/art name). */
  art?: string
  submitLabel?: string
  onSubmit?: (values: { name: string; email: string; message: string }) => void
  artBase?: string
  className?: string
}

const FIELD = 'h-control-field w-full rounded-field border-0 bg-surface-raised px-4 type-input text-fg shadow-[inset_0_0_0_2px_var(--ds-color-ink)] outline-none transition-[box-shadow,background-color] duration-150 ease-out placeholder:text-fg-faint hover:not-focus:bg-surface-hover focus:shadow-[inset_0_0_0_2px_var(--ds-color-ink),var(--ds-shadow-field-focus)]'

export function AskCard({ title = 'Still have a question?', text, art, submitLabel = 'Send message', onSubmit, artBase, className }: AskCardProps) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    onSubmit?.({ name: String(f.get('name') ?? ''), email: String(f.get('email') ?? ''), message: String(f.get('message') ?? '') })
  }
  return (
    <section data-ds="ask-card" className={cn('grid w-full items-center gap-10 rounded-container border-2 border-edge-strong bg-surface-lavender p-14 shadow-ds-panel max-md:p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]', className)}>
      <div className="flex flex-col items-start gap-6">
        {art && <img src={artSrc(art, artBase)} alt="" className="block h-24 w-auto" />}
        <h2 className="type-section text-fg">{title}</h2>
        {text && <p className="max-w-88 type-body text-fg">{text}</p>}
      </div>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-2 type-ui-strong text-fg">Name<input name="name" autoComplete="name" placeholder="Your name" className={FIELD} /></label>
          <label className="flex flex-col gap-2 type-ui-strong text-fg">Email<input name="email" type="email" autoComplete="email" placeholder="you@acme.com" className={FIELD} /></label>
        </div>
        <label className="flex flex-col gap-2 type-ui-strong text-fg">Message<textarea name="message" rows={4} placeholder="How can we help you?" className={cn(FIELD, 'h-auto resize-y py-3')} /></label>
        <Button type="submit" variant="accent" size="form" className="mt-2 w-full">{submitLabel}</Button>
      </form>
    </section>
  )
}

export default AskCard
