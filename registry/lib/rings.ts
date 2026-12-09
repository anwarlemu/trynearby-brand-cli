// The site's chalk rings, framework-free (lib/chalk.ts, components/Rings.tsx and ClickRipples.tsx): concentric
// circles in broken chalk dashes, each fainter than the last, roughened by an SVG turbulence filter. The pin sits at
// their center; on a page they turn slowly (two layers, opposite ways). A click on bare page sends two chalk ripples out
// from the pointer. Both flavors, the CLI's renderers and the click ripples draw from here.

/** How strong each ring is, from the center out, on cream and on a color. */
export const RING_STRENGTH_ON_CREAM = [1, 0.86, 0.72, 0.58, 0.44, 0.32, 0.22, 0.14]
export const RING_STRENGTH_ON_COLOR = [0.95, 0.85, 0.74, 0.64, 0.54, 0.45, 0.37, 0.3]

/** The broken-chalk dash pattern of ring `ring` around `circumference` (deterministic per ring). */
export function dashPattern(ring: number, circumference: number) {
	const parts: number[] = []
	let total = 0
	let seed = (ring + 1) * 9301
	while (total < circumference) {
		seed = (seed * 9301 + 49297) % 233280
		const r = seed / 233280
		const dash = 26 + r * 120
		const gap = 8 + ((r * 7) % 1) * 22
		parts.push(Math.round(dash), Math.round(gap))
		total += dash + gap
	}
	return parts.join(' ')
}

export interface RingsOptions {
	/** How many rings. */
	rings?: number
	/** The first ring's radius, in the 1200-wide box. */
	start?: number
	/** The space between rings. */
	gap?: number
	/** The first ring's stroke; each ring out is 0.6 thinner. */
	stroke?: number
	/** On a color (cream rings, stronger far out) or on cream (orange rings). */
	onColor?: boolean
	/** The filter's id, unique on the page. */
	id?: string
}

export interface Ring { r: number; opacity: number; width: number; dash: string; layer: 0 | 1 }

/** The rings as data: radius, opacity, stroke width, dash pattern and which turning layer each sits on. */
export function ringList({ rings = 7, start = 120, gap = 64, stroke = 16, onColor = false }: RingsOptions = {}): Ring[] {
	const strength = onColor ? RING_STRENGTH_ON_COLOR : RING_STRENGTH_ON_CREAM
	return Array.from({ length: rings }, (_, i) => {
		const r = start + i * gap
		return { r, opacity: strength[i % strength.length], width: stroke - i * 0.6, dash: dashPattern(i, 2 * Math.PI * r), layer: (i % 2) as 0 | 1 }
	})
}

/** The chalk filter: a low-frequency warp for the wobble, then a fine grain mask for the chalk's broken edge. */
export function chalkFilter(id = 'ds-chalk') {
	return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="warp"/><feDisplacementMap in="SourceGraphic" in2="warp" scale="10" xChannelSelector="R" yChannelSelector="G" result="rough"/><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" result="grain"/><feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -1.05" result="mask"/><feComposite in="rough" in2="mask" operator="in"/></filter>`
}

/** One layer's circles as SVG markup (stroke from the parent's color). */
export function ringCircles(list: Ring[], layer?: 0 | 1) {
	return list.filter((g) => layer === undefined || g.layer === layer).map((g) => `<circle r="${g.r}" stroke-opacity="${g.opacity}" stroke-width="${+g.width.toFixed(2)}" stroke-dasharray="${g.dash}"/>`).join('')
}

/** A whole still picture of the rings, for the renderers: a square SVG `size` wide, centered, in `color`. */
export function ringsSvg(size: number, color: string, opts: RingsOptions = {}) {
	const id = opts.id ?? 'ds-chalk'
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-600 -600 1200 1200" fill="none"><defs>${chalkFilter(id)}</defs><g filter="url(#${id})" stroke="${color}" stroke-linecap="round">${ringCircles(ringList(opts))}</g></svg>`
}

// The click ripples: a canvas over the viewport that lives only while ripples run.
const WAVES = 2
const MAX_RADIUS = 76
const START_RADIUS = 8
const LINE = 3
const DURATION = 1700
const STAGGER = 320
const PEAK = [0.5, 0.26]
const MAX_LIVE = 4
const STEP = 0.05
const SKIP = 'a, button, input, textarea, select, label, summary, video, img, iframe, [role="button"], [contenteditable], [data-ds="site-header"]'

type Wave = { arcs: [number, number][]; wobble: [number, number, number, number] }
type Ripple = { x: number; y: number; start: number; still: boolean; seed: number }
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

function waveShape(i: number): Wave {
	const full = 2 * Math.PI * MAX_RADIUS
	const parts = dashPattern(i + 2, full).split(' ').map(Number)
	const arcs: [number, number][] = []
	let at = 0
	for (let n = 0; n < parts.length && at < full; n += 2) {
		const a0 = (at / full) * Math.PI * 2
		const a1 = (Math.min(at + parts[n], full) / full) * Math.PI * 2
		if (a1 > a0) arcs.push([a0, a1])
		at += parts[n] + (parts[n + 1] ?? 0)
	}
	return { arcs, wobble: [0.018 + i * 0.004, 3 + i, 0.012, 7 + i * 2] }
}

