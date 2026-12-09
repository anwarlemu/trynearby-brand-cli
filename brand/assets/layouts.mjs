// The image layouts, as functions of the canvas, drawn on the cream page as the TryNearby site sets its sections
// (github.com/anwarlemu/trynearby-website, branch pages/first-sketches): the lockup at the top left as the bar sets it,
// one of the brand's drawings standing over the words (brand/art), the two-tone statement (the lead in ink running on
// into the rest in soft ink, Parkinsans), the stat line over it, short labels, the button drawn in the brand's outline
// and hard shadow (brand/assets/palette.json shape), a post feed of pictures, the chalk rings (registry/lib/rings.ts),
// the bets and the numbered steps, and the pin. Role names (white, dim, plate...) resolve through palette.json.
//
// The site's sizes go onto the 1080 canvas at about 1.5 (a post is read on a phone at about 720 site pixels): the head
// is 56 to 64, copy is 24, labels are 18, the gutter is 36, the 48px button is 72.
// image.json holds each template's name, source, copy slots and sizes; this file holds only positions.
//
// Text tops are the top of the capitals. A stack closes up around the copy that is there and steps down together when it
// is long. layout(c) gets { W, H, size (the size id), has(slot), pictures (how many, placeholders included), real (how
// many were passed), safe, avoid, floor } and returns { layers, frame, unit }.

import { readFileSync } from 'node:fs';

const DRAWINGS = JSON.parse(readFileSync(new URL('../art/index.json', import.meta.url), 'utf8'));
/** One of the brand's drawings (brand/art), fitted into the box at its own proportions, standing on the box's bottom
 * edge and centered (or aligned) across it. */
function drawing(name, box, align = 'center', o = {}) {
	const d = DRAWINGS.find((x) => x.name === name) ?? { width: 1, height: 1 };
	const s = Math.min(box[2] / d.width, box[3] / d.height);
	const w = d.width * s;
	const h = d.height * s;
	const x = align === 'left' ? box[0] : align === 'right' ? box[0] + box[2] - w : box[0] + (box[2] - w) / 2;
	return { type: 'art', id: 'drawing', file: name, box: [x, box[1] + box[3] - h, w, h], fit: 'fill', edge: 'hard', ...o };
}

const P = (index, box, o = {}) => ({ type: 'photo', index, box, ...o });
const text = (slot, face, size, leading, o = {}) => ({ type: 'text', slot, face, size, leading, ...o });
const stack = (box, items, o = {}) => ({ type: 'stack', box, items, ...o });
const art = (file, box, o = {}) => ({ type: 'art', id: 'signal', file, box, fit: 'cover', ...o });
/** The chalk rings over the box, drawn at its size (registry/lib/rings.ts), faint under words. */
const signal = (box, o = {}) => ({ type: 'signal', id: 'signal', box, ...o });
const list = (n) => Array.from({ length: n }, (_, i) => i);
/** The soft tones by role (palette.json): running copy and the statement's rest. */
const DIM = 'dim';
const MID = 'mid';
/** Display sizes on the 4px rule (the site's 36 and 28 at 1.5 are 54 and 42; 56 and 44 here). */
const DISPLAY = 56;
const LEADING = 1.14;

// ----- The canvas -----

/** The shape of the canvas, its unit (pixels per pixel of the 1080 canvas) and the frame inside the margins and inside
 * what the platform shows (c.safe, c.avoid). c.floor is the smallest readable text there. */
