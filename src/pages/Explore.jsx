// @ts-check

import { Link } from 'react-router-dom';
import HalftonePhoto from '../components/HalftonePhoto.jsx';
import { AQONE_URL, photo } from '../data/guild.js';
import styles from './Explore.module.css';

const STORIES = [
  {
    id: 'aquanons-story',
    name: 'AqOne',
    logo: 'aquanons.png',
    image: 'home-aqone-screen.webp',
    alt: 'A laptop screen shows a map of the coast with markers and boundary lines.',
    text: [
      'AqOne is a prototype for the fishers of New Washington, Aklan. It lets a fisher call for help at sea, also where there is no phone signal.',
      'Team AQUANONS took AqOne to AI Fest 2026 in Iloilo City. It won second place in the school category, against 47 teams from state universities and colleges. In October it became the champion of the DOST RSTW Student Startup Competition in Kalibo.',
    ],
    link: AQONE_URL,
  },
  {
    id: 'tabang-story',
    name: 'TABANG',
    image: 'home-tabang.webp',
    alt: 'Students gather around a laptop. One student points to a whiteboard.',
    text: [
      'TABANG is a web app to report floods in Aklan. The reports show the community where the water is.',
      'The team built it at KomsaiHack 2026: RiskReady, at UP Visayas. It finished in the top 6.',
    ],
  },
  {
    id: 'handa-story',
    name: 'HANDA 360',
    logo: 'handa.webp',
    image: 'home-handa.webp',
    alt: 'A student presents a slide with the HANDA 360 app on a phone.',
    text: [
      'HANDA 360 is a web app that gives people instructions to prepare for a disaster.',
      'The Vibe Coders 67 built it at KomsaiHack 2026: RiskReady. The team was a finalist.',
    ],
  },
];

export default function Explore() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>Projects</h1>
      <p className={styles.intro}>
        Our teams start with a problem in Aklan. Then they build software for it and show it at competitions.
      </p>

      {STORIES.map((story) => (
        <article key={story.id} id={story.id} className={styles.story}>
          <HalftonePhoto className={styles.photo} src={photo(story.image)} alt={story.alt} />
          <div className={styles.text}>
            {story.logo && <img className={styles.logo} src={photo(story.logo)} alt="" />}
            <h2>{story.name}</h2>
            {story.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {story.link && (
              <a className="textLink" href={story.link} target="_blank" rel="noopener noreferrer">
                Visit the {story.name} website
              </a>
            )}
          </div>
        </article>
      ))}

      <div className={styles.next}>
        <h2>Do you have an idea?</h2>
        <Link className="button" to="/#join">Join the Guild</Link>
        <Link className="textLink" to="/album">See the photo album</Link>
      </div>
    </div>
  );
}