/**
 * Starts the click ripples on `root` (default the document): a click on bare page (not a control, link, field or
 * image) sends two chalk rings out from the pointer in `color`. With reduced motion a single faint ring shows and
 * fades in place. Returns a function that stops them.
 */
export function startClickRipples(color = '#FF8A3A', root: Document | HTMLElement = document) {
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
	const dpr = Math.min(window.devicePixelRatio || 1, 2)
	const shapes = Array.from({ length: WAVES }, (_, i) => waveShape(i))
	const ripples: Ripple[] = []
	let canvas: HTMLCanvasElement | null = null
	let ctx: CanvasRenderingContext2D | null = null
	let frame = 0
	let pattern: CanvasPattern | string = color

	const ensure = () => {
		if (canvas && ctx) return ctx
		canvas = document.createElement('canvas')
		canvas.setAttribute('aria-hidden', 'true')
		canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0'
		canvas.width = Math.round(window.innerWidth * dpr)
		canvas.height = Math.round(window.innerHeight * dpr)
		document.body.appendChild(canvas)
		ctx = canvas.getContext('2d')
		if (ctx) pattern = grain(ctx)
		return ctx
	}
	const grain = (c: CanvasRenderingContext2D) => {
		const size = Math.round(64 * dpr)
		const tile = document.createElement('canvas')
		tile.width = tile.height = size
		const t = tile.getContext('2d')
		if (!t) return color
		t.fillStyle = color
		t.fillRect(0, 0, size, size)
		const img = t.getImageData(0, 0, size, size)
		let seed = 7
		for (let p = 3; p < img.data.length; p += 4) {
			seed = (seed * 16807) % 2147483647
			const r = seed / 2147483647
			img.data[p] = r < 0.22 ? 0 : Math.round(150 + r * 105)
		}
		t.putImageData(img, 0, 0)
		const pat = c.createPattern(tile, 'repeat')
		pat?.setTransform(new DOMMatrix().scale(1 / dpr))
		return pat ?? color
	}
	const ring = (c: CanvasRenderingContext2D, x: number, y: number, r: number, shape: Wave, seed: number) => {
		const [a1, f1, a2, f2] = shape.wobble
		c.beginPath()
		for (const [s, e] of shape.arcs) {
			let first = true
			for (let a = s; ; a = Math.min(a + STEP, e)) {
				const rr = r * (1 + a1 * Math.sin(f1 * a + seed) + a2 * Math.sin(f2 * a + seed * 1.7))
				const px = x + Math.cos(a + seed) * rr
				const py = y + Math.sin(a + seed) * rr
				if (first) c.moveTo(px, py)
				else c.lineTo(px, py)
				first = false
				if (a >= e) break
			}
		}
		c.stroke()
	}
	const draw = (now: number) => {
		if (!canvas || !ctx) return
		ctx.setTransform(1, 0, 0, 1, 0, 0)
		ctx.clearRect(0, 0, canvas.width, canvas.height)
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
		ctx.lineCap = 'round'
		ctx.lineJoin = 'round'
		ctx.lineWidth = LINE
		ctx.strokeStyle = pattern
		for (let n = ripples.length - 1; n >= 0; n--) {
			const r = ripples[n]
			const elapsed = now - r.start
			if (r.still) {
				const t = Math.min(elapsed / 700, 1)
				ctx.globalAlpha = (t < 0.25 ? t / 0.25 : (1 - t) / 0.75) * PEAK[0]
				ring(ctx, r.x, r.y, MAX_RADIUS * 0.6, shapes[0], r.seed)
				if (t >= 1) ripples.splice(n, 1)
				continue
			}
			let alive = false
			for (let i = 0; i < WAVES; i++) {
				const t = (elapsed - i * STAGGER) / DURATION
				if (t >= 1) continue
				alive = true
				if (t <= 0) continue
				ctx.globalAlpha = (t < 0.12 ? t / 0.12 : 1 - (t - 0.12) / 0.88) * PEAK[i]
				ring(ctx, r.x, r.y, START_RADIUS + (MAX_RADIUS - START_RADIUS) * easeOutCubic(t), shapes[i], r.seed + i)
			}
			if (!alive) ripples.splice(n, 1)
		}
		ctx.globalAlpha = 1
		if (ripples.length) frame = requestAnimationFrame(draw)
		else {
			frame = 0
			canvas.remove()
			canvas = null
			ctx = null
		}
	}
	const onClick = (e: Event) => {
		const m = e as MouseEvent
		if (m.button !== 0 || m.defaultPrevented) return
		const target = m.composedPath()[0] as Element | null
		if (!target || !(target instanceof Element) || target.closest(SKIP)) return
		const sel = window.getSelection()
		if (m.detail === 1 && sel && !sel.isCollapsed) return
		if (!ensure()) return
		ripples.push({ x: m.clientX, y: m.clientY, start: performance.now(), still: reduce.matches, seed: (m.clientX * 0.013 + m.clientY * 0.007) % (Math.PI * 2) })
		if (ripples.length > MAX_LIVE) ripples.shift()
		if (!frame) frame = requestAnimationFrame(draw)
	}
	root.addEventListener('click', onClick)
	return () => {
		root.removeEventListener('click', onClick)
		cancelAnimationFrame(frame)
		canvas?.remove()
	}
}
