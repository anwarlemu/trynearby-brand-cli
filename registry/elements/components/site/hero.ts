import { html, nothing } from 'lit'
import { ArrowRight } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import '@/elements/components/ui/button'
import '@/elements/components/visuals/chalk-rings'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

// Hero.tsx as <tn-hero>: a small line, the two-line headline (the second in orange), the lead line, two buttons, and the
// blinking pin on flattened chalk rings. The default slot goes under it all (the stats).
export interface HeroAction { label: string; href: string; variant?: string; arrow?: boolean }

/**
 * @summary The home page's lead: headline, lead line, actions and the pin on its rings.
 * @slot - Under the pin (the stats).
 * @slot badge - The small line above the headline, in place of `badge`.
 */
export class Hero extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="hero"]'))
	static properties = { heading: {}, accent: {}, lead: {}, badge: {}, actions: { type: Array }, pin: { converter: { fromAttribute: (v: string | null) => v !== 'false' } } }
	/** The headline's first line (React's `title`). */
	heading = ''
	/** Its second line, in orange. */
	accent?: string
	/** The line under the headline. */
	lead?: string
	/** A small line above the headline. */
	badge?: string
	/** [{ label, href, variant, arrow }]. */
	actions: HeroAction[] = []
	/** The pin on its rings under the actions. */
	pin = true

	render() {
		const actions = this.actions ?? []
		const kids = this.hasSlot('')
		const badge = this.badge || this.hasSlot('badge')
		return html`<section data-ds="hero" class="relative w-full overflow-hidden pt-16 pb-6">
			<div class="mx-auto flex w-full max-w-(--ds-layout-page) flex-col items-center px-(--ds-layout-gutter) text-center">
				${badge ? html`<p class="mb-4 type-ui text-fg-soft"><slot name="badge">${this.badge}</slot></p>` : nothing}
				<h1 class="flex flex-col type-display-fluid text-fg"><span>${this.heading}</span>${this.accent ? html`<span class="text-fg-accent">${this.accent}</span>` : nothing}</h1>
				${this.lead ? html`<p class="mt-6 max-w-(--ds-layout-measure) type-body text-balance text-fg-soft">${this.lead}</p>` : nothing}
				${actions.length ? html`<div class="mt-8 flex flex-wrap justify-center gap-4">${actions.map((a, i) => html`<tn-button href=${a.href} variant=${a.variant ?? (i === 0 ? 'primary' : 'lavender')}>${a.label}${a.arrow ? icon(ArrowRight, 'arrow-right', { size: 16, strokeWidth: 2.5, attrs: { 'aria-hidden': 'true' } }) : nothing}</tn-button>`)}</div>` : nothing}
			</div>
			${this.pin ? html`<div aria-hidden="true" class="relative mx-auto -mt-2 h-40 w-full max-w-5xl"><div class="absolute top-1/2 left-1/2 w-[1010px] -translate-x-1/2 -translate-y-1/2 scale-y-[0.32] opacity-25"><tn-chalk-rings rings="5" start="130" gap="70" class="w-full"></tn-chalk-rings></div><span class="absolute bottom-6 left-1/2 -translate-x-1/2"><tn-logo variant="mark" blink height="110" aria-label="TryNearby"></tn-logo></span></div>` : nothing}
			${kids ? html`<div class="mx-auto mt-10 w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)"><slot></slot></div>` : nothing}
		</section>`
	}
}

define('hero', Hero)
