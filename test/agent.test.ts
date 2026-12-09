import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { about, logos, principleSurfaces, tokenByName, voice } from '../src/brand/system.js';
import { runBrand, runPrinciples } from '../src/commands/brand.js';
import { manifest } from '../src/commands/manifest.js';
import { statesOf, unionLiterals } from '../src/component/emit.js';
import { runComponent } from '../src/commands/component.js';
import type { Api } from '../src/commands/library.js';

const bin = join(__dirname, '..', 'bin.js');
const root = join(__dirname, '..');
const squash = (text: string) => text.replace(/\s+/g, ' ').trim();

describe('brand system', () => {
	it('returns tokens, fonts, logos and voice from the files on disk', () => {
		const color = runBrand(['color'], {});
		const tokens = (color.json as { tokens: { name: string; light: string }[] }).tokens;
		expect(tokens.find((token) => token.name === '--ds-color-cream')?.light.toUpperCase()).toBe('#FFFBF5');
		expect(tokens.find((token) => token.name === '--ds-color-orange')?.light.toUpperCase()).toBe('#FF8A3A');
		expect(tokens.find((token) => token.name === '--ds-color-ink')?.light.toUpperCase()).toBe('#191919');
		expect(tokens.some((token) => token.name.startsWith('--ds-duration-'))).toBe(false);
		const motion = runBrand([], { section: 'motion' });
		expect((motion.json as { tokens: { name: string }[] }).tokens.some((token) => token.name === '--ds-easing-out')).toBe(true);
		expect(tokenByName('--ds-radius-control').light).toBe('10px 12px 9px 13px / 12px 9px 13px 10px');
		expect(tokenByName('--ds-asset-radius').light).toBe('16px');
		expect(() => tokenByName('--ds-color-nope')).toThrow(/Unknown token/);
		expect(() => runBrand(['nope'], {})).toThrow(/Unknown section/);
		expect(() => runBrand([], { section: '' })).toThrow(/--section needs a value/);
		expect(() => runPrinciples([], { surface: '' })).toThrow(/--surface needs a value/);
		expect(() => runBrand(['color'], { token: '--ds-color-fg' })).toThrow(/not both/);
		const fonts = runBrand(['fonts'], {});
		expect((fonts.json as { files: { present: boolean }[] }).files.every((file) => file.present)).toBe(true);
		const logo = logos();
		for (const lockup of ['mark', 'horizontal']) for (const tone of ['color', 'ink', 'cream']) expect(logo.assets.some((asset) => asset.path === `brand/logo/svg/${lockup}-${tone}.svg`), `${lockup}-${tone}`).toBe(true);
		expect(logo.rules.some((rule) => rule.includes('brand/logo/svg/mark-color.svg') && rule.includes('#FF8A3A') && rule.includes('#FFCEAB'))).toBe(true);
		expect(logo.rules.some((rule) => rule.includes('brand/logo/svg/mark-ink.svg') && rule.includes('#191919'))).toBe(true);
		expect(logo.rules.some((rule) => /half the pin's height/.test(rule))).toBe(true);
		expect(logo.rules.some((rule) => /mark 16px, horizontal 18px/.test(rule))).toBe(true);
		expect(logo.missing.join(' ')).not.toMatch(/clear space/);
		const said = voice();
		expect(said.never).toContain('delve');
		expect(said.never).toContain('seamless');
		expect(about().length).toBeGreaterThan(40);
	});

	it('keeps every principle inside the file it cites', () => {
		const surfaces = principleSurfaces();
		for (const surface of [surfaces.product, surfaces.website]) {
			for (const rule of [...surface.do, ...surface.dont, ...surface.rules]) {
				const source = readFileSync(join(root, rule.source ?? surface.source), 'utf8');
				expect(squash(source), `${surface.id}:${rule.id}`).toContain(squash(rule.text));
			}
		}
		const md = readFileSync(join(root, 'brand/principles.md'), 'utf8');
		expect(squash(md)).toContain(voice().prose);
		expect(() => runPrinciples(['poster'], {})).toThrow(/Unknown surface/);
		const product = runPrinciples(['product'], {});
		expect((product.json as { surfaces: { product: { id: string }; website?: unknown } }).surfaces.website).toBeUndefined();
		expect((product.json as { voice: { never: string[] } }).voice.never).toContain('leverage');
	});
});

describe('manifest', () => {
	it('lists commands, templates, sizes, components and rules', async () => {
		const doc = await manifest();
		const commands = (doc.commands as { name: string }[]).map((command) => command.name);
		for (const name of ['manifest', 'describe', 'brand', 'principles', 'component', 'image', 'deck', 'video', 'merch', 'illustrate', 'list', 'view', 'add', 'check', 'tokens']) expect(commands).toContain(name);
		expect((doc.image as { templates: { id: string }[] }).templates.map((template) => template.id)).toEqual(expect.arrayContaining(['post-statement', 'post-feed', 'post-rings', 'ad-call', 'banner-statement', 'avatar', 'logo-background', 'og', 'story']));
		expect((doc.deck as { slides: { id: string }[] }).slides.map((slide) => slide.id)).toEqual(['cover', 'cover-feed', 'cover-rings', 'section', 'statement', 'bullets', 'stat', 'quote', 'image', 'closing', 'agenda', 'timeline', 'team', 'comparison', 'image-grid', 'qa']);
		expect((doc.merch as { items: { id: string }[] }).items.map((item) => item.id)).toEqual(['cap-front', 'tee-front', 'tee-back', 'hoodie-front', 'tote', 'mug-wrap', 'sticker', 'poster', 'socks', 'poster-11x17', 'poster-24x36', 'sticker-sheet', 'notebook-cover', 'lanyard']);
		expect((doc.video as { templates: { id: string }[] }).templates.map((template) => template.id)).toEqual(['rings-loop', 'rings-still', 'logo-reveal', 'rise']);
		expect((doc.video as { sizes: { id: string; width: number; height: number }[] }).sizes.map((size) => [size.id, size.width, size.height])).toEqual([
			['square', 1080, 1080],
			['vertical', 1080, 1920],
			['landscape', 1920, 1080],
		]);
		const names = (doc.components as { name: string; states: string[] }[]).map((item) => item.name);
		expect(names).toContain('button');
		for (const name of ['input', 'card', 'site-header', 'hero', 'chalk-rings', 'illustration', 'flip-counter', 'logo']) expect(names).toContain(name);
		const button = (doc.components as { name: string; part?: string; states: string[]; parts: { component: string; states: string[] }[] }[]).find((item) => item.name === 'button');
		expect(button?.part).toBe('Button');
		expect(button?.states).toEqual(expect.arrayContaining(['variant:primary', 'variant:accent', 'variant:lavender', 'variant:secondary', 'variant:ghost', 'size:lg', 'example:Variants']));
		const rings = (doc.components as { name: string; part?: string; states: string[] }[]).find((item) => item.name === 'chalk-rings');
		expect(rings?.part).toBe('ChalkRings');
		expect(rings?.states).toEqual(expect.arrayContaining(['turning:true', 'turning:false']));
		const rules = (doc.principles as { rules: { id: string; surface: string; text: string }[] }).rules;
		expect(rules.some((rule) => rule.surface === 'product' && /warm cream/.test(rule.text))).toBe(true);
		expect(rules.some((rule) => rule.surface === 'website' && /chalk rings/.test(rule.text))).toBe(true);
		expect((doc.gaps as string[]).some((gap) => /clear space/.test(gap))).toBe(false);
		const again = JSON.stringify(await manifest());
		expect(again).toBe(JSON.stringify(doc));
	});
});

describe('components', () => {
	it('derives states from prop unions and refuses values that are not in the source', () => {
		expect(unionLiterals("ButtonVariant ('secondary' | 'dark')")).toEqual(['secondary', 'dark']);
		expect(unionLiterals('string')).toBeUndefined();
		const api: Api = { file: 'components/ui/Button.vue', component: 'Button', props: [{ name: 'variant', type: "'secondary' | 'dark'", required: false, default: "'secondary'" }, { name: 'disabled', type: 'boolean', required: false }], models: [], emits: [], slots: ['default'] };
		expect(statesOf(api, ['Dark']).map((state) => state.id)).toEqual(['rest', 'variant:secondary', 'variant:dark', 'disabled:true', 'disabled:false', 'example:Dark']);
	});

	it('inspects and emits real markup, and errors on an unknown state or prop', async () => {
		const dir = mkdtempSync(join(tmpdir(), 'ds-emit-'));
		const inspected = await runComponent(dir, ['inspect', 'button'], {});
		const parts = (inspected.json as { parts: { component: string; states: { id: string }[] }[] }).parts;
		expect(parts.map((part) => part.component)).toContain('Button');
		expect(parts.find((part) => part.component === 'Button')?.states.map((state) => state.id)).toContain('variant:ghost');
		const emitted = await runComponent(dir, ['emit', 'button'], { state: 'variant:ghost' });
		expect(emitted.text).toContain('variant="ghost"');
		expect(emitted.text).toContain("import { Button } from '@/components/ui/Button'");
		expect(emitted.text).toContain('export default function Example()');
		expect(emitted.text).not.toContain('Acme');
		const example = await runComponent(dir, ['emit', 'button'], { state: 'example:Variants' });
		expect((example.json as { markup: string }).markup).toBe(readFileSync(join(root, 'registry/react/examples/button/Variants.tsx'), 'utf8'));
		const stats = await runComponent(dir, ['emit', 'comment-bubble'], { prop: ['text=Going tonight.', 'handle=acme_neighbor'] });
		expect(stats.text).toContain('text="Going tonight."');
		const rings = await runComponent(dir, ['emit', 'chalk-rings'], { prop: ['rings=5'] });
		expect(rings.text).toContain('rings={5}');
		await expect(runComponent(dir, ['emit', 'button'], { prop: 'size=huge' })).rejects.toThrow(/Unknown value/);
		await expect(runComponent(dir, ['emit', 'button'], { state: 'variant:dark' })).rejects.toThrow(/Unknown state/);
		await expect(runComponent(dir, ['emit', 'button'], { prop: 'variant=round' })).rejects.toThrow(/Unknown value/);
		await expect(runComponent(dir, ['list'], { group: 'widgets' })).rejects.toThrow(/Unknown group/);
		await expect(runComponent(dir, ['frob'], {})).rejects.toThrow(/Unknown component action/);
		await expect(runComponent(dir, ['emit', 'button'], { state: '' })).rejects.toThrow(/--state needs a value/);
		await expect(runComponent(dir, ['inspect', 'button'], { part: 'Button' })).rejects.toThrow(/does not take --state, --prop or --part/);
		rmSync(dir, { recursive: true, force: true });
	});
});

describe('cli agent surface', () => {
	it('prints manifest, rejects an unknown video template, and emits from the command', () => {
		const doc = JSON.parse(execFileSync('node', [bin, 'manifest', '--json'], { encoding: 'utf8' })) as { components: { name: string }[]; video: { fps: number; seconds: number } };
		expect(doc.components.some((item) => item.name === 'button')).toBe(true);
		expect(doc.video).toMatchObject({ fps: 30, seconds: 6 });
		let err = '';
		try {
			execFileSync('node', [bin, 'video', '--template', 'reel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
		} catch (error) {
			err = (error as { stderr: string }).stderr;
		}
		expect(err).toMatch(/Unknown template/);
		const dir = mkdtempSync(join(tmpdir(), 'ds-agent-'));
		const raw = execFileSync('node', [bin, 'component', 'emit', 'button', '--state', 'variant:secondary', '--cwd', dir, '--json'], { encoding: 'utf8' });
		expect(JSON.parse(raw).markup).toContain('variant="secondary"');
		rmSync(dir, { recursive: true, force: true });
	});
});
