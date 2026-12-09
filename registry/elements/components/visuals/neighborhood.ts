import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { artSrc } from '@/lib/art'
import styles from 'virtual:tw'

// Neighborhood.tsx as <tn-neighborhood>: drawn houses whose windows light up one after another.
export type NeighborhoodHouse = 'house-left' | 'houses' | 'house-tall' | 'house-right'

/**
 * @summary A row of houses whose windows light up in turn.
 */
export class Neighborhood extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="neighborhood"]'))
	static properties = { houses: { type: Array }, artBase: { attribute: 'art-base' } }
	/** The houses, left to right. */
	houses: NeighborhoodHouse[] = ['house-left', 'houses', 'house-tall', 'house-right']
	/** Where the drawings are served. */
	artBase?: string

	render() {
		return html`<div data-ds="neighborhood" aria-hidden="true" class="flex w-full items-end justify-center gap-4">${(this.houses ?? []).map((h, i) => html`<div class="ds-home grid min-w-0 flex-[1_1_0]" style="--n: ${i}"><img src=${artSrc(h, this.artBase)} alt="" class="col-start-1 row-start-1 block h-auto w-full"><img src=${artSrc(`${h}-lit`, this.artBase)} alt="" class="ds-home-lit col-start-1 row-start-1 block h-auto w-full opacity-0"></div>`)}</div>`
	}
}

define('neighborhood', Neighborhood)
