// @ts-check

import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { pageFor } from '../data/pages.js';
import Chatbot from './Chatbot.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';

export default function Layout() {
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const main = useRef(/** @type {HTMLElement | null} */ (null));
  const firstPage = useRef(pathname);
  const shownPage = useRef('');
  const closeChatbot = useCallback(() => setChatbotOpen(false), []);

  useEffect(() => {
    document.title = pageFor(pathname).title;
    // Tell a screen reader about the new page, but not on the first load.
    if (firstPage.current !== pathname) main.current?.focus({ preventScroll: true });
    firstPage.current = '';
  }, [pathname]);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    // A new page starts at its place. A smooth scroll is only for the same page.
    if (target) target.scrollIntoView({ behavior: shownPage.current === pathname ? 'auto' : 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    shownPage.current = pathname;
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
