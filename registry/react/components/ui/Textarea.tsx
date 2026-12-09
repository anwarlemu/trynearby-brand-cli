import type { Ref, TextareaHTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'

// Several lines of text, drawn as the Input is: a hairline (white at 20%) on black that turns white on focus, ABC Diatype at 14px
// (16px on phones, so iOS does not zoom), a mid (#909090) placeholder, square corners, 10px 12px inside. It grows by hand
// downward only. `invalid` turns the hairline red. Put it in a Field for its label and description. Every other prop
// lands on the <textarea> (value and onChange as React's own).
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** A red hairline (with the message under it). */
  invalid?: boolean
  /** Visible lines before it scrolls (4). */
  rows?: number
  ref?: Ref<HTMLTextAreaElement>
}

export function Textarea({ invalid, rows = 4, className, ...rest }: TextareaProps) {
  return (
    <textarea
      data-ds="textarea"
      {...rest}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn('block w-full min-w-0 resize-y rounded-field border-2 border-edge-strong bg-surface-raised px-3 py-2.5 type-ui text-fg outline-none transition-[background-color,box-shadow] duration-150 ease-out placeholder:text-fg-faint hover:not-disabled:not-focus-visible:bg-surface-hover focus-visible:shadow-ds-field-focus aria-invalid:bg-surface-danger disabled:cursor-not-allowed disabled:text-fg-faint max-md:text-input pointer-coarse:text-input', className)}
    />
  )
}

export default Textarea
