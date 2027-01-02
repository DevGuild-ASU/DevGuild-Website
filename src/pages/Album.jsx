// @ts-check

import Slider from '../components/Slider.jsx';
import { photo, video } from '../data/guild.js';
import styles from './Album.module.css';

export default function Album() {
  // Oldest first
  const libraryItems = [
    { src: 'featured-cover-3.webp', alt: 'Finalist poster of The Vibe Coders 67', label: 'Handa360, Top 4 at KomsaiHack, March' },
    { src: 'featured-cover-2.webp', alt: 'Finalist poster of team Tabang', label: 'Tabang, Top 6 at KomsaiHack, March' },
    { src: 'events/gasup.webp', alt: 'The five members of GasUp365 answer questions on stage', label: 'GasUp365 at Ready, Spark, Charge, May' },
    { src: 'first-meeting.webp', alt: 'Members sit in a circle outdoors at the first meeting of the Guild', label: 'Our first meeting, before accreditation, August' },
    { src: 'aquanons/ai-fest-team.webp', alt: 'The Aquanons team in front of the AI Fest banner', label: 'Aquanons, 2nd place at AI Fest, August' },
    { src: 'events/aspire.webp', alt: 'The Aquanons team holds its certificate at the ASPIRE Demo Day', label: 'AqOne, most innovative at DTI ASPIRE, September' },
    { src: 'events/csfest.webp', alt: 'The Poultri team holds its certificates at CS-Fest', label: 'Poultri, 3rd place at CS-Fest 2.0, September' },
    { src: 'home-technest.webp', alt: 'Guild teams, faculty and DOST guests in front of the TechNest sign', label: 'Guild teams with DOST at TechNest Aklan, October' },
    { src: 'events/rstw-aqone.webp', alt: 'The Aquanons team and the judges on the stage of the RSTW competition', label: 'AqOne, champion at DOST RSTW, October' },
    { src: 'poultri-award.webp', alt: 'The Poultri team holds its second place check on stage', label: 'Poultri, 2nd place at DOST RSTW, October' },
    { src: 'events/enactus.webp', alt: 'Members and their coach in front of the Enactus Philippines stage', label: 'AqOne at the Enactus Nationals, Manila, October' },
    { src: 'events/psc.webp', alt: 'The AqOne and AniHub teams hold their plaques and medals', label: 'AqOne and AniHub at Philippine Startup Challenge XI, October' },
    { src: 'home-cyberguild.webp', alt: 'The CyberGuild team and its coaches hold their certificates', label: 'CyberGuild, Top 5 at HackForGov 5, October' },
    { src: 'events/techtalk.webp', alt: 'The Poultri team shows its certificates for best pitch deck and best pitcher', label: 'Poultri, two awards at TechTalk, October' },
    { src: 'events/slingshot-pitch.webp', alt: 'A member pitches AqOne on the stage of DTI Online Slingshot', label: 'AqOne pitch at DTI Online Slingshot Region 6, October' },
    { src: 'events/slingshot-group.webp', alt: 'Members, their coach and other startup founders in front of the Online Slingshot banner', label: 'Aklan startups at DTI Online Slingshot Region 6, October' },
  ];

  const trainingPhotos = [
    { src: 'events/ip-training-1.webp', alt: 'Four members stand at a desk. One member points to the screen on the wall.' },
    { src: 'events/ip-training-2.webp', alt: 'A member explains a project next to the screen, with the team around a laptop.' },
    { src: 'events/ip-training-3.webp', alt: 'A member works on a laptop while two members look at the screen on the wall.' },
  ];

  const gasupSlides = [
    { src: photo('events/gasup-stage.webp'), alt: 'The GasUp365 team in front of the Ready, Spark, Charge screen' },
    { src: photo('events/gasup-work.webp'), alt: 'The GasUp365 team at its table with laptops during the hackathon' },
    { src: photo('events/gasup-poster.webp'), alt: 'Poster of GasUp365 at the Ready, Spark, Charge Hackathon 2026' },
  ];

  const aquanonsSlides = [
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-laptop.webp`, alt: 'Aquanons team presenting the AqOne project on a laptop' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-collaboration.webp`, alt: 'Aquanons team collaborating during AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/doreen-presentation.webp`, alt: 'Aquanons team member presenting on stage' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-demo.webp`, alt: 'Aquanons team demonstrating their project' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-pitch.webp`, alt: 'Aquanons team pitching at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-selfie.webp`, alt: 'Aquanons team selfie at AI Fest 2026' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/ai-fest-team.webp`, alt: 'Aquanons team at the AI Fest venue' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/team-portrait.webp`, alt: 'Aquanons team portrait' },
    { src: `${import.meta.env.BASE_URL}photos/aquanons/project-poster.webp`, alt: 'Aquanons project poster at AI Fest 2026' },
    { src: photo('events/aspire-pod.webp'), alt: 'A member shows the AqOne boat device at the ASPIRE Demo Day' },
    { src: photo('events/aspire-whiteboard.webp'), alt: 'A member explains AqOne on a whiteboard at the ASPIRE Demo Day' },
    { src: photo('events/slingshot-close.webp'), alt: 'A member speaks about fishers during the AqOne pitch at DTI Online Slingshot' },
    { src: photo('events/slingshot-mentor.webp'), alt: 'Members and their coach talk with other participants at DTI Online Slingshot' },
    { src: photo('events/slingshot-stage.webp'), alt: 'Startups and mentors on the MentorMatch 2026 stage at DTI Online Slingshot' }
  ];

  const tabangSlides = [
    { src: `${import.meta.env.BASE_URL}photos/tabang/presentation.webp`, alt: 'Tabang project presentation at Komsai HackReady 2026' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/team-discussion.webp`, alt: 'Tabang team discussing their project' },
    { src: `${import.meta.env.BASE_URL}photos/tabang/team-session.webp`, alt: 'Tabang team attending a hackathon session' },
    { src: photo('featured-cover-2.webp'), alt: 'Tabang team finalists at Komsai HackReady 2026' }
  ];

  const handaSlides = [
    { src: `${import.meta.env.BASE_URL}photos/handa/vibe-coders.webp`, alt: 'Handa360 event presentation with The Vibe Coders 67' },
    { src: `${import.meta.env.BASE_URL}photos/handa/question-and-answer.webp`, alt: 'Handa360 question and answer session' },
    { src: `${import.meta.env.BASE_URL}photos/handa/handa-presentation.webp`, alt: 'Handa360 disaster preparedness presentation' }
  ];

  return (
    <div>
      {/* ── ALBUM LIBRARY ─────────────────────────────────────── */}
      <section className={styles.librarySection} aria-labelledby="library-heading">
        <h1 id="library-heading" className={styles.libraryTitle}>
          Photo album 2026
        </h1>

        <div className={styles.galleryGrid}>
          {libraryItems.map((item, index) => (
            <figure key={item.label} className={styles.galleryCard}>
              <img src={photo(item.src)} alt={item.alt} className={styles.galleryImage} loading={index < 4 ? 'eager' : 'lazy'} />
              <figcaption className={styles.galleryLabel}>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── PATENT TRAINING ───────────────────────────────────── */}
      <section className={styles.projectAlbumSection} id="patent-training" aria-labelledby="patent-training-title">
        <div className={styles.albumHeading}>
          <h2 id="patent-training-title">Patent training at TechNest</h2>
        </div>
        <img
          className={styles.wide}
          src={photo('events/ip-training.webp')}
          alt="Guild members and the training team stand in front of a screen with the title Prior Art Search and Patent Drafting."
          width="1600"
          height="636"
          loading="lazy"
        />
        <p className={styles.story}>
          On November 12 and 13, 2026, our members learned how to protect the software that they build. The training
          covered intellectual property, prior art search and patent drafting for computer inventions. The ASU
          Intellectual Property Management Office held it at TechNest in Kalibo. Our teams
          also presented their projects.
        </p>
        <ul className={styles.trio}>
          {trainingPhotos.map(({ src, alt }) => (
            <li key={src}>
              <img className={styles.wide} src={photo(src)} alt={alt} width="1200" height="900" loading="lazy" />
            </li>
          ))}
        </ul>
        <p className={styles.credit}>
          Group photo: ASU Intellectual Property Management Office. We blurred the screens to protect the work of the teams.
        </p>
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

      {/* ── GasUp365 ALBUM ────────────────────────────────────── */}
      <section className={styles.projectAlbumSection} aria-labelledby="gasup-album-title">
        <div className={styles.albumHeading}>
          <h2 id="gasup-album-title">GasUp365</h2>
        </div>
        <Slider slides={gasupSlides} aspectRatio="1.46 / 1" ariaLabel="GasUp365 photo gallery" />
        <p className={styles.credit}>Photos: Society of Multimedia Artists.</p>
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
