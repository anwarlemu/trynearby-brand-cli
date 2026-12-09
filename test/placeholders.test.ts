import { join } from 'node:path';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

// Every picture in the library is an image slot: with a picture passed, no placeholder remains. An empty slot carries
// data-ds-placeholder (the phone's screen before its video), so a page can be checked for pictures still to fill.

const root = join(__dirname, '..');
const MARK = 'data-ds-placeholder';
// A neutral shape, never a third-party picture.
const IMG = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="80"><rect width="40" height="80" fill="#ECE7DF"/></svg>')}`;

type C = ComponentType<Record<string, unknown>>;
const load = async (path: string, name: string) => ((await import(/* @vite-ignore */ join(root, 'registry/react/components', `${path}.tsx`))) as Record<string, C>)[name]!;
const html = (P: C, props: Record<string, unknown> = {}) => renderToStaticMarkup(createElement(P, props));

describe('placeholders (React)', () => {
	it('the phone marks its empty screen, and leaves no mark once a poster or a video is passed', async () => {
		const Phone = await load('site/PhoneFrame', 'PhoneFrame');
		const post = { handle: '@acme.eats', caption: 'Lunch', place: 'Acme Tacos' };
		expect(html(Phone, { post })).toContain(MARK);
		expect(html(Phone, { post, poster: IMG })).not.toContain(MARK);
		expect(html(Phone, { post, video: 'clip.mp4', poster: IMG })).not.toContain(MARK);
	});

	it('the home page ships its one empty picture (the phone) and the drawings it needs', async () => {
		const Home = await load('pages/HomePage', 'HomePage');
		const page = html(Home);
		expect(page.split(MARK).length - 1).toBe(1);
		expect(page).toContain('/trynearby-ds/art/owner-waving.svg');
		expect(html(Home, { artBase: '/static/art' })).toContain('/static/art/owner-waving.svg');
	});
});
