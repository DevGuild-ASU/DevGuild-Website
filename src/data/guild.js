// @ts-check
// One place for facts that more than one page shows.

export const GUILD_NAME = 'ASU Developers’ Guild';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61595101453457';
export const AQONE_URL = 'https://aqone-web.onrender.com/';

/** @param {string} path */
export const photo = (path) => `${import.meta.env.BASE_URL}photos/${path}`;

/** Competition results in 2026, oldest first. `top` marks a first place. */
export const RESULTS = [
  { result: 'Top 6', team: 'TABANG', event: 'KomsaiHack: RiskReady, UP Visayas', date: '2026' },
  { result: '2nd place', team: 'AQUANONS', event: 'AI Hackathon at AI Fest, school category, Iloilo City', date: 'August' },
  { result: 'Most innovative', team: 'AQUANONS', event: 'DTI ASPIRE Demo Day, Kalibo', date: 'September' },
  { result: 'Champion', team: 'AQUANONS', event: 'DOST RSTW Student Startup Competition, Kalibo', date: 'October', top: true },
  { result: '2nd place', team: 'Poultri', event: 'DOST RSTW Student Startup Competition, Kalibo', date: 'October' },
  { result: 'Top 30', team: 'AQUANONS', event: 'Enactus Philippines Nationals, Manila', date: 'October' },
  { result: 'Top 4 of 90', team: 'AQUANONS', event: 'Philippine Startup Challenge XI, Region VI', date: 'October' },
  { result: 'Top 10 of 90', team: 'AniHub', event: 'Philippine Startup Challenge XI, Region VI', date: 'October' },
  { result: 'Top 5', team: 'CyberGuild', event: 'DICT HackForGov 5, Region VI', date: 'October' },
];

export const PROJECTS = [
  {
    id: 'aqone',
    name: 'AqOne',
    team: 'AQUANONS',
    text: 'AqOne is a prototype for fishers in New Washington, Aklan. It lets them call for help at sea, also where there is no phone signal.',
    outcome: 'Champion at the DOST RSTW Student Startup Competition',
    image: 'home-aqone.webp',
    alt: 'One student holds a microphone while the team faces the audience at AI Fest 2026.',
    link: AQONE_URL,
  },
  {
    id: 'tabang',
    name: 'TABANG',
    team: 'Team TABANG',
    text: 'TABANG is a web app to report floods in Aklan. The reports show the community where the water is.',
    outcome: 'Top 6 at KomsaiHack 2026',
    image: 'home-tabang.webp',
    alt: 'Students gather around a laptop. One student points to a whiteboard.',
  },
  {
    id: 'handa',
    name: 'HANDA 360',
    team: 'The Vibe Coders 67',
    text: 'HANDA 360 is a web app that gives people instructions to prepare for a disaster. The team built it in a one-day hackathon.',
    outcome: 'Finalist at KomsaiHack 2026',
    image: 'home-handa.webp',
    alt: 'A student presents a slide with the HANDA 360 app on a phone.',
  },
];
