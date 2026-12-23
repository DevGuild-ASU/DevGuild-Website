// @ts-check

import Slider from '../components/Slider.jsx';
import styles from './Album.module.css';

export default function Album() {
  const libraryItems = [
    { src: `${import.meta.env.BASE_URL}photos/acquaintance-party.webp`, alt: 'Members sit in a circle outdoors at the acquaintance party', label: 'Acquaintance party, August 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-team.jpg`, alt: 'The AQUANONS team in front of the AI Fest banner', label: 'AQUANONS at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/featured-cover-2.jpg`, alt: 'Finalist poster of team TABANG', label: 'TABANG, KomsaiHack finalist' },
    { src: `${import.meta.env.BASE_URL}photos/featured-cover-3.jpg`, alt: 'Finalist poster of The Vibe Coders 67', label: 'The Vibe Coders 67, KomsaiHack finalist' }
  ];

  const aquanonsSlides = [
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-laptop.jpg`, alt: 'AQUANONS team presenting the AqOne project on a laptop' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-collaboration.jpg`, alt: 'AQUANONS team collaborating during AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/doreen-presentation.jpg`, alt: 'AQUANONS team member presenting on stage' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-demo.jpg`, alt: 'AQUANONS team demonstrating their project' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-pitch.jpg`, alt: 'AQUANONS team pitching at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-selfie.jpg`, alt: 'AQUANONS team selfie at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-team.jpg`, alt: 'AQUANONS team at the AI Fest venue' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-portrait.jpg`, alt: 'AQUANONS team portrait' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/project-poster.jpg`, alt: 'AQUANONS project poster at AI Fest 2026' }
  ];

  const tabangSlides = [
    { src: `${import.meta.env.BASE_URL}photos/tabang/presentation.jpg`, alt: 'TABANG project presentation at Komsai HackReady 2026' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/team-discussion.jpg`, alt: 'TABANG team discussing their project' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/team-session.jpg`, alt: 'TABANG team attending a hackathon session' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/finalists.jpg`, alt: 'TABANG team finalists at Komsai HackReady 2026' }
  ];

  const handaSlides = [
    { src: `${import.meta.env.BASE_URL}photos/handa/vibe-coders.jpg`, alt: 'Handa 360 event presentation with The Vibe Coders 67' },
    { src: `${import.meta.env.BASE_URL}photos/handa/question-and-answer.jpg`, alt: 'Handa 360 question and answer session' },
    { src: `${import.meta.env.BASE_URL}photos/handa/handa-presentation.jpg`, alt: 'Handa 360 disaster preparedness presentation' }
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

      {/* ── AQUANONS ALBUM ────────────────────────────────────── */}
      <section className={styles.projectAlbumSection} aria-labelledby="aquanons-album-title">
        <div className={styles.albumHeading}>
          <h2 id="aquanons-album-title">AQUANONS</h2>
        </div>
        <Slider
          slides={aquanonsSlides}
          aspectRatio="1.46 / 1"
          ariaLabel="AQUANONS project photo gallery"
        />
      </section>

      {/* ── TABANG ALBUM ──────────────────────────────────────── */}
      <section className={styles.projectAlbumSection} aria-labelledby="tabang-album-title">
        <div className={styles.albumHeading}>
          <h2 id="tabang-album-title">TABANG</h2>
        </div>
        <Slider
          slides={tabangSlides}
          aspectRatio="1.46 / 1"
          ariaLabel="TABANG project photo gallery"
        />
      </section>

      {/* ── HANDA 360 ALBUM ───────────────────────────────────── */}
      <section
        className={styles.projectAlbumSection}
        id="handa-album"
        aria-labelledby="handa-album-title"
      >
        <div className={styles.albumHeading}>
          <h2 id="handa-album-title">HANDA 360</h2>
        </div>
        <Slider
          slides={handaSlides}
          aspectRatio="1.46 / 1"
          ariaLabel="HANDA 360 project photo gallery"
        />
      </section>
    </div>
  );
}