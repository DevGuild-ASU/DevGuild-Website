# Performance audit

Date: 2027-01-01, revised the same day after an outside review. Scan only: no source file changed.

Goal: moving between pages should take milliseconds.

## Summary

- The site is already a single-page app. The code of every page arrives on the first visit, so a page change needs no new HTML or JavaScript.
- Most page changes already render in **1–11 ms**.
- **Going back to Home is the exception.** It blocks the browser for about **220–320 ms** each time.
- The largest cost found is the **photo effect**. Once the photos have loaded, each return sends 7 of them to the graphics card again (about 200–260 ms, measured in a separate run).
- **Images are the other cost.** The Album page downloads about **3.1 MB**. (Later correction: a fresh arrival downloads 1.12 MB; scrolling through the whole page downloaded 4.72 MB. See "Results".)
- Fixing these two things matters far more than changing the framework or shrinking the bundle.

## How it was measured

- Live site, desktop Chrome, one machine, one connection. The window was visible.
- Production build of a clean copy of `HEAD`, outside the project folder, with `npm ci`.
- Image and code-splitting savings come from trial runs on copies. The visual quality of the re-encoded images was not reviewed.
- **Not measured:** real phones, slow mobile networks, Lighthouse scores. Expect a mid-range phone to be several times slower in JavaScript work (assumption).
- The time for images to appear after a page change is **not reported**, because the browser cache state was not controlled.

## Measurements

### First visit to Home

| Metric | Value |
|---|---|
| Server response (TTFB) | about 400 ms |
| First contentful paint | 1.5 s |
| Load event | 2.1 s |
| Long tasks (browser blocked) | 221 + 173 + 288 ms |

| File | Transfer size |
|---|---|
| JavaScript (one file) | 113 KiB gzip (the build tool shows this as 116 kB) |
| CSS (one file) | 11 KB gzip |
| Saira font, normal | 97 KB |
| Saira font, italic | 114 KB |
| Barlow 400 and 600 | 44 KB |

### Page changes (click a header link)

| To | Render time | Long tasks |
|---|---|---|
| Contact, Members, About, Projects, Album | 1–11 ms | none, or one of 70–90 ms |
| Home | 1–335 ms until the click handler yields | 220–320 ms in total |

## Findings, by impact

### 1. Home rebuilds all its graphics on every visit (high)

Leaving Home throws the graphics away. Returning builds them again.

**Photo effect (`HalftonePhoto`), the largest cost.** Home has 7 of them. In three returns, made after all photos had loaded once, each return did this for all 7, also for photos far below the screen:

| Work per return | Time |
|---|---|
| Send the 7 photos to the graphics card (`texImage2D`) | 195–257 ms |
| Create 7 WebGL contexts | 32–64 ms |
| Check the 7 shader programs | 6–8 ms |

The cause is `src/components/HalftonePhoto.jsx:130-137`: a photo that is already loaded starts the effect at once, without waiting to be near the screen. These times come from timing wrappers in the browser and can include waiting for the graphics card.

**Other work**, from a separate frame trace of one return (before the page was scrolled, so the numbers do not add up with the table above):

| Work | Time | Where |
|---|---|---|
| Triangle mosaic for the hero (`buildShapes`) | 85 ms | `src/swarm/shapes.js:164` |
| React mounting Home, including its effects | 104 ms | not split further |
| Halftone animation frames | 26 + 15 ms | `src/components/HalftonePhoto.jsx:112` |
| Bull mask cut-out for the ID card | 9 ms | `src/components/IdCardMaker.jsx:22` |

The ID card also draws its large canvas twice on mount: at once, and again when the images and fonts arrive (`IdCardMaker.jsx:64`). The time of that drawing was not measured alone.

**The WebGL contexts are never released.** In Chrome, three returns to Home made 32 contexts and the browser destroyed 16. Three more rounds through Projects made 51 and destroyed 35. So the browser limit is reached in normal use. A blank photo on the visible page was not observed. Phone browsers may allow fewer contexts (not tested).

