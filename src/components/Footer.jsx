// @ts-check

import { Link } from 'react-router-dom';
import { FACEBOOK_URL, GUILD_NAME, photo } from '../data/guild.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.siteFooter}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.guild}>
          <img src={photo('logo-256.webp')} alt="" width="96" height="96" loading="lazy" />
          <div>
            <p className={styles.title}>{GUILD_NAME}</p>
            <p>Aklan State University, Kalibo Campus</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <Link to="/explore/">Projects</Link>
          <Link to="/album/">Album</Link>
          <Link to="/members/">Members</Link>
          <Link to="/about/">About</Link>
          <Link to="/contact/">Contact</Link>
          <Link to="/privacy/">Privacy</Link>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook</a>
        </nav>
      </div>
      <p className={styles.motto} aria-hidden="true">Learn. Build. Serve.</p>
    </footer>
  );
}
