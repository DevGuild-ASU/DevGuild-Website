// @ts-check

import { useEffect, useRef, useState } from 'react';
import styles from '../pages/Scan.module.css';

/** @param {{ onRead: (text: string) => void }} props Calls onRead many times each second while a QR is in view. */
export default function Camera({ onRead }) {
  const video = useRef(/** @type {HTMLVideoElement | null} */ (null));
  const callback = useRef(onRead);
  const [problem, setProblem] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => { callback.current = onRead; }, [onRead]);

  useEffect(() => {
    let isActive = true;
    /** @type {import('qr-scanner').default | undefined} */
    let scanner;
    (async () => {
      try {
        const { default: QrScanner } = await import('qr-scanner');
        if (!isActive || !video.current) return;
        scanner = new QrScanner(video.current, (result) => callback.current(result.data), {
          preferredCamera: 'environment',
          maxScansPerSecond: 12,
          returnDetailedScanResult: true,
          onDecodeError: () => {}, // It calls this for each picture without a QR.
        });
        await scanner.start();
        if (isActive) setProblem('');
      } catch {
        if (isActive) setProblem('The camera did not start. Allow the camera for this site in your browser, then try again.');
      }
    })();
    return () => {
      isActive = false;
      scanner?.destroy();
    };
  }, [attempt]);

  return (
    <div className={styles.camera}>
      <video ref={video} muted playsInline aria-label="Camera view" />
      {problem ? (
        <div className={styles.problem} role="alert">
          <p>{problem}</p>
          <button type="button" className="button" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
        </div>
      ) : (
        <div className={styles.frame} aria-hidden="true" />
      )}
    </div>
  );
}
