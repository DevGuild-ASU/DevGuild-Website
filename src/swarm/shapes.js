// @ts-check
// Turns a picture into a mosaic of left- and right-pointing triangles, the
// same pattern that is on the Guild ID. Every shape has the same number of
// triangles, so that each triangle can fly from one shape to the next.

import aklan from '../data/aklan.json';
import { BULL_MASK } from '../data/bullMask.js';

/**
 * @typedef {{ place: Float32Array, color: Float32Array }} Shape
 * place: x, y, z, size (a negative size points left). color: r, g, b.
 * @typedef {[number, number, number]} Rgb
 */

const RES = 200;
const LIME = /** @type {Rgb} */ ([0.608, 0.765, 0.012]);
const GREEN = /** @type {Rgb} */ ([0.031, 0.388, 0.137]);
const AMBER = /** @type {Rgb} */ ([1, 0.702, 0.122]);
const INK = /** @type {Rgb} */ ([0.16, 0.173, 0.157]);
const PALE = /** @type {Rgb} */ ([0.86, 0.905, 0.72]);

/** A seeded random source, so that every visit shows the same mosaic. */
function randomSource(seed = 7) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** @param {Rgb} a @param {Rgb} b @param {number} t @returns {Rgb} */
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** @param {(ctx: CanvasRenderingContext2D) => void} draw */
function rasterize(draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = RES;
  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d', { willReadFrequently: true }));
  ctx.fillStyle = ctx.strokeStyle = '#fff';
  draw(ctx);
  const { data } = ctx.getImageData(0, 0, RES, RES);
  const mask = new Float32Array(RES * RES);
  // Drawings are white on nothing or white on black. Red times alpha covers both.
  for (let i = 0; i < mask.length; i++) mask[i] = (data[i * 4] * data[i * 4 + 3]) / 65025;
  return mask;
}

/** Three box blurs make a smooth dome from a flat mask. @param {Float32Array} mask @param {number} radius */
function dome(mask, radius) {
  let source = mask;
  for (let pass = 0; pass < 3; pass++) {
    for (const [step, line] of [[1, RES], [RES, 1]]) {
      const out = new Float32Array(mask.length);
      for (let l = 0; l < RES; l++) {
        let sum = 0;
        for (let i = -radius; i < RES; i++) {
          if (i + radius < RES) sum += source[l * line + (i + radius) * step];
          if (i - radius - 1 >= 0) sum -= source[l * line + (i - radius - 1) * step];
          if (i >= 0) out[l * line + i * step] = sum / (radius * 2 + 1);
        }
      }
      source = out;
    }
  }
  return source;
}

/** @param {Float32Array} mask @param {number} cell */
function tile(mask, cell) {
  const width = cell * 0.866;
  const spots = [];
  for (let col = 0; col * width < RES; col++) {
    for (let row = 0; (row * cell) / 2 < RES; row++) {
      const x = (col + 0.5) * width;
      const y = (row * cell) / 2;
      if (mask[(y | 0) * RES + (x | 0)] > 0.5) spots.push([x, y, (col + row) % 2 ? 1 : -1]);
    }
  }
  return spots;
}

/**
 * @param {Float32Array} mask
 * @param {number} count
 * @param {{ relief: number, blur: number, paint: (x: number, y: number, rand: () => number) => Rgb, lift?: (x: number, y: number) => number }} options
 * @returns {Shape}
 */
function mosaic(mask, count, { relief, blur, paint, lift }) {
  const rand = randomSource(count + blur);
  const height = dome(mask, blur);
  // About 7% of the triangles stay free and drift around the page.
  const wanted = Math.floor(count * 0.93);
  let low = 0.6;
  let high = 20;
  for (let i = 0; i < 18; i++) {
    const cell = (low + high) / 2;
    if (tile(mask, cell).length > wanted) low = cell;
    else high = cell;
  }
  const spots = tile(mask, high);
  // A rough top-to-bottom order makes the triangles leave in waves.
  spots.sort((a, b) => a[1] - b[1]);

  const place = new Float32Array(count * 4);
  const color = new Float32Array(count * 3);
  const at = (/** @type {number} */ x, /** @type {number} */ y) =>
    height[Math.max(0, Math.min(RES - 1, y | 0)) * RES + Math.max(0, Math.min(RES - 1, x | 0))];

  // Spread the free triangles evenly through the order, so that every shape
  // recycles different ones.
  const every = count / (count - spots.length);
  let next = 0;
  let free = 0;
  for (let i = 0; i < count; i++) {
    if (next >= spots.length || i >= free * every + every / 2) {
      free++;
      const size = 0.016 + rand() * 0.034;
      place.set([-1.3 + rand() * 3.7, (rand() - 0.5) * 3.4, -0.9 - rand() * 0.6, rand() < 0.5 ? size : -size], i * 4);
      color.set(rand() < 0.08 ? mix(AMBER, PALE, 0.35) : PALE, i * 3);
      continue;
    }
    const [px, py, dir] = spots[next++];
    const x = (px / RES) * 2 - 1;
    const y = 1 - (py / RES) * 2;
    // Light from the top left on the domed surface gives a carved look.
    const slope = (at(px + 3, py) - at(px - 3, py)) + (at(px, py + 3) - at(px, py - 3));
    const light = 1 + Math.max(-0.42, Math.min(0.3, slope * 1.7)) + (rand() - 0.5) * 0.13;
    const rgb = paint(x, y, rand);
    place.set([x, y, at(px, py) * relief + (lift ? lift(x, y) : 0), (dir * high) / RES * 2], i * 4);
    color.set(rgb.map((c) => Math.min(1, c * light)), i * 3);
  }
  return { place, color };
}

