import { html, nothing } from 'lit'
import { Heart } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import styles from 'virtual:tw'

// CommentBubble.tsx as <tn-comment-bubble>: a neighbor's comment in a drawn speech bubble.
const FILL = { peach: 'bg-surface-peach', lavender: 'bg-surface-lavender', white: 'bg-surface-raised' }

/**
 * @summary A neighbor's comment in a drawn bubble.
 */
export class CommentBubble extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="comment-bubble"]'))
	static properties = { text: {}, handle: {}, where: {}, likes: { type: Number }, tone: {} }
	text = ''
	handle = ''
	where?: string
	likes?: number
	tone: 'peach' | 'lavender' | 'white' = 'peach'

	render() {
		return html`<figure data-ds="comment-bubble" class=${`flex w-55 flex-col gap-2 rounded-ds-lg border-2 border-edge-strong px-4 py-3 ${FILL[this.tone] ?? FILL.peach}`}><blockquote class="type-ui text-fg">${this.text}</blockquote><figcaption class="flex items-center gap-1 type-small text-fg-soft"><cite class="font-(--ds-font-weight-medium) text-fg not-italic">${this.handle}</cite>${this.where ? html`<span>· ${this.where}</span>` : nothing}${typeof this.likes === 'number' ? html`<span class="ml-auto flex items-center gap-1 font-(--ds-font-weight-medium) text-fg">${icon(Heart, 'heart', { size: 12, strokeWidth: 2.5, attrs: { 'aria-hidden': 'true' } })}${this.likes}<span class="sr-only">likes</span></span>` : nothing}</figcaption></figure>`
	}
}

define('comment-bubble', CommentBubble)