function canvas(c, margin) {
	const r = c.W / c.H;
	let shape = r > 2.4 ? 'strip' : r > 1.2 ? 'wide' : r > 0.95 ? 'square' : r > 0.7 ? 'portrait' : 'story';
	const bars = (c.avoid ?? []).filter((z) => z.x <= 0 && z.w >= c.W - 1);
	const sides = (c.avoid ?? []).filter((z) => z.y <= 0 && z.h >= c.H - 1);
	const corners = (c.avoid ?? []).filter((z) => !bars.includes(z) && !sides.includes(z));
	const top = Math.max(0, ...bars.filter((z) => z.y <= 0).map((z) => z.h));
	const foot = Math.min(c.H, ...bars.filter((z) => z.y > 0).map((z) => z.y));
	const safe = c.safe ?? (top > 100 ? { x: 0, y: top, w: c.W, h: foot - top } : undefined);
	let u = shape === 'wide' ? Math.min(c.W / 1200, c.H / 630) : c.W / 1080;
	let m = margin * u;
	let frame = [m, m, c.W - 2 * m, c.H - 2 * m];
	if (safe) {
		const x = Math.max(m, safe.x + 24);
		const y = Math.max(m, safe.y + 16);
		frame = [x, y, Math.min(c.W - m, safe.x + safe.w - 24) - x, Math.min(c.H - m, safe.y + safe.h - 32) - y];
		if (safe.w / safe.h > 2.4) shape = 'strip';
	}
	let logoX;
	if (shape === 'strip') {
		const h = safe ? safe.h : c.H;
		const w = safe ? safe.w : c.W;
		u = safe ? 1.4 : Math.min(h / 500, w / 1200) ** 0.5;
		m = safe ? 24 : Math.min(48, Math.max(24, h * 0.1 + 8));
		if (!safe) {
			const y = Math.max(m, top + 8);
			const b = Math.min(c.H - m, foot - 8);
			const l = Math.max(m, ...sides.filter((z) => z.x <= 0).map((z) => z.w + 8));
			const e = Math.min(c.W - m, ...sides.filter((z) => z.x > 0).map((z) => z.x - 8));
			frame = [l, y, e - l, b - y];
			logoX = l;
		}
		for (const z of corners) {
			if (z.x < c.W / 2) frame = [z.x + z.w + 20, frame[1], frame[0] + frame[2] - (z.x + z.w + 20), frame[3]];
			else frame = [frame[0], frame[1], Math.min(frame[2], z.x - 16 - frame[0]), frame[3]];
		}
	} else {
		const z = corners.find((k) => k.x > c.W / 2);
		if (z) frame = [frame[0], frame[1], frame[2], Math.min(frame[3], z.y - 24 - frame[1])];
	}
	const [x, y, w, h] = frame;
	return { ...c, safe, shape, u, m, frame, x, y, w, h, r: x + w, b: y + h, cx: x + w / 2, cy: y + h / 2, f: c.floor ?? 0, logoX: logoX ?? x };
}
const done = (v, layers) => ({ layers: layers.filter(Boolean), frame: v.frame, unit: v.shape === 'strip' ? Math.max(0.62, v.u) : v.u });
const k = (v) => (v.shape === 'strip' ? Math.max(0.72, v.safe ? v.u : Math.min(1, v.u)) : v.u);

