// @ts-check

import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { GUILD_NAME, photo } from '../data/guild.js';
import styles from './Header.module.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore/', label: 'Projects' },
  { to: '/album/', label: 'Album' },
  { to: '/members/', label: 'Members' },
  { to: '/about/', label: 'About' },
  { to: '/contact/', label: 'Contact' },
];

/** @param {{ chatbotOpen: boolean, onToggleChatbot: () => void }} props */
export default function Header({ chatbotOpen, onToggleChatbot }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const close = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (/** @type {KeyboardEvent} */ e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  return (
    <header className={styles.siteHeader}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.logo} onClick={close}>
          <img src={photo('logo-256.webp')} alt="" width="48" height="48" />
          <span>{GUILD_NAME}</span>
        </NavLink>

        {/* The menu button comes before the links, so that Tab goes from it to them */}
        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <nav id="site-nav" className={`${styles.siteNav} ${isMenuOpen ? styles.siteNavOpen : ''}`} aria-label="Main">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={close}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            id="chat-toggle"
            className={styles.ask}
            onClick={() => {
              close();
              onToggleChatbot();
            }}
            aria-expanded={chatbotOpen}
          >
            Ask a question
          </button>
        </nav>
      </div>
    </header>
  );
}
