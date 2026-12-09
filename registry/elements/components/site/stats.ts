import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/visuals/flip-counter'
import styles from 'virtual:tw'

// Stats.tsx as <tn-stats>: a row of figures over soft labels; a live one sits on flip tiles.
export interface Stat { value?: string; live?: number; label: string }

/**
 * @summary A row of figures, one of them live on flip tiles.
 */
export class Stats extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="stats"]'))
	static properties = { stats: { type: Array } }
	/** [{ value, label }] or [{ live, label }]. */
	stats: Stat[] = []

	render() {
		return html`<dl data-ds="stats" class="grid w-full grid-cols-3 gap-6 text-center max-sm:grid-cols-1 max-sm:gap-8">${(this.stats ?? []).map((s) => html`<div class="flex flex-col items-center gap-2"><dd class="order-1 flex min-h-12 items-end type-figure text-fg">${typeof s.live === 'number' ? html`<tn-flip-counter value=${s.live}></tn-flip-counter>` : s.value}</dd><dt class="order-2 type-ui text-fg-soft">${s.label}</dt></div>`)}</dl>`
	}
}

define('stats', Stats)
