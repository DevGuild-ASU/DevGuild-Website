# DevGuild DG — Official Website

Official website for **DevGuild DG**, a student developer community at Aklan State University (ASU). Built with React 19, Vite, React Router v7, and CSS Modules.

> **Live Deployment:** [https://devguild-asu.github.io/DevGuild-Website/](https://devguild-asu.github.io/DevGuild-Website/)

---

## ⚡ Quick Start

```bash
# Install dependencies
npm ci

# Start local development server
npm run dev

# Run oxlint linter
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 🚀 Architecture & Structure

```
DevGuild-Website/
├── render.yaml                    # Settings for Render (static site)
├── index.html                     # HTML template; the build fills in the head and body
├── vite.config.js                 # BASE_PATH sets the folder of the site (default: /)
├── scripts/prerender.js           # Writes ready-made HTML, sitemap.xml and robots.txt
├── public/                        # Photos, icons and share.jpg (link preview picture)
└── src/
    ├── main.jsx                   # Entry point in the browser
    ├── entry-server.jsx           # Entry point for the ready-made HTML (build only)
    ├── App.jsx                    # Routes
    ├── data/
    │   ├── guild.js               # Officers, teams, projects and results
    │   └── pages.js               # Title and description of each page
    ├── components/                # Layout, header, footer, hero, ID card maker, slider, chat
    ├── swarm/                     # 3D triangle scene of the home page (WebGL2)
    ├── styles/                    # Design tokens and reset
    └── pages/                     # Home, Explore, Album, About, Contact, Privacy, NotFound
```

---

## 🎨 Design System

- **Look:** The Guild member ID. Near-white, charcoal, lime and amber, with clipped corners.
- **Typography:** Saira (headings) and Barlow (text).
- **CSS Strategy:** CSS Modules for each component, and tokens in `variables.css`.

---

## 🚢 Deployment

### Render

Create a **Static Site** on Render with these settings:

| Setting | Value |
|---|---|
| Name | `asu-devguild` (gives `asu-devguild.onrender.com`) |
| Build command | `npm ci && npm run build` |
| Publish directory | `dist` |

Do not add a rewrite rule from `/*` to `/index.html`.
Each page has its own HTML file, and an unknown address must give a 404.

Render gives the address of the site to the build.
For a custom domain, set the environment variable `SITE_URL`.
For Google Search Console, set `GOOGLE_SITE_VERIFICATION` to the code from the HTML tag.

### GitHub Pages

A push to `main` still deploys to GitHub Pages through `.github/workflows/deploy.yml`.
After the move to Render, set the repository variable `MOVED_TO` to the new address and run the workflow again.
The old site then only forwards visitors and search engines to the new one.

### Add a page

Add the route in `App.jsx`, and add the page to `src/data/pages.js`.
