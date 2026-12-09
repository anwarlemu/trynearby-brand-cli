import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsFormElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

// The site's buttons (styles/controls.css .btn): Parkinsans 600 at 16px in a 2.5px ink outline with the drawn corner and
// a hard ink shadow. primary is ink with cream type and an orange slab inside its shadow (.btn-ink, "Start growing
// today"); accent is orange (.btn-accent, a form's submit); lavender is the creator button; secondary is white
// (.btn-ghost, "Share"); ghost is a bare link that takes the skeleton fill under the pointer (the bar's links). Under the
// pointer a button lifts 1px up and left in 150ms and its shadow grows; pressed, it drops 2px onto a 1px shadow on the
// first frame. The icon beside a label never moves. Sizes: xs (28px), sm (40px, 2px outline, the bar's), md (48px),
// lg (48px, wider) and form (48px, full width); `icon` makes it square. Disabled fades to 60% with no shadow.
export type ButtonVariant = 'primary' | 'accent' | 'lavender' | 'secondary' | 'ghost'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'form'

// The attributes that move from the element to its inner button, by property.
const MOVED = ['aria-expanded', 'aria-haspopup', 'aria-controls']
const FIELD: Record<string, 'expanded' | 'haspopup' | 'controls'> = { 'aria-expanded': 'expanded', 'aria-haspopup': 'haspopup', 'aria-controls': 'controls' }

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

/** The same class list as Button.tsx's buttonClasses, for elements that draw a link as a button. */
export function buttonClasses({ variant = 'primary', size = 'md', icon = false }: { variant?: ButtonVariant; size?: ButtonSize; icon?: boolean } = {}) {
	return ['inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control whitespace-nowrap select-none transition-[background-color,color,box-shadow,translate] duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none', SIZES[size], icon ? SQUARE[size] : PADDING[size], VARIANTS[variant]].join(' ')
}

/**
 * @summary An action: primary (the plate) by default, secondary (quiet) or ghost; `icon` for a square icon button.
 * @slot - The label, with a Lucide icon beside it if any.
 * @fires click - When pressed (the native click, from the inner button).
 * @csspart control - The inner button or link.
 */
export class Button extends DsFormElement {
	static styles = [DsFormElement.styles, styles]
	// Layout classes on the element (w-full, ml-auto) land on the box it draws, as on the React root.
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[part~="control"]'))
	static properties = {
		variant: { reflect: true },
		size: { reflect: true },
		icon: { type: Boolean },
		href: {},
		type: {},
		disabled: { type: Boolean, reflect: true },
		label: { attribute: 'aria-label' },
		description: { attribute: 'aria-description' },
		expanded: { attribute: false },
		haspopup: { attribute: false },
		controls: { attribute: false },
		rootName: { attribute: false },
	}
	static get observedAttributes() {
		return [...super.observedAttributes, ...MOVED]
	}

	/** primary (ink on an orange slab), accent (orange), lavender, secondary (white) or ghost (bare). */
	variant: ButtonVariant = 'primary'
	/** xs (28px), sm (40px, the bar's), md (48px, the site's), lg (48px, wider) or form (48px, full width). */
	size: ButtonSize = 'md'
	/** A square icon button (put the name in aria-label). */
	icon = false
	/** Renders a link. */
	href?: string
	type: 'button' | 'submit' | 'reset' = 'button'
	disabled = false
	/** The name for assistive tech, passed to the inner button (aria-label on the element). */
	label?: string
	/** A description for assistive tech, passed to the inner button (aria-description on the element). */
	description?: string
	/** Whether what it opens is open (the aria-expanded attribute). */
	expanded?: string
	/** What it opens: dialog, menu, listbox (the aria-haspopup attribute). */
	haspopup?: string
	/** The id of what it opens (the aria-controls attribute). */
	controls?: string
	/** The data-ds its box says: button, or the name of an item drawn as a button. */
	rootName = 'button'

	attributeChangedCallback(name: string, old: string | null, value: string | null) {
		const field = FIELD[name]
		if (!field) return super.attributeChangedCallback(name, old, value)
		if (value === null) return
		this[field] = value
		this.removeAttribute(name)
	}
	protected updated(changed: Map<PropertyKey, unknown>) {
		super.updated(changed)
		const inner = this.renderRoot.querySelector('button, a') as (HTMLElement & { ariaControlsElements?: Element[] | null }) | null
		if (inner && changed.has('controls') && 'ariaControlsElements' in inner) {
			const target = this.controls ? (this.getRootNode() as Document | ShadowRoot).getElementById?.(this.controls) : null
			inner.ariaControlsElements = target ? [target] : null
		}
	}

	private onClick() {
		if (this.inactive || this.href) return
		if (this.type === 'submit') this.form?.requestSubmit()
		else if (this.type === 'reset') this.form?.reset()
	}

	render() {
		const size = SIZES[this.size] ? this.size : 'md'
		const classes = [
			'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control whitespace-nowrap select-none transition-[background-color,color,box-shadow,translate] duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none',
			SIZES[size],
			this.icon ? SQUARE[size] : PADDING[size],
			VARIANTS[this.variant] ?? VARIANTS.primary,
		].join(' ')
		return this.href
			? html`<a data-ds="${this.rootName}" part="control" href=${this.href} class=${classes} aria-label=${ifDefined(this.label)} aria-description=${ifDefined(this.description)} aria-expanded=${ifDefined(this.expanded)} aria-haspopup=${ifDefined(this.haspopup as never)}><slot></slot></a>`
			: html`<button data-ds="${this.rootName}" part="control" type="button" ?disabled=${this.inactive} class=${classes} aria-label=${ifDefined(this.label)} aria-description=${ifDefined(this.description)} aria-expanded=${ifDefined(this.expanded)} aria-haspopup=${ifDefined(this.haspopup as never)} @click=${this.onClick}><slot></slot></button>`
	}
}

define('button', Button)
