// @ts-check

import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { GUILD_NAME } from '../data/guild.js';
import Chatbot from './Chatbot.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';

/** @type {Record<string, string>} */
const TITLES = {
  '/': 'Learn, build, serve',
  '/explore': 'Projects',
  '/album': 'Album',
  '/about': 'About',
  '/contact': 'Contact',
  '/privacy': 'Privacy',
};

export default function Layout() {
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const main = useRef(/** @type {HTMLElement | null} */ (null));
  const firstPage = useRef(pathname);
  const closeChatbot = useCallback(() => setChatbotOpen(false), []);

  useEffect(() => {
    document.title = `${TITLES[pathname] ?? 'Page not found'} | ${GUILD_NAME}`;
    // Tell a screen reader about the new page, but not on the first load.
    if (firstPage.current !== pathname) main.current?.focus({ preventScroll: true });
    firstPage.current = '';
  }, [pathname]);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <Header chatbotOpen={chatbotOpen} onToggleChatbot={() => setChatbotOpen((open) => !open)} />

      <main id="main-content" ref={main} tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />

      <Chatbot isOpen={chatbotOpen} onClose={closeChatbot} />
    </>
  );
}
