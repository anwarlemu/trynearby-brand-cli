import { html, nothing } from 'lit'
import { ArrowRight } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

// FeatureSplit.tsx as <tn-feature-split>: a title, copy, a dashed list and the dark button beside the media slot.

/**
 * @summary A head and a list beside a picture.
 * @slot media - The picture side (a phone, a drawing).
 */
export class FeatureSplit extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="feature-split"]'))
	static properties = { heading: {}, text: {}, points: { type: Array }, action: { type: Object }, flip: { type: Boolean } }
	/** The title (React's `title`). */
	heading = ''
	text?: string
	points: string[] = []
	action?: { label: string; href: string }
	flip = false

	render() {
		const points = this.points ?? []
		return html`<section data-ds="feature-split" class="mx-auto grid w-full max-w-(--ds-layout-page) items-center gap-12 px-(--ds-layout-gutter) md:grid-cols-2 md:gap-20">
			<div class=${['flex flex-col items-start gap-6', this.flip ? 'md:order-2' : ''].join(' ').trim()}>
				<h2 class="type-section text-fg">${this.heading}</h2>
				${this.text ? html`<p class="max-w-115 type-body text-fg-soft">${this.text}</p>` : nothing}
				${points.length ? html`<ul class="flex flex-col gap-2.5">${points.map((t) => html`<li class="relative max-w-80 pl-6 type-body text-fg before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent">${t}</li>`)}</ul>` : nothing}
				${this.action ? html`<tn-button href=${this.action.href}>${this.action.label}${icon(ArrowRight, 'arrow-right', { size: 16, strokeWidth: 2.5, attrs: { 'aria-hidden': 'true' } })}</tn-button>` : nothing}
			</div>
			${this.hasSlot('media') ? html`<div class="flex justify-center"><slot name="media"></slot></div>` : nothing}
		</section>`
	}
}

define('feature-split', FeatureSplit)
