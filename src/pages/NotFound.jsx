// @ts-check

import { Link } from 'react-router-dom';
import styles from './Explore.module.css';

export default function NotFound() {
  return (
    <section className={`container ${styles.page}`}>
      <h1>This page does not exist</h1>
      <p className={styles.intro}>The link is old, or the address has a typing error.</p>
      <Link className="button" to="/">Go to the home page</Link>
    </section>
  );
}
