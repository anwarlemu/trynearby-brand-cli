import { html, nothing } from 'lit'
import { ArrowRight } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { artSrc } from '@/lib/art'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

// PlanCard.tsx as <tn-plan-card>: a billing switch with a sliding orange thumb, the price, what is included and the
// dark button, in a drawn white card.
export interface Plan { label: string; price: string; unit?: string; note?: string; badge?: string }

/**
 * @summary The pricing card, with a billing switch.
 * @fires change - detail.index is the chosen plan.
 */
export class PlanCard extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="plan-card"]'))
	static properties = { plans: { type: Array }, heading: {}, included: { type: Array }, action: { type: Object }, art: {}, artBase: { attribute: 'art-base' }, at: { state: true } }
	/** [{ label, price, unit, note, badge }]. */
	plans: Plan[] = []
	/** The head (React's `title`). */
	heading?: string
	/** What is included. */
	included: string[] = []
	/** { label, href }. */
	action?: { label: string; href: string }
	art?: string
	artBase?: string
	private at = 0

	render() {
		const plans = this.plans ?? []
		const plan = plans[this.at] ?? plans[0] ?? { label: '', price: '' }
		const badge = plans.find((p) => p.badge)?.badge
		const included = this.included ?? []
		return html`<div data-ds="plan-card" class="flex w-full items-center gap-12">
			${this.art ? html`<img src=${artSrc(this.art, this.artBase)} alt="" class="block h-auto w-48 shrink-0 max-lg:hidden">` : nothing}
			<div class="grid flex-1 gap-10 rounded-container border-2 border-edge-strong bg-surface-raised p-10 shadow-ds-panel max-md:p-6 md:grid-cols-[auto_1fr]">
				<div class="flex flex-col items-start gap-4 md:pr-12">
					${plans.length > 1 ? html`<div role="radiogroup" aria-label="Billing" class="relative grid w-60 grid-cols-2 rounded-control border-2 border-edge-strong bg-surface-raised p-1 shadow-ds-control"><span aria-hidden="true" class="ds-plan-thumb absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-(--ds-radius-thumb) bg-surface-accent shadow-[inset_0_0_0_2px_var(--ds-color-ink)]" style="transform: translateX(${this.at * 100}%)"></span>${plans.map((p, i) => html`<button type="button" role="radio" aria-checked=${String(this.at === i)} @click=${() => { this.at = i; this.emit('change', { index: i }) }} class="relative z-1 h-control-sm cursor-pointer px-2 type-label text-fg active:opacity-70 active:transition-none">${p.label}</button>`)}${badge ? html`<span class="absolute -top-3 -right-2 z-2 rotate-3 rounded-full bg-surface-inverse px-2 type-small font-(--ds-font-weight-medium) text-fg-inverse">${badge}</span>` : nothing}</div>` : nothing}
					<p class="flex flex-col"><span class="type-display text-fg">${plan.price}</span>${plan.unit ? html`<small class="type-ui text-fg-soft">${plan.unit}</small>` : nothing}</p>
					${plan.note ? html`<p class="type-ui text-fg-soft">${plan.note}</p>` : nothing}
				</div>
				<div class="flex flex-col items-start gap-6 border-edge-surface max-md:border-t-2 max-md:border-dashed max-md:pt-8 md:border-l-2 md:border-dashed md:pl-12">
					${this.heading ? html`<h3 class="type-heading-3 text-fg">${this.heading}</h3>` : nothing}
					${included.length ? html`<ul class="flex flex-col gap-2.5">${included.map((t) => html`<li class="relative pl-6 type-body text-fg before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent">${t}</li>`)}</ul>` : nothing}
					${this.action ? html`<tn-button href=${this.action.href}>${this.action.label}${icon(ArrowRight, 'arrow-right', { size: 16, strokeWidth: 2.5, attrs: { 'aria-hidden': 'true' } })}</tn-button>` : nothing}
				</div>
			</div>
		</div>`
	}
}

define('plan-card', PlanCard)
