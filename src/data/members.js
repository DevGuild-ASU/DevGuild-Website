// @ts-check
// The members directory. This repository is public, so write here only what a
// member agreed to show to everybody. A person who is not in this file has no
// page. Never add student numbers, ID numbers, email addresses or phone numbers.

import { EXECUTIVE_STAFF, SENIOR_MEMBERS } from './guild.js';

/**
 * @typedef {object} Member
 * @property {string} name
 * @property {string} role
 * @property {string} group One of GROUPS.
 * @property {string} [photo] A file in public/photos/members. Without it, the card shows the initials.
 * @property {string} [website] An https address that the member chose.
 * @property {string[]} [projects] Ids from PROJECTS that the member agreed to be named on.
 */

/** The order of the groups on the page. */
export const GROUPS = ['Executive staff', 'Council', 'Members'];

/** The officers come from guild.js. Add all other members here. @type {Member[]} */
const OTHER_MEMBERS = [];

/** More details for an officer, by full name. @type {Record<string, Partial<Member>>} */
const DETAILS = {
  'Terrance Evan I. Clark': { projects: ['tetrue-lite'] },
  'Aldrin Kyle Delfin': { projects: ['ausan'] },
};

const slug = (/** @type {string} */ name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** @param {string} name The first letters of the first name and the last name. */
const initials = (name) => {
  const words = name.split(' ');
  return words[0][0] + words[words.length - 1][0];
};

export const MEMBERS = [
  ...EXECUTIVE_STAFF.map((person) => ({ ...person, group: 'Executive staff' })),
  ...SENIOR_MEMBERS.map((name) => ({ name, role: 'Council member', group: 'Council' })),
  ...OTHER_MEMBERS,
].map((/** @type {Member} */ member) => ({
  ...member,
  ...DETAILS[member.name],
  id: slug(member.name),
  initials: initials(member.name),
}));

/** @typedef {typeof MEMBERS[number]} ListedMember */
