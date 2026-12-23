// @ts-check

import { useEffect, useRef, useState } from 'react';
import { video } from '../data/guild.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import styles from './LoopVideo.module.css';

/** True when the visitor asked the browser to use less data. */
const savesData = () => Boolean(/** @type {any} */ (navigator).connection?.saveData);

/**
 * A silent clip that plays only while it is on the screen. The file loads when
 * the visitor scrolls to it. With reduced motion or data saving, it waits for
 * the button.
 * @param {{ name: string, label: string, className?: string }} props
 */
export default function LoopVideo({ name, label, className = '' }) {
  const ref = useRef(/** @type {HTMLVideoElement | null} */ (null));
  const still = useReducedMotion();
  // The choice of the visitor. Before a choice, the clip decides on its own.
  const [choice, setChoice] = useState(/** @type {boolean | null} */ (null));
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const clip = ref.current;
    if (!clip) return;
    clip.muted = true;
    const wanted = choice ?? !(still || savesData());
    const watcher = new IntersectionObserver(
      ([entry]) => {
        // The browser can refuse to play. Then the poster and the button stay.
        if (entry.isIntersecting && wanted) clip.play().catch(() => {});
        else clip.pause();
      },
      { threshold: 0.35 },
    );
    watcher.observe(clip);
    return () => watcher.disconnect();
  }, [still, choice]);

  const action = playing ? 'Pause' : 'Play';
  return (
    <div className={`${styles.clip} ${className}`}>
      <video
        ref={ref}
        src={video(`${name}.mp4`)}
        poster={video(`${name}.webp`)}
        aria-label={label}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className={styles.toggle} aria-label={`${action} video: ${label}`} onClick={() => setChoice(!playing)}>
        {action}
      </button>
    </div>
  );
}
