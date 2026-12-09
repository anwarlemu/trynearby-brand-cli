import { html, nothing } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

// Badge.tsx as <tn-badge>: a short label in 12px capitals, square. default is the quiet fill with a white label,
// secondary the plate, outline an ink line with a dim label, destructive a red wash. `dot` leads it with a small round
// dot, white (on) or mid (off).
export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'ink'
export type BadgeDot = 'on' | 'off'
const VARIANTS: Record<BadgeVariant, string> = {
	default: 'border-edge-strong bg-surface-peach text-fg shadow-ds-tile',
	secondary: 'border-edge-strong bg-surface-lavender text-fg shadow-ds-tile',
	outline: 'border-edge-strong bg-surface-raised text-fg shadow-ds-tile',
	destructive: 'border-edge-strong bg-surface-danger text-fg-danger shadow-ds-tile',
	ink: 'border-transparent bg-surface-inverse text-fg-inverse',
}
const DOTS: Record<BadgeDot, string> = {
	on: 'bg-surface-accent ring-[1.5px] ring-(--ds-color-ink)',
	off: 'bg-surface-raised ring-[1.5px] ring-(--ds-color-ink)',
}

/**
 * @summary A short label for a state or a kind, in capitals.
 * @slot - The word.
 */
export class Badge extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { variant: { reflect: true }, dot: {} }

	/** default (peach), secondary (lavender), outline (white), destructive or ink. */
	variant: BadgeVariant = 'default'
	/** A small dot before the word: on (orange) or off (white). */
	dot?: BadgeDot

	render() {
		const dot = this.dot && DOTS[this.dot]
		return html`<span data-ds="badge" class=${['inline-flex h-7 shrink-0 items-center gap-2 rounded-full border-2 px-3 type-label whitespace-nowrap', VARIANTS[this.variant] ?? VARIANTS.default].join(' ')}>${dot ? html`<span class=${['size-2.5 shrink-0 rounded-full', dot].join(' ')} aria-hidden="true"></span>` : nothing}<slot></slot></span>`
	}
}

define('badge', Badge)
