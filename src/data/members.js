// @ts-check
// The members directory. This repository is public, so write here only what a
// member agreed to show to everybody. A person who is not in this file has no
// page. Never add student numbers, ID numbers, email addresses or phone numbers.

import { CODES } from './codes.js';
import { CO_FOUNDERS, EXECUTIVE_STAFF, FOUNDER, PROJECTS, SENIOR_MEMBERS } from './guild.js';

/**
 * @typedef {object} Member
 * @property {string} name
 * @property {string} role The office, or the standing of a member without an office.
 * @property {string} [photo] A cut-out with a clear background (864 x 640) in public/photos/members. Without it, the card shows the initials.
 * @property {string} [website] An https address that the member chose.
 */

/** The groups on the page, in order, with the standings in each group. @type {Record<string, string[]>} */
const STANDINGS = {
  Founders: ['Founder', 'Co-founder'],
  'Founding members': ['Founding member'],
  'New recruits': ['New recruit'],
};

export const GROUPS = Object.keys(STANDINGS);

/** Founding members without an office, by last name. */
const OTHER_FOUNDING_MEMBERS = [
  'Sean Myco R. Alcala',
  'Jan Aris P. Andrade',
  'Lian Grace A. Belejerdo',
  'Kim L. Cosepe',
  'Al Jairus T. Dela Cruz',
  'Geoffrey Jheanne P. Dollentas',
  'Anuel Epifan B. Inosanto',
  'Clyde D. Jarandilla',
  'Franz Benielle B. Lasap',
  'Kurt Vergel A. Mariano',
  'Jasper Andrew E. Pangan',
  'Renzel Parohinog',
  'Isaiah Gemar C. Roldan',
  'Micah Angelu S. Sabala',
  'Kenzo I. Soguilon',
];

/** Members who joined in the recruitment of November and December 2026, by last name. */
const NEW_RECRUITS = [
  'Margarett Shine E. Arevalo',
  'Rechmart T. Caballero',
  'Maelbert C. Colesio',
  'Rob Edward I. Contado',
  'Adrian P. Coscolluela',
  'Atheena Hylshein C. Crisostomo',
  'Ramelie Jane S. Cuarez',
  'Charles Francis V. Dela Ostia',
  'Sheila Sophie Mae M. Macavinta',
  'Renz Joshua V. Nedic',
  'Ashera Gail L. Parrocha',
  'Mara T. Remaneses',
  'Reid Jeirmaine M. Reyes',
  'Julian Jade D. Tolentino',
];

/** The Guild members in each project team, by project id. @type {Record<string, string[]>} */
const TEAMS = {
  aqone: [
    'Lenard Angelo A. Olajay',
    'Doreen Kay P. Lachica',
    'Daniel Joseph R. Orlina',
    'Arnold R. Paghunasan',
    'Jade N. Salvador',
  ],
  poultri: [
    'Aldrin Kyle Delfin',
    'Lance Kyle F. Ebue',
    'Nadah Isidro',
    'Ralph Xavier Z. Macabante',
  ],
  anihub: [
    'Terrance Evan I. Clark',
    'Rod Michael I. Contado',
    'John Emmanuel T. Suante',
  ],
  'starcrop-seamly': [
    'Arnold R. Paghunasan',
    'Isaiah Gemar C. Roldan',
    'Micah Angelu S. Sabala',
  ],
  cyberguild: [
    'Rance Ashriel R. Sabino',
    'Terrance Evan I. Clark',
    'Aldrin Kyle Delfin',
    'John Emmanuel T. Suante',
  ],
  tabang: [
    'Lenard Angelo A. Olajay',
    'Rod Michael I. Contado',
    'Aldrin Kyle Delfin',
    'John Emmanuel T. Suante',
  ],
  gasup365: [
    'Lenard Angelo A. Olajay',
    'Terrance Evan I. Clark',
    'Aldrin Kyle Delfin',
    'Arnold R. Paghunasan',
    'John Emmanuel T. Suante',
  ],
  'can-clash': [
    'Ralph Xavier Z. Macabante',
    'Kristian L. Regidor',
    'Rod Michael I. Contado',
  ],
  handa: [
    'Terrance Evan I. Clark',
  ],
  ausan: [
    'Aldrin Kyle Delfin',
  ],
  'tetrue-lite': [
    'Terrance Evan I. Clark',
  ],
};

