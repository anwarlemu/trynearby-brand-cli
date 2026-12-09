import { html, nothing } from 'lit'
import { unsafeSVG } from 'lit/directives/unsafe-svg.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { chalkFilter, ringCircles, ringList, startClickRipples } from '@/lib/rings'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

// ChalkRings.tsx as <tn-chalk-rings>: the chalk rings, two layers turning slowly; `pin` sets the blinking pin at the
// center; `ripples` starts the click ripples on the page.

/**
 * @summary The chalk rings around the pin.
 */
export class ChalkRings extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="chalk-rings"]'))
	static properties = { rings: { type: Number }, start: { type: Number }, gap: { type: Number }, stroke: { type: Number }, onColor: { type: Boolean, attribute: 'on-color' }, turning: { converter: { fromAttribute: (v: string | null) => v !== 'false' } }, pin: { type: Number }, ripples: { type: Boolean } }
	/** How many rings. */
	rings = 7
	/** The first ring's radius, in a 1200-wide box. */
	start = 120
	/** The space between rings. */
	gap = 64
	/** The first ring's stroke. */
	stroke = 16
	/** Cream rings for a colored ground. */
	onColor = false
	/** The rings turn slowly. */
	turning = true
	/** The blinking pin at the center, this many px tall. */
	pin?: number
	/** Start the click ripples on the page. */
	ripples = false
	private stop?: () => void

	updated(changed: Map<string, unknown>) {
		if (!changed.has('ripples')) return
		this.stop?.()
		this.stop = this.ripples ? startClickRipples(getComputedStyle(document.documentElement).getPropertyValue('--ds-color-orange').trim() || undefined) : undefined
	}
	disconnectedCallback() {
		super.disconnectedCallback()
		this.stop?.()
	}

	render() {
		const list = ringList({ rings: this.rings, start: this.start, gap: this.gap, stroke: this.stroke, onColor: this.onColor })
		const color = this.onColor ? 'stroke-(--ds-color-cream)' : 'stroke-surface-accent'
		const id = 'ds-chalk'
		return html`<div data-ds="chalk-rings" aria-hidden="true" class="pointer-events-none relative aspect-square">
			${([0, 1] as const).map((layer) => html`<svg viewBox="-600 -600 1200 1200" fill="none" class=${['absolute inset-0 size-full', this.turning ? (layer ? 'ds-rings-turn-back' : 'ds-rings-turn') : ''].join(' ').trim()}>${layer === 0 ? unsafeSVG(`<defs>${chalkFilter(id)}</defs>`) : nothing}<g filter=${`url(#${id})`} stroke-linecap="round" class=${color}>${unsafeSVG(ringCircles(list, layer))}</g></svg>`)}
			${this.pin ? html`<span class="absolute inset-0 flex items-center justify-center"><tn-logo variant="mark" blink height=${this.pin} aria-label="TryNearby"></tn-logo></span>` : nothing}
		</div>`
	}
}

define('chalk-rings', ChalkRings)
