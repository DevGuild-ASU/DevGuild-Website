// @ts-check
// The attendance scanner for officers. It is not in the menu of the site. Anybody
// can open it, but only a phone with the private link can write to the Google Sheet.

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import Camera from '../attendance/Camera.jsx';
import {
  checkIn, cleanEvent, endSession, getServerSnapshot, getSnapshot, load, remove, startSession, subscribe, sync, toCsv, today,
} from '../attendance/store.js';
import { codeFrom } from '../data/codes.js';
import { EXECUTIVE_STAFF, GUILD_NAME, SENIOR_MEMBERS, photo } from '../data/guild.js';
import { MEMBERS } from '../data/members.js';
import styles from './Scan.module.css';

/** The executive staff and the Council. */
const OFFICERS = [...EXECUTIVE_STAFF.map((person) => person.name), ...SENIOR_MEMBERS];
const plain = (/** @type {string} */ text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const STATUS_TEXT = {
  off: 'Saved on this phone only',
  saved: 'Saved to the Sheet',
  sending: 'Sending…',
  offline: 'Offline. Saved on this phone.',
  'wrong-key': 'This phone needs a new scanner link',
};

/** @typedef {ReturnType<typeof getSnapshot>} Snapshot */

export default function Scan() {
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    load();
    const timer = setInterval(sync, 30000);
    window.addEventListener('online', sync);
    return () => {
      clearInterval(timer);
      window.removeEventListener('online', sync);
    };
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link to="/" aria-label={`${GUILD_NAME} home`}>
          <img src={photo('logo-256.webp')} alt="" width="40" height="40" />
        </Link>
        <h1>Attendance</h1>
        {data.isLoaded && <p className={styles.sync} data-status={data.status} role="status">{STATUS_TEXT[data.status]}</p>}
      </header>
      <main id="main-content">
        {data.isLoaded && (data.session ? <Session data={data} session={data.session} /> : <Start data={data} />)}
      </main>
    </div>
  );
}

/** @param {{ data: Snapshot }} props */
function Start({ data }) {
  const [event, setEvent] = useState('');
  const [officer, setOfficer] = useState('');
  const isValid = cleanEvent(event) !== '' && officer !== '';
  // Two phones at one event must use the same name.
  const events = [...new Set(data.records.filter((record) => record.date === today() && !record.removed).map((record) => record.event))];

  return (
    <form
      className={styles.start}
      onSubmit={(e) => {
        e.preventDefault();
        if (isValid) startSession(event, officer);
      }}
    >
      <h2>Start an event</h2>
      <label htmlFor="officer">Officer who scans</label>
      <select id="officer" required value={officer} onChange={(e) => setOfficer(e.target.value)}>
        <option value="">Choose your name</option>
        {OFFICERS.map((name) => <option key={name}>{name}</option>)}
      </select>
      <label htmlFor="event">Event name</label>
      <input
        id="event"
        required
        maxLength={80}
        autoComplete="off"
        placeholder="For example, General meeting"
        value={event}
        onChange={(e) => setEvent(e.target.value)}
      />
      {events.length > 0 && (
        <div className={styles.events}>
          <p>Events today</p>
          {events.map((name) => (
            <button key={name} type="button" aria-pressed={cleanEvent(event) === name} onClick={() => setEvent(name)}>{name}</button>
          ))}
        </div>
      )}
      <button type="submit" className="button">Start scanning</button>
      {data.status === 'off' && (
        <p className={styles.hint}>
          This phone is not connected to the Google Sheet of the Guild. You can scan and download the list. To connect,
          open the scanner link from the President.
        </p>
      )}
    </form>
  );
}

/** @typedef {{ kind: 'new' | 'again', code: string } | { kind: 'unknown' }} Result */

