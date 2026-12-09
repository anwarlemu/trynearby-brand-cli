import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

// The chalk rings as the CLI, the templates and the components draw them (build/generators/rings.mjs, bundled from
// registry/lib/rings.ts by the build): deterministic dashes, each ring fainter and thinner than the one inside it.

const root = join(__dirname, '..');
type Rings = typeof import('../registry/lib/rings.ts');
const rings = (await import(pathToFileURL(join(root, 'build/generators/rings.mjs')).href)) as Rings;

describe('the chalk rings', () => {
	it('draws the same dashes for the same ring, and other dashes for another ring', () => {
		expect(rings.dashPattern(2, 1000)).toBe(rings.dashPattern(2, 1000));
		expect(rings.dashPattern(3, 1000)).not.toBe(rings.dashPattern(2, 1000));
	});
	it('breaks every ring into dashes that cover its whole length', () => {
		const c = 2 * Math.PI * 200;
		const parts = rings.dashPattern(0, c).split(' ').map(Number);
		expect(parts.length % 2).toBe(0);
		expect(parts.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(c);
		for (const p of parts) expect(p).toBeGreaterThan(0);
	});
	it('fades and thins each ring outward, alternating the two turning layers', () => {
		const list = rings.ringList({ rings: 6 });
		for (let i = 1; i < list.length; i++) {
			expect(list[i]!.r).toBeGreaterThan(list[i - 1]!.r);
			expect(list[i]!.opacity).toBeLessThan(list[i - 1]!.opacity);
			expect(list[i]!.width).toBeLessThan(list[i - 1]!.width);
			expect(list[i]!.layer).not.toBe(list[i - 1]!.layer);
		}
	});
	it('stays stronger far out on a color than on cream', () => {
		const cream = rings.ringList({ rings: 7 });
		const color = rings.ringList({ rings: 7, onColor: true });
		expect(color[6]!.opacity).toBeGreaterThan(cream[6]!.opacity);
	});
	it('draws a whole still picture with the chalk filter, in the color asked for', () => {
		const svg = rings.ringsSvg(1080, '#FF8A3A', { rings: 5 });
		expect(svg).toContain('width="1080"');
		expect(svg).toContain('stroke="#FF8A3A"');
		expect(svg).toContain('<feTurbulence');
		expect(svg.match(/<circle/g)?.length).toBe(5);
	});
});
