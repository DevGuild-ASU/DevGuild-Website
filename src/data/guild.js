// @ts-check
// One place for facts that more than one page shows.

export const GUILD_NAME = 'ASU Developers’ Guild';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61595101453457';
export const AQONE_URL = 'https://aqone-web.onrender.com/';

/** @param {string} path */
export const photo = (path) => `${import.meta.env.BASE_URL}photos/${path}`;

/** @param {string} path */
export const video = (path) => `${import.meta.env.BASE_URL}video/${path}`;

/** Current executive staff. The first one, the President, gets the wide nameplate. */
export const EXECUTIVE_STAFF = [
  { name: 'Lenard Angelo A. Olajay', role: 'President' },
  { name: 'Rodjie Arthur P. Ausan', role: 'Executive Secretary' },
  { name: 'Terrance Evan I. Clark', role: 'Chief Technology Officer' },
  { name: 'Rod Michael I. Contado', role: 'Chief Human Resources Officer' },
  { name: 'Doreen Kay P. Lachica', role: 'Chief Creatives Officer' },
  { name: 'Matter Leouise T. Marte', role: 'Chief Operating Officer' },
  { name: 'Daniel Joseph R. Orlina', role: 'Chief Network and Externals Officer' },
  { name: 'Kristian L. Regidor', role: 'Chief Community Development Officer' },
  { name: 'Rance Ashriel R. Sabino', role: 'Chief Finance Officer' },
];

/** The senior members, who form the Council. */
export const SENIOR_MEMBERS = [
  'Aldrin Kyle Delfin',
  'Lance Kyle F. Ebue',
  'Jade N. Salvador',
  'Nadah Isidro',
  'Arnold R. Paghunasan',
  'John Emmanuel T. Suante',
  'Ralph Xavier Z. Macabante',
];

export const FOUNDER = 'Lenard Angelo A. Olajay';

export const CO_FOUNDERS = [
  'Aldrin Kyle Delfin',
  'Terrance Evan I. Clark',
  'Arnold R. Paghunasan',
  'John Emmanuel T. Suante',
  'Daniel Joseph R. Orlina',
  'Lance Kyle F. Ebue',
  'Kristian L. Regidor',
  'Jade N. Salvador',
  'Rodjie Arthur P. Ausan',
  'Rod Michael I. Contado',
  'Rance Ashriel R. Sabino',
  'Ralph Xavier Z. Macabante',
];

