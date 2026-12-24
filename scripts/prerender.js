// @ts-check
// Runs after `vite build`. It writes one ready-made HTML file for each page, so
// that search engines and link previews can read the site without JavaScript.
// It also writes robots.txt and sitemap.xml.
//
// Settings (environment variables):
//   SITE_URL   Full address of the site. Render gives RENDER_EXTERNAL_URL, so
//              set SITE_URL only for a custom domain or another host.
//   MOVED_TO   Address of the new site. Each page then only forwards to it.
//   GOOGLE_SITE_VERIFICATION   Code from Google Search Console.

import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { FACEBOOK_URL, GUILD_NAME, NOT_FOUND, PAGES, render } from '../.prerender/entry-server.js';

const DIST = new URL('../dist/', import.meta.url);
const env = process.env;
const trim = (/** @type {string | undefined} */ url) => (url ?? '').trim().replace(/\/+$/, '');
const siteUrl = trim(env.SITE_URL) || trim(env.RENDER_EXTERNAL_URL) || 'http://localhost:4173';
const movedTo = trim(env.MOVED_TO);
// Keep test copies of the site out of search results.
const hidden = env.IS_PULL_REQUEST === 'true' || siteUrl.startsWith('http://localhost');

const escape = (/** @type {string} */ text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const write = async (/** @type {string} */ file, /** @type {string} */ text) => {
  const url = new URL(file, DIST);
  await mkdir(new URL('.', url), { recursive: true });
  await writeFile(url, text);
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: GUILD_NAME,
      alternateName: ['DevGuild', 'ASU DevGuild', 'Aklan State University Developers’ Guild'],
      url: `${siteUrl}/`,
      logo: `${siteUrl}/photos/logo-256.webp`,
      sameAs: [FACEBOOK_URL],
      parentOrganization: { '@type': 'CollegeOrUniversity', name: 'Aklan State University' },
      address: { '@type': 'PostalAddress', addressLocality: 'Kalibo', addressRegion: 'Aklan', addressCountry: 'PH' },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: GUILD_NAME,
      url: `${siteUrl}/`,
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  ],
};

/** @param {{ path?: string, title: string, description: string, noindex?: boolean }} page @param {string[]} fonts */
function headFor(page, fonts) {
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    ...fonts.map((href) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin />`),
  ];
  if (!page.path || page.noindex || hidden) tags.push('<meta name="robots" content="noindex" />');
  if (env.GOOGLE_SITE_VERIFICATION) {
    tags.push(`<meta name="google-site-verification" content="${escape(env.GOOGLE_SITE_VERIFICATION)}" />`);
  }
  if (page.path) {
    const address = siteUrl + page.path;
    tags.push(
      `<link rel="canonical" href="${address}" />`,
      '<meta property="og:type" content="website" />',
      `<meta property="og:site_name" content="${escape(GUILD_NAME)}" />`,
      `<meta property="og:title" content="${escape(page.title)}" />`,
      `<meta property="og:description" content="${escape(page.description)}" />`,
      `<meta property="og:url" content="${address}" />`,
      `<meta property="og:image" content="${siteUrl}/share.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Learn. Build. Serve. The ASU Developers’ Guild bull in green and lime." />',
      '<meta name="twitter:card" content="summary_large_image" />',
    );
  }
  if (page.path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}

/** @param {string} path */
const forward = (path) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${escape(GUILD_NAME)}</title>
    <link rel="canonical" href="${movedTo}${path}" />
    <meta http-equiv="refresh" content="0; url=${movedTo}${path}" />
  </head>
  <body><p>The site moved to <a href="${movedTo}${path}">${movedTo}</a>.</p></body>
</html>
`;

const files = [
  ...PAGES.map((page) => ({ page, file: page.path === '/' ? 'index.html' : `${page.path.slice(1)}/index.html` })),
  { page: NOT_FOUND, file: '404.html' },
];

if (movedTo) {
  for (const { page, file } of files) await write(file, forward('path' in page ? page.path : '/'));
} else {
  const template = await readFile(new URL('index.html', DIST), 'utf8');
  const base = /src="(.*?)assets\//.exec(template)?.[1] ?? '/';
  const fonts = (await readdir(new URL('assets/', DIST)))
    .filter((name) => /^(saira-latin-wdth-normal|barlow-latin-400-normal)-.*\.woff2$/.test(name))
    .map((name) => `${base}assets/${name}`);

  for (const { page, file } of files) {
    const body = render('path' in page ? page.path : '/404');
    const html = template
      .replace('<!--head-->', () => headFor(page, fonts))
      .replace('<!--body-->', () => body);
    await write(file, html);
  }

  const urls = PAGES.filter((page) => !page.noindex).map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`).join('\n');
  await write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
}

await rm(new URL('../.prerender/', import.meta.url), { recursive: true });
console.log(movedTo ? `Pages forward to ${movedTo}` : `Wrote ${files.length} pages for ${siteUrl}${hidden ? ' (noindex)' : ''}`);
