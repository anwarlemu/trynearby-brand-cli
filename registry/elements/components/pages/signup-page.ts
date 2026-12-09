import { html } from 'lit'
import { Eye, EyeOff } from 'lucide'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { artSrc } from '@/lib/art'
import { SIGNUP } from '@/lib/pages/signup'
import '@/elements/components/ui/button'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

// SignupPage.tsx as <tn-signup-page>: the title, a provider button, email and password and the dark submit beside a
// peach half with three lines and a drawing.
const FIELD = 'h-control-field w-full rounded-field border-0 bg-surface-raised px-4 type-input text-fg shadow-[inset_0_0_0_2px_var(--ds-color-ink)] outline-none transition-[box-shadow,background-color] duration-150 ease-out placeholder:text-fg-faint hover:not-focus:bg-surface-hover focus:shadow-[inset_0_0_0_2px_var(--ds-color-ink),var(--ds-shadow-field-focus)]'
const TICK = 'relative pl-6 type-body text-fg before:absolute before:top-[0.8em] before:left-0 before:h-0.5 before:w-3.5 before:bg-surface-accent'

/**
 * @summary The sign-up page: a short form beside a peach half.
 * @fires submit - detail is { email, password }.
 * @fires provider - The provider button was pressed.
 */
export class SignupPage extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="signup-page"]'))
	static properties = { artBase: { attribute: 'art-base' }, show: { state: true } }
	artBase?: string
	private show = false

	private submit(e: Event) {
		e.preventDefault()
		const f = new FormData(e.currentTarget as HTMLFormElement)
		this.emit('submit', { email: String(f.get('email') ?? ''), password: String(f.get('password') ?? '') })
	}

	render() {
		const s = SIGNUP
		return html`<div data-ds="signup-page" class="grid min-h-screen bg-surface text-fg md:grid-cols-2">
			<main class="flex flex-col px-(--ds-layout-gutter) py-8 md:px-[11%]">
				<a href="/" aria-label="Home" class="flex"><tn-logo height="28"></tn-logo></a>
				<div class="flex w-full max-w-100 flex-1 flex-col justify-center gap-6 py-12">
					<h1 class="flex flex-col type-display-s text-fg md:text-(length:--ds-text-heading-2)"><span>${s.title}</span><span class="text-fg-accent">${s.accent}</span></h1>
					<tn-button variant="secondary" size="form" class="w-full" @click=${() => this.emit('provider')}>${s.provider}</tn-button>
					<p class="flex items-center gap-4 type-ui text-fg-soft before:h-px before:flex-1 before:bg-edge after:h-px after:flex-1 after:bg-edge">or</p>
					<form @submit=${this.submit} class="flex flex-col gap-5">
						<label class="flex flex-col gap-2 type-ui-strong text-fg">Email<input name="email" type="email" autocomplete="email" required class=${FIELD}></label>
						<div class="flex flex-col gap-2">
							<label for="ds-signup-password" class="type-ui-strong text-fg">Password</label>
							<div class="relative"><input id="ds-signup-password" name="password" type=${this.show ? 'text' : 'password'} autocomplete="new-password" minlength="8" required class=${`${FIELD} pr-12`}><button type="button" aria-label=${this.show ? 'Hide password' : 'Show password'} aria-pressed=${String(this.show)} @click=${() => (this.show = !this.show)} class="absolute inset-y-0 right-1 flex w-10 cursor-pointer items-center justify-center text-fg-soft transition-[color] duration-150 ease-out hover:text-fg">${this.show ? icon(EyeOff, 'eye-off', { size: 18, attrs: { 'aria-hidden': 'true' } }) : icon(Eye, 'eye', { size: 18, attrs: { 'aria-hidden': 'true' } })}</button></div>
							<p class="type-caption text-fg-soft">${s.passwordHint}</p>
						</div>
						<tn-button type="submit" size="form" class="mt-4 w-full">${s.submit}</tn-button>
					</form>
					<p class="text-center type-ui text-fg-soft">${s.login.text} <a href=${s.login.href} class="text-fg underline underline-offset-4">${s.login.label}</a></p>
					<p class="text-center type-caption text-fg-soft">${s.terms.before} <a href=${s.terms.terms.href} class="underline underline-offset-2">${s.terms.terms.label}</a> and <a href=${s.terms.privacy.href} class="underline underline-offset-2">${s.terms.privacy.label}</a>.</p>
				</div>
				<p class="text-center type-ui text-fg-soft">${s.backed}</p>
			</main>
			<aside class="flex flex-col gap-8 border-l border-edge bg-surface-peach/50 px-[10%] py-24 max-md:hidden">
				<h2 class="type-heading-3 text-fg md:text-(length:--ds-text-heading-2)">${s.side.title}</h2>
				<ul class="flex flex-col gap-2.5">${s.side.points.map((p) => html`<li class=${TICK}>${p}</li>`)}</ul>
				<hr class="border-edge">
				<img src=${artSrc(s.side.art, this.artBase)} alt="" class="mx-auto mt-auto block h-auto w-full max-w-90">
			</aside>
		</div>`
	}
}

define('signup-page', SignupPage)
