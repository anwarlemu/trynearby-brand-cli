import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkText } from '../src/check/engine.js';

const root = join(__dirname, '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

describe('build', () => {
	it('writes the brand files', () => {
		for (const f of ['build/brand.css', 'build/theme.css', 'build/tokens.css', 'build/fonts.css', 'build/tokens.json']) expect(existsSync(join(root, f)), f).toBe(true);
	});
	it('maps tokens to Tailwind utilities', () => {
		const theme = read('build/theme.css');
		for (const line of ['--color-surface: var(--ds-color-surface);', '--color-fg-muted: var(--ds-color-fg-muted);', '--color-edge: var(--ds-color-edge);', '--text-ui: var(--ds-text-ui);', '--radius-control: var(--ds-radius-control);', '--ease-out: var(--ds-easing-out);', '@utility type-ui {']) expect(theme).toContain(line);
	});
	it("leaves Tailwind's own neutral and radius scales alone, so an app looks the same where the brand is not applied", () => {
		const theme = read('build/theme.css');
		expect(theme).not.toMatch(/--color-neutral-\d/);
		expect(theme).toContain('--color-ds-neutral-5: var(--ds-color-neutral-5);');
		expect(theme).not.toMatch(/--radius-(sm|md|lg|xl):/);
		expect(theme).toContain('--radius-ds-sm: var(--ds-radius-sm);');
	});
	it('serves every font file it declares', () => {
		const fonts = read('build/fonts.css');
		expect(fonts.match(/url\("\/trynearby-ds\/fonts\//g)?.length).toBe(2); // the variable Parkinsans and DM Sans
		for (const m of fonts.matchAll(/url\("\/trynearby-ds\/fonts\/([^"]+)"\)/g)) expect(existsSync(join(root, 'build', 'fonts', m[1])), m[1]).toBe(true);
	});
	it('resolves the default theme to the cream page and ink type, and the ink block to cream on ink', () => {
		const t = JSON.parse(read('build/tokens.json')).tokens;
		expect(t['--ds-color-surface'].light).toBe('#FFFBF5'); // the site's --cream
		expect(t['--ds-color-surface'].dark).toBe('#191919');
		expect(t['--ds-color-fg'].light).toBe('#191919'); // --ink
		expect(t['--ds-color-action-primary'].light).toBe('#191919'); // the dark button
		expect(t['--ds-color-surface-accent'].light).toBe('#FF8A3A'); // --orange
		expect(t['--ds-color-fg-soft'].light).toBe('#4A4642'); // --ink-soft
		expect(t['--ds-shadow-control'].light).toBe('3px 3px 0 0 #191919');
	});
	it('ships the generators, icons and logos', () => {
		for (const f of ['build/generators/rings.mjs', 'build/icons/favicon-32.png', 'build/logo/horizontal-color.svg', 'build/logo/mark-ink.svg', 'build/art/shop.svg']) expect(existsSync(join(root, f)), f).toBe(true);
	});
	it('keeps its own element styles on the tokens', () => {
		expect(checkText('build/base.css', read('build/base.css')).findings).toEqual([]);
	});
});

describe('registry', () => {
	const index = JSON.parse(read('apps/www/public/r/index.json'));
	it('lists every item with files, examples and docs', () => {
		expect(index.items.length).toBeGreaterThanOrEqual(7);
		for (const i of index.items) {
			expect(i.files.length, i.name).toBeGreaterThan(0);
			expect(i.examples.length, i.name).toBeGreaterThan(0);
			expect(i.use_for, i.name).toBeTruthy();
		}
	});
	it('requires only items that exist and packages it imports', () => {
		const names = new Set(index.items.map((i: { name: string }) => i.name));
		for (const i of index.items) {
			for (const r of i.requires) expect(names.has(r), `${i.name} requires ${r}`).toBe(true);
			for (const d of i.dependencies) expect(d).not.toBe('vue');
		}
		expect(index.items.find((i: { name: string }) => i.name === 'site-header').requires).toContain('logo');
		expect(index.items.find((i: { name: string }) => i.name === 'home-page').requires).toEqual(expect.arrayContaining(['hero', 'stats', 'plan-card', 'site-header', 'site-footer', 'phone-frame']));
	});
	it('ships component content in each item file', () => {
		const button = JSON.parse(read('apps/www/public/r/button.json'));
		expect(button.files.find((f: { path: string }) => f.path === 'react/components/ui/Button.tsx').content).toContain('export function Button');
		expect(button.files.map((f: { path: string }) => f.path)).toContain('react/lib/cn.ts');
		const rings = JSON.parse(read('apps/www/public/r/chalk-rings.json'));
		expect(rings.files.map((f: { path: string }) => f.path)).toEqual(expect.arrayContaining(['lib/rings.ts']));
	});
});