/** @param {{ data: Snapshot, session: NonNullable<Snapshot['session']> }} props */
function Session({ data, session }) {
  const [result, setResult] = useState(/** @type {Result | null} */ (null));
  const [search, setSearch] = useState('');
  const lastRead = useRef({ text: '', at: 0 });
  const sound = useRef(/** @type {AudioContext | null} */ (null));

  const present = data.records.filter((record) => record.date === session.date && record.event === session.event && !record.removed);
  const recordOf = (/** @type {string} */ code) => present.find((record) => record.code === code);

  const mark = useCallback((/** @type {string | null} */ code, /** @type {'QR' | 'Manual'} */ method) => {
    const answer = code ? checkIn(code, method) : null;
    setResult(answer ? { kind: answer.isNew ? 'new' : 'again', code: answer.record.code } : { kind: 'unknown' });
    navigator.vibrate?.(answer?.isNew ? 80 : [60, 60, 60]);
    try {
      sound.current ??= new AudioContext();
      const tone = sound.current.createOscillator();
      const volume = sound.current.createGain();
      tone.frequency.value = answer?.isNew ? 880 : 300;
      volume.gain.value = 0.15;
      tone.connect(volume).connect(sound.current.destination);
      tone.start();
      tone.stop(sound.current.currentTime + (answer?.isNew ? 0.12 : 0.3));
    } catch {
      // The sound is an extra. The result is also on the screen.
    }
  }, []);

  useEffect(() => () => { sound.current?.close(); }, []);

  const onRead = useCallback((/** @type {string} */ text) => {
    const now = Date.now();
    const isStillInView = lastRead.current.text === text && now - lastRead.current.at < 2500;
    lastRead.current = { text, at: now };
    if (!isStillInView) mark(codeFrom(text), 'QR');
  }, [mark]);

  function download() {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([toCsv(present)], { type: 'text/csv' }));
    link.download = `attendance-${session.date}-${session.event.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  const words = plain(search).split(/\s+/).filter(Boolean);
  const listed = MEMBERS
    .filter((member) => words.every((word) => plain(`${member.name} ${member.code}`).includes(word)))
    .map((member) => ({ member, record: recordOf(member.code) }));
  const groups = [
    { title: 'Present', people: listed.filter((item) => item.record).sort((a, b) => (b.record?.time ?? '').localeCompare(a.record?.time ?? '')) },
    { title: 'Not here yet', people: listed.filter((item) => !item.record) },
  ];

  return (
    <div className={styles.session}>
      <div className={styles.scanner}>
        <div className={styles.event}>
          <div>
            <h2>{session.event}</h2>
            <p>{session.officer}</p>
          </div>
          <p className={styles.count}><strong>{present.length}</strong> of {MEMBERS.length}</p>
        </div>
        <Camera onRead={onRead} />
        <ResultPanel result={result} record={result && result.kind !== 'unknown' ? recordOf(result.code) : undefined} />
      </div>

      <div className={styles.list}>
        <label htmlFor="attendance-search">Find a member who has no ID today</label>
        <input id="attendance-search" type="search" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
        {groups.map(({ title, people }) => people.length > 0 && (
          <section key={title} aria-label={title}>
            <h3>{title} <span>{people.length}</span></h3>
            <ul>
              {people.map(({ member, record }) => (
                <li key={member.code}>
                  <div>
                    <strong>{member.name}</strong>
                    <span>{record ? `${record.time}${record.method === 'Manual' ? ', without ID' : ''}` : member.role}</span>
                  </div>
                  {record ? (
                    <button type="button" aria-label={`Remove ${member.name}`} onClick={() => remove(record)}>Remove</button>
                  ) : (
                    <button type="button" aria-label={`Mark ${member.name} present`} onClick={() => mark(member.code, 'Manual')}>Mark present</button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        {listed.length === 0 && <p>No member matches your search.</p>}
        <div className={styles.actions}>
          <button type="button" className="button" onClick={download} disabled={present.length === 0}>Download the list</button>
          <button type="button" className={styles.end} onClick={endSession}>Change event</button>
        </div>
      </div>
    </div>
  );
}

/** @param {{ result: Result | null, record?: import('../attendance/store.js').AttendanceRecord }} props */
function ResultPanel({ result, record }) {
  const member = result && result.kind !== 'unknown' ? MEMBERS.find((item) => item.code === result.code) : undefined;
  const kind = result?.kind === 'unknown' ? 'unknown' : member && record ? result?.kind : 'idle';

  return (
    <div className={styles.result} data-kind={kind} role="status">
      {kind === 'idle' && <p className={styles.message}>Point the camera at the QR on a member ID.</p>}
      {kind === 'unknown' && <p className={styles.message}><strong>Not a Guild ID</strong>This QR has no member code.</p>}
      {member && record && (
        <>
          <div className={styles.portrait}>
            {member.photo ? <img src={photo(`members/${member.photo}`)} alt="" width="864" height="640" /> : <span aria-hidden="true">{member.initials}</span>}
          </div>
          <div className={styles.person}>
            <p>{kind === 'new' ? `Present at ${record.time}` : `Already present since ${record.time}`}</p>
            <strong>{member.name}</strong>
            <span>{member.role}</span>
          </div>
          <button type="button" onClick={() => remove(record)}>Wrong person</button>
        </>
      )}
    </div>
  );
}
