// @ts-check
// Draws the visitor card on a canvas. The page and the saved image use the
// same drawing. The layout follows the member ID, but the card says "Guest
// card" and has no member number, so nobody can use it as a real ID.

export const CARD_WIDTH = 640;
export const CARD_HEIGHT = 1080;

const INK = '#292c28';
const LIME = '#9bc303';
const AMBER = '#ffb31f';
const DISPLAY = '"Saira Variable", "Arial Black", Arial, sans-serif';

/** @typedef {CanvasRenderingContext2D} Ctx */

/** @param {Ctx} ctx @param {number[]} points @param {string | CanvasGradient} fill */
function polygon(ctx, points, fill) {
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** @param {Ctx} ctx @param {number} size @param {string} stretch */
function face(ctx, size, stretch = 'expanded', style = 'normal') {
  ctx.font = `${style} 800 ${size}px ${DISPLAY}`;
  if ('fontStretch' in ctx) ctx.fontStretch = /** @type {CanvasFontStretch} */ (stretch);
}

/** Splits a name in at most two lines and finds the largest size that fits. @param {Ctx} ctx @param {string} name @param {number} width */
function fitName(ctx, name, width) {
  const words = name.toUpperCase().split(/\s+/);
  let options = [[words.join(' ')]];
  for (let i = 1; i < words.length; i++) options.push([words.slice(0, i).join(' '), words.slice(i).join(' ')]);
  let best = { lines: options[0], size: 0 };
  for (const lines of options) {
    face(ctx, 100, 'expanded', 'italic');
    const widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
    const size = Math.min(lines.length === 1 ? 66 : 54, (width / widest) * 100);
    if (size > best.size + 4) best = { lines, size };
  }
  return best;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ name: string, craft: string, crest: CanvasImageSource | null, bull: CanvasImageSource | null, portrait: ImageBitmap | null }} card
 */
