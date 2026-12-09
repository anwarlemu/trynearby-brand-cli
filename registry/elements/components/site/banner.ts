import { html, nothing } from 'lit'
import { ArrowRight } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { artSrc } from '@/lib/art'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

// Banner.tsx as <tn-banner>: a peach or lavender card with a drawing, a title and a line, and two small buttons.

/**
 * @summary A one-line ask in a drawn card.
 */
export class Banner extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="banner"]'))
	static properties = { heading: {}, text: {}, primary: { type: Object }, secondary: { type: Object }, art: {}, tone: {}, artBase: { attribute: 'art-base' } }
	/** The title (React's `title`). */
	heading = ''
	text?: string
	primary?: { label: string; href: string }
	secondary?: { label: string; href: string }
	art?: string
	tone: 'peach' | 'lavender' = 'peach'
	artBase?: string

	render() {
		return html`<aside data-ds="banner" class=${`flex w-full items-center gap-6 rounded-container border-2 border-edge-strong px-7 py-5 shadow-ds-card max-md:flex-col max-md:items-start ${this.tone === 'lavender' ? 'bg-surface-lavender' : 'bg-surface-peach'}`}>
			${this.art ? html`<img src=${artSrc(this.art, this.artBase)} alt="" class="block h-16 w-22 shrink-0 object-contain">` : nothing}
			<div class="flex min-w-0 flex-1 flex-col gap-1"><h2 class="type-heading-4 text-fg">${this.heading}</h2>${this.text ? html`<p class="type-ui text-fg-soft">${this.text}</p>` : nothing}</div>
			${this.primary || this.secondary ? html`<div class="flex shrink-0 flex-wrap gap-3">${this.primary ? html`<tn-button href=${this.primary.href} size="sm">${this.primary.label}${icon(ArrowRight, 'arrow-right', { size: 16, strokeWidth: 2.5, attrs: { 'aria-hidden': 'true' } })}</tn-button>` : nothing}${this.secondary ? html`<tn-button href=${this.secondary.href} variant="secondary" size="sm">${this.secondary.label}</tn-button>` : nothing}</div>` : nothing}
		</aside>`
	}
}

define('banner', Banner)