/** The lockup (630 by 110) as the bar sets it: 18px tall on the site, 28 on the canvas. */
const ROW_H = 28;
function logo(v, corner, o = {}) {
	const h = ROW_H * k(v);
	const w = (h * 630) / 110;
	const left = corner.endsWith('left');
	const right = corner.endsWith('right');
	const x = left ? (v.shape === 'strip' && !v.safe ? v.logoX : v.x) : right ? v.r - w : v.cx - w / 2;
	return { type: 'logo', lockup: 'horizontal', color: 'white', corner, align: left ? 'left' : right ? 'right' : 'center', box: [x, corner.startsWith('top') ? v.y : v.b - h, w, h], ...o };
}
/** The address in the corner opposite the lockup, as the bar sets its links: 12px capitals in dim (18 on the canvas). */
function address(v, corner, o = {}) {
	const size = Math.max(v.f, 18 * k(v));
	const w = Math.min(420 * k(v), v.w / 2);
	const left = corner.endsWith('left');
	const right = corner.endsWith('right');
	const cap = size * 0.7;
	const x = left ? v.x : right ? v.r - w : v.cx - w / 2;
	const top = corner.startsWith('top') ? v.y + (ROW_H * k(v) - cap) / 2 : v.b - (ROW_H * k(v) + cap) / 2;
	return { type: 'text', slot: 'url', face: 'label', size, leading: size * 1.34, x, top, w, align: left ? 'left' : right ? 'right' : 'center', maxLines: 1, min: Math.max(v.f, size * 0.8), corner, color: DIM, tracking: 0, ...o };
}
const page = (v, corner) => ({ ...address(v, corner), slot: 'page', id: 'page' });
/** The button: drawn in the brand's outline and hard shadow (palette.json shape), 72 tall on the canvas (48 on the site). */
const key = (v, gap, o = {}) => ({ type: 'button', slot: 'cta', w: 200 * v.u, h: 72 * v.u, size: Math.max(v.f, 18 * v.u), radius: 6 * v.u, gap: gap * v.u, fill: 'plate', color: 'white', ...o });
const button = (v, box, corner, o = {}) => {
	const align = corner?.endsWith('left') ? 'left' : corner?.endsWith('right') ? 'right' : 'center';
	const w = Math.min(box[2], 200 * v.u);
	const x = align === 'right' ? box[0] + box[2] - w : align === 'center' ? box[0] + (box[2] - w) / 2 : box[0];
	return { type: 'button', slot: 'cta', box: [x, box[1], w, 72 * v.u], size: Math.max(v.f, 18 * v.u), radius: 6 * v.u, corner, align, fill: 'plate', color: 'white', ...o };
};
/** The statement: the lead in ink running on into the rest in soft ink, Parkinsans, leading 1.14. */
const statement = (v, size, o = {}) => text('headline', 'display', size * v.u, size * LEADING * v.u, { gap: 0, rest: 'body', restColor: MID, ...o });
/** A head alone, in white. */
const head = (v, size, o = {}) => text(o.slot ?? 'headline', 'display', size * v.u, size * LEADING * v.u, { gap: 0, ...o });
/** Running copy: DM Sans in soft ink, 24/36 on the canvas (the site's 16, leading-relaxed). */
const copy = (v, gap, o = {}) => {
	const px = Math.max(v.f, 24 * v.u);
	return text(o.slot ?? 'body', 'body', px, px * 1.5, { gap: gap * v.u, color: DIM, ...o });
};
/** The stat line over a statement: DM Sans 24 in ink, its figure in soft ink after it. */
const stat = (v, gap, o = {}) => {
	const px = Math.max(v.f, 24 * v.u);
	return text('stat', 'body', px, px * 1.5, { gap: gap * v.u, color: 'white', rest: 'figure', restColor: MID, maxLines: 2, ...o });
};
/** A label: 12px capitals, untracked, in dim (18 on the canvas). */
const label = (v, slot, gap, o = {}) => {
	const px = Math.max(v.f, 18 * v.u);
	return text(slot, 'label', px, px * 1.34, { gap: gap * v.u, maxLines: 2, color: DIM, tracking: 0, ...o });
};
/** A strip's head: 44 at 500px tall, scaled with the strip. */
const stripHead = (v) => {
	const h = v.safe ? v.safe.h * 1.55 : v.H;
	const pts = [[120, 20], [191, 28], [396, 36], [500, 44], [900, 68]];
	for (let i = 1; i < pts.length; i++) if (h <= pts[i][0]) return pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * (h - pts[i - 1][0])) / (pts[i][0] - pts[i - 1][0]);
	return 68;
};

// ----- The rail -----

/** The home rail: portrait strips of work in a row, 100 by 280 with 20 between on the site (150 by 420, 30 apart on the
 * canvas), the focused strip at `ax` across and the row centered at `cy`. Strips run off the edges as the site's do. */
function rail(v, cy, h, o = {}) {
	const sw = (h * 100) / 280;
	const gap = (h * 20) / 280;
	const ax = o.ax ?? 0.43;
	const n = o.n ?? 8;
	const first = v.W * ax - sw / 2;
	const out = [];
	for (let i = 0; i < n; i++) {
		const x = first + i * (sw + gap);
		if (x > v.W) break;
		out.push(P(i, [x, cy - h / 2, sw, h], { id: 'pictures', bleeds: x + sw > v.W }));
	}
	return out;
}

// ----- Posts (1080 by 1080) -----

