import { html, nothing } from 'lit'
import { ChevronDown, Menu, X } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import '@/elements/components/visuals/logo'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

// SiteHeader.tsx as <tn-site-header>: the lockup, a divider and menus that drop a white panel in a drawn ink outline;
// quiet links and the small dark button on the right; under 768 a toggle that opens the menus as one list.
export interface SiteHeaderLink { label: string; href: string; description?: string }
export interface SiteHeaderMenu { label: string; links: SiteHeaderLink[]; art?: string }

const LINK = 'inline-flex h-control-sm items-center rounded-field px-3 type-ui text-fg-soft whitespace-nowrap transition-[background-color,color] duration-150 ease-out hover:bg-action-ghost-hover hover:text-fg active:text-fg active:transition-none'

/**
 * @summary The site's bar: the lockup, menus, quiet links and the dark button.
 */
export class SiteHeader extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="site-header"]'))
	static properties = {
		menus: { type: Array },
		links: { type: Array },
		primary: { type: Object },
		homeHref: { attribute: 'home-href' },
		artBase: { attribute: 'art-base' },
		fixed: { type: Boolean },
		open: { state: true },
		phone: { state: true },
		scrolled: { state: true },
	}
	/** Menus: [{ label, links: [{ label, href, description }], art }]. */
	menus: SiteHeaderMenu[] = []
	/** Quiet links, right: [{ label, href }]. */
	links: SiteHeaderLink[] = []
	/** The dark button ({ label, href }). */
	primary?: SiteHeaderLink
	/** Where the lockup goes. */
	homeHref = '/'
	/** Where the drawings are served. */
	artBase = '/trynearby-ds/art'
	/** Pinned to the top of the window, an ink line arriving as the page scrolls under it. */
	fixed = false
	private open: number | null = null
	private phone = false
	private scrolled = false
	private readonly onScroll = () => (this.scrolled = window.scrollY > 8)
	private readonly onKey = (e: KeyboardEvent) => {
		if (e.key === 'Escape') { this.open = null; this.phone = false }
	}
	private readonly onDown = (e: PointerEvent) => {
		if (!e.composedPath().includes(this)) this.open = null
	}

	connectedCallback() {
		super.connectedCallback()
		window.addEventListener('scroll', this.onScroll, { passive: true })
		window.addEventListener('keydown', this.onKey)
		window.addEventListener('pointerdown', this.onDown)
	}
	disconnectedCallback() {
		super.disconnectedCallback()
		window.removeEventListener('scroll', this.onScroll)
		window.removeEventListener('keydown', this.onKey)
		window.removeEventListener('pointerdown', this.onDown)
	}

	render() {
		const menus = this.menus ?? []
		const links = this.links ?? []
		const scrolled = this.fixed && this.scrolled
		return html`<header data-ds="site-header" data-scrolled=${scrolled ? 'true' : 'false'} class=${`z-30 w-full border-b bg-surface transition-[border-color] duration-200 ease-out ${scrolled ? 'border-edge' : 'border-transparent'} ${this.fixed ? 'fixed inset-x-0 top-0' : 'relative'}`}>
			<div class="mx-auto flex h-(--ds-size-header) w-full max-w-(--ds-layout-page) items-center gap-6 px-(--ds-layout-gutter)">
				<a href=${this.homeHref} aria-label="Home" class="flex shrink-0 items-center" @click=${() => (this.phone = false)}><tn-logo variant="horizontal" height="28"></tn-logo></a>
				${menus.length ? html`<span aria-hidden="true" class="h-6 w-px bg-edge-surface max-md:hidden"></span>` : nothing}
				<nav aria-label="Sections" class="flex items-center gap-1 max-md:hidden">
					${menus.map((m, i) => html`<div class="relative">
						<button type="button" aria-expanded=${String(this.open === i)} @click=${() => (this.open = this.open === i ? null : i)} class=${[LINK, 'cursor-pointer gap-1 pr-2', this.open === i ? 'bg-action-ghost-hover text-fg' : ''].join(' ').trim()}>${m.label}${icon(ChevronDown, 'chevron-down', { size: 16, class: ['transition-transform duration-200 ease-out motion-reduce:transition-none', this.open === i ? 'rotate-180' : ''].join(' ').trim(), attrs: { 'aria-hidden': 'true' } })}</button>
						${this.open === i ? html`<div class="ds-header-panel absolute top-full left-0 mt-2 flex w-max gap-1 rounded-container border-2 border-edge-strong bg-surface-raised p-1 shadow-ds-float">
							<ul class="grid w-80 content-start gap-1 p-1">${m.links.map((l) => html`<li><a href=${l.href} class="grid gap-0.5 rounded-field p-3 transition-[background-color] duration-150 ease-out hover:bg-action-ghost-hover"><span class="type-label text-fg">${l.label}</span>${l.description ? html`<span class="type-caption text-fg-soft">${l.description}</span>` : nothing}</a></li>`)}</ul>
							${m.art ? html`<div class="flex w-56 items-end justify-center rounded-field bg-surface-peach p-6"><img src=${`${this.artBase}/${m.art}.svg`} alt="" class="h-auto w-full"></div>` : nothing}
						</div>` : nothing}
					</div>`)}
				</nav>
				<div class="ml-auto flex items-center gap-2">
					${links.map((l, i) => html`<span class="flex items-center gap-2 max-md:hidden">${i > 0 ? html`<span aria-hidden="true" class="h-6 w-px bg-edge-surface"></span>` : nothing}<a href=${l.href} class=${LINK}>${l.label}</a></span>`)}
					${this.primary ? html`<tn-button href=${this.primary.href} size="sm" class="ml-4 max-md:ml-0">${this.primary.label}</tn-button>` : nothing}
					${menus.length || links.length ? html`<div class="flex md:hidden"><tn-button variant="ghost" size="sm" icon aria-expanded=${String(this.phone)} aria-label=${this.phone ? 'Close menu' : 'Menu'} @click=${() => (this.phone = !this.phone)}>${this.phone ? icon(X, 'x', { size: 20, attrs: { 'aria-hidden': 'true' } }) : icon(Menu, 'menu', { size: 20, attrs: { 'aria-hidden': 'true' } })}</tn-button></div>` : nothing}
				</div>
			</div>
			${this.phone ? html`<nav aria-label="Menu" class="ds-header-panel border-t border-edge bg-surface px-(--ds-layout-gutter) pt-2 pb-6 md:hidden">
				${menus.map((m) => html`<div class="border-b border-edge py-4"><p class="type-heading-4 text-fg">${m.label}</p><ul class="mt-2 grid gap-1">${m.links.map((l) => html`<li><a href=${l.href} class=${`${LINK} w-full`}>${l.label}</a></li>`)}</ul></div>`)}
				<ul class="grid gap-1 pt-4">${links.map((l) => html`<li><a href=${l.href} class=${`${LINK} w-full`}>${l.label}</a></li>`)}</ul>
			</nav>` : nothing}
		</header>`
	}
}

define('site-header', SiteHeader)
