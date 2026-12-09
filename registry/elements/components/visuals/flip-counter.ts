import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

// FlipCounter.tsx as <tn-flip-counter>: each digit on a peach tile; a changed digit flips when the value changes.
const TILE = 'relative block h-12 w-9 overflow-hidden rounded-ds-sm border-2 border-edge-strong bg-surface-peach text-center shadow-ds-tile [perspective:160px] after:absolute after:inset-x-0 after:top-1/2 after:z-1 after:h-px after:bg-edge-surface'

/**
 * @summary A number on split-flap tiles that flip when it changes.
 */
export class FlipCounter extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="flip-counter"]'))
	static properties = { value: { type: Number }, suffix: {}, group: { converter: { fromAttribute: (v: string | null) => v !== 'false' } } }
	/** The number. */
	value = 0
	/** After the number, in orange. */
	suffix?: string
	/** Group thousands with commas. */
	group = true
	private from?: string
	private shown?: string

	willUpdate(changed: Map<string, unknown>) {
		if (changed.has('value') || changed.has('group')) {
			const text = this.text()
			this.from = this.shown ?? text
			this.shown = text
		}
	}
	private text() {
		return this.group ? Math.round(this.value).toLocaleString('en-US') : String(Math.round(this.value))
	}

	render() {
		const text = this.text()
		const old = (this.from ?? text).padStart(text.length, ' ')
		return html`<span data-ds="flip-counter" class="inline-flex items-end type-figure text-fg tabular-nums"><span class="sr-only">${text}${this.suffix ?? ''}</span><span aria-hidden="true" class="inline-flex items-end gap-1">${[...text].map((ch, i) => {
			if (ch === ',') return html`<span class="-mx-0.5 block">,</span>`
			const was = old[i] ?? ch
			const flip = was !== ch
			return html`<span class=${TILE}><span class="absolute inset-0 leading-11">${ch}</span>${flip ? html`<span class="ds-flap-fall absolute inset-0 bg-surface-peach leading-11 [clip-path:inset(0_0_50%)]">${was}</span><span class="ds-flap-land absolute inset-0 bg-surface-peach leading-11 [clip-path:inset(50%_0_0)]">${ch}</span>` : nothing}</span>`
		})}${this.suffix ? html`<span class="block text-fg-accent">${this.suffix}</span>` : nothing}</span></span>`
	}
}

define('flip-counter', FlipCounter)