/** @returns {Promise<HTMLImageElement>} */
function loadImage(/** @type {string} */ src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

// The outline is in degrees. Fit it in the square, with north at the top.
const MAP = (() => {
  const xs = aklan.flat().map((p) => p[0]);
  const ys = aklan.flat().map((p) => p[1]);
  const left = Math.min(...xs);
  const top = Math.max(...ys);
  const scale = (RES - 8) / Math.max(Math.max(...xs) - left, top - Math.min(...ys));
  const down = (RES - (top - Math.min(...ys)) * scale) / 2;
  return (/** @type {number} */ lon, /** @type {number} */ lat) => [4 + (lon - left) * scale, down + (top - lat) * scale];
})();

const toUnit = (/** @type {number[]} */ [x, y]) => [(x / RES) * 2 - 1, 1 - (y / RES) * 2];

/** Kalibo in shape space, for the marker and its label. */
export const KALIBO = /** @type {[number, number, number]} */ ([...toUnit(MAP(122.367, 11.695)), 0.38]);

/** @type {Map<number, Promise<Shape[]>>} */
const built = new Map();

/** Makes the shapes once for each count. @param {number} count @returns {Promise<Shape[]>} */
export function buildShapes(count) {
  let shapes = built.get(count);
  if (!shapes) {
    shapes = makeShapes(count).catch((error) => {
      built.delete(count);
      throw error;
    });
    built.set(count, shapes);
  }
  return shapes;
}

/** @param {number} count @returns {Promise<Shape[]>} */
async function makeShapes(count) {
  const bull = await loadImage(BULL_MASK);

  const bullMask = rasterize((ctx) => ctx.drawImage(bull, 0, 0, RES, RES));

  const codeMask = rasterize((ctx) => {
    ctx.lineWidth = 27;
    ctx.lineJoin = 'miter';
    ctx.miterLimit = 10;
    for (const line of [[62, 46, 20, 100, 62, 154], [138, 46, 180, 100, 138, 154], [116, 34, 84, 166]]) {
      ctx.beginPath();
      for (let i = 0; i < line.length; i += 2) ctx.lineTo(line[i], line[i + 1]);
      ctx.stroke();
    }
  });

  const appMask = rasterize((ctx) => {
    const cut = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h, /** @type {number} */ r) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
    };
    ctx.lineWidth = 9;
    cut(48, 6, 104, 188, 17);
    ctx.stroke();
    ctx.fillRect(84, 17, 32, 6);
    // A map pin
    ctx.beginPath();
    ctx.arc(100, 66, 27, Math.PI * 0.88, Math.PI * 0.12);
    ctx.lineTo(100, 118);
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(100, 66, 11, 0, 7);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillRect(66, 130, 68, 10);
    ctx.fillRect(66, 146, 44, 10);
    ctx.fillRect(66, 166, 68, 14);
  });

  const mapMask = rasterize((ctx) => {
    for (const ring of aklan) {
      ctx.beginPath();
      for (const [lon, lat] of ring) ctx.lineTo(...(/** @type {[number, number]} */ (MAP(lon, lat))));
      ctx.fill();
    }
  });
  const fromKalibo = (/** @type {number} */ x, /** @type {number} */ y) => Math.hypot(x - KALIBO[0], y - KALIBO[1]);

  return [
    mosaic(bullMask, count, {
      relief: 0.42,
      blur: 9,
      // Amber horns, a lime head, and a dark green neck
      paint: (x, y, rand) =>
        y > 0.52 + x * -0.12 ? AMBER : mix(GREEN, LIME, Math.max(0, Math.min(1, 0.62 + y * 0.8 + x * 0.35 + (rand() - 0.5) * 0.35))),
    }),
    mosaic(codeMask, count, {
      relief: 0.5,
      blur: 5,
      paint: (x, _y, rand) => (Math.abs(x) < 0.28 ? AMBER : rand() < 0.14 ? GREEN : LIME),
    }),
    mosaic(appMask, count, {
      relief: 0.34,
      blur: 4,
      paint: (x, y, rand) => {
        if (Math.abs(x) > 0.4 || Math.abs(y) > 0.84) return INK;
        if (y > -0.2 && y < 0.7) return AMBER;
        return y < -0.64 ? LIME : mix(GREEN, LIME, rand() * 0.25);
      },
    }),
    mosaic(mapMask, count, {
      relief: 0.3,
      blur: 6,
      paint: (x, y, rand) => (fromKalibo(x, y) < 0.085 ? AMBER : mix(GREEN, LIME, 0.25 + rand() * 0.75)),
      lift: (x, y) => Math.max(0, 1 - fromKalibo(x, y) / 0.085) * 0.18,
    }),
  ];
}
