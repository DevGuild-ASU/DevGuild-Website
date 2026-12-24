// @ts-check

import { photo } from '../data/guild.js';
import styles from './MemberCard.module.css';

/**
 * The portrait field, nameplate and role band of the member ID.
 * @param {{ member: import('../data/members.js').ListedMember, large?: boolean }} props
 */
export default function MemberCard({ member, large = false }) {
  const Name = large ? 'h1' : 'h3';
  return (
    <div className={`${styles.card} ${large ? styles.large : ''}`} data-group={member.group}>
      <div className={styles.portrait}>
        {member.photo ? (
          <img src={photo(`members/${member.photo}`)} alt="" width="864" height="640" loading={large ? 'eager' : 'lazy'} />
        ) : (
          <span aria-hidden="true">{member.initials}</span>
        )}
      </div>
      <div className={styles.plate}>
        <Name>{member.name}</Name>
      </div>
      <div className={styles.band}>
        <p>{member.role}</p>
        {member.standing !== member.role && <p className={styles.standing}>{member.standing}</p>}
        {!large && member.projects.length > 0 && (
          <p className={styles.projects}>{member.projects.map((project) => project.name).join(', ')}</p>
        )}
      </div>
    </div>
  );
}
