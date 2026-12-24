// @ts-check
// The pages of the site, with the text that search engines and link previews
// show. The sitemap also comes from this list.

import { GUILD_NAME } from './guild.js';
import { MEMBERS } from './members.js';

/** Search engines do not list a page with `noindex`. @type {{ path: string, title: string, description: string, noindex?: boolean }[]} */
export const PAGES = [
  {
    path: '/',
    title: `${GUILD_NAME} | Aklan State University, Kalibo`,
    description:
      'The student developers of Aklan State University in Kalibo. We learn, build and serve, with 15 recognitions for 7 teams in 2026. See our work and how to join.',
  },
  {
    path: '/explore/',
    title: `Student projects: AqOne, Poultri, AniHub | ${GUILD_NAME}`,
    description:
      'Software built by students in Aklan: AqOne for safety at sea, Poultri for poultry farms, AniHub for harvest reports, Tabang for floods, Handa360 and more.',
  },
  {
    path: '/album/',
    title: `Photo album | ${GUILD_NAME}`,
    description: 'Photos of our student teams at hackathons, pitching events and Guild activities in Aklan and Iloilo.',
  },
  {
    path: '/members/',
    title: `Members | ${GUILD_NAME}`,
    description: 'The officers and members of the student developer organization of Aklan State University in Kalibo.',
  },
  {
    path: '/about/',
    title: `About us | ${GUILD_NAME}`,
    description: 'The mission, vision, goals and officers of the student developer organization of Aklan State University in Kalibo.',
  },
  {
    path: '/contact/',
    title: `Contact and partnerships | ${GUILD_NAME}`,
    description: 'Ask about membership, a partnership or a sponsorship with the student developers of Aklan State University in Kalibo.',
  },
  {
    path: '/privacy/',
    title: `Privacy policy | ${GUILD_NAME}`,
    description: `How the ${GUILD_NAME} handles personal information on this website.`,
  },
  {
    path: '/scan/',
    title: `Attendance scanner | ${GUILD_NAME}`,
    description: 'For the officers who record attendance at Guild events.',
    noindex: true,
  },
  ...MEMBERS.map(({ id, name, role }) => ({
    path: `/members/${id}/`,
    title: `${name} | ${GUILD_NAME}`,
    description: `${role} of the ${GUILD_NAME}.`,
    noindex: true,
  })),
];

export const NOT_FOUND = {
  title: `Page not found | ${GUILD_NAME}`,
  description: 'This page does not exist.',
};

/** @param {string} pathname */
export const pageFor = (pathname) =>
  PAGES.find((page) => page.path === pathname.replace(/\/*$/, '/')) ?? NOT_FOUND;
