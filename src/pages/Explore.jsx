// @ts-check

import { Link } from 'react-router-dom';
import HalftonePhoto from '../components/HalftonePhoto.jsx';
import LoopVideo from '../components/LoopVideo.jsx';
import { MORE_PROJECTS, photo, PROJECTS, video } from '../data/guild.js';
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
            {story.video && (
              <>
                <video
                  className={styles.video}
                  src={video(`${story.video}.mp4`)}
                  poster={video(`${story.video}.webp`)}
                  aria-label={`${story.name}: full video, without sound`}
                  preload="none"
                  controls
                  playsInline
                />
                <p className={styles.team}>Full video, 3 minutes, without sound.</p>
              </>
            )}
            {story.link && (
              <a className="textLink" href={story.link} target="_blank" rel="noopener noreferrer">
                {story.linkText}
              </a>
            )}
          </div>
        </article>
      ))}

      <h2 className={styles.moreTitle}>More projects</h2>
      <ul className={styles.more}>
        {MORE_PROJECTS.map((project) => (
          <li key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.text}</p>
            {project.how && <p>{project.how}</p>}
            {project.outcome && <p>{project.outcome}</p>}
            {project.team && <p className={styles.team}>Built by {project.team}</p>}
          </li>
        ))}
      </ul>

      <div className={styles.next}>
        <h2>Do you have an idea?</h2>
        <Link className="button" to="/#join">Join the Guild</Link>
        <Link className="textLink" to="/album">See the photo album</Link>
      </div>
    </div>
  );
}
