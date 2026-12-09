import { html, svg } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

// QaSigns.tsx as <tn-qa-signs>: each question a hanging sign on an orange nail, the answer under it.
export interface Qa { q: string; a: string }
const TILT = ['-rotate-1', 'rotate-1', '-rotate-[0.5deg]']

/**
 * @summary Questions and answers as hanging signs.
 */
export class QaSigns extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="qa-signs"]'))
	static properties = { items: { type: Array } }
	/** [{ q, a }]. */
	items: Qa[] = []

	render() {
		return html`<ul data-ds="qa-signs" class="grid w-full gap-x-12 gap-y-14 md:grid-cols-3">${(this.items ?? []).map((it, i) => html`<li class="flex flex-col items-start gap-4"><div class="relative pt-6"><svg aria-hidden="true" viewBox="0 0 64 28" fill="none" class="absolute top-0 left-1/2 w-16 -translate-x-1/2 stroke-(--ds-color-ink)">${svg`<path d="M6 27 L32 7 L58 27" stroke-width="2" stroke-linecap="round"></path><circle cx="32" cy="6" r="4.5" stroke-width="1.5" class="fill-surface-accent"></circle>`}</svg><h3 class=${`rounded-control border-2 border-edge-strong bg-surface px-5 py-3 type-label text-fg shadow-[inset_0_0_0_4px_var(--ds-color-orange),var(--ds-shadow-control)] ${TILT[i % 3]}`}>${it.q}</h3></div><p class="max-w-80 type-ui text-fg-soft">${it.a}</p></li>`)}</ul>`
	}
}

define('qa-signs', QaSigns)
