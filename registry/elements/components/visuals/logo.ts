import { html, svg, nothing } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import { LOGO_PATHS, LOGO_SIZE, type LogoVariant } from '@/lib/logos'
import styles from 'virtual:tw'

// Logo.tsx as <tn-logo>: the pin or the lockup from the site's own paths (lib/logos.ts), in the brand's colors, ink or
// cream. `blink` closes the pin's eyes now and then. `height` sizes it (px) and its width follows.
export type LogoTone = 'color' | 'ink' | 'cream'
const TONES: Record<LogoTone, { outer: string; inner: string; eyes: string }> = {
	color: { outer: 'fill-surface-peach', inner: 'fill-surface-accent', eyes: 'fill-(--ds-color-cream)' },
	ink: { outer: 'fill-(--ds-color-ink)', inner: 'fill-(--ds-color-ink)', eyes: 'fill-(--ds-color-cream)' },
	cream: { outer: 'fill-(--ds-color-cream)', inner: 'fill-(--ds-color-cream)', eyes: 'fill-surface-accent' },
}

/**
 * @summary The logo: the pin, or the pin and the lettering, from the brand's paths.
 */
export class Logo extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { variant: {}, tone: {}, height: { type: Number }, blink: { type: Boolean }, label: { attribute: 'aria-label' } }
	/** mark (the pin) or horizontal (the pin and the lettering). */
	variant: LogoVariant = 'horizontal'
	/** color (orange and peach), ink or cream. */
	tone: LogoTone = 'color'
	/** Height in px. */
	height = 28
	/** Close the pin's eyes now and then. */
	blink = false
	/** The accessible name (aria-label on the element). */
	label = 'TryNearby'

	render() {
		const size = LOGO_SIZE[this.variant] ?? LOGO_SIZE.horizontal
		const t = TONES[this.tone] ?? TONES.color
		const width = Math.round(((this.height * size.width) / size.height) * 100) / 100
		return html`<svg data-ds="logo" role="img" aria-label=${this.label} viewBox="0 0 ${size.width} ${size.height}" style="height: ${this.height}px; width: ${width}px;" class="block shrink-0 overflow-visible">
			${svg`<path class=${t.outer} d=${LOGO_PATHS.ringOuter}></path><path class=${t.inner} d=${LOGO_PATHS.ringInner}></path>`}
			${this.blink
				? svg`<path class=${t.inner} d=${LOGO_PATHS.pin}></path><path class=${['ds-logo-eyes', t.eyes].join(' ')} d=${LOGO_PATHS.eyes}></path>`
				: svg`<path class=${t.inner} fill-rule="evenodd" d=${LOGO_PATHS.pin + LOGO_PATHS.eyes}></path>`}
			${this.variant === 'horizontal' ? LOGO_PATHS.letters.map((d) => svg`<path class=${t.inner} d=${d}></path>`) : nothing}
		</svg>`
	}
}

define('logo', Logo)
