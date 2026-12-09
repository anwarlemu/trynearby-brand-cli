import type { AnchorHTMLAttributes, ButtonHTMLAttributes, Ref } from 'react'
import { cn } from '@/react/lib/cn'

// The site's buttons (styles/controls.css .btn): Parkinsans 600 at 16px in a 2.5px ink outline with the drawn corner and
// a hard ink shadow. primary is ink with cream type and an orange slab inside its shadow (.btn-ink, "Start growing
// today"); accent is orange (.btn-accent, a form's submit); lavender is the creator button; secondary is white
// (.btn-ghost, "Share"); ghost is a bare link that takes the skeleton fill under the pointer (the bar's links). Under the
// pointer a button lifts 1px up and left in 150ms and its shadow grows; pressed, it drops 2px onto a 1px shadow on the
// first frame. The icon beside a label never moves. Sizes: xs (28px), sm (40px, 2px outline, the bar's), md (48px),
// lg (48px, wider) and form (48px, full width); `icon` makes it square. Disabled fades to 60% with no shadow.
export type ButtonVariant = 'primary' | 'accent' | 'lavender' | 'secondary' | 'ghost'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'form'

const VARIANTS: Record<ButtonVariant, string> = {
	primary: 'border-edge-strong bg-action-primary text-action-primary-fg shadow-ds-primary hover:not-disabled:bg-action-primary-hover hover:not-disabled:shadow-ds-primary-hover active:not-disabled:bg-action-primary-press active:not-disabled:shadow-ds-primary-press hover:not-disabled:-translate-x-px hover:not-disabled:-translate-y-px active:not-disabled:translate-x-0.5 active:not-disabled:translate-y-0.5 motion-reduce:hover:not-disabled:translate-none active:transition-none',
	accent: 'border-edge-strong bg-action-accent text-fg-on-accent shadow-ds-control hover:not-disabled:bg-action-accent-hover hover:not-disabled:shadow-ds-control-hover active:not-disabled:shadow-ds-control-press hover:not-disabled:-translate-x-px hover:not-disabled:-translate-y-px active:not-disabled:translate-x-0.5 active:not-disabled:translate-y-0.5 motion-reduce:hover:not-disabled:translate-none active:transition-none',
	lavender: 'border-edge-strong bg-action-lavender text-fg-on-accent shadow-ds-control hover:not-disabled:bg-action-lavender-hover hover:not-disabled:shadow-ds-control-hover active:not-disabled:shadow-ds-control-press hover:not-disabled:-translate-x-px hover:not-disabled:-translate-y-px active:not-disabled:translate-x-0.5 active:not-disabled:translate-y-0.5 motion-reduce:hover:not-disabled:translate-none active:transition-none',
	secondary: 'border-edge-strong bg-action-secondary text-action-secondary-fg shadow-ds-control hover:not-disabled:bg-action-secondary-hover hover:not-disabled:shadow-ds-control-hover active:not-disabled:shadow-ds-control-press hover:not-disabled:-translate-x-px hover:not-disabled:-translate-y-px active:not-disabled:translate-x-0.5 active:not-disabled:translate-y-0.5 motion-reduce:hover:not-disabled:translate-none active:transition-none',
	ghost: 'border-transparent bg-transparent text-fg-soft hover:not-disabled:bg-action-ghost-hover hover:not-disabled:text-fg active:not-disabled:text-fg active:transition-none',
}
const SIZES: Record<ButtonSize, string> = {
	xs: 'h-control-xs gap-1.5 border-2 type-label',
	sm: 'h-control-sm gap-2 border-2 type-label',
	md: 'h-control-md gap-2 border-(length:--ds-border-ink-strong) type-label',
	lg: 'h-control-lg gap-2 border-(length:--ds-border-ink-strong) type-label',
	form: 'h-control-form gap-2 border-2 type-label',
}
// One padding class per button, so a square button's 0 never competes with a label's padding in the stylesheet.
const PADDING: Record<ButtonSize, string> = { xs: 'px-3', sm: 'px-4', md: 'px-6', lg: 'px-8', form: 'px-6' }
const SQUARE: Record<ButtonSize, string> = { xs: 'w-control-xs px-0', sm: 'w-control-sm px-0', md: 'w-control-md px-0', lg: 'w-control-lg px-0', form: 'w-control-form px-0' }

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** primary (ink on an orange slab), accent (orange), lavender, secondary (white) or ghost (bare). */
  variant?: ButtonVariant
  /** xs (28px), sm (40px, the bar's), md (48px, the site's), lg (48px, wider) or form (48px, full width). */
  size?: ButtonSize
  /** A square icon button: put its name in aria-label. */
  icon?: boolean
  /** Renders a link. */
  href?: string
  type?: 'button' | 'submit' | 'reset'
  ref?: Ref<HTMLButtonElement & HTMLAnchorElement>
}

export function buttonClasses({ variant = 'primary', size = 'md', icon }: Pick<ButtonProps, 'variant' | 'size' | 'icon'> = {}) {
  return cn('inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control whitespace-nowrap select-none transition-[background-color,color,box-shadow,translate] duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none', SIZES[size], icon ? SQUARE[size] : PADDING[size], VARIANTS[variant])
}

export function Button({ variant = 'primary', size = 'md', icon, href, type = 'button', disabled, className, children, ref, ...rest }: ButtonProps) {
  const classes = cn(buttonClasses({ variant, size, icon }), className)
  if (href) return <a data-ds="button" ref={ref} href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>
  return <button data-ds="button" ref={ref} type={type} disabled={disabled} className={classes} {...rest}>{children}</button>
}

export default Button
