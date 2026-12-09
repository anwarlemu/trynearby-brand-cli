import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { brand, tokens } from '../src/lib/brand.js';
import { illustrate, illustrateData, STYLES } from '../src/illustrate/build.js';
import { runIllustrate } from '../src/commands/illustrate.js';
import { runFigma } from '../src/commands/figma.js';
import { figmaTokens, figmaTokenScripts } from '../src/figma/tokens.js';
import { checkFigmaValues } from '../src/figma/check.js';
import { fontsOf, figmaSvg, parseFigmaUrl } from '../src/figma/push.js';
import { manifest } from '../src/commands/manifest.js';

const bin = join(__dirname, '..', 'bin.js');
const sha = (data: string | Buffer) => createHash('sha256').update(data).digest('hex').slice(0, 16);
const pngSize = (png: Buffer) => ({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) });
const tmp = () => mkdtempSync(join(tmpdir(), 'ds-ill-'));
const fails = (args: string[]) => {
	const r = spawnSync('node', [bin, ...args], { encoding: 'utf8' });
	return { status: r.status, err: r.stderr };
};
/** A 64 by 48 picture: a white disc on a flat gray ground (a cut-out to key, and a photo to split). */
async function picture(): Promise<Buffer> {
	const { Resvg } = await import('@resvg/resvg-js');
	return Buffer.from(new Resvg('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="48"><rect width="64" height="48" fill="#808080"/><circle cx="32" cy="24" r="14" fill="#ffffff"/></svg>').render().asPng());
}

describe('illustrate', () => {
	it('has every style with a source, and no shader', () => {
		const d = illustrateData() as unknown as Record<string, unknown> & { styles: Record<string, { from: string }> };
		expect(STYLES()).toEqual(['rings', 'rings-color', 'street']);
		for (const s of Object.values(d.styles)) expect(s.from).toMatch(/\S/);
		expect(d.shader).toBeUndefined();
	});

	it('draws every style at its size, deterministic per seed (output hashes)', async () => {
		for (const style of ['rings', 'rings-color', 'street'] as const) {
			const a = await illustrate({ style, seed: 3, width: 480, height: 270 });
			const b = await illustrate({ style, seed: 3, width: 480, height: 270 });
			expect(sha(a.png), style).toBe(sha(b.png));
			expect(sha(a.svg)).toBe(sha(b.svg));
			expect(pngSize(a.png)).toEqual({ width: a.width, height: a.height });
			expect(a.svg).toMatch(/^<\?xml[\s\S]*<svg[^>]*width="\d+"/);
		}
		expect((await illustrate({ style: 'rings', width: 320, height: 180 })).width).toBe(320);
		// The time turns the rings; the drawings of a street are named.
		const r1 = await illustrate({ style: 'rings', width: 320, height: 180 });
		const r2 = await illustrate({ style: 'rings', time: 10, width: 320, height: 180 });
		expect(sha(r1.png)).not.toBe(sha(r2.png));
		const shop = await illustrate({ style: 'street', art: ['shop', 'walker'], width: 320, height: 180 });
		expect(shop.svg).toContain('data:image/svg+xml;base64');
	});

	it('refuses what a style does not take, and unknown names exit 1 with suggestions', async () => {
		await expect(illustrate({ style: 'street', art: ['spaceship'] })).rejects.toThrow(/Unknown drawing/);
		await expect(illustrate({ style: 'shader' as never })).rejects.toThrow(/Unknown style/);
		for (const [args, re] of [
			[['illustrate', 'ringz'], /Did you mean `rings`/],
			[['illustrate', 'rings', '--art', 'shop'], /--art goes with the street style/],
			[['illustrate', 'shader'], /Unknown style/],
			[['illustrat'], /Did you mean `illustrate`/],
		] as const) {
			const r = fails([...args]);
			expect(r.status, args.join(' ')).toBe(1);
			expect(r.err).toMatch(re);
		}
	});

	it('writes files from the command, one named file or a directory', async () => {
		const dir = tmp();
		const one = await runIllustrate(dir, ['rings-color'], { width: '200', height: '200', out: 'tile.png' });
		expect((one.json as { files: unknown[] }).files).toHaveLength(1);
		expect(pngSize(readFileSync(join(dir, 'tile.png')))).toEqual({ width: 200, height: 200 });
		await runIllustrate(dir, ['rings'], { width: '400', height: '400' });
		expect(existsSync(join(dir, 'illustrations', 'rings-0.png'))).toBe(true);
		expect(existsSync(join(dir, 'illustrations', 'rings-0.svg'))).toBe(true);
		const list = await runIllustrate(dir, [], { list: true });
		expect((list.json as { styles: { id: string }[] }).styles.map((p) => p.id)).toEqual(['rings', 'rings-color', 'street']);
	});
});

