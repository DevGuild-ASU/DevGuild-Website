// @ts-check

import { useEffect, useRef, useState } from 'react';
import { GUILD_NAME, photo } from '../data/guild.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { createSwarm } from '../swarm/renderer.js';
import { buildShapes, KALIBO } from '../swarm/shapes.js';
import styles from './Hero.module.css';

const WORDS = [
  { word: 'Learn', text: 'Start with web basics, Git and teamwork. Members teach each other. You can join without coding experience.' },
  { word: 'Build', text: 'Form a small team. Turn one idea into an app that works, then show it to people.' },
  { word: 'Serve', text: 'We build for Aklan. Our teams work on flood reports, safety at sea and disaster preparation.' },
];

const clamp = (/** @type {number} */ v) => Math.max(0, Math.min(1, v));

export default function Hero() {
  const track = useRef(/** @type {HTMLElement | null} */ (null));
  const canvasRef = useRef(/** @type {HTMLCanvasElement | null} */ (null));
  const label = useRef(/** @type {HTMLSpanElement | null} */ (null));
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = track.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    let frame = 0;
    let visible = true;
    let ended = false;
    let stage = 0;
    let started = 0;
    let previous = 0;
    let turn = [0, 0];
    const pointer = { x: 9, y: 9, push: 0, want: 0 };
    /** @type {ReturnType<typeof createSwarm>} */
    let swarm = null;

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      if (still) schedule();
    };

    const scrolled = () => {
      const length = section.offsetHeight - window.innerHeight;
      return still || length <= 0 ? 0 : clamp(-section.getBoundingClientRect().top / length) * 3;
    };

    const render = (/** @type {number} */ now) => {
      frame = 0;
      if (!swarm || !visible) return;
      started ||= now;
      const step = Math.min(0.05, (now - (previous || now)) / 1000);
      previous = now;

      // Each shape holds for a moment before it breaks up.
      const raw = scrolled();
      const whole = Math.min(2, Math.floor(raw));
      const goal = whole + clamp((raw - whole - 0.22) / 0.56);
      stage += (goal - stage) * (1 - Math.exp(-step * 9));
      if (Math.abs(goal - stage) < 0.0005) stage = goal;
      setActive(Math.round(raw));

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const wide = width > 860;
      const radius = wide ? Math.min(width * 0.245, height * 0.41) : Math.min(width * 0.36, height * 0.185);
      const center = wide ? [0.44, -0.02] : [0, 1 - (2 * (radius + 24)) / height];
      const zoom = [(radius * 2) / width, (radius * 2) / height];

      pointer.push += (pointer.want - pointer.push) * (1 - Math.exp(-step * 6));
      const aim = pointer.want ? [pointer.x * 0.35, -pointer.y * 0.25] : [0, 0];
      const time = (now - started) / 1000;
      const sway = still ? [-0.2, 0.08] : [Math.sin(time * 0.45) * 0.24, Math.cos(time * 0.37) * 0.09];
      turn = turn.map((v, i) => v + (aim[i] + sway[i] - v) * (still ? 1 : 1 - Math.exp(-step * 4)));

      swarm.draw({
        stage,
        time,
        entry: still ? 1 : clamp(time / 1.7),
        push: pointer.push,
        center,
        zoom,
        turn,
        pointer: [pointer.x, pointer.y],
      });

      if (label.current) {
        // The same turn and perspective as in the shader
        const [x, y, z] = KALIBO;
        const [sx, cx, sy, cy] = [Math.sin(turn[0]), Math.cos(turn[0]), Math.sin(turn[1]), Math.cos(turn[1])];
        const y1 = y * cy - z * sy;
        const z1 = y * sy + z * cy;
        const depth = 1 / (1 - (z1 * cx - x * sx) * 0.22);
        const px = ((center[0] + (x * cx + z1 * sx) * zoom[0] * depth + 1) / 2) * width;
        const py = ((1 - center[1] - y1 * zoom[1] * depth) / 2) * height;
        label.current.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
        label.current.style.opacity = String(clamp((stage - 2.85) / 0.15));
      }
      if (!still) schedule();
    };

    function schedule() {
      if (!frame && !ended) frame = requestAnimationFrame(render);
    }

    const onPointer = (/** @type {PointerEvent} */ e) => {
      if (e.pointerType === 'touch') return;
      const box = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = 1 - ((e.clientY - box.top) / box.height) * 2;
      pointer.want = 1;
    };
    const onLeave = () => {
      pointer.want = 0;
    };

    const sizes = new ResizeObserver(resize);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
      if (visible) schedule();
    });
    const onLost = (/** @type {Event} */ e) => {
      e.preventDefault();
      swarm = null;
      setFailed(true);
    };

    buildShapes(window.innerWidth > 860 ? 5200 : 3000)
      .then((shapes) => {
        if (ended) return;
        swarm = createSwarm(canvas, shapes);
        if (!swarm) return setFailed(true);
        resize();
        schedule();
      })
      .catch(() => !ended && setFailed(true));

    sizes.observe(canvas);
    watcher.observe(section);
    canvas.addEventListener('webglcontextlost', onLost);
    if (!still) {
      section.addEventListener('pointermove', onPointer);
      section.addEventListener('pointerleave', onLeave);
    }
    return () => {
      ended = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      watcher.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      section.removeEventListener('pointermove', onPointer);
      section.removeEventListener('pointerleave', onLeave);
      swarm?.destroy();
    };
  }, [still]);

  return (
    <section ref={track} className={`${styles.track} ${still ? styles.still : ''}`} aria-labelledby="motto">
      <div className={styles.stage}>
        <canvas key={String(still)} ref={canvasRef} className={styles.canvas} aria-hidden="true" hidden={failed} />
        {failed && <img className={styles.crest} src={photo('logo-256.webp')} alt="" width="256" height="256" />}
        <span ref={label} className={styles.place} aria-hidden="true">Kalibo</span>

        <div className={styles.copy}>
          <h1 id="motto" className={styles.motto}>
            <span className={styles.name}>{GUILD_NAME}</span>{' '}
            {WORDS.map(({ word }, i) => (
              <span key={word} className={active === 0 || active === i + 1 ? styles.lit : styles.dim}>
                <span className={active === i + 1 ? styles.marked : ''}>{word}.</span>{' '}
              </span>
            ))}
          </h1>

          <div className={styles.texts}>
            <div className={active === 0 ? styles.shown : styles.hidden}>
              <p>
                We are the student developers of Aklan State University in Kalibo. We teach each other to
                write code. We build software in teams.
              </p>
            </div>
            {WORDS.map(({ word, text }, i) => (
              <div key={word} className={active === i + 1 ? styles.shown : styles.hidden}>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <a className="button" href="#join">How to join</a>
            <a className="textLink" href="#sponsor">Sponsor a project</a>
          </div>
        </div>
      </div>
    </section>
  );
}