/** The homepage: the lockup at the top, the stat line and the two-tone statement at the foot. */
function statementPost(c) {
	const v = canvas(c, 36);
	const u = v.u;
	if (v.shape === 'strip') return stripStatement(c, false);
	const wide = v.shape === 'wide';
	const size = wide ? 44 : v.shape === 'square' ? DISPLAY : 64;
	// A drawing stands over the words (beside them on a wide canvas), as the site sets its sections.
	const top = v.y + 96 * u;
	const dh = wide ? v.h - 120 * u : v.h * (v.shape === 'story' ? 0.36 : v.shape === 'portrait' ? 0.34 : 0.3);
	const words = wide ? [v.x, v.y + 120 * u, v.w * 0.56, v.h - 120 * u] : [v.x, top + dh + 48 * u, Math.min(v.w, 1000 * u), v.h - (top + dh + 48 * u - v.y)];
	return done(v, [
		logo(v, 'top-left'), address(v, 'top-right'),
		wide ? drawing('walk-in', [v.x + v.w * 0.6, v.y + 120 * u, v.w * 0.4, dh], 'right') : drawing('walk-in', [v.x, top, v.w, dh]),
		stack(words, [stat(v, 0, { w: 900 * u }), statement(v, size, { gap: 36 * u, maxLines: wide ? 4 : 5 })], { valign: 'bottom', grow: wide ? v.w * 0.56 : v.w }),
		c.has('page') && page(v, 'top-right'),
	]);
}

/** The home hero: the rail across the upper middle, the statement at the foot. */
function railPost(c) {
	const v = canvas(c, 36);
	const u = v.u;
	if (v.shape === 'strip') return stripStatement(c, true);
	const wide = v.shape === 'wide';
	const story = v.shape === 'story';
	const h = (wide ? 300 : story ? 620 : v.shape === 'portrait' ? 500 : 420) * u;
	const cy = wide ? v.y + 60 * u + h / 2 : v.y + (story ? 220 : 120) * u + h / 2;
	const size = wide ? 40 : story ? 64 : DISPLAY;
	const top = cy + h / 2 + 48 * u;
	return done(v, [
		...rail(v, cy, h, { ax: wide ? 0.5 : 0.43 }),
		logo(v, 'top-left'), address(v, 'top-right'),
		stack([v.x, top, Math.min(v.w, 1000 * u), v.b - top], [stat(v, 0, { w: 900 * u }), statement(v, size, { gap: 24 * u, maxLines: wide ? 3 : 5 })], { valign: 'bottom', grow: v.w }),
		c.has('page') && page(v, 'top-right'),
	]);
}

/** The chalk rings behind, a centered head, a line under it in soft ink (the home hero's rings). */
function signalPost(c) {
	const v = canvas(c, 36);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	if (v.shape === 'strip') {
		// A strip has no room under the band: the static takes the right of the frame, the words the left.
		const s = stripHead(v);
		const split = v.x + v.w * 0.55;
		return done(v, [
			signal([split, 0, v.W - split, v.H]),
			logo(v, 'top-left'),
			stack([v.x, v.y, split - v.x - 32, v.h], [head({ ...v, u: 1 }, s, { maxLines: 2 }), copy({ ...v, u: Math.max(0.62, v.u) }, 12, { maxLines: 2 })], { valign: 'center' }),
		]);
	}
	const s = wide ? 44 : DISPLAY;
	const w = Math.min(v.w, (wide ? 900 : 760) * u);
	// The band crosses the art from 21% to 62% of its height; the copy goes under it, so the rings stay clear of it. On wide frames
	// the art is the whole frame; on taller ones it starts under the lockup's row, so the band never reaches it.
	const box = wide ? [0, 0, v.W, v.H] : [0, v.y + 80 * u, v.W, v.h * 0.72];
	const top = box[1] + box[3] * (wide ? 0.64 : 0.66);
	return done(v, [
		signal(box),
		logo(v, 'top-left'), address(v, 'top-right'),
		stack([v.cx - w / 2, top, w, v.b - top], [head(v, s, { align: 'center', maxLines: 2 }), copy(v, 24, { align: 'center', maxLines: 3 }), key(v, 36)], { align: 'center', valign: 'top', grow: v.w, over: ['signal'] }),
	]);
}

