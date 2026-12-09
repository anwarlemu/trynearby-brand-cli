import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { FOOTER, HEADER } from '@/lib/pages/chrome'
import { HOME } from '@/lib/pages/home'
import '@/elements/components/site/site-header'
import '@/elements/components/site/site-footer'
import '@/elements/components/site/hero'
import '@/elements/components/site/stats'
import '@/elements/components/site/quote'
import '@/elements/components/site/section-head'
import '@/elements/components/site/steps'
import '@/elements/components/site/feature-split'
import '@/elements/components/site/phone-frame'
import '@/elements/components/site/offer'
import '@/elements/components/site/story-cards'
import '@/elements/components/site/plan-card'
import '@/elements/components/site/qa-signs'
import '@/elements/components/site/ask-card'
import '@/elements/components/site/banner'
import styles from 'virtual:tw'

// HomePage.tsx as <tn-home-page>: the whole home page from lib/pages/home.ts, in the site's order.
const SECTION = 'py-(--ds-layout-section)'
const WRAP = 'mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)'

/**
 * @summary The home page: lead, quote, how it works, what you get, offer, stories, plan, questions, contact, asks.
 */
export class HomePage extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="home-page"]'))
	static properties = { artBase: { attribute: 'art-base' } }
	/** Where the drawings are served. */
	artBase?: string

	render() {
		const h = HOME
		const a = this.artBase
		return html`<div data-ds="home-page" class="min-h-screen bg-surface text-fg">
			<tn-site-header .menus=${HEADER.menus} .links=${HEADER.links} .primary=${HEADER.primary} .artBase=${a ?? '/trynearby-ds/art'}></tn-site-header>
			<main>
				<tn-hero badge=${h.hero.badge} heading=${h.hero.title} accent=${h.hero.accent} lead=${h.hero.lead} .actions=${h.hero.actions}><tn-stats .stats=${h.hero.stats}></tn-stats></tn-hero>
				<div class=${SECTION}><tn-quote .scene=${h.quote.scene} quote=${h.quote.quote} turn=${h.quote.turn} name=${h.quote.name} person-role=${h.quote.role} .artBase=${a}></tn-quote></div>
				<section id="how" class=${`${SECTION} ${WRAP} flex flex-col gap-14`}><tn-section-head heading=${h.how.title} intro=${h.how.intro}></tn-section-head><tn-steps .steps=${h.how.steps} .artBase=${a}></tn-steps></section>
				<div class=${SECTION}><tn-feature-split heading=${h.monthly.title} text=${h.monthly.text} .points=${h.monthly.points} .action=${h.monthly.action}><tn-phone-frame slot="media" .post=${h.monthly.post} note=${h.monthly.note}></tn-phone-frame></tn-feature-split></div>
				<div class=${SECTION}><tn-offer art=${h.offer.art} kicker=${h.offer.kicker} heading=${h.offer.title} price=${h.offer.price} note=${h.offer.note} steps-title=${h.offer.stepsTitle} .steps=${h.offer.steps} .action=${h.offer.action} .artBase=${a}></tn-offer></div>
				<section id="results" class=${`${SECTION} ${WRAP} flex flex-col gap-10`}><tn-section-head heading=${h.stories.title} intro=${h.stories.intro}></tn-section-head><tn-story-cards .stories=${h.stories.items}></tn-story-cards></section>
				<section id="pricing" class=${`${SECTION} ${WRAP} flex flex-col gap-10`}><tn-section-head heading=${h.plan.title}></tn-section-head><tn-plan-card .plans=${h.plan.plans} heading=${h.plan.head} .included=${h.plan.included} .action=${h.plan.action} art=${h.plan.art} .artBase=${a}></tn-plan-card></section>
				<section id="questions" class=${`${SECTION} ${WRAP} flex flex-col gap-14`}><tn-section-head heading=${h.questions.title}></tn-section-head><tn-qa-signs .items=${h.questions.items}></tn-qa-signs></section>
				<div id="ask" class=${`${SECTION} ${WRAP}`}><tn-ask-card text=${h.ask.text}></tn-ask-card></div>
				<div class=${`${WRAP} flex flex-col gap-6 pb-(--ds-layout-section)`}>${h.banners.map((b) => html`<tn-banner art=${b.art} heading=${b.title} text=${b.text} .primary=${b.primary} .secondary=${b.secondary} tone=${b.tone} .artBase=${a}></tn-banner>`)}</div>
			</main>
			<tn-site-footer about=${FOOTER.about} .columns=${FOOTER.columns} .social=${FOOTER.social} .legal=${FOOTER.legal} .street=${FOOTER.street} .artBase=${a ?? '/trynearby-ds/art'}></tn-site-footer>
		</div>`
	}
}

define('home-page', HomePage)
