import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { artSrc } from '@/lib/art'
import styles from 'virtual:tw'

// Quote.tsx as <tn-quote>: a drawn scene, the quote big with its turn in orange, and the person under it.

/**
 * @summary A customer's word, big, with its turn in orange.
 */
export class Quote extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="quote"]'))
	static properties = { quote: {}, turn: {}, name: {}, personRole: { attribute: 'person-role' }, face: {}, scene: { type: Array }, artBase: { attribute: 'art-base' } }
	/** The quote, without its marks. */
	quote = ''
	/** The line that turns it, in orange. */
	turn?: string
	name = ''
	/** Their role (React's `role`). */
	personRole?: string
	/** Their picture. */
	face?: string
	/** Drawings above the quote. */
	scene: string[] = []
	artBase?: string

	render() {
		const scene = this.scene ?? []
		return html`<figure data-ds="quote" class="mx-auto flex w-full max-w-(--ds-layout-content) flex-col items-center gap-8 px-(--ds-layout-gutter) text-center">
			${scene.length ? html`<div aria-hidden="true" class="flex h-56 items-end justify-center gap-10 max-sm:h-32 max-sm:gap-4">${scene.map((n) => html`<img src=${artSrc(n, this.artBase)} alt="" class="block h-full w-auto">`)}</div>` : nothing}
			<blockquote class="flex flex-col gap-4 type-heading-2 text-fg"><p>“${this.quote}${this.turn ? '' : '”'}</p>${this.turn ? html`<p class="text-fg-accent">${this.turn}”</p>` : nothing}</blockquote>
			<figcaption class="flex flex-col items-center gap-1">${this.face ? html`<img src=${this.face} alt="" class="mb-2 size-12 rounded-full border-2 border-edge-strong bg-surface-raised object-cover">` : html`<span aria-hidden="true" class="mb-2 flex size-12 items-center justify-center rounded-full border-2 border-edge-strong bg-surface-peach type-label text-fg">${this.name.slice(0, 1)}</span>`}<strong class="type-heading-4 text-fg">${this.name}</strong>${this.personRole ? html`<span class="type-ui text-fg-soft">${this.personRole}</span>` : nothing}</figcaption>
		</figure>`
	}
}

define('quote', Quote)
