import { html } from 'lit'
import { ArrowRight } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { artSrc } from '@/lib/art'
import { FOOTER, HEADER } from '@/lib/pages/chrome'
import { CREATORS } from '@/lib/pages/creators'
import '@/elements/components/ui/button'
import '@/elements/components/site/site-header'
import '@/elements/components/site/site-footer'
import '@/elements/components/site/section-head'
import '@/elements/components/site/steps'
import '@/elements/components/site/qa-signs'
import styles from 'virtual:tw'

// CreatorsPage.tsx as <tn-creators-page>: the lead, how it works, the join form, what you get, questions and the
// lavender closing card, from lib/pages/creators.ts.
const SECTION = 'py-(--ds-layout-section)'
const WRAP = 'mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)'
const FIELD = 'h-control-field w-full rounded-field border-0 bg-surface-raised px-4 type-input text-fg shadow-[inset_0_0_0_2px_var(--ds-color-ink)] outline-none transition-[box-shadow,background-color] duration-150 ease-out placeholder:text-fg-faint hover:not-focus:bg-surface-hover focus:shadow-[inset_0_0_0_2px_var(--ds-color-ink),var(--ds-shadow-field-focus)]'
const ARROW = () => icon(ArrowRight, 'arrow-right', { size: 16, strokeWidth: 2.5, attrs: { 'aria-hidden': 'true' } })

/**
 * @summary The creators page: lead, how it works, join, perks, questions and the closing card.
 * @fires join - detail is { email, password }.
 */
export class CreatorsPage extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="creators-page"]'))
	static properties = { artBase: { attribute: 'art-base' } }
	artBase?: string

	private join(e: Event) {
		e.preventDefault()
		const f = new FormData(e.currentTarget as HTMLFormElement)
		this.emit('join', { email: String(f.get('email') ?? ''), password: String(f.get('password') ?? '') })
	}

	render() {
		const c = CREATORS
		const a = this.artBase
		return html`<div data-ds="creators-page" class="min-h-screen bg-surface text-fg">
			<tn-site-header .menus=${HEADER.menus} .links=${HEADER.links} .primary=${{ label: 'Join free', href: '#join' }} .artBase=${a ?? '/trynearby-ds/art'}></tn-site-header>
			<main>
				<section class=${`${WRAP} grid items-center gap-12 py-16 md:grid-cols-2`}>
					<div class="flex flex-col items-start gap-6"><h1 class="type-display-fluid text-fg">${c.hero.title}</h1><p class="max-w-115 type-body text-fg-soft">${c.hero.lead}</p><tn-button href=${c.hero.action.href} variant="lavender">${c.hero.action.label}${ARROW()}</tn-button></div>
					<img src=${artSrc(c.hero.art, a)} alt="" class="mx-auto block h-auto w-full max-w-90">
				</section>
				<section id="how" class=${`${SECTION} ${WRAP} flex flex-col gap-14`}><tn-section-head heading=${c.how.title} intro=${c.how.intro}></tn-section-head><tn-steps .steps=${c.how.steps} .artBase=${a}></tn-steps></section>
				<section id="join" class=${`${SECTION} ${WRAP} flex flex-col items-center gap-6`}>
					<tn-section-head heading=${c.join.title} intro=${c.join.intro}></tn-section-head>
					<div class="flex w-full max-w-100 flex-col gap-4">
						<tn-button variant="secondary" size="form" class="w-full">${c.join.provider}</tn-button>
						<p class="flex items-center gap-4 type-ui text-fg-soft before:h-px before:flex-1 before:bg-edge after:h-px after:flex-1 after:bg-edge">or</p>
						<form @submit=${this.join} class="flex flex-col gap-4"><label class="flex flex-col gap-2 type-ui-strong text-fg">Email<input name="email" type="email" autocomplete="email" required class=${FIELD}></label><label class="flex flex-col gap-2 type-ui-strong text-fg">Password<input name="password" type="password" autocomplete="new-password" minlength="8" required class=${FIELD}></label><tn-button type="submit" size="form" class="mt-2 w-full">${c.join.submit}</tn-button></form>
					</div>
				</section>
				<section id="rewards" class=${`${SECTION} ${WRAP} grid items-center gap-12 md:grid-cols-[2fr_3fr]`}>
					<img src=${artSrc(c.perks.art, a)} alt="" class="mx-auto block h-auto w-full max-w-90">
					<div class="flex flex-col gap-8"><h2 class="type-section text-fg">${c.perks.title}</h2><ul class="grid gap-x-10 gap-y-6 sm:grid-cols-2">${c.perks.items.map((p) => html`<li class="relative flex flex-col gap-1 pl-6 before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent"><span class="type-heading-4 text-fg">${p.title}</span><span class="type-ui text-fg-soft">${p.text}</span></li>`)}</ul></div>
				</section>
				<section id="questions" class=${`${SECTION} ${WRAP} flex flex-col gap-14`}><tn-section-head heading=${c.questions.title}></tn-section-head><tn-qa-signs .items=${c.questions.items}></tn-qa-signs></section>
				<div class=${`${WRAP} pb-(--ds-layout-section)`}>
					<aside class="grid items-center gap-8 rounded-container border-2 border-edge-strong bg-surface-lavender p-10 shadow-ds-panel max-md:p-6 md:grid-cols-[auto_1fr_auto]"><img src=${artSrc(c.closing.art, a)} alt="" class="block h-auto w-40"><div class="flex flex-col gap-3"><h2 class="type-heading-2 text-fg">${c.closing.title}</h2><p class="type-body text-fg-soft">${c.closing.text}</p></div><tn-button href=${c.closing.action.href} variant="lavender">${c.closing.action.label}${ARROW()}</tn-button></aside>
				</div>
			</main>
			<tn-site-footer about=${FOOTER.about} .columns=${FOOTER.columns} .social=${FOOTER.social} .legal=${FOOTER.legal} .street=${FOOTER.street} .artBase=${a ?? '/trynearby-ds/art'}></tn-site-footer>
		</div>`
	}
}

define('creators-page', CreatorsPage)
