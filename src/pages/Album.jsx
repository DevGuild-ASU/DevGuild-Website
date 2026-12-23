// @ts-check

import Slider from '../components/Slider.jsx';
import { video } from '../data/guild.js';
import styles from './Album.module.css';

export default function Album() {
  const libraryItems = [
    { src: `${import.meta.env.BASE_URL}photos/acquaintance-party.webp`, alt: 'Members sit in a circle outdoors at the acquaintance party', label: 'Acquaintance party, August 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-team.jpg`, alt: 'The Aquanons team in front of the AI Fest banner', label: 'Aquanons at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/featured-cover-2.jpg`, alt: 'Finalist poster of team Tabang', label: 'Tabang, KomsaiHack finalist' },
    { src: `${import.meta.env.BASE_URL}photos/featured-cover-3.jpg`, alt: 'Finalist poster of The Vibe Coders 67', label: 'The Vibe Coders 67, KomsaiHack finalist' },
    { src: `${import.meta.env.BASE_URL}photos/poultri-award.webp`, alt: 'The Poultri team holds its second place check on stage', label: 'Poultri, 2nd place at DOST RSTW' },
    { src: `${import.meta.env.BASE_URL}photos/home-cyberguild.webp`, alt: 'The CyberGuild team and its coaches hold their certificates', label: 'CyberGuild, Top 5 at HackForGov 5' }
  ];

  const aquanonsSlides = [
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-laptop.jpg`, alt: 'Aquanons team presenting the AqOne project on a laptop' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-collaboration.jpg`, alt: 'Aquanons team collaborating during AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/doreen-presentation.jpg`, alt: 'Aquanons team member presenting on stage' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-demo.jpg`, alt: 'Aquanons team demonstrating their project' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-pitch.jpg`, alt: 'Aquanons team pitching at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-selfie.jpg`, alt: 'Aquanons team selfie at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-team.jpg`, alt: 'Aquanons team at the AI Fest venue' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-portrait.jpg`, alt: 'Aquanons team portrait' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/project-poster.jpg`, alt: 'Aquanons project poster at AI Fest 2026' }
  ];

  const tabangSlides = [
    { src: `${import.meta.env.BASE_URL}photos/tabang/presentation.jpg`, alt: 'Tabang project presentation at Komsai HackReady 2026' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/team-discussion.jpg`, alt: 'Tabang team discussing their project' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/team-session.jpg`, alt: 'Tabang team attending a hackathon session' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/finalists.jpg`, alt: 'Tabang team finalists at Komsai HackReady 2026' }
  ];

  const handaSlides = [
    { src: `${import.meta.env.BASE_URL}photos/handa/vibe-coders.jpg`, alt: 'Handa360 event presentation with The Vibe Coders 67' },
    { src: `${import.meta.env.BASE_URL}photos/handa/question-and-answer.jpg`, alt: 'Handa360 question and answer session' },
    { src: `${import.meta.env.BASE_URL}photos/handa/handa-presentation.jpg`, alt: 'Handa360 disaster preparedness presentation' }
  ];

  return (
    <div>
      {/* ── ALBUM LIBRARY ─────────────────────────────────────── */}
      <section className={styles.librarySection} aria-labelledby="library-heading">
        <h1 id="library-heading" className={styles.libraryTitle}>
          Photo album
        </h1>

        <div className={styles.galleryGrid}>
          {libraryItems.map((item) => (
            <figure key={item.label} className={styles.galleryCard}>
              <img src={item.src} alt={item.alt} className={styles.galleryImage} />
              <figcaption className={styles.galleryLabel}>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── BOOTH VIDEO ───────────────────────────────────────── */}
      <section className={styles.projectAlbumSection} id="booth" aria-labelledby="booth-album-title">
        <div className={styles.albumHeading}>
          <h2 id="booth-album-title">Guild booth, Paindis-indis 2026</h2>
        </div>
        <video
          className={styles.video}
          src={video('guild-booth.mp4')}
          poster={video('guild-booth.webp')}
          aria-label="Guild booth at Paindis-indis 2026, without sound"
          preload="none"
          controls
          playsInline
        />
      </section>

      {/* ── Aquanons ALBUM ────────────────────────────────────── */}
      <section className={styles.projectAlbumSection} aria-labelledby="aquanons-album-title">
        <div className={styles.albumHeading}>
          <h2 id="aquanons-album-title">Aquanons</h2>
        </div>
        <Slider
          slides={aquanonsSlides}
          aspectRatio="1.46 / 1"
          ariaLabel="Aquanons project photo gallery"
        />
      </section>

      {/* ── Tabang ALBUM ──────────────────────────────────────── */}
      <section className={styles.projectAlbumSection} aria-labelledby="tabang-album-title">
        <div className={styles.albumHeading}>
          <h2 id="tabang-album-title">Tabang</h2>
        </div>
        <Slider
          slides={tabangSlides}
          aspectRatio="1.46 / 1"
          ariaLabel="Tabang project photo gallery"
        />
      </section>

      {/* ── Handa360 ALBUM ───────────────────────────────────── */}
      <section
        className={styles.projectAlbumSection}
        id="handa-album"
        aria-labelledby="handa-album-title"
      >
        <div className={styles.albumHeading}>
          <h2 id="handa-album-title">Handa360</h2>
        </div>
        <Slider
          slides={handaSlides}
          aspectRatio="1.46 / 1"
          ariaLabel="Handa360 project photo gallery"
        />
      </section>
    </div>
  );
}