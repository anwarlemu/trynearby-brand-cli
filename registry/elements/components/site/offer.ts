import { html, nothing } from 'lit'
import { ArrowRight } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { artSrc } from '@/lib/art'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

// Offer.tsx as <tn-offer>: a drawing beside a kicker, the title, the price, numbered steps and the dark button.
export interface OfferStep { title: string; text?: string }

/**
 * @summary The offer to one audience: price, numbered steps and the call.
 */
export class Offer extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="offer"]'))
	static properties = { kicker: {}, heading: {}, price: {}, note: {}, stepsTitle: { attribute: 'steps-title' }, steps: { type: Array }, action: { type: Object }, art: {}, flip: { type: Boolean }, artBase: { attribute: 'art-base' } }
	kicker?: string
	/** The title (React's `title`). */
	heading = ''
	price?: string
	note?: string
	stepsTitle?: string
	/** [{ title, text }]. */
	steps: OfferStep[] = []
	/** { label, href }. */
	action?: { label: string; href: string }
	art?: string
	flip = false
	artBase?: string

	render() {
		const steps = this.steps ?? []
		return html`<section data-ds="offer" class="mx-auto grid w-full max-w-(--ds-layout-page) items-center gap-12 px-(--ds-layout-gutter) md:grid-cols-2 md:gap-20">
			${this.art ? html`<img src=${artSrc(this.art, this.artBase)} alt="" class=${['mx-auto block h-auto w-full max-w-100', this.flip ? 'md:order-2' : ''].join(' ').trim()}>` : nothing}
			<div class="flex flex-col items-start gap-4">
				${this.kicker ? html`<p class="flex items-center gap-2 type-label text-fg"><span aria-hidden="true" class="size-3 rounded-full border-[1.5px] border-edge-strong bg-surface-accent"></span>${this.kicker}</p>` : nothing}
				<h2 class="type-display-s text-fg md:text-(length:--ds-text-heading-2)">${this.heading}</h2>
				${this.price || this.note ? html`<p class="flex flex-col">${this.price ? html`<span class="type-heading-4 text-fg">${this.price}</span>` : nothing}${this.note ? html`<span class="type-body text-fg-soft">${this.note}</span>` : nothing}</p>` : nothing}
				${steps.length ? html`<div class="mt-4 flex flex-col gap-4">${this.stepsTitle ? html`<h3 class="type-heading-4 text-fg">${this.stepsTitle}</h3>` : nothing}<ol class="flex flex-col gap-4">${steps.map((s, i) => html`<li class="flex items-start gap-4"><span aria-hidden="true" class="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-edge-strong bg-surface-accent type-label text-fg-on-accent">${i + 1}</span><span class="flex flex-col"><span class="type-heading-4 text-fg">${s.title}</span>${s.text ? html`<span class="type-ui text-fg-soft">${s.text}</span>` : nothing}</span></li>`)}</ol></div>` : nothing}
				${this.action ? html`<tn-button href=${this.action.href} class="mt-6">${this.action.label}${icon(ArrowRight, 'arrow-right', { size: 16, strokeWidth: 2.5, attrs: { 'aria-hidden': 'true' } })}</tn-button>` : nothing}
			</div>
		</section>`
	}
}

define('offer', Offer)
