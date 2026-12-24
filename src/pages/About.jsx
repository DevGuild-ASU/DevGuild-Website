// @ts-check

import { Link } from 'react-router-dom';
import { EXECUTIVE_STAFF, SENIOR_MEMBERS, photo, video } from '../data/guild.js';
import { MEMBERS } from '../data/members.js';
import styles from './About.module.css';

const CREDITS = [
  { title: 'Founder', standing: 'Founder' },
  { title: 'Co-founders', standing: 'Co-founder' },
  { title: 'Founding members', standing: 'Founding member' },
].map(({ title, standing }) => ({ title, people: MEMBERS.filter((member) => member.standing === standing) }));

export default function About() {
  return (
    <div className={`container ${styles.aboutSection}`}>
      <h1 className={styles.title}>Built with purpose. Designed to last.</h1>
      <p className={styles.intro}>
        The ASU Developers’ Guild is the student developer community of Aklan State University in Kalibo. We develop people,
        practices, and technology with a long-term commitment to responsible innovation, mentorship, and practical craftsmanship.
      </p>

      {/* ── GUILD VIDEO ──────────────────────────────────────── */}
      <figure className={styles.film}>
        <video
          src={video('guild-promo.mp4')}
          poster={video('guild-promo.webp')}
          aria-label="Video about the Guild, with narration and captions"
          preload="none"
          controls
          playsInline
        />
        <figcaption>Meet the Guild in four minutes. The video has sound and captions.</figcaption>
      </figure>

      {/* ── ASU RECOGNITION ──────────────────────────────────── */}
      <section className={styles.recognition} aria-labelledby="recognition-title">
        <div>
          <h2 id="recognition-title">Officially recognized by Aklan State University</h2>
          <p>
            The Guild completed the accreditation process and is an official student organization of ASU Kalibo for
            Academic Year 2026-2027. The Office of Student Affairs and Services issued this certificate on September
            30, 2026.
          </p>
        </div>
        <figure>
          <a href={photo('asu-certificate.webp')} target="_blank" rel="noopener">
            <img
              src={photo('asu-certificate.webp')}
              alt="Certificate of Recognition from the Aklan State University Office of Student Affairs and Services. Opens the full image in a new tab."
              width="1200"
              height="1697"
              loading="lazy"
            />
          </a>
          <figcaption>This is a scanned photo of the paper certificate, so it can look low in resolution.</figcaption>
        </figure>
      </section>

      {/* ── VISION & MISSION ─────────────────────────────────── */}
      <div className={styles.visionMissionGrid}>
        <article className={styles.card}>
          <span className={styles.cardBadge}>Vision</span>
          <h2>A forge for developers who build a better world.</h2>
          <p>
            The ASU Developers’ Guild aspires to be a forge of ethical, collaborative, and technically excellent developers who
            create lasting value through technology. We seek to build a durable legacy of knowledge and community
            that equips future generations to lead with skill, integrity, and imagination.
          </p>
          <p>
            Our vision reaches beyond code. It is grounded in lifelong learning, civic responsibility, and the
            stewardship of technology as a means of advancing human flourishing.
          </p>
        </article>

        <article className={styles.card}>
          <span className={styles.cardBadge}>Mission</span>
          <h2>Turning potential into meaningful contribution.</h2>
          <p>
            The ASU Developers’ Guild complements academic learning by cultivating a community where students and aspiring
            developers grow into capable, responsible, and professional practitioners through mentorship, hands-on
            projects, and a shared commitment to ethical practice.
          </p>
          <p>
            We transform theoretical knowledge into practical wisdom and ensure that every member, regardless of
            starting point, has a clear pathway to contribution, confidence, and continuous growth.
          </p>
        </article>
      </div>

      {/* ── STRATEGIC GOALS ──────────────────────────────────── */}
      <div className={styles.goalsHeading}>
        <h2>Our goals</h2>
      </div>

      <div className={styles.goalsGrid}>
        <article className={styles.goalCard}>
          <h3>Professional and technical excellence</h3>
          <ul>
            <li>
              Bridge academic theory and industry practice through modern tools, methodologies, and real-world project
              experience.
            </li>
            <li>
              Provide a structured progression from Apprentice to Senior Developer through demonstrable contribution
              and mentorship.
            </li>
            <li>
              Make continuous feedback and reflective practice part of how we build quality, maintainable, and
              user-centered software.
            </li>
          </ul>
        </article>

        <article className={styles.goalCard}>
          <h3>A collaborative and inclusive community</h3>
          <ul>
            <li>
              Create a safe and welcoming environment where people of every background and skill level can learn, teach,
              and collaborate.
            </li>
            <li>Make mentorship a core practice so knowledge and experience are actively shared.</li>
            <li>Seek diverse perspectives, encourage open dialogue, and celebrate collective and individual progress.</li>
          </ul>
        </article>

        <article className={styles.goalCard}>
          <h3>Technology for the common good</h3>
          <ul>
            <li>Ensure Guild projects contribute positively to society and meet high ethical standards.</li>
            <li>Refuse to create or endorse technology that is exploitative, discriminatory, or harmful.</li>
            <li>
              Use transparent decision-making and regular impact reviews to remain accountable to the communities we serve.
            </li>
          </ul>
        </article>

        <article className={styles.goalCard}>
          <h3>Long-term sustainability and legacy</h3>
          <ul>
            <li>
              Preserve the Guild’s knowledge, processes, and projects through a culture of documentation and continuity.
            </li>
            <li>
              Strengthen governance through the Council to guide growth, resolve conflict, and protect our core values.
            </li>
            <li>
              Invest in succession planning and institutional memory so each generation inherits a stronger foundation.
            </li>
          </ul>
        </article>
      </div>

      {/* ── FOUNDERS ─────────────────────────────────────────── */}
      <section className={styles.founders} aria-labelledby="founders-title">
        <h2 id="founders-title">The people who started the Guild</h2>
        <dl>
          {CREDITS.map(({ title, people }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>
                <ul>
                  {people.map(({ id, name }) => (
                    <li key={id}>
                      <Link to={`/members/${id}/`}>{name}</Link>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── EXECUTIVE STAFF & COUNCIL ───────────────────────── */}
      <section className={styles.people} aria-labelledby="staff-title">
        <h2 id="staff-title">Executive staff</h2>
        <ul className={styles.staff}>
          {EXECUTIVE_STAFF.map(({ name, role }) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.council} aria-labelledby="council-title">
        <div className={styles.councilGrid}>
          <div className={styles.councilHead}>
            <h2 id="council-title">The Council</h2>
            <p>Our senior members guide the Guild’s growth, resolve conflict and protect our core values.</p>
          </div>
          <ul role="list">
            {SENIOR_MEMBERS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA BOX ──────────────────────────────────────────── */}
      <div className={styles.ctaBox}>
        <h2>Ready to build with us?</h2>
        <p>Explore our projects, join upcoming build sessions, or connect with our community organizers.</p>
        <div className={styles.ctaActions}>
          <Link to="/explore/" className="button">
            See our projects
          </Link>
          <Link to="/contact/" className="button">
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}