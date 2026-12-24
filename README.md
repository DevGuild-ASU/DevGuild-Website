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
├── index.html                     # HTML template; the build fills in the head and body
├── vite.config.js                 # BASE_PATH sets the folder of the site (default: /)
├── scripts/prerender.js           # Writes ready-made HTML and sitemap.xml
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

A push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
The workflow sets `SITE_URL` (the full address) and `BASE_PATH` (the folder).
If the address of the site changes, change both.

### Search engines

The build writes the title, description, share tags and full text of each page into its HTML, and it writes `sitemap.xml`.
In Google Search Console, submit `https://devguild-asu.github.io/DevGuild-Website/sitemap.xml`.
Do not delete the `google*.html` file in `public/`, because it proves the ownership of the site.
End each page address with a slash, for example `/explore/`, because GitHub Pages redirects an address without it.

### Add a page

Add the route in `App.jsx`, and add the page to `src/data/pages.js`.