export function drawCard(canvas, { name, craft, crest, bull, portrait }) {
  const ctx = /** @type {Ctx} */ (canvas.getContext('2d'));
  const W = CARD_WIDTH;
  const H = CARD_HEIGHT;
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  ctx.fillStyle = '#fbfcfa';
  ctx.fillRect(0, 0, W, H);

  // Triangle mesh that fades toward the middle
  for (let col = 0; col < 26; col++) {
    for (let row = 0; row < 73; row++) {
      const x = col * 26;
      const y = row * 15;
      const edge = Math.abs(x - W / 2) / (W / 2);
      const strength = Math.max(0, edge - 0.35) * 0.5 * ((col * 7 + row * 13) % 5 ? 1 : 0.2);
      if (strength < 0.02) continue;
      const way = (col + row) % 2;
      ctx.globalAlpha = strength;
      polygon(ctx, way ? [x + 2, y - 12, x + 2, y + 12, x + 23, y] : [x + 23, y - 12, x + 23, y + 12, x + 2, y], (col * 3 + row) % 4 ? LIME : '#7d8a72');
    }
  }
  ctx.globalAlpha = 1;

  // Stepped rails on both sides
  for (const side of [1, -1]) {
    ctx.save();
    if (side < 0) {
      ctx.translate(W, H);
      ctx.rotate(Math.PI);
    }
    polygon(ctx, [0, 0, 150, 0, 138, 12, 34, 12, 14, 32, 14, 210, 26, 224, 26, 330, 0, 356], LIME);
    for (let i = 0; i < 5; i++) polygon(ctx, [0, 640 + i * 26, 16, 624 + i * 26, 16, 640 + i * 26, 0, 656 + i * 26], AMBER);
    polygon(ctx, [0, 790, 18, 808, 18, 940, 0, 958], LIME);
    ctx.restore();
  }
  polygon(ctx, [220, 0, 420, 0, 408, 10, 352, 10, 342, 22, 298, 22, 288, 10, 232, 10], AMBER);

  // Crest and name of the Guild
  if (crest) ctx.drawImage(crest, W / 2 - 46, 40, 92, 92);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK;
  face(ctx, 27);
  ctx.fillText('ASU DEVELOPERS’ GUILD', W / 2, 172);
  face(ctx, 17, 'normal');
  ctx.fillStyle = '#086323';
  ctx.fillText('LEARN. BUILD. SERVE.', W / 2, 198);

  // Portrait field
  polygon(ctx, [66, 262, 92, 236, 210, 236, 210, 470, 92, 470, 66, 444], LIME);
  polygon(ctx, [430, 372, 556, 372, 582, 398, 582, 478, 556, 504, 430, 504], LIME);
  const frame = [160, 250, 190, 222, 400, 222, 416, 236, 482, 236, 510, 264, 510, 536, 482, 564, 160, 564];
  const glow = ctx.createLinearGradient(0, 222, 0, 564);
  glow.addColorStop(0, '#d2e925');
  glow.addColorStop(0.45, LIME);
  glow.addColorStop(1, '#38720c');
  polygon(ctx, frame, glow);
  ctx.save();
  ctx.clip();
  if (portrait) {
    const scale = Math.max(350 / portrait.width, 342 / portrait.height);
    ctx.drawImage(portrait, 335 - (portrait.width * scale) / 2, 393 - (portrait.height * scale) / 2, portrait.width * scale, portrait.height * scale);
  } else {
    ctx.fillStyle = 'rgba(32, 41, 32, 0.4)';
    for (let y = 222; y < 566; y += 9) {
      for (let x = 160 + ((y / 9) % 2) * 4; x < 512; x += 9) {
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, 7);
        ctx.fill();
      }
    }
    if (bull) ctx.drawImage(bull, 190, 262, 302, 302);
  }
  ctx.restore();

  ctx.save();
  ctx.translate(128, 353);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = INK;
  face(ctx, 30);
  ctx.fillText('GUEST CARD', 0, 8, 206);
  ctx.restore();

  // Nameplate
  polygon(ctx, [62, 602, 548, 602, 578, 632, 578, 806, 92, 806, 62, 776], INK);
  polygon(ctx, [68, 608, 545, 608, 572, 635, 572, 792, 95, 792, 68, 765], '#ffffff');
  polygon(ctx, [78, 618, 541, 618, 562, 639, 562, 782, 99, 782, 78, 761], '#d8dcd3');
  polygon(ctx, [80, 620, 540, 620, 560, 640, 560, 780, 100, 780, 80, 760], '#ffffff');
  const { lines, size } = fitName(ctx, name.trim() || 'Your name', 440);
  face(ctx, size, 'expanded', 'italic');
  const shade = ctx.createLinearGradient(0, 640, 0, 760);
  shade.addColorStop(0, '#7fa300');
  shade.addColorStop(1, '#0b5a20');
  ctx.fillStyle = shade;
  lines.forEach((line, i) => ctx.fillText(line, W / 2, 700 + size * 0.35 + (i - (lines.length - 1) / 2) * size * 0.98));

  // Role band
  polygon(ctx, [66, 836, 574, 836, 574, 922, 552, 944, 66, 944], INK);
  ctx.textAlign = 'left';
  const pair = (/** @type {string} */ label, /** @type {string} */ value, /** @type {number} */ x, /** @type {number} */ width) => {
    ctx.fillStyle = '#d2f458';
    face(ctx, 16, 'normal');
    ctx.fillText(label, x, 870);
    ctx.fillStyle = '#ffffff';
    face(ctx, 24);
    ctx.fillText(value, x, 902, width);
  };
  pair('ROLE', 'FUTURE MEMBER', 88, 250);
  pair('WANTS TO BUILD', craft.toUpperCase(), 366, 190);
  for (let i = 0; i < 6; i++) polygon(ctx, [366 + i * 15, 930, 374 + i * 15, 916, 383 + i * 15, 916, 375 + i * 15, 930], i < 3 ? LIME : '#ffffff');

  ctx.textAlign = 'center';
  ctx.fillStyle = '#a54a00';
  face(ctx, 18);
  ctx.fillText('BUILDING A BRIGHTER', W / 2, 988);
  ctx.fillText('DIGITAL TOMORROW', W / 2, 1012);
}