/** Recognitions in 2026, oldest first. `top` marks a first place. */
export const RESULTS = [
  { result: 'Top 4', project: 'Handa360', event: 'KomsaiHack: RiskReady, UP Visayas', date: 'March' },
  { result: 'Top 6', project: 'Tabang', event: 'KomsaiHack: RiskReady, UP Visayas', date: 'March' },
  { result: 'Consolation prize', project: 'GasUp365', event: 'Ready, Spark, Charge, Central Philippine University, Iloilo City', date: 'May' },
  { result: '2nd place', project: 'AqOne', event: 'AI Hackathon at AI Fest, 47 school teams, Iloilo City', date: 'August' },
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
 * `how`, `more` and `videos` are only on the Projects page. `clip` is a silent
 * loop in public/video that replaces the photo. A video with `sound` also has a
 * caption file (.vtt). The drawings (art-*.svg) are our own.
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
    alt: 'The AqOne team shows the app on three phones at TechNest Aklan.',
    credit: 'DOST-STII',
    logo: 'aquanons.png',
    link: AQONE_URL,
    linkText: 'Visit the AqOne website',
    home: true,
  },
  {
    id: 'poultri',
    name: 'Poultri',
    team: 'Team AgriTech',
    text: 'Poultri helps small and medium poultry farms notice problems early. It tells workers which poultry house to check first.',
    how: 'It compares camera images, temperature, humidity and daily farm records with what is normal for each poultry house. A small computer on the farm does this work, so monitoring continues when the internet stops. Alerts go to the app or by SMS.',
    more: 'It won second place at the DOST RSTW Student Startup Competition. At Western Visayas TechTalk 2026, the team won Best Pitch Deck and Best Pitcher.',
    outcome: '2nd place at the DOST RSTW Student Startup Competition',
    image: 'home-poultri.webp',
    alt: 'Four students show Poultri on a phone and on a laptop.',
    credit: 'DOST-STII',
    logo: 'poultri.webp',
    home: true,
    videos: [{ file: 'poultri', title: 'How Poultri works', length: '2 and a half minutes', sound: true }],
  },
  {
    id: 'anihub',
    name: 'AniHub',
    team: 'The Malinaonon Musketeers',
    text: 'AniHub helps farmers report their harvest to a cooperative, so the cooperative can plan each pickup earlier.',
    how: 'Farmers with a smartphone use the app, which also saves reports offline. Farmers with a basic phone send a text message and get a text back to confirm it. All reports go to one dashboard.',
    more: 'It finished in the top 10 of 90 entries at Philippine Startup Challenge XI, Region VI. The prototype is ready, and the next step is a test with a cooperative.',
    outcome: 'Top 10 of 90 at Philippine Startup Challenge XI, Region VI',
    image: 'home-anihub.webp',
    alt: 'Three students show AniHub on a laptop and on a phone.',
    credit: 'DOST-STII',
    home: true,
  },
  {
    id: 'starcrop-seamly',
    name: 'StarCrop and Seamly',
    team: 'Young Sprouts and ByteSeam',
    text: 'One team, two apps. StarCrop puts weather, constellations and farming guidance in one app for farmers. Seamly uses one selfie to suggest your clothing size, your best colors and the cuts that suit you.',
    how: 'With StarCrop, point the phone at the sky to identify a constellation, such as Orion, which Filipino tradition calls Balatik. The app links the sky and the weather to the work on the farm, and it is made to work offline. Seamly is an Android app with a camera scan. The team also plans a Seamly tool for stores.',
    more: 'Both apps competed at the DOST RSTW Student Startup Competition in Kalibo. Seamly is a prototype.',
    outcome: 'Both competed at the DOST RSTW Student Startup Competition',
    image: 'home-starcrop-seamly.webp',
    alt: 'The team shows StarCrop and Seamly on two phones at TechNest Aklan.',
    credit: 'DOST-STII',
    home: true,
    videos: [
      { file: 'starcrop', title: 'StarCrop demo', length: '2 minutes' },
      { file: 'seamly', title: 'Seamly demo', length: '45 seconds' },
    ],
  },
  {
    id: 'cyberguild',
    name: 'CyberGuild',
    team: 'CyberGuild',
    text: 'CyberGuild is our cybersecurity team, dedicated to penetration testing and security hardening.',
    more: 'It finished in the top 5 at the HackForGov 5 regional round, a cybersecurity competition of the DICT.',
    outcome: 'Top 5 at HackForGov 5, Region VI',
    image: 'home-cyberguild.webp',
    alt: 'The CyberGuild team and its coaches hold their certificates at HackForGov 5.',
    credit: 'ASU Information Office',
    logo: 'cyberguild.webp',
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
    alt: 'Finalist poster of KomsaiHack 2026 with the five members of Tabang.',
    home: true,
    videos: [{ file: 'tabang', title: 'Tabang demo', length: '1 minute' }],
  },
  {
    id: 'gasup365',
    name: 'GasUp365',
    team: 'Guild members',
    text: 'Drivers scan the price board of a fuel station and share it on a live map. Other drivers use the map to compare prices in Kalibo.',
    how: 'The phone reads the prices from the photo, and the driver checks them before they go on the map. Smart Route then shows the stop that saves the most after the drive.',
    more: 'It received the consolation prize at Ready, Spark, Charge.',
    outcome: 'Consolation prize at Ready, Spark, Charge',
    image: '',
    alt: 'GasUp365 demo: a phone reads a fuel price board and shares the prices.',
    clip: 'gasup-loop',
    videos: [{ file: 'gasup', title: 'GasUp365 demo', length: '1 and a half minutes', sound: true }],
    home: true,
  },
  {
    id: 'can-clash',
    name: 'Can Clash',
    team: 'Guild members',
    text: 'Can Clash is a multiplayer arena game inspired by tumbang preso. Knock down the can, get your slipper, and run back before the Taya tags you.',
    how: 'Up to five players join on one local network. The game has seven characters and three arenas, and it is made in Godot for Windows.',
    more: 'It is a prototype. The video shows an earlier version.',
    outcome: 'Gameplay from the prototype',
    image: '',
    alt: 'Can Clash gameplay: players throw slippers at a can and run back.',
    clip: 'can-clash-loop',
    videos: [{ file: 'can-clash', title: 'Can Clash gameplay', length: '3 minutes' }],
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
    id: 'ausan',
    name: 'Ausan Poultry System',
    team: 'Aldrin Kyle Delfin',
    text: 'A.P.S tracks the stock, deliveries, and money of Ausan Agri Trading in one shared record. The business sells poultry supplies and delivers chickens from its branches in Aklan and Antique.',
    how: 'Staff record purchases and deliveries on a computer or phone. A paid delivery updates stock, sale, and payment together. If a branch lacks enough stock, nothing is saved. The system also flags low-stock products, and only the owner can see cost and profit.',
    more: 'It replaces paper logs, notepads, and phone calls.',
    outcome: 'Code on GitHub',
    image: 'home-ausan.webp',
    alt: 'The Stock screen of Ausan Poultry System shows the quantities at two branches and a low-stock alert.',
    logo: 'ausan.webp',
    videos: [{ file: 'ausan', title: 'Ausan Poultry System promo', length: '50 seconds', sound: true }],
    link: 'https://github.com/kyledelfin2006/ausan-poultry-system',
    linkText: 'See the code of Ausan Poultry System',
  },
  {
    id: 'tetrue-lite',
    name: 'Tetrue Lite',
    team: 'Terrance Clark',
    text: 'Tetrue Lite is an open-source block game, inspired by Tetris, that runs in a terminal.',
    how: 'It is written in Java. It has hold, ghost blocks, sound and 180-degree turns, and it runs on Windows, Linux and Android.',
    outcome: 'Open source on GitHub',
    image: 'art-tetrue.svg',
    alt: 'Drawing: a terminal window with falling blocks.',
    link: 'https://github.com/BFUR64/tetrue-lite',
    linkText: 'See the code of Tetrue Lite',
  },
];
