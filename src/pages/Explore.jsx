// @ts-check

import { Link } from 'react-router-dom';
import HalftonePhoto from '../components/HalftonePhoto.jsx';
import LoopVideo from '../components/LoopVideo.jsx';
import { photo, PROJECTS, video } from '../data/guild.js';
import styles from './Explore.module.css';

export default function Explore() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>Projects</h1>
      <p className={styles.intro}>
        Our teams start with a real problem. Then they build software for it and show it at competitions.
      </p>

      {PROJECTS.map((story) => (
        <article key={story.id} id={story.id} className={styles.story}>
          {story.clip ? (
            <LoopVideo className={styles.photo} name={story.clip} label={story.alt} />
          ) : (
            <HalftonePhoto className={styles.photo} src={photo(story.image)} alt={story.alt} />
          )}
          <div className={styles.text}>
            {story.logo && <img className={styles.logo} src={photo(story.logo)} alt="" />}
            <h2>{story.name}</h2>
            <p>{story.text}</p>
            {story.how && <p>{story.how}</p>}
            {story.more && <p>{story.more}</p>}
            {(story.team !== story.name || story.credit) && (
              <p className={styles.team}>
                {story.team !== story.name && <>Built by {story.team}. </>}
                {story.credit && <>Photo: {story.credit}.</>}
              </p>
            )}
            {story.videos?.map((film) => (
              <figure key={film.file} className={styles.film}>
                <video
                  src={video(`${film.file}.mp4`)}
                  poster={video(`${film.file}.webp`)}
                  aria-label={film.title}
                  preload="none"
                  controls
                  playsInline
                >
                  {film.sound && <track kind="captions" src={video(`${film.file}.vtt`)} srcLang="en" label="English" />}
                </video>
                <figcaption>
                  {film.title}, {film.length}, {film.sound ? 'with sound and captions' : 'without sound'}.
                </figcaption>
              </figure>
            ))}
            {story.link && (
              <a className="textLink" href={story.link} target="_blank" rel="noopener noreferrer">
                {story.linkText}
              </a>
            )}
          </div>
        </article>
      ))}

      <div className={styles.next}>
        <h2>Do you have an idea?</h2>
        <Link className="button" to="/#join">Join the Guild</Link>
        <Link className="textLink" to="/album/">See the photo album</Link>
      </div>
    </div>
  );
}