/** The about page's bets: a centered heading, the bets in mid, the last line in white. */
function betsPost(c) {
	const v = canvas(c, 36);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	const w = Math.min(v.w, (wide ? 1000 : 900) * u);
	const s = wide ? 32 : 40;
	return done(v, [
		logo(v, 'top-left'), address(v, 'top-right'),
		stack([v.cx - w / 2, v.y + 72 * u, w, v.h - 144 * u], [
			head(v, s, { align: 'center', maxLines: 1 }),
			{ type: 'list', slot: 'body', face: 'display', size: s * u, leading: s * LEADING * u, itemGap: 36 * u, gap: 36 * u, align: 'center', color: MID, maxLines: 9 },
			head(v, s, { slot: 'close', align: 'center', gap: 36 * u, maxLines: 2 }),
		], { align: 'center', valign: 'center', grow: v.w }),
		c.has('page') && page(v, 'bottom-right'),
	]);
}

/** A testimonial: the quote in white at the display face, the name and role as labels, a portrait beside on wide frames. */
function quotePost(c) {
	const v = canvas(c, 36);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	const pic = c.real > 0;
	const pw = (wide ? 360 : 240) * u;
	const items = [head(v, wide ? 36 : 44, { slot: 'quote', maxLines: 8 }), text('name', 'body', Math.max(v.f, 24 * u), Math.max(v.f, 24 * u) * 1.5, { gap: 48 * u, color: 'white', maxLines: 1 }), label(v, 'role', 8)];
	if (wide) {
		const tx = pic ? v.x + pw + 64 * u : v.x;
		const tw = pic ? v.r - tx : v.w * 0.6;
		return done(v, [
			pic ? P(0, [v.x, v.y + 72 * u, pw, (pw * 4) / 3], { id: 'picture' }) : drawing('couple', [v.x + v.w * 0.66, v.y + 96 * u, v.w * 0.34, v.h - 96 * u], 'right'),
			logo(v, 'top-left'), address(v, 'top-right'),
			stack([tx, v.y + 72 * u, tw, v.h - 72 * u], items, { valign: 'center' }),
		]);
	}
	// Without a portrait, the quote's neighbors stand over it (the home page's owner quote scene).
	const dh = v.h * (v.shape === 'story' ? 0.3 : 0.26);
	const below = pic ? 120 * u + (pw * 4) / 3 + 64 * u : 96 * u + dh + 48 * u;
	return done(v, [
		logo(v, 'top-left'), address(v, 'top-right'),
		pic ? P(0, [v.x, v.y + 120 * u, pw, (pw * 4) / 3], { id: 'picture' }) : drawing('couple', [v.x, v.y + 96 * u, v.w, dh], 'left'),
		stack([v.x, v.y + below, Math.min(v.w, 940 * u), v.h - below], items, { valign: 'bottom' }),
	]);
}

/** The about page's process: a heading over three numbered rows, each a number, a title and its line. */
function processPost(c) {
	const v = canvas(c, 36);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	const given = ['step-1', 'step-2', 'step-3'].filter((s) => c.has(s));
	const steps = given.length ? given : ['step-1', 'step-2', 'step-3'];
	const rowH = (wide ? 72 : 112) * u;
	const top = v.b - steps.length * rowH;
	const rows = steps.flatMap((slot, i) => {
		const y = top + i * rowH;
		const k = slot.slice(5);
		return [
			{ type: 'rect', id: `rule-${k}`, box: [v.x, y, v.w, 1.5 * u], fill: 'neutral-3' },
			text(slot, 'body', Math.max(v.f, 24 * u), Math.max(v.f, 24 * u) * 1.5, { id: slot, x: v.x + 64 * u, top: y + 40 * u, w: v.w - 64 * u, color: 'white', maxLines: 1 }),
			{ type: 'text', id: `n-${k}`, slot: `n-${k}`, text: String(i + 1), face: 'body', size: Math.max(v.f, 24 * u), leading: Math.max(v.f, 24 * u) * 1.5, x: v.x, top: y + 40 * u, w: 48 * u, color: 'white' },
		];
	});
	return done(v, [
		logo(v, 'top-left'), address(v, 'top-right'),
		stack([v.x, v.y + 96 * u, Math.min(v.w, 960 * u), top - 48 * u - v.y - 96 * u], [statement(v, wide ? 40 : 48, { maxLines: 5 })], { valign: 'bottom', grow: v.w }),
		...rows,
	]);
}