/** A photo or a website that a member asked us to show, by full name. @type {Record<string, Partial<Member>>} */
const DETAILS = {
  'Lenard Angelo A. Olajay': { photo: 'lenard-angelo-a-olajay.webp', website: 'https://lenardangeloolajay.onrender.com/' },
  'Terrance Evan I. Clark': { photo: 'terrance-evan-i-clark.webp' },
  'Doreen Kay P. Lachica': { photo: 'doreen-kay-p-lachica.webp' },
  'Daniel Joseph R. Orlina': { photo: 'daniel-joseph-r-orlina.webp' },
  'Kristian L. Regidor': { photo: 'kristian-l-regidor.webp' },
  'Aldrin Kyle Delfin': { website: 'https://delfin-portfolio.onrender.com/' },
  'Lance Kyle F. Ebue': { photo: 'lance-kyle-f-ebue.webp' },
  'Jade N. Salvador': { photo: 'jade-n-salvador.webp' },
  'John Emmanuel T. Suante': { photo: 'john-emmanuel-t-suante.webp', website: 'https://emmsu64.vercel.app/' },
  'Ralph Xavier Z. Macabante': { photo: 'ralph-xavier-z-macabante.webp' },
  'Adrian P. Coscolluela': { website: 'https://dreitoti.vercel.app/' },
  'Kenzo I. Soguilon': { photo: 'kenzo-i-soguilon.webp' },
};

const slug = (/** @type {string} */ name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** @param {string} name The first letters of the first name and the last name. */
const initials = (name) => {
  const words = name.split(' ');
  return words[0][0] + words[words.length - 1][0];
};

const codeOf = (/** @type {string} */ name) => {
  const codes = Object.keys(CODES).filter((code) => CODES[code] === name);
  // Stops the build, because each member ID needs one code.
  if (codes.length !== 1) throw new Error(`${name} must have one code in codes.js, not ${codes.length}`);
  return codes[0];
};

/** @param {string} name */
const standingOf = (name) => {
  if (name === FOUNDER) return 'Founder';
  if (CO_FOUNDERS.includes(name)) return 'Co-founder';
  return NEW_RECRUITS.includes(name) ? 'New recruit' : 'Founding member';
};

/** The founder and the co-founders come first, in the order of guild.js. @param {{ name: string }} member */
const place = ({ name }) => {
  const index = [FOUNDER, ...CO_FOUNDERS].indexOf(name);
  return index < 0 ? Infinity : index;
};

export const MEMBERS = [
  ...EXECUTIVE_STAFF,
  ...SENIOR_MEMBERS.map((name) => ({ name, role: 'Council member' })),
  ...[...OTHER_FOUNDING_MEMBERS, ...NEW_RECRUITS].map((name) => ({ name, role: standingOf(name) })),
].map((/** @type {Member} */ member) => ({
  ...member,
  ...DETAILS[member.name],
  id: slug(member.name),
  code: codeOf(member.name),
  initials: initials(member.name),
  standing: standingOf(member.name),
  group: GROUPS.find((group) => STANDINGS[group].includes(standingOf(member.name))),
  projects: PROJECTS.filter((project) => TEAMS[project.id]?.includes(member.name)),
})).sort((a, b) => (place(a) === place(b) ? 0 : place(a) - place(b)));

// Stops the build when a team has a wrong project id, or when a name is not on the list.
for (const [id, names] of Object.entries(TEAMS)) {
  if (!PROJECTS.some((project) => project.id === id)) throw new Error(`Unknown project: ${id}`);
  for (const name of names) if (!MEMBERS.some((member) => member.name === name)) throw new Error(`Unknown member: ${name}`);
}
for (const name of [FOUNDER, ...CO_FOUNDERS, ...Object.keys(DETAILS)]) if (!MEMBERS.some((member) => member.name === name)) throw new Error(`Unknown member: ${name}`);
for (const [code, name] of Object.entries(CODES)) if (name && !MEMBERS.some((member) => member.name === name)) throw new Error(`Unknown member in codes.js: ${code} ${name}`);

/** @typedef {typeof MEMBERS[number]} ListedMember */
