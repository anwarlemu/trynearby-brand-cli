import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

// SiteFooter.tsx as <tn-site-footer>: the brand column (lockup, about line, social links, legal line), columns of links
// with an optional peach badge, and a street of drawings along the bottom edge.
export interface SiteFooterLink { label: string; href: string; badge?: string }
export interface SiteFooterColumn { title: string; links: SiteFooterLink[] }

const LINK = 'inline-flex min-h-8 items-center gap-2 type-ui text-fg-soft transition-[color] duration-150 ease-out hover:text-fg active:text-fg active:transition-none'

/**
 * @summary The site's footer: the brand, columns of links and a drawn street.
 */
export class SiteFooter extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="site-footer"]'))
	static properties = { about: {}, columns: { type: Array }, social: { type: Array }, legal: { type: Array }, street: { type: Array }, artBase: { attribute: 'art-base' }, homeHref: { attribute: 'home-href' } }
	/** A line or two about the company. */
	about?: string
	/** Columns: [{ title, links: [{ label, href, badge }] }]. */
	columns: SiteFooterColumn[] = []
	/** Social links: [{ label, href }]. */
	social: SiteFooterLink[] = []
	/** The legal line: the first item is the copyright text, the rest links. */
	legal: SiteFooterLink[] = []
	/** Drawings along the bottom edge (brand/art names). */
	street: string[] = []
	/** Where the drawings are served. */
	artBase = '/trynearby-ds/art'
	homeHref = '/'

	render() {
		const columns = this.columns ?? []
		const social = this.social ?? []
		const legal = this.legal ?? []
		const street = this.street ?? []
		return html`<footer data-ds="site-footer" class="w-full overflow-hidden border-t border-edge bg-surface">
			<div class="mx-auto grid w-full max-w-(--ds-layout-page) gap-12 px-(--ds-layout-gutter) pt-16 pb-12 md:grid-cols-[minmax(0,344px)_1fr] md:justify-between">
				<div class="flex flex-col items-start gap-4">
					<a href=${this.homeHref} aria-label="Home" class="flex"><tn-logo variant="horizontal" height="32"></tn-logo></a>
					${this.about ? html`<p class="max-w-86 type-ui text-fg-soft">${this.about}</p>` : nothing}
					${social.length ? html`<ul class="flex flex-wrap gap-x-6">${social.map((l) => html`<li><a href=${l.href} class=${LINK}>${l.label}</a></li>`)}</ul>` : nothing}
					${legal.length ? html`<p class="flex flex-wrap gap-x-4 gap-y-1 type-caption text-fg-soft">${legal.map((l, i) => (i === 0 ? html`<span>${l.label}</span>` : html`<a href=${l.href} class="transition-[color] duration-150 ease-out hover:text-fg">${l.label}</a>`))}</p>` : nothing}
				</div>
				${columns.length ? html`<nav aria-label="Footer" class="flex flex-wrap gap-x-16 gap-y-10 md:justify-end">${columns.map((c) => html`<div class="flex flex-col gap-2"><h2 class="type-caption font-(--ds-font-heading) font-(--ds-font-weight-heading) text-fg">${c.title}</h2><ul class="flex flex-col">${c.links.map((l) => html`<li><a href=${l.href} class=${LINK}>${l.label}${l.badge ? html`<span class="rounded-full bg-surface-peach px-2 type-small font-(--ds-font-weight-medium) text-fg">${l.badge}</span>` : nothing}</a></li>`)}</ul></div>`)}</nav>` : nothing}
			</div>
			${street.length ? html`<div aria-hidden="true" class="mx-auto flex w-full max-w-(--ds-layout-page-wide) items-end justify-between gap-4 px-4 pt-8">${street.map((name) => html`<img src=${`${this.artBase}/${name}.svg`} alt="" class="block h-auto min-w-0 flex-1 basis-0 max-h-96 object-contain object-bottom">`)}</div>` : nothing}
		</footer>`
	}
}

define('site-footer', SiteFooter)
