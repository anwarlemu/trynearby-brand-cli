import { html, nothing, type PropertyValues } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { X } from 'lucide'
import { DsElement, define } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { SheetController } from '@/elements/controllers/sheet'
import styles from 'virtual:tw'

// Sheet.tsx as <tn-sheet>: a panel at an edge of the screen over the page: the card's white fill with a
// ink line on its inner edge, 384px at the right (the default) or left, full width at the top or bottom. An TryNearby
// Sans title and a muted line, a close button, the body scrolling on its own, buttons at the foot. It is modal: the
// page dims under the scrim and stays inert. It slides in over 360ms on the drawer curve and leaves in 240ms; Escape
// closes it at once; focus returns to what opened it. `open` (reflected) with `open-change`; React's `title` is
// `heading`.
export type SheetSide = 'right' | 'left' | 'top' | 'bottom'

/**
 * @summary A modal panel at an edge of the screen.
 * @slot - The body.
 * @slot foot - Buttons at the foot.
 * @fires open-change - It opened or closed (detail.value; read `open`).
 */
export class Sheet extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { heading: {}, description: {}, side: { reflect: true }, open: { type: Boolean, reflect: true } }

	/** The title, and the panel's name (React's `title`). */
	heading = ''
	/** A line under the title. */
	description?: string
	/** The edge it comes from. */
	side: SheetSide = 'right'
	/** Whether it is showing. */
	open = false

	private sheet = new SheetController(this, () => this.renderRoot.querySelector('dialog'), (open) => this.setOpen(open))

	private setOpen(open: boolean) {
		if (this.open === open) return
		this.open = open
		this.emit('open-change', { value: open })
	}

	// Show when it opens (or starts open), hide when it closes.
	protected updated(changed: PropertyValues) {
		super.updated(changed)
		if (!changed.has('open')) return
		if (this.open) void this.sheet.show()
		else if (changed.get('open') !== undefined) void this.sheet.hide()
	}

	render() {
		const side = ['right', 'left', 'top', 'bottom'].includes(this.side) ? this.side : 'right'
		return html`<dialog data-ds="sheet" class="ds-sheet" data-side=${side} data-shown=${ifDefined(this.sheet.shown ? 'true' : undefined)} aria-label=${this.heading} tabindex="-1" @cancel=${this.sheet.onCancel} @click=${this.sheet.onClick}>
			<div class="flex shrink-0 items-start gap-4 px-6 pt-6 pb-4">
				<div class="flex min-w-0 flex-1 flex-col gap-2">
					<h2 class="type-heading-4 text-fg">${this.heading}</h2>
					${this.description ? html`<p class="type-ui text-fg-muted">${this.description}</p>` : nothing}
				</div>
				<button type="button" class="-mt-1.5 -mr-2 inline-flex size-control-sm shrink-0 cursor-pointer items-center justify-center rounded-control text-fg-muted transition-[background-color,color] duration-150 ease-standard hover:bg-action-ghost-hover hover:text-fg max-md:size-control-touch" aria-label="Close" @click=${() => this.setOpen(false)}>${icon(X, 'x', { size: 16, strokeWidth: 1.5 })}</button>
			</div>
			<div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 fade-y" data-sheet-body>
				<slot></slot>
			</div>
			${this.hasSlot('foot') ? html`<div class="flex shrink-0 justify-end gap-2 border-t border-edge px-6 py-4"><slot name="foot"></slot></div>` : nothing}
		</dialog>`
	}
}

define('sheet', Sheet)
