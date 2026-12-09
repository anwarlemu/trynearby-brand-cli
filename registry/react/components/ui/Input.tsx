import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '@/react/lib/cn'

// A text field on black: a hairline (white at 20%) that turns white on focus, ABC Diatype at 14px (16px on phones, so iOS does
// not zoom), a mid (#909090) placeholder and square corners. Sizes follow the button's: sm 32px, md 40px, lg 48px.
// `invalid` turns the hairline red. Every other prop lands on the <input> (value and onChange as React's own).
export type InputSize = 'sm' | 'md' | 'lg'

const SIZES: Record<InputSize, string> = { sm: 'h-control-sm px-2.5', md: 'h-control-md px-3', lg: 'h-control-lg px-4' }

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** sm (32px), md (40px) or lg (48px). */
  size?: InputSize
  /** A red hairline (with the message beside it). */
  invalid?: boolean
  ref?: Ref<HTMLInputElement>
}

export function Input({ size = 'md', invalid, className, ...rest }: InputProps) {
  return (
    <input
      data-ds="input"
      {...rest}
      aria-invalid={invalid || undefined}
      className={cn('w-full min-w-0 rounded-field border-2 border-edge-strong bg-surface-raised type-ui text-fg outline-none transition-[background-color,box-shadow] duration-150 ease-out placeholder:text-fg-faint hover:not-disabled:not-focus-visible:bg-surface-hover focus-visible:shadow-ds-field-focus aria-invalid:bg-surface-danger disabled:cursor-not-allowed disabled:text-fg-faint max-md:text-input pointer-coarse:text-input', SIZES[size], className)}
    />
  )
}

export default Input
