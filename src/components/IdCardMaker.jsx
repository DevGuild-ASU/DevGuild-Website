// @ts-check

import { useEffect, useRef, useState } from 'react';
import { BULL_MASK } from '../data/bullMask.js';
import { photo } from '../data/guild.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { CARD_HEIGHT, CARD_WIDTH, drawCard } from './idCardArt.js';
import styles from './IdCardMaker.module.css';

const CRAFTS = ['Websites', 'Apps', 'Games', 'Security', 'Design', 'Hardware'];

/** @param {string} src @returns {Promise<HTMLImageElement>} */
const load = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

/** Makes the black part of the bull mask clear. @param {HTMLImageElement} mask */
function cutOut(mask) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 604;
  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'));
  ctx.drawImage(mask, 0, 0, 604, 604);
  const pixels = ctx.getImageData(0, 0, 604, 604);
  for (let i = 0; i < pixels.data.length; i += 4) {
    pixels.data[i + 3] = pixels.data[i];
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = 255;
  }
  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

export default function IdCardMaker() {
  const [name, setName] = useState('');
  const [craft, setCraft] = useState(CRAFTS[0]);
  const [portrait, setPortrait] = useState(/** @type {ImageBitmap | null} */ (null));
  const [art, setArt] = useState(/** @type {{ crest: CanvasImageSource | null, bull: CanvasImageSource | null }} */ ({ crest: null, bull: null }));
  const [note, setNote] = useState('');
  const [near, setNear] = useState(false);
  const still = useReducedMotion();
  const sectionRef = useRef(/** @type {HTMLElement | null} */ (null));
  const canvasRef = useRef(/** @type {HTMLCanvasElement | null} */ (null));
  const cardRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const strapRef = useRef(/** @type {SVGPathElement | null} */ (null));
  const stageRef = useRef(/** @type {HTMLDivElement | null} */ (null));

  // The art is work that a visitor far from the card does not need yet.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        watcher.disconnect();
      },
      { rootMargin: '400px' },
    );
    if (sectionRef.current) watcher.observe(sectionRef.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let ended = false;
    Promise.allSettled([
      load(photo('logo-256.webp')),
      load(BULL_MASK).then(cutOut),
      document.fonts.load('800 30px "Saira Variable"'),
      document.fonts.load('italic 800 30px "Saira Variable"'),
    ]).then(([crest, bull]) => {
      if (ended) return;
      setArt({
        crest: crest.status === 'fulfilled' ? crest.value : null,
        bull: bull.status === 'fulfilled' ? bull.value : null,
      });
    });
    return () => {
      ended = true;
    };
  }, [near]);

  useEffect(() => {
    if (near && canvasRef.current) drawCard(canvasRef.current, { name, craft, portrait, ...art });
  }, [near, name, craft, portrait, art]);

  // The card hangs from a strap. A spring pulls it to rest, and the pointer
  // can drag it. The tilt follows the speed.
  useEffect(() => {
    const card = cardRef.current;
    const strap = strapRef.current;
    const stage = stageRef.current;
    if (!card || !strap || !stage) return;

    const spot = { x: still ? 0 : -150, y: 0, vx: 0, vy: 0, turn: 0, tip: 0 };
    let grip = /** @type {{ x: number, y: number, id: number } | null} */ (null);
    let aim = { x: 0, y: 0 };
    let look = { x: 0, y: 0 };
    let inView = false;
    let frame = 0;
    let previous = 0;

    const paint = () => {
      const drop = strap.ownerSVGElement?.clientHeight ?? 100;
      const middle = stage.clientWidth / 2;
      const lean = Math.atan2(-spot.x, drop + spot.y + 180);
      card.style.transform = `translate3d(${spot.x}px, ${spot.y}px, 0) rotateZ(${lean}rad) rotateY(${spot.turn}deg) rotateX(${spot.tip}deg)`;
      card.style.setProperty('--shine', `${50 + spot.turn * 2.4 - spot.x * 0.1}%`);
      const x = middle + spot.x;
      const y = drop + spot.y;
      const bend = middle + spot.x * 0.3 - spot.vx * 0.02;
      strap.setAttribute('d', `M${middle - 26} -10 Q${bend - 14} ${y * 0.55} ${x} ${y} Q${bend + 14} ${y * 0.55} ${middle + 26} -10`);
    };

    const render = (/** @type {number} */ now) => {
      frame = 0;
      const total = Math.min(0.05, (now - (previous || now)) / 1000);
      previous = now;
      // Short fixed steps keep the spring stable on slow screens.
      const count = Math.max(1, Math.ceil(total / 0.008));
      const step = total / count;
      for (let i = 0; i < count; i++) {
        const pull = grip ? 260 : 42;
        const drag = grip ? 26 : 1.7;
        spot.vx += ((aim.x - spot.x) * pull - spot.vx * drag) * step;
        spot.vy += ((aim.y - spot.y) * (grip ? 260 : 150) - spot.vy * (grip ? 26 : 7)) * step;
        spot.x += spot.vx * step;
        spot.y += spot.vy * step;
      }
      const ease = 1 - Math.exp(-total * 8);
      spot.turn += (Math.max(-38, Math.min(38, spot.vx * 0.05 + look.x * 16)) - spot.turn) * ease;
      spot.tip += (Math.max(-20, Math.min(20, -spot.vy * 0.03 - look.y * 10)) - spot.tip) * ease;
      paint();
      const moving = grip || Math.abs(spot.vx) + Math.abs(spot.vy) + Math.abs(spot.x - aim.x) > 0.4 || Math.abs(spot.turn - look.x * 16) + Math.abs(spot.tip + look.y * 10) > 0.1;
      if (inView && moving) wake();
      else previous = 0;
    };
    const wake = () => {
      if (!still) frame ||= requestAnimationFrame(render);
    };

    const down = (/** @type {PointerEvent} */ e) => {
      if (e.button) return;
      grip = { x: e.clientX - spot.x, y: e.clientY - spot.y, id: e.pointerId };
      aim = { x: spot.x, y: spot.y };
      card.setPointerCapture(e.pointerId);
      wake();
    };
    const move = (/** @type {PointerEvent} */ e) => {
      if (grip && e.pointerId === grip.id) {
        const reach = stage.clientWidth / 2;
        aim = {
          x: Math.max(-reach, Math.min(reach, e.clientX - grip.x)),
          y: Math.max(-60, Math.min(90, e.clientY - grip.y)),
        };
      }
      if (e.pointerType !== 'touch') {
        const box = stage.getBoundingClientRect();
        look = { x: ((e.clientX - box.left) / box.width) * 2 - 1, y: ((e.clientY - box.top) / box.height) * 2 - 1 };
      }
      wake();
    };
    const up = () => {
      grip = null;
      aim = { x: 0, y: 0 };
      wake();
    };
    const leave = () => {
      look = { x: 0, y: 0 };
      wake();
    };

    const watcher = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) wake();
    }, { threshold: 0.2 });
    watcher.observe(stage);
    const sizes = new ResizeObserver(paint);
    sizes.observe(stage);
    if (!still) {
      card.addEventListener('pointerdown', down);
      stage.addEventListener('pointermove', move);
      stage.addEventListener('pointerleave', leave);
      card.addEventListener('pointerup', up);
      card.addEventListener('pointercancel', up);
    }
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      sizes.disconnect();
      card.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      card.removeEventListener('pointerup', up);
      card.removeEventListener('pointercancel', up);
    };
  }, [still]);

  const choosePhoto = async (/** @type {React.ChangeEvent<HTMLInputElement>} */ e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setPortrait(await createImageBitmap(file));
      setNote('');
    } catch {
      setNote('We could not open that file. Use a JPG or PNG photo.');
    }
  };

  const save = () => {
    const failed = () => setNote('Your browser could not save the card. Take a screenshot instead.');
    try {
      canvasRef.current?.toBlob((blob) => {
        if (!blob) return failed();
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'asu-devguild-guest-card.png';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
        setNote('Your card is in your downloads.');
      }, 'image/png');
    } catch {
      failed();
    }
  };

  return (
    <section ref={sectionRef} className={styles.section} id="card" aria-labelledby="card-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.form}>
          <h2 id="card-title">See your name on a Guild card</h2>
          <p>This is a guest card. Members get a real one after they join.</p>

          <label htmlFor="card-name">Your name</label>
          <input
            id="card-name"
            type="text"
            maxLength={34}
            autoComplete="name"
            placeholder="Type your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <fieldset>
            <legend>What do you want to build?</legend>
            {CRAFTS.map((item) => (
              <label key={item} className={styles.craft}>
                <input type="radio" name="craft" value={item} checked={craft === item} onChange={() => setCraft(item)} />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>

          <div className={styles.actions}>
            <button type="button" className={styles.save} onClick={save}>Save my card</button>
            <label className={styles.file}>
              <input type="file" accept="image/*" onChange={choosePhoto} />
              <span>{portrait ? 'Change photo' : 'Add a photo'}</span>
            </label>
          </div>
          <p className={styles.note} role="status">{note || 'Your name and photo stay on this device.'}</p>
        </div>

        <div className={styles.stage} ref={stageRef}>
          <svg className={styles.strap} aria-hidden="true">
            <path ref={strapRef} />
          </svg>
          <div className={styles.card} ref={cardRef}>
            <i className={styles.clip} aria-hidden="true" />
            <canvas
              ref={canvasRef}
              width={CARD_WIDTH * 1.5}
              height={CARD_HEIGHT * 1.5}
              role="img"
              aria-label={`Guest card for ${name.trim() || 'your name'}. Wants to build: ${craft}.`}
            />
            <i className={styles.shine} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