Proposed, in this order:

1. In `HalftonePhoto`, create the WebGL effect only when the photo is near the screen.
2. On leave, delete the program, buffer and texture, and call `WEBGL_lose_context`. Do the same in `renderer.js`. A released context cannot be used again on the same canvas, so test this with React `StrictMode`.
3. Cache the `buildShapes` promise in a `Map` with `count` as the key, and remove it if it fails. The shapes use a fixed seed, so they are the same each time.
4. In `IdCardMaker`, load the art and draw the card only when the card is near the screen.
5. Start the hero graphics after the first paint of the page.

React's `<Activity>` does not solve this: it stops the effects of a hidden page, so the graphics would still be rebuilt.

### 2. The Album page is heavy (high)

- All slides of all four sliders download, also the hidden ones. The slides are stacked on top of each other (`src/components/Slider.module.css:17`), so `loading="lazy"` treats them all as on screen.
- The first slide of each slider is `loading="eager"` (`Slider.jsx:112`), although every slider is far below the first view.
- Photos are JPG at up to 2048 px. The largest are `ai-fest-selfie.jpg` (391 KB), `team-portrait.jpg` (344 KB) and `project-poster.jpg` (246 KB).
- `featured-cover-2.jpg` and `tabang/finalists.jpg` are the same file, and the Album uses both, so visitors download that poster twice.

At 10 Mbps, 3.1 MB takes about 2.5 s to finish (calculated, not measured).

Proposed:

1. Give an image a `src` only for the current slide and the one on each side, counting around the end (the first slide is next to the last). Keep the `src` of slides already seen, so the cross-fade never shows an empty image.
2. Make all slider images `loading="lazy"`.
3. Use one copy of the duplicate poster.
4. Convert the photos to WebP. Trial results at quality 78, used files only:

| Set | Now | 1200 px wide | 800 px wide |
|---|---|---|---|
| 17 Album JPGs | 3.0 MB | 1.4 MB | 0.8 MB |

| Set | Now | 800 px wide | 640 px wide |
|---|---|---|---|
| Event and Home WebP photos | 2.3 MB | 1.1 MB | 0.8 MB |

Smaller Home photos also make the photo effect in finding 1 cheaper (expected, not measured). `home-technest.webp` is 2000 px wide.

### 3. Nothing is prepared before the click (medium)

Images of the next page start to download only after the click.

Proposed: measure again after findings 1 and 2. If pages still look empty at first, fetch the first images of a page when the visitor hovers, focuses or touches its header link. Skip this when the visitor asks to save data (`LoopVideo.jsx` already has that check). If `srcset` is added, the fetch must choose the same file as the `<img>` (use `imagesrcset` and `imagesizes`), or the visitor downloads both.

### 4. Repeat visits check the server again after 10 minutes (medium)

GitHub Pages sends `Cache-Control: max-age=600` for every file, also for files with a hash in the name. You cannot change these headers on Pages.

Preferred: **a host or CDN that sets cache headers**. It needs no code. But plan the address first:

- The printed member QR codes point to `devguild-asu.github.io/DevGuild-Website/m/…` (`scripts/qr.js`). A plain move to another host would break them unless the old address keeps redirecting.
- A custom domain behind a CDN such as Cloudflare keeps them working, because GitHub Pages redirects the old address to the custom domain. It needs a domain, and GitHub Pages must stay on.

A service worker is the other way. A mistake in it can leave visitors on an old version of the site. Also, the Privacy page says "We do not store data in your browser" (`Privacy.jsx`), so its wording would need a check. The scanner already uses `localStorage`, which that sentence does not mention.

### 5. One JavaScript file holds every page (low, suggest to skip)

A trial that loaded only `Scan` and `Privacy` on demand reduced the first script from 116 kB to 107 kB gzip (9 kB).

