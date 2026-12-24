// @ts-check

import { useState } from 'react';
import { Link } from 'react-router-dom';
import MemberCard from '../components/MemberCard.jsx';
import { GROUPS, MEMBERS } from '../data/members.js';
import styles from './Members.module.css';

const FILTERS = ['Everyone', ...GROUPS.filter((group) => MEMBERS.some((member) => member.group === group))];

/** Makes "José" and "jose" the same. @param {string} text */
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export default function Members() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState(FILTERS[0]);

  const words = plain(search).split(/\s+/).filter(Boolean);
  const found = MEMBERS.filter((member) => {
    const text = plain([member.name, member.role, member.standing, ...member.projects.map((project) => project.name)].join(' '));
    return (filter === FILTERS[0] || member.group === filter) && words.every((word) => text.includes(word));
  });

  return (
    <div className={`container ${styles.page}`}>
      <h1>Members</h1>
      <p className={styles.intro}>Find the people who learn, build and serve in the Guild.</p>

      <search className={styles.tools}>
        <div className={styles.search}>
          <label htmlFor="member-search">Search by name, role or project</label>
          <input
            id="member-search"
            type="search"
            autoComplete="off"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <fieldset>
          <legend>Show</legend>
          {FILTERS.map((item) => (
            <label key={item}>
              <input type="radio" name="group" value={item} checked={filter === item} onChange={() => setFilter(item)} />
              <span>{item}</span>
            </label>
          ))}
        </fieldset>
        <p role="status">{found.length === 1 ? '1 person' : `${found.length} people`}</p>
      </search>

      {GROUPS.map((group) => {
        const people = found.filter((member) => member.group === group);
        return people.length > 0 && (
          <section key={group} className={styles.group} aria-label={group}>
            <h2>{group}</h2>
            <ul>
              {people.map((member) => (
                <li key={member.id}>
                  <Link to={`/members/${member.id}/`}>
                    <MemberCard member={member} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {found.length === 0 && (
        <div className={styles.empty}>
          <p>No public profile matches your search.</p>
          <button type="button" className="button" onClick={() => { setSearch(''); setFilter(FILTERS[0]); }}>
            Show everyone
          </button>
        </div>
      )}

      <p className={styles.note}>
        A member can ask us to change or remove a profile at any time.{' '}
        <Link className="textLink" to="/contact/">Contact us</Link>
      </p>
    </div>
  );
}
