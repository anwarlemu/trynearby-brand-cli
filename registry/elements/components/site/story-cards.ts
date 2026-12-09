import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

// StoryCards.tsx as <tn-story-cards>: result cards in peach, lavender and white, each with a face, a result head,
// the owner's words and two figures under a dashed rule.
export interface Story { name: string; place?: string; result: string; quote?: string; stats?: { value: string; label: string }[]; face?: string; tone?: 'peach' | 'lavender' | 'white' }
const TONES = ['peach', 'lavender', 'white'] as const
const FILL = { peach: 'bg-surface-peach', lavender: 'bg-surface-lavender-soft', white: 'bg-surface-raised' }

/**
 * @summary Results from customers, as drawn cards.
 */
export class StoryCards extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="story-cards"]'))
	static properties = { stories: { type: Array } }
	/** [{ name, place, result, quote, stats: [{ value, label }], face, tone }]. */
	stories: Story[] = []

	render() {
		return html`<ul data-ds="story-cards" class="grid w-full gap-5 md:grid-cols-3">${(this.stories ?? []).map((s, i) => html`<li class=${`flex flex-col gap-5 rounded-container border-2 border-edge-strong p-5 shadow-ds-card ${FILL[s.tone ?? TONES[i % 3]]}`}>
			<div class="flex items-center gap-3">${s.face ? html`<img src=${s.face} alt="" class="size-14 shrink-0 rounded-full border-2 border-edge-strong bg-surface-raised object-cover">` : html`<span aria-hidden="true" class="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-edge-strong bg-surface-raised type-heading-4 text-fg">${s.name.slice(0, 1)}</span>`}<span class="flex flex-col"><span class="type-label text-fg">${s.name}</span>${s.place ? html`<span class="type-ui text-fg-soft">${s.place}</span>` : nothing}</span></div>
			<p class="type-heading-3 text-fg">${s.result}</p>
			${s.quote ? html`<blockquote class="type-body text-fg-soft">“${s.quote}”</blockquote>` : nothing}
			${s.stats?.length ? html`<dl class="mt-auto flex gap-8 border-t-2 border-dashed border-edge-surface pt-4">${s.stats.map((t) => html`<div class="flex flex-col"><dd class="order-1 type-heading-4 text-fg">${t.value}</dd><dt class="order-2 type-ui text-fg-soft">${t.label}</dt></div>`)}</dl>` : nothing}
		</li>`)}</ul>`
	}
}

define('story-cards', StoryCards)
