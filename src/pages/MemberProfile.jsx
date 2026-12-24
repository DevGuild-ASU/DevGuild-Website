// @ts-check

import { Link, useParams } from 'react-router-dom';
import MemberCard from '../components/MemberCard.jsx';
import { GUILD_NAME, photo } from '../data/guild.js';
import { MEMBERS } from '../data/members.js';
import NotFound from './NotFound.jsx';
import styles from './Members.module.css';

const ABOUT_STANDING = {
  Founder: `This person started the ${GUILD_NAME} at Aklan State University in Kalibo.`,
  'Co-founder': `This person helped to start the ${GUILD_NAME} at Aklan State University in Kalibo.`,
  'Founding member': `This person is one of the first members of the ${GUILD_NAME} at Aklan State University in Kalibo.`,
  'New recruit': `This person is a new member of the ${GUILD_NAME} at Aklan State University in Kalibo.`,
};

/** The page that the QR code of a member ID can open. */
export default function MemberProfile() {
  const { id } = useParams();
  const member = MEMBERS.find((item) => item.id === id);
  if (!member) return <NotFound />;

  return (
    <div className={styles.profile}>
      <div className={`container ${styles.profileLayout}`}>
        <div className={styles.idCard}>
          <p className={styles.guild}>
            <img src={photo('logo-256.webp')} alt="" width="52" height="52" />
            <strong>
              {GUILD_NAME}
              <span>Learn. Build. Serve.</span>
            </strong>
          </p>
          <MemberCard member={member} large />
        </div>

        <div className={styles.details}>
          <section>
            <h2>{member.standing}</h2>
            <p>{ABOUT_STANDING[member.standing]}</p>
          </section>

          {member.website && (
            <section>
              <h2>Personal website</h2>
              <p>See more of this person’s work on their own site.</p>
              <a className={styles.site} href={member.website} target="_blank" rel="noopener noreferrer">
                {new URL(member.website).hostname}
              </a>
            </section>
          )}

          {member.projects.length > 0 && (
            <section>
              <h2>Projects</h2>
              <ul>
                {member.projects.map((project) => (
                  <li key={project.id}>
                    <Link to={`/explore/#${project.id}`}>{project.name}</Link>
                    <p>{project.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <Link className={styles.back} to="/members/">See all members</Link>
        </div>
      </div>
    </div>
  );
}
