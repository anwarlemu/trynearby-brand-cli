import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { ART, artSrc, type ArtName } from '@/lib/art'
import styles from 'virtual:tw'

// Illustration.tsx as <tn-illustration>: one of the brand's drawings at its own proportions.

/**
 * @summary One of the brand's drawings: a place, a person or a thing.
 */
export class Illustration extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="illustration"]'))
	static properties = { name: {}, alt: {}, base: {}, eager: { type: Boolean } }
	/** The drawing (shop, taco-stand, owner-waving, walker, phone...). */
	name: ArtName = 'shop'
	/** What it shows, when it carries meaning. */
	alt = ''
	/** Where the drawings are served. */
	base?: string
	/** Load it right away. */
	eager = false

	render() {
		const a = ART[this.name]
		return html`<img data-ds="illustration" src=${artSrc(this.name, this.base)} alt=${this.alt} width=${a?.width ?? 0} height=${a?.height ?? 0} loading=${this.eager ? 'eager' : 'lazy'} decoding="async" class="block h-auto max-w-full">`
	}
}

define('illustration', Illustration)
