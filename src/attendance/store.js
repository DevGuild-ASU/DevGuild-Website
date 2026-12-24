// @ts-check
// The attendance records on this phone. Each scan is saved here first, so a bad
// connection does not lose it. Then it goes to the Google Sheet of the Guild, if
// the phone is connected to it (see attendance/README.md).

import { MEMBERS } from '../data/members.js';

/**
 * @typedef {object} AttendanceRecord
 * @property {string} date For example 2026-12-24, in Manila.
 * @property {string} event
 * @property {string} code
 * @property {string} name
 * @property {string} time For example 08:05, in Manila.
 * @property {'QR' | 'Manual'} method
 * @property {string} officer
 * @property {boolean} [removed] An officer took this record back.
 * @property {string} [pending] The Google Sheet does not have this change yet.
 */

/**
 * @typedef {object} State
 * @property {{ url: string, key: string } | null} connection
 * @property {{ date: string, event: string, officer: string } | null} session
 * @property {AttendanceRecord[]} records
 */

/** @typedef {'off' | 'saved' | 'sending' | 'offline' | 'wrong-key'} SyncStatus */

const STORAGE_KEY = 'devguild-attendance';

/** @param {Intl.DateTimeFormatOptions} options */
const manila = (options) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila', ...options }).format(new Date());
export const today = () => manila({ year: 'numeric', month: '2-digit', day: '2-digit' });
const timeNow = () => manila({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

/** The same cleaning as clean() in attendance/Code.gs, so that the event names stay equal. @param {string} text */
export const cleanEvent = (text) => text.replace(/\p{Cc}/gu, ' ').replace(/^[\s=+\-@']+/, '').trim().slice(0, 80).trim();

/** @type {State} */
let state = { connection: null, session: null, records: [] };
/** @type {SyncStatus} */
let status = 'off';
let isLoaded = false;
let snapshot = { ...state, status, isLoaded };
const emptySnapshot = snapshot;
/** @type {Set<() => void>} */
const listeners = new Set();

function publish() {
  snapshot = { ...state, status, isLoaded };
  for (const listener of listeners) listener();
}

/** @param {Partial<State>} change */
function update(change) {
  state = { ...state, ...change };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  publish();
}

/** @param {SyncStatus} next */
function setStatus(next) {
  status = next;
  publish();
}

export const getSnapshot = () => snapshot;
/** The page has no data at build time. */
export const getServerSnapshot = () => emptySnapshot;

/** @param {() => void} listener */
export function subscribe(listener) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Reads the saved data, and connects the phone when the address is a scanner link. */
export function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (saved) state = { ...state, ...saved };
  } catch {
    // The saved text is damaged, so start empty.
  }
  const link = new URLSearchParams(location.hash.slice(1));
  const url = link.get('connect');
  const key = link.get('key');
  if (url && key && /^https:\/\/script\.google\.com\/\S+\/exec$/.test(url)) state.connection = { url, key };
  // The key is private, so take it out of the address bar.
  if (location.hash) history.replaceState(history.state, '', location.pathname);
  // A session is for one day only.
  if (state.session?.date !== today()) state.session = null;
  isLoaded = true;
  update({});
  sync();
}

/** @param {string} event @param {string} officer */
export function startSession(event, officer) {
  update({ session: { date: today(), event: cleanEvent(event), officer } });
  sync();
}

export const endSession = () => update({ session: null });

/** @param {AttendanceRecord} a @param {AttendanceRecord} b */
const isSame = (a, b) => a.date === b.date && a.event === b.event && a.code === b.code;

/** @param {AttendanceRecord} record */
function save(record) {
  update({ records: [...state.records.filter((item) => !isSame(item, record)), { ...record, pending: crypto.randomUUID() }] });
  sync();
}

/**
 * @param {string} code @param {'QR' | 'Manual'} method
 * @returns {{ record: AttendanceRecord, isNew: boolean } | null} Null when the code is not of a member.
 */
export function checkIn(code, method) {
  const member = MEMBERS.find((item) => item.code === code);
  if (!member || !state.session) return null;
  const { date, event, officer } = state.session;
  /** @type {AttendanceRecord} */
  const record = { date, event, code, name: member.name, time: timeNow(), method, officer };
  const old = state.records.find((item) => isSame(item, record) && !item.removed);
  if (old) return { record: old, isNew: false };
  save(record);
  return { record, isNew: true };
}

/** @param {AttendanceRecord} record */
export function remove(record) {
  save({ ...record, removed: true });
}

let isSyncing = false;

/** Sends the changes that wait, and gets the records of the other phones. */
export async function sync() {
  if (isSyncing) return;
  if (!state.connection) return setStatus('off');
  isSyncing = true;
  setStatus('sending');
  const { url, key } = state.connection;
  const date = state.session?.date ?? today();
  const sent = state.records.filter((record) => record.pending).slice(0, 200);
  /** @type {SyncStatus} */
  let result = 'saved';
  try {
    // Plain text, because Apps Script cannot answer the CORS question that a JSON type causes.
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ key, date, records: sent.map((record) => ({ ...record, pending: undefined })) }),
      signal: AbortSignal.timeout(30000),
    });
    const answer = await response.json();
    if (answer.error === 'wrong-key') result = 'wrong-key';
    else if (!Array.isArray(answer.records)) result = 'offline';
    else {
      const done = new Set(sent.map((record) => record.pending));
      const waiting = state.records.filter((record) => record.pending && !done.has(record.pending));
      const older = state.records.filter((record) => !record.pending && record.date !== date);
      const others = sent.filter((record) => record.date !== date && !record.removed).map((record) => ({ ...record, pending: undefined }));
      /** @type {AttendanceRecord[]} */
      const fromSheet = answer.records;
      update({
        records: [...older, ...others, ...fromSheet.filter((record) => !waiting.some((item) => isSame(item, record))), ...waiting],
      });
    }
  } catch {
    result = 'offline';
  }
  isSyncing = false;
  setStatus(result);
  // A scan during the sending waits for the next turn.
  if (result === 'saved' && state.records.some((record) => record.pending)) sync();
}

/** @param {AttendanceRecord[]} records The text of a CSV file that Excel and Google Sheets can open. */
export function toCsv(records) {
  const quote = (/** @type {string} */ text) => `"${text.replaceAll('"', '""')}"`;
  const rows = records.map((r) => [r.date, r.event, r.code, r.name, r.time, r.method, r.officer]);
  return `\uFEFF${[['Date', 'Event', 'Code', 'Name', 'Time in', 'Method', 'Officer'], ...rows].map((row) => row.map(quote).join(',')).join('\r\n')}\r\n`;
}
