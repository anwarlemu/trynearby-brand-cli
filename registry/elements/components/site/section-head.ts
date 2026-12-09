import { html, nothing } from 'lit'
import { unsafeStatic, html as staticHtml } from 'lit/static-html.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

// SectionHead.tsx as <tn-section-head>: a section title at the section size with an intro line, centered or left.

/**
 * @summary A section's title, intro and optional kicker.
 * @slot title - The title, in place of `heading` (for an accent word).
 */
export class SectionHead extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="section-head"]'))
	static properties = { heading: {}, intro: {}, kicker: {}, align: {}, as: {} }
	/** The title (React's `title`). */
	heading = ''
	intro?: string
	/** A small label above the title, after an orange dot. */
	kicker?: string
	align: 'center' | 'left' = 'center'
	/** The heading level. */
	as: 'h1' | 'h2' | 'h3' = 'h2'

	render() {
		const tag = unsafeStatic(['h1', 'h2', 'h3'].includes(this.as) ? this.as : 'h2')
		return html`<header data-ds="section-head" class=${`flex flex-col gap-4 ${this.align === 'left' ? 'items-start text-left' : 'items-center text-center'}`}>${this.kicker ? html`<p class="flex items-center gap-2 type-label text-fg"><span aria-hidden="true" class="size-3 rounded-full border-[1.5px] border-edge-strong bg-surface-accent"></span>${this.kicker}</p>` : nothing}${staticHtml`<${tag} class="max-w-4xl type-section text-fg"><slot name="title">${this.heading}</slot></${tag}>`}${this.intro ? html`<p class="max-w-(--ds-layout-measure-wide) type-body text-fg-soft">${this.intro}</p>` : nothing}</header>`
	}
}

define('section-head', SectionHead)
