import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { packageRoot } from '../lib/brand.js';
import { drawScene, rasterizeScene } from '../assets/scene.js';
import { unknown } from '../assets/templates.js';
let cached;
export function illustrateData() {
    cached ??= JSON.parse(readFileSync(join(packageRoot, 'brand', 'assets', 'illustrate.json'), 'utf8'));
    return cached;
}
export const STYLES = () => Object.keys(illustrateData().styles);
// ----- Subjects -----
/** The natural size of a PNG or JPEG, from its header. */
export function pictureSize(data) {
    if (data[0] === 0x89 && data[1] === 0x50)
        return { w: data.readUInt32BE(16), h: data.readUInt32BE(20) };
    let i = 2;
    while (i + 9 < data.length) {
        if (data[i] !== 0xff) {
            i++;
            continue;
        }
        const marker = data[i + 1];
        const len = data.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc)
            return { w: data.readUInt16BE(i + 7), h: data.readUInt16BE(i + 5) };
        i += 2 + len;
    }
    throw new Error('Could not read the picture size (a JPEG without a frame header).');
}
function size(req, fallback) {
    const w = req.width ?? fallback[0];
    const h = req.height ?? fallback[1];
    if (!(w >= 16 && h >= 16 && w <= 6000 && h <= 6000))
        throw new Error('--width and --height take 16 to 6000.');
    return [Math.round(w), Math.round(h)];
}
async function sceneOut(scene, meta) {
    const drawn = await drawScene(scene);
    const r = await rasterizeScene(drawn);
    return { svg: drawn.svg, png: r.png, width: drawn.width, height: drawn.height, vector: true, meta };
}
export async function illustrate(req) {
    const data = illustrateData();
    const def = data.styles[req.style];
    if (!def)
        throw unknown('style', req.style, STYLES());
    const seed = Math.trunc(req.seed ?? 0);
    const photos = req.photos ?? (req.photo ? [req.photo] : []);
    if (photos.length && !def.image)
        throw new Error(`The ${req.style} style takes no --image. Pictures go to: ${STYLES().filter((s) => data.styles[s].image).join(', ')}.`);
    const [w, h] = size(req, def.size ?? [1080, 1080]);
    if (req.style === 'rings' || req.style === 'rings-color') {
        const ground = req.style === 'rings' ? 'cream' : 'orange';
        return sceneOut({ width: w, height: h, ground, layers: [{ type: 'signal', band: false, ...(req.time !== undefined ? { time: req.time } : {}) }], seed }, { style: req.style, seed, ...(req.time !== undefined ? { time: req.time } : {}) });
    }
    if (req.style === 'street') {
        const names = req.art?.length ? req.art : data.street;
        const known = JSON.parse(readFileSync(join(packageRoot, 'brand', 'art', 'index.json'), 'utf8'));
        const items = names.map((n) => {
            const e = known.find((k) => k.name === n);
            if (!e)
                throw unknown('drawing', n, known.map((k) => k.name));
            return e;
        });
        // The drawings stand on the bottom edge at one height (60% of the frame), shrunk together to fit across with a gap.
        const gap = w * 0.02;
        let hh = h * 0.6;
        const widthAt = (height) => items.reduce((sum, e) => sum + (e.width * height) / e.height, 0) + gap * (items.length - 1);
        if (widthAt(hh) > w * 0.94)
            hh = (hh * (w * 0.94)) / widthAt(hh);
        let x = (w - widthAt(hh)) / 2;
        const layers = items.map((e) => {
            const iw = (e.width * hh) / e.height;
            const l = { type: 'art', file: e.name, box: [x, h - hh, iw, hh] };
            x += iw + gap;
            return l;
        });
        return sceneOut({ width: w, height: h, ground: 'cream', layers, seed }, { style: 'street', art: names, seed });
    }
    throw unknown('style', req.style, STYLES());
}
/** A picture's proportions with its long side at `long`. */
function fitLong(w, h, long) {
    return w >= h ? [long, Math.round((long * h) / w)] : [Math.round((long * w) / h), long];
}
