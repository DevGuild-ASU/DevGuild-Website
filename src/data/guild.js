// @ts-check
// One place for facts that more than one page shows.

export const GUILD_NAME = 'ASU Developers’ Guild';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61595101453457';
export const AQONE_URL = 'https://aqone-web.onrender.com/';

/** @param {string} path */
export const photo = (path) => `${import.meta.env.BASE_URL}photos/${path}`;

/** Recognitions in 2026, oldest first. `top` marks a first place. */
export const RESULTS = [
  { result: 'Top 4', project: 'Handa360', event: 'KomsaiHack: RiskReady, UP Visayas', date: 'March' },
  { result: 'Top 6', project: 'Tabang', event: 'KomsaiHack: RiskReady, UP Visayas', date: 'March' },
  { result: 'Consolation prize', project: 'GasUp365', event: 'Ready, Spark, Charge', date: 'May' },
  { result: '2nd place', project: 'AqOne', event: 'AI Hackathon at AI Fest, school category, Iloilo City', date: 'August' },
  { result: 'Most innovative', project: 'AqOne', event: 'DTI ASPIRE Startup Bootcamp, Kalibo', date: 'September' },
  { result: '3rd, best pitch', project: 'Poultri', event: 'CS-Fest 2.0 School-Based Startup Challenge, two awards', date: 'September' },
  { result: 'Champion', project: 'AqOne', event: 'DOST RSTW Student Startup Competition, Kalibo', date: 'October', top: true },
  { result: '2nd place', project: 'Poultri', event: 'DOST RSTW Student Startup Competition, Kalibo', date: 'October' },
  { result: 'Top 30', project: 'AqOne', event: 'Enactus Philippines Nationals, Manila', date: 'October' },
  { result: 'Top 4 of 90', project: 'AqOne', event: 'Philippine Startup Challenge XI, Region VI', date: 'October' },
  { result: 'Top 10 of 90', project: 'AniHub', event: 'Philippine Startup Challenge XI, Region VI', date: 'October' },
  { result: 'Top 5', project: 'CyberGuild', event: 'DICT HackForGov 5, Region VI', date: 'October' },
  { result: 'Best pitch deck', project: 'Poultri', event: 'Western Visayas TechTalk, also Best Pitcher', date: 'October' },
];

/**
 * Projects with a photo. `how` and `more` are only on the Projects page.
 */
export const PROJECTS = [
  {
    id: 'aqone',
    name: 'AqOne',
    team: 'Aquanons',
    text: 'AqOne is a prototype for fishers in New Washington, Aklan. It lets them call for help at sea, also where there is no phone signal.',
    how: 'The phone sends the SOS to a small pod on the boat. The pod sends it by LoRa radio to a station on the shore, and the responders of the MDRRMO see it on a dashboard. The fisher can see if the alert is saved, relayed, delivered or acknowledged.',
    more: 'It won second place at AI Fest 2026 in Iloilo City, against 47 teams from state universities and colleges. In October it became the champion of the DOST RSTW Student Startup Competition.',
    outcome: 'Champion at the DOST RSTW Student Startup Competition',
    image: 'home-aqone.webp',
    alt: 'One student holds a microphone while the team faces the audience at AI Fest 2026.',
    logo: 'aquanons.png',
    link: AQONE_URL,
    home: true,
  },
  {
    id: 'poultri',
    name: 'Poultri',
    team: 'AgriTech',
    text: 'Poultri helps small and medium poultry farms notice problems early. It tells workers which poultry house to check first.',
    how: 'It compares camera images, temperature, humidity and daily farm records with what is normal for each poultry house. A small computer on the farm does this work, so monitoring continues when the internet stops. Alerts go to the app or by SMS.',
    more: 'It won second place at the DOST RSTW Student Startup Competition. At Western Visayas TechTalk 2026, the team won Best Pitch Deck and Best Pitcher.',
    outcome: '2nd place at the DOST RSTW Student Startup Competition',
    image: 'home-poultri.webp',
    alt: 'Four students show Poultri on a phone and on a laptop.',
    home: true,
  },
  {
    id: 'tabang',
    name: 'Tabang',
    team: 'Team Tabang',
    text: 'Tabang is a web app for floods in Aklan. Residents report a flood or ask for help, and responders check the report and act on it.',
    more: 'The team built it at KomsaiHack 2026: RiskReady, at UP Visayas. It finished in the top 6.',
    outcome: 'Top 6 at KomsaiHack 2026',
    image: 'home-tabang.webp',
    alt: 'Students gather around a laptop. One student points to a whiteboard.',
    home: true,
  },
  {
    id: 'handa',
    name: 'Handa360',
    team: 'The Vibe Coders 67',
    text: 'Handa360 makes one disaster checklist for your household. Choose the hazard, the special needs at home and your town, and it adds the local emergency numbers.',
    more: 'It loads quickly on basic phones and slow connections. The team built it at KomsaiHack 2026: RiskReady, and finished in the top 4.',
    outcome: 'Top 4 at KomsaiHack 2026',
    image: 'home-handa.webp',
    alt: 'A student presents a slide with the Handa360 app on a phone.',
    logo: 'handa.webp',
  },
  {
    id: 'cyberguild',
    name: 'CyberGuild',
    team: 'CyberGuild',
    text: 'CyberGuild is our cybersecurity team.',
    more: 'It finished in the top 5 at the HackForGov 5 regional round, a cybersecurity competition of the DICT.',
    outcome: 'Top 5 at HackForGov 5, Region VI',
    image: 'cyberguild.webp',
    alt: 'The CyberGuild team and its coaches hold their certificates at HackForGov 5.',
  },
];

/** Projects without a photo yet. `how`, `team` and `outcome` are optional. */
export const MORE_PROJECTS = [
  { name: 'AniHub', team: 'The Malinaonon Musketeers', text: 'AniHub helps farmers report their harvest to a cooperative, so the cooperative can plan each pickup earlier.', how: 'Farmers with a smartphone use the app, which also saves reports offline. Farmers with a basic phone send an SMS. All reports go to one dashboard.', outcome: 'Top 10 of 90 at Philippine Startup Challenge XI, Region VI' },
  { name: 'Seamly', team: 'ByteSeam', text: 'Seamly uses one selfie to suggest your clothing size, your best colors and the cuts that suit you.', outcome: 'Competed at the DOST RSTW Student Startup Competition' },
  { name: 'StarCrop', team: 'Young Sprouts', text: 'StarCrop puts weather, constellations and farming guidance in one app for farmers.', outcome: 'Competed at the DOST RSTW Student Startup Competition' },
  { name: 'GasUp365', text: 'Drivers scan the price board of a fuel station and share it on a live map. Other drivers use the map to compare prices in Kalibo.', outcome: 'Consolation prize at Ready, Spark, Charge' },
  { name: 'Can Clash', text: 'Can Clash is an arena game inspired by tumbang preso. Play it with friends or against bots.' },
  { name: 'Tetrue Lite', text: 'Tetrue Lite is an open-source block game, inspired by Tetris, that runs in a terminal.' },
];
