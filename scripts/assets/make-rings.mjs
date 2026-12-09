// The chalk rings as the asset engine's art: brand/assets/art/rings.png, orange rings on a clear ground at 2160 by 1080
// (registry/lib/rings.ts, the components' rings), centered and reaching the corners. The layouts crop it to cover a
// canvas. Run the build first (it bundles the generator).
//
//   node scripts/assets/make-rings.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const root = join(import.meta.dirname, '..', '..');
const { ringList, ringCircles, chalkFilter } = await import(join(root, 'build', 'generators', 'rings.mjs'));
const W = 2160;
const H = 1080;
const list = ringList({ rings: 8, start: 120, gap: 64, stroke: 16 });
const k = Math.hypot(W, H) / 2 / (120 + 7 * 64);
// resvg cannot run the warp inside a scaled group: the file keeps the chalk grain, not the wobble.
const filter = chalkFilter('c').replace(/<feTurbulence[^>]*result="warp"\/><feDisplacementMap[^>]*\/>/, '').replace('in="rough"', 'in="SourceGraphic"');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${filter}</defs><g transform="translate(${W / 2} ${H / 2}) scale(${k.toFixed(4)})" fill="none" stroke="#FF8A3A" stroke-linecap="round" filter="url(#c)" opacity="0.3">${ringCircles(list)}</g></svg>`;
writeFileSync(join(root, 'brand', 'assets', 'art', 'rings.png'), new Resvg(svg, { background: 'rgba(0,0,0,0)' }).render().asPng());
writeFileSync(join(root, 'brand', 'assets', 'art', 'rings.json'), `${JSON.stringify({ $comment: 'The chalk rings fill the frame: their ink is the whole box.', width: W, height: H, ink: [[0, 0, W, H]] })}\n`);
console.log('rings: rings.png -> brand/assets/art');
