import { html, nothing } from 'lit'
import { Bookmark, Heart, MapPin, MessageCircle, Share2 } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import styles from 'virtual:tw'

// PhoneFrame.tsx as <tn-phone-frame>: an orange phone with depth playing a short video, the post's handle, caption,
// place and counts over it. Sample data only.
export interface PhonePost { handle: string; caption?: string; place?: string; likes?: string; comments?: string; saves?: string; shares?: string }
const DEPTH = 'shadow-[inset_0_0_0_3px_var(--ds-color-ink),1px_1px_0_var(--ds-color-ink),2px_2px_0_var(--ds-color-ink),3px_3px_0_var(--ds-color-ink),4px_4px_0_var(--ds-color-ink),5px_5px_0_var(--ds-color-ink),6px_6px_0_var(--ds-color-ink)]'

/**
 * @summary A phone playing a short video, with the post over it.
 */
export class PhoneFrame extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="phone-frame"]'))
	static properties = { post: { type: Object }, poster: {}, video: {}, alt: {}, note: {} }
	/** { handle, caption, place, likes, comments, saves, shares }. */
	post?: PhonePost
	poster?: string
	video?: string
	alt = ''
	note?: string

	render() {
		const p = this.post
		const rail = p ? ([[Heart, 'heart', p.likes], [MessageCircle, 'message-circle', p.comments], [Bookmark, 'bookmark', p.saves], [Share2, 'share-2', p.shares]] as const) : []
		const media = this.video
			? html`<video src=${this.video} poster=${this.poster ?? nothing} muted autoplay loop playsinline aria-label=${this.alt} class="absolute inset-0 size-full object-cover"></video>`
			: this.poster
				? html`<img src=${this.poster} alt=${this.alt} class="absolute inset-0 size-full object-cover">`
				: html`<span data-ds-placeholder class="absolute inset-0 bg-(--ds-color-ink-raised)"></span>`
		return html`<figure data-ds="phone-frame" class="flex flex-col items-center gap-4">
			<div class=${`relative aspect-[1/2] w-80 max-w-full rounded-phone bg-surface-accent p-2.75 ${DEPTH}`}>
				<div class="relative size-full overflow-hidden rounded-phone-screen bg-(--ds-color-ink) text-(--ds-color-cream)">
					${media}
					<span aria-hidden="true" class="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-(--ds-color-ink)/70"></span>
					<span aria-hidden="true" class="absolute top-2.5 left-1/2 h-6 w-18 -translate-x-1/2 rounded-full bg-(--ds-color-ink)"></span>
					${p ? html`<p aria-hidden="true" class="absolute inset-x-0 top-10 flex justify-center gap-4 type-ui-strong font-(--ds-font-heading)"><span class="opacity-70">Following</span><span>Nearby</span></p>
					<div class="absolute inset-x-3 bottom-5 flex items-end justify-between gap-3">
						<div class="flex min-w-0 flex-col items-start gap-1.5"><p class="flex items-center gap-2 type-ui-strong font-(--ds-font-heading)"><span aria-hidden="true" class="size-6 rounded-full border-2 border-(--ds-color-cream) bg-surface-peach"></span>${p.handle}</p>${p.caption ? html`<p class="type-ui">${p.caption}</p>` : nothing}${p.place ? html`<p class="flex items-center gap-1 rounded-full bg-(--ds-color-scrim-ink) py-1 pr-2 pl-1 type-small">${icon(MapPin, 'map-pin', { size: 14, class: 'text-(--ds-color-orange)', attrs: { 'aria-hidden': 'true' } })}${p.place}</p>` : nothing}</div>
						<ul class="flex shrink-0 flex-col items-center gap-3">${rail.map(([node, name, n]) => html`<li class="flex flex-col items-center gap-0.5 type-small font-(--ds-font-heading) font-(--ds-font-weight-heading)">${icon(node, name, { size: 26, attrs: { 'aria-hidden': 'true' } })}${n}</li>`)}</ul>
					</div>` : nothing}
				</div>
			</div>
			${this.note ? html`<figcaption class="type-ui text-fg-soft">${this.note}</figcaption>` : nothing}
		</figure>`
	}
}

define('phone-frame', PhoneFrame)
