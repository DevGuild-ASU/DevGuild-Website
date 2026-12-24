// @ts-check
// Used only at build time, by scripts/prerender.js.

import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export { FACEBOOK_URL, GUILD_NAME } from './data/guild.js';
export { MEMBERS } from './data/members.js';
export { NOT_FOUND, PAGES } from './data/pages.js';

/** @param {string} path */
export function render(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return renderToString(
    <StrictMode>
      <StaticRouter basename={import.meta.env.BASE_URL} location={base + path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
