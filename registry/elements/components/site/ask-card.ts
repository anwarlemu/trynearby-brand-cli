import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { artSrc } from '@/lib/art'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

// AskCard.tsx as <tn-ask-card>: a lavender card with a title and a short form (name, email, message, the orange submit).
const FIELD = 'h-control-field w-full rounded-field border-0 bg-surface-raised px-4 type-input text-fg shadow-[inset_0_0_0_2px_var(--ds-color-ink)] outline-none transition-[box-shadow,background-color] duration-150 ease-out placeholder:text-fg-faint hover:not-focus:bg-surface-hover focus:shadow-[inset_0_0_0_2px_var(--ds-color-ink),var(--ds-shadow-field-focus)]'

/**
 * @summary A contact card: a title beside a short form.
 * @fires submit - detail is { name, email, message }.
 */
export class AskCard extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="ask-card"]'))
	static properties = { heading: {}, text: {}, art: {}, submitLabel: { attribute: 'submit-label' }, artBase: { attribute: 'art-base' } }
	/** The title (React's `title`). */
	heading = 'Still have a question?'
	text?: string
	art?: string
	submitLabel = 'Send message'
	artBase?: string

	private submit(e: Event) {
		e.preventDefault()
		const f = new FormData(e.currentTarget as HTMLFormElement)
		this.emit('submit', { name: String(f.get('name') ?? ''), email: String(f.get('email') ?? ''), message: String(f.get('message') ?? '') })
	}

	render() {
		return html`<section data-ds="ask-card" class="grid w-full items-center gap-10 rounded-container border-2 border-edge-strong bg-surface-lavender p-14 shadow-ds-panel max-md:p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
			<div class="flex flex-col items-start gap-6">${this.art ? html`<img src=${artSrc(this.art, this.artBase)} alt="" class="block h-24 w-auto">` : nothing}<h2 class="type-section text-fg">${this.heading}</h2>${this.text ? html`<p class="max-w-88 type-body text-fg">${this.text}</p>` : nothing}</div>
			<form @submit=${this.submit} class="flex flex-col gap-4">
				<div class="grid gap-3 sm:grid-cols-2"><label class="flex flex-col gap-2 type-ui-strong text-fg">Name<input name="name" autocomplete="name" placeholder="Your name" class=${FIELD}></label><label class="flex flex-col gap-2 type-ui-strong text-fg">Email<input name="email" type="email" autocomplete="email" placeholder="you@acme.com" class=${FIELD}></label></div>
				<label class="flex flex-col gap-2 type-ui-strong text-fg">Message<textarea name="message" rows="4" placeholder="How can we help you?" class=${`${FIELD} h-auto resize-y py-3`}></textarea></label>
				<tn-button type="submit" variant="accent" size="form" class="mt-2 w-full">${this.submitLabel}</tn-button>
			</form>
		</section>`
	}
}

define('ask-card', AskCard)