describe('figma', () => {
	it('turns the tokens into variables with both themes, in scripts under the tool limit', () => {
		const doc = figmaTokens();
		expect(doc.modes).toEqual(['Light', 'Dark']);
		const surface = doc.variables.find((v) => v.css === '--ds-color-surface')!;
		expect(surface.values).toEqual([[1, 0.9843, 0.9608, 1], [0.098, 0.098, 0.098, 1]]);
		expect(doc.variables.find((v) => v.css === '--ds-font-heading')!.values[0]).toBe('Parkinsans');
		expect(doc.variables.find((v) => v.css === '--ds-color-scrim')!.values[0]).toEqual([0.098, 0.098, 0.098, 0.48]);
		const scripts = figmaTokenScripts(doc);
		for (const s of scripts) expect(s.length).toBeLessThanOrEqual(45000);
		expect(scripts.join('')).toContain('"TryNearby tokens"'.replace('TryNearby', brand().name));
	});

	it('checks Figma values against the tokens, naming the nearest one', () => {
		const found = checkFigmaValues('<div className="bg-[#ff8a3a] text-[#ff7ad9] rounded-[8px] font-[Inter] text-[24px]"/>');
		expect(found.find((f) => f.value === '#ff8a3a')).toMatchObject({ ok: true });
		expect(found.find((f) => f.value === '#ff7ad9')).toMatchObject({ ok: false });
		expect(found.find((f) => f.kind === 'font')).toMatchObject({ ok: false });
		expect(found.find((f) => f.kind === 'radius')).toMatchObject({ ok: true });
		const vars = checkFigmaValues(JSON.stringify({ Ground: '#FFFBF5', Ink: '#191919' }));
		expect(vars.every((f) => f.ok)).toBe(true);
	});

	it('pushes an image as an import script with its fonts, and exits 1 on off-brand values', async () => {
		const dir = tmp();
		const svg = '<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><defs><style type="text/css"><![CDATA[@font-face{font-family:"DM Sans";src:url(data:x)}]]></style></defs><text font-family="\'DM Sans\'" font-weight="400">A</text><text font-family="\'Parkinsans\'" font-weight="600">B</text></svg>';
		writeFileSync(join(dir, 'a.svg'), svg);
		expect(fontsOf(svg)).toEqual([['DM Sans', 'Regular'], ['Parkinsans', 'SemiBold']]);
		expect(figmaSvg(svg)).not.toMatch(/@font-face|<\?xml/);
		const r = await runFigma(dir, ['push', 'asset', 'a.svg'], { file: 'KEY' });
		const doc = r.json as { files: string[]; steps: { tool: string }[] };
		expect(doc.steps.map((s) => s.tool)).toEqual(['create_session', 'use_figma', 'upload_assets', 'get_screenshot']);
		expect(readFileSync(join(dir, 'figma', 'push-a.js'), 'utf8')).toContain('loadFontAsync');
		const ill = await runFigma(dir, ['push', 'illustration', 'rings'], { file: 'KEY' });
		expect((ill.json as { files: string[] }).files.some((f) => f.endsWith('.png'))).toBe(true);
		expect(parseFigmaUrl('https://www.figma.com/design/Qx2i6GhXZD1V4O7RE7hYQi/x?node-id=966-4421')).toEqual({ fileKey: 'Qx2i6GhXZD1V4O7RE7hYQi', nodeId: '966:4421', kind: 'design' });
		writeFileSync(join(dir, 'd.txt'), 'text-[#ff7ad9]');
		expect(fails(['figma', 'check', join(dir, 'd.txt')]).status).toBe(1);
		writeFileSync(join(dir, 'ok.txt'), 'bg-[#FFFBF5]');
		expect(spawnSync('node', [bin, 'figma', 'check', join(dir, 'ok.txt')]).status).toBe(0);
		const bad = fails(['figma', 'pusj']);
		expect(bad.status).toBe(1);
		expect(bad.err).toMatch(/Did you mean `push`/);
	});
});

describe('manifest', () => {
	it('lists illustrate and figma with their names', async () => {
		const doc = (await manifest()) as { commands: { name: string }[]; illustrate: { styles: { id: string }[] } & Record<string, unknown>; figma: { actions: string[]; callsFigma: boolean } };
		expect(doc.commands.map((c) => c.name)).toEqual(expect.arrayContaining(['illustrate', 'figma']));
		expect(doc.illustrate.styles.map((s) => s.id)).toEqual(STYLES());
		expect(doc.illustrate.presets).toBeUndefined();
		expect(doc.figma.actions).toEqual(['tokens', 'push', 'pull', 'check']);
		expect(doc.figma.callsFigma).toBe(false);
	});
});