// ----- Ads (1080 by 1350) -----

/** The contact page as an ad: the two-tone statement, the plate button and the address under it. */
function callAd(c) {
	const v = canvas(c, 48);
	const u = v.u;
	if (v.shape === 'strip') return stripStatement(c, false, true);
	const wide = v.shape === 'wide';
	const story = v.shape === 'story';
	const top = v.y + 96 * u;
	const dh = wide ? v.h - 120 * u : v.h * (story ? 0.34 : 0.3);
	const words = wide ? [v.x, v.y + 120 * u, v.w * 0.56, v.h - 120 * u] : [v.x, top + dh + 48 * u, Math.min(v.w, 980 * u), v.h - (top + dh + 48 * u - v.y)];
	return done(v, [
		logo(v, 'top-left'),
		wide ? drawing('owner-waving', [v.x + v.w * 0.62, v.y + 120 * u, v.w * 0.38, dh], 'right') : drawing('owner-waving', [v.x, top, v.w, dh]),
		stack(words, [stat(v, 0, { w: 900 * u }), statement(v, wide ? 44 : story ? 64 : DISPLAY, { gap: 36 * u, maxLines: wide ? 4 : 5 }), key(v, 56)], { valign: wide ? 'center' : 'bottom', grow: wide ? v.w * 0.56 : v.w }),
		address(v, wide ? 'top-right' : 'top-right'),
	]);
}

/** The home hero as an ad: the rail, the statement and the plate button. */
function railAd(c) {
	const v = canvas(c, 48);
	const u = v.u;
	if (v.shape === 'strip') return stripStatement(c, true, true);
	const wide = v.shape === 'wide';
	const story = v.shape === 'story';
	const h = (wide ? 280 : story ? 600 : v.shape === 'portrait' ? 480 : 380) * u;
	const cy = v.y + (wide ? 56 : story ? 180 : 100) * u + h / 2;
	const top = cy + h / 2 + 48 * u;
	return done(v, [
		...rail(v, cy, h),
		logo(v, 'top-left'), address(v, 'top-right'),
		stack([v.x, top, Math.min(v.w, 980 * u), v.b - top], [stat(v, 0, { w: 900 * u }), statement(v, wide ? 36 : story ? 56 : 48, { gap: 24 * u, maxLines: wide ? 3 : 5 }), key(v, 40)], { valign: 'bottom', grow: v.w }),
	]);
}

/** The chalk rings as an ad: the head and line under the band, a button. */
const signalAd = (c) => signalPost(c);

/** A partnership as an ad: the plan in capitals, the price at the display step, its terms and a button. Only what is
 * passed is drawn; the site's prices are the source (Design Partnership, Dev Partnership, cancel anytime). */
function planAd(c) {
	const v = canvas(c, 48);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	// The plan card's taco stand stands beside the offer (the home page's pricing).
	const dh = wide ? v.h - 96 * u : v.h * 0.28;
	const words = wide ? [v.x, v.y + 96 * u, v.w * 0.6, v.h - 96 * u] : [v.x, v.y + 96 * u + dh + 40 * u, Math.min(v.w, 900 * u), v.h - 136 * u - dh];
	return done(v, [
		logo(v, 'top-left'), address(v, 'top-right'),
		wide ? drawing('taco-stand', [v.x + v.w * 0.64, v.y + 96 * u, v.w * 0.36, dh], 'right') : drawing('taco-stand', [v.x, v.y + 96 * u, v.w, dh], 'right'),
		stack(words, [
			head(v, wide ? 36 : 44, { maxLines: 3 }),
			label(v, 'plan', 72),
			head(v, wide ? 56 : 72, { slot: 'price', gap: 16 * u, maxLines: 1 }),
			copy(v, 24, { maxLines: 3 }),
			key(v, 48),
		], { valign: wide ? 'center' : 'bottom', grow: wide ? v.w * 0.6 : v.w }),
	]);
}

// ----- Banners -----

