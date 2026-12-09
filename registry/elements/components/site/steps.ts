import { html, svg, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { artSrc } from '@/lib/art'
import styles from 'virtual:tw'

// Steps.tsx as <tn-steps>: drawings over titles and short lines, joined by dotted orange curves.
export interface Step { art?: string; title: string; text?: string }

/**
 * @summary How it works, in drawings joined by dotted curves.
 */
export class Steps extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="steps"]'))
	static properties = { steps: { type: Array }, artBase: { attribute: 'art-base' } }
	/** [{ art, title, text }]. */
	steps: Step[] = []
	artBase?: string

	render() {
		return html`<ol data-ds="steps" class="flex w-full items-start justify-center max-md:flex-col max-md:items-center max-md:gap-12">${(this.steps ?? []).map((s, i) => html`<li class="contents">${i > 0 ? html`<svg aria-hidden="true" viewBox="0 0 120 40" fill="none" class="mt-12 w-24 shrink-0 stroke-surface-accent max-md:hidden">${svg`<path d=${i % 2 ? 'M4 8 C 40 4, 80 36, 116 32' : 'M4 32 C 40 36, 80 4, 116 8'} stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"></path>`}</svg>` : nothing}<div class="flex max-w-64 min-w-0 flex-1 flex-col items-center gap-3 text-center">${s.art ? html`<img src=${artSrc(s.art, this.artBase)} alt="" class="mb-3 block h-36 w-auto">` : nothing}<h3 class="type-heading-4 text-fg">${s.title}</h3>${s.text ? html`<p class="type-ui text-fg-soft">${s.text}</p>` : nothing}</div></li>`)}</ol>`
	}
}

define('steps', Steps)
