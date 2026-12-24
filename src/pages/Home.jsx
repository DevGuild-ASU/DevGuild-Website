// @ts-check

import { Link } from 'react-router-dom';
import HalftonePhoto from '../components/HalftonePhoto.jsx';
import Hero from '../components/Hero.jsx';
import IdCardMaker from '../components/IdCardMaker.jsx';
import LoopVideo from '../components/LoopVideo.jsx';
import { FACEBOOK_URL, photo, PROJECTS, RESULTS } from '../data/guild.js';
import styles from './Home.module.css';

const QUESTIONS = [
  ['Do I need coding experience?', 'No. You can join as a complete beginner. You must want to learn and take part.'],
  ['What can I learn?', 'Web and mobile development, databases, design, Git, cloud, artificial intelligence, cybersecurity and more.'],
  ['What happens in a build night?', 'You get a short prompt and join a small team. The team makes a prototype and shows it before the night ends.'],
  ['Which certificates count?', 'Any certificate about technology. You can use online platforms and government workshops.'],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className={styles.record} aria-labelledby="record-title">
        <div className="container">
          <div className={styles.recordHead}>
            <h2 id="record-title">15 recognitions for 7 teams in 2026</h2>
            <p>
              Most of these came before the Guild existed. The founding members and their teams won them, and
              then started the Guild.
            </p>
          </div>
          <ul className={styles.results}>
            {RESULTS.map(({ result, project, event, date, top }) => (
              <li key={project + event} className={top ? styles.top : ''}>
                <strong>{result}</strong>
                <span className={styles.team}>{project}</span>
                <span className={styles.event}>{event}</span>
                <span className={styles.date}>{date}</span>
              </li>
            ))}
          </ul>
          <p className={styles.alsoPitched}>
            In October, we also pitched AqOne at DTI Online Slingshot Region 6 and MentorMatch in Iloilo City.
          </p>
          <figure className={styles.visit}>
            <HalftonePhoto
              className={styles.visitPhoto}
              src={photo('home-technest.webp')}
              alt="Guild teams, faculty and DOST guests stand together in front of the TechNest sign."
            />
            <figcaption>
              In October, our teams pitched to DOST Secretary Renato U. Solidum Jr. at TechNest Aklan.
              <span> Photo: DOST-STII.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={`container ${styles.projects}`} id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Software that our teams build</h2>
        {PROJECTS.filter((project) => project.home).map((project) => (
          <article key={project.id} className={styles.project}>
            <div className={styles.frame}>
              {project.clip ? (
                <LoopVideo className={styles.photo} name={project.clip} label={project.alt} />
              ) : (
                <HalftonePhoto className={styles.photo} src={photo(project.image)} alt={project.alt} />
              )}
              <p className={styles.outcome}>{project.outcome}</p>
            </div>
            <div className={styles.about}>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
              <p className={styles.by}>
                {project.team !== project.name && <>Built by {project.team}. </>}
                {project.credit && <>Photo: {project.credit}.</>}
              </p>
              {project.videos && (
                <Link className="textLink" to={`/explore/#${project.id}`}>
                  Watch the {project.name} {project.videos.length > 1 ? 'videos' : 'video'}
                </Link>
              )}
              {project.link && (
                <a className="textLink" href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.linkText}
                </a>
              )}
            </div>
          </article>
        ))}
        <h3 className={styles.moreTitle}>More projects and teams</h3>
        <ul className={styles.more}>
          {PROJECTS.filter((project) => !project.home).map((project) => (
            <li key={project.name}>
              <h4>{project.name}</h4>
              <p>{project.text}</p>
            </li>
          ))}
        </ul>
        <Link className="button" to="/explore/">See all projects</Link>
      </section>

      <section className={`container ${styles.booth}`} aria-labelledby="booth-title">
        <LoopVideo
          className={styles.boothVideo}
          name="guild-booth-loop"
          label="Visitors play games and look at projects in the Guild booth."
        />
        <div className={styles.boothText}>
          <h2 id="booth-title">Side Quest: Guild Unlocked</h2>
          <p>
            For four days at Paindis-indis 2026, we opened our room to all students. They tried our projects
            and played in our tournaments.
          </p>
          <Link className="textLink" to="/album/#booth">Watch the full booth video</Link>
        </div>
      </section>

      <IdCardMaker />

      <section className={`container ${styles.join}`} id="join" aria-labelledby="join-title">
        <div>
          <h2 id="join-title">How to join</h2>
          <p>
            The last intake was in November 2026. We announce the next one on our Facebook page. Bring one
            project of your own: software, art or a game.
          </p>
          <a className="button" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            Follow us on Facebook
          </a>
        </div>
        <div id="requirements">
          <h3>What new members do first</h3>
          <ol className={styles.tasks}>
            <li>Earn five technology certificates or badges.</li>
            <li>Build one project with what you learned.</li>
            <li>Set up a GitHub account.</li>
          </ol>
        </div>
      </section>

      <section className={`container ${styles.faq}`} id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions</h2>
        <div>
          {QUESTIONS.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.sponsor} id="sponsor" aria-labelledby="sponsor-title">
        <div className={`container ${styles.sponsorInner}`}>
          <h2 id="sponsor-title">Help a student team test its software</h2>
          <ul>
            <li>Lend equipment for a project.</li>
            <li>Provide a room for a workshop.</li>
            <li>Teach students how to test their software.</li>
          </ul>
          <Link className="button" to="/contact/?about=partnerships">Talk to us about sponsorship</Link>
        </div>
      </section>
    </>
  );
}