/** A strip: the lockup at the left, the statement (or the rail with the head) and the address. */
function stripStatement(c, withRail, withButton = false) {
	const v = canvas(c, 36);
	const s = stripHead(v);
	const w = withRail ? v.cx + 40 - v.x - 40 : Math.min(v.w * 0.62, 980);
	const h = v.h * 0.86;
	return done(v, [
		withRail && rail(v, v.y + v.h / 2, h, { ax: (v.cx + 40 + (h * 100) / 280 / 2) / v.W, n: 12 }),
		logo(v, 'top-left'),
		// Beside the rail the words keep a column's width clear of the frame's edge, so a grid they are snapped to (design's
		// compose) never pulls them under a profile picture.
		stack([withRail ? v.x + 40 : v.r - w, v.y, withRail ? w - 40 : w, v.h], [statement({ ...v, u: 1 }, s, { maxLines: 2 }), withButton && { type: 'button', slot: 'cta', w: 160, h: Math.max(40, v.f * 2.4), size: Math.max(v.f, 14), radius: 4, gap: s * 0.5, fill: 'plate', color: 'white' }].filter(Boolean), { valign: 'center', align: withRail ? 'left' : 'right', ...(withRail ? {} : { grow: v.w }) }),
	].flat());
}

// ----- The share card -----

/** The site's own share image (public/og-image.png, 2000 by 1050): the lockup alone, centered on black. With a
 * headline, the statement at the foot under the lockup at the top left. */
function og(c) {
	const v = canvas(c, 36);
	const u = v.u;
	if (!c.has('headline') && !c.has('body')) {
		const lw = Math.min(v.w * 0.42, 840 * u);
		return done(v, [{ type: 'logo', lockup: 'horizontal', color: 'white', box: [v.W / 2 - lw / 2, v.H / 2 - (lw * 110) / 630 / 2, lw, (lw * 110) / 630], align: 'center', required: true }, address(v, 'bottom')]);
	}
	return statementPost(c);
}

// ----- Story -----

/** A story: the statement and the button in the lower part of the safe area, the rail above when there are pictures. */
function story(c) {
	const v = canvas(c, 48);
	if (v.shape === 'wide' || v.shape === 'strip') return callAd(c);
	return c.pictures > 0 ? railAd(c) : callAd(c);
}

// ----- Logo and avatar -----

const mark = (share, ratio, lockup = 'mark') => (c) => {
	const s = Math.min(c.W / share[0], c.H / share[1]);
	const w = ratio[0] * s;
	const h = ratio[1] * s;
	return { layers: [{ type: 'logo', lockup, color: '$mark', box: [(c.W - w) / 2, (c.H - h) / 2, w, h], align: 'center', required: true }], frame: [c.W * 0.08, c.H * 0.08, c.W * 0.84, c.H * 0.84], unit: Math.min(c.W, c.H) / 1080 };
};
/** One of the brand kit's picture marks (liquid glass, 3D chrome), centered on black at `share` of the short side. */
const pictureMark = (file, share, ratio) => (c) => {
	const s = Math.min(c.W, c.H) * share;
	const w = ratio >= 1 ? s : s * ratio;
	const h = ratio >= 1 ? s / ratio : s;
	return { layers: [{ type: 'art', id: 'mark', file, box: [(c.W - w) / 2, (c.H - h) / 2, w, h], fit: 'fill', edge: 'hard', required: true }], frame: [c.W * 0.08, c.H * 0.08, c.W * 0.84, c.H * 0.84], unit: Math.min(c.W, c.H) / 1080 };
};

export const LAYOUTS = {
	'post-statement': statementPost,
	'post-feed': railPost,
	'post-rings': signalPost,
	'post-bets': betsPost,
	'post-quote': quotePost,
	'post-process': processPost,
	'ad-call': callAd,
	'ad-feed': railAd,
	'ad-rings': signalAd,
	'ad-plan': planAd,
	'banner-statement': (c) => stripStatement(c, false),
	'banner-feed': (c) => stripStatement(c, true),
	avatar: mark([400, 400], [160, 160]),
	'logo-background': mark([600, 600], [200, 200]),
	'logo-primary': mark([1920, 1080], [960, 167.6], 'horizontal'),
	og,
	story,
};