It is not a one-line change. The build prerenders every page with `renderToString` (`src/entry-server.jsx`), and a page loaded on demand **makes the build fail** ("A component suspended while responding to synchronous input"). The server entry would need its own imports or an async render.

Proposed: do not do this now.

### 6. Fonts (low, first visit only)

The italic Saira font (114 KB) loads on Home because the ID card asks for it (`IdCardMaker.jsx`, `document.fonts.load`). Finding 1, step 4, delays this download on Home. The Members and scanner pages use italic too (`MemberCard.module.css:42`, `Scan.module.css:243`), so they still load it.

### 7. Smaller items

- Eight files in `public/photos` (about 8.8 MB) have no reference in `src`, `index.html` or `scripts`: `first-meeting.png` (4.7 MB), `sigmanhwa.png`, `tabang.png`, `featured-cover.jpg`, `aquanons-project.jpg`, `devguild-logo.png`, `handa/finalists.jpg`, `handa360/finalists-photo.jpg`. They do not slow any page, but they are deployed. Check for outside links before you delete them.
- `public/vids/` (about 520 MB, git-ignored) is copied into `dist` by a local build. The GitHub build does not have it.
- The old site in `web/` is still in the repository. It is not deployed.

## Council review

**Devil's advocate.** "Milliseconds" cannot cover a first visit on a mobile network: the server response alone was 400 ms. Set the goal for page changes only. Desktop numbers also hide how bad Home can be on a phone.

**Simplicity.** Do not move to another framework, add server rendering, or add an image library. The site already has prerendered HTML and instant routing. Starting the photo effect late, a slider condition and a one-time image conversion should give most of the gain.

**Security and reliability.** A service worker is the riskiest item here. Releasing graphics contexts needs a test in development and on a phone. Keep the attendance scanner's requests out of any cache, and plan how to switch the worker off. Do not prefetch on data-saving connections.

**Architecture.** Keep the cache inside `shapes.js` and the slide rule inside `Slider.jsx`, so callers do not change. A new `prefetch` helper should have one job and one list of images per page.

**Agreed:** do findings 1 and 2 first, then measure again.

**Open trade-offs:**

- Image size against sharpness on high-density screens.
- Buying a domain for cache headers, against keeping the free address.

**Review this decision if** Home is still slow after step 1, the site gets many more pages, or it moves off GitHub Pages.

## Proposed order

| Step | Change | Effort | Expected result |
|---|---|---|---|
| 1 | Photo effect starts near the screen and releases its context. Cache the mosaic. Delay the ID card and hero work | Medium | Home responds at once (target: under 50 ms, untested) |
| 2 | Slider loads nearby slides only, no eager slides, one copy of the duplicate poster | Small | Most slider images are not downloaded on arrival |
| 3 | Convert and resize the used photos. Remove unused files | Small | Image sets about 50–75% smaller |
| 4 | Measure again. Prefetch only if still needed | Medium | Pages look complete sooner |
| 5 | Cache headers through a host or CDN, if repeat visits matter | Depends on the domain | Faster repeat visits |

Not planned: splitting `Scan` and `Privacy` (finding 5).

## Targets to check after the changes

- Every page change, including Home: no long task over 50 ms on desktop.
- Album: under 1 MB downloaded on arrival.
- Repeat all measurements on one real phone.

## Results

Measured 2027-01-01 on branch `feat/performance`, against the production build on this computer (`vite preview`), headless Edge, Intel UHD graphics, 1440 x 900. These are local figures, not live-site or phone figures.

| Measure | Before | After |
|---|---|---|
| Return to Home: longest task | 151-411 ms | none over 50 ms |
| Return to Home: photo contexts created | 8 | 0 |
| Contexts not released after leaving pages | 8 | 0 |
| Images set to load per Album slider | 14, 4, 3, 3 | 3, 3, 3, 3 |
| Album images after scrolling the page | 4.72 MB | 1.89 MB |
| `public/photos` on disk | 15.5 MB | 4.4 MB |

Not measured: a real phone, touch, a slow network, the live site.
