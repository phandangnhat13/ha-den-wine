# Detailed project notes

> Working notes for Brewspaper (features, routes, QA results, asset mapping, image credits).
> The short public README is in the repository root.


**Brewspaper** is an independent, **wine-focused** digital editorial journal (frontend demonstration) built around one reporting-based cover feature — **“More than wine — Ha Den Grape Liquor”** (Lam Thao Cooperative, Phu Tho) — and a full magazine around it: homepage, 7 wine sections, 8 additional complete sample articles with **real licensed photographs**, article detail pages, a Categories page with working filters and search, an About Us page, a mock newsletter form and the preserved interactive game **“Say Nho Em Winery”**.

- **Stack:** React 19 + TypeScript + Vite 7, pure CSS (design tokens + stylesheets per area), `react-router-dom` (HashRouter). No backend, no database, no API, no CMS, no auth, no external services.
- **Fonts:** self-hosted via `@fontsource` (Playfair Display variable, Cormorant Garamond, Inter variable).
- **Routing:** hash routes (`/#/…`). Every route works when opened or refreshed directly on any static host (GitHub Pages, Netlify, Vercel, `vite preview`) without server rewrite rules and regardless of the deploy sub-path (`base: "./"`).
- **Identity:** warm paper (ivory/beige), ink, restrained burgundy/plum accents, muted olive; Playfair Display for headlines, Cormorant Garamond italic for standfirsts/pull quotes, Inter for body/navigation.
- **Honesty labels:** the Ha Den feature is reporting-based content from the supplied PDF. Every other story is **sample editorial writing created for this demonstration** (`sample: true`, “Editorial sample” pill on the article page and a closing note) — general editorial discussion, no invented interviews, quotes, statistics or sources. The About Us team page shows the project's four editorial team members (Lương Khánh Ngọc, Nguyễn Ngọc Quyên, Nguyễn Thu Linh, Vũ Quỳnh Chi) with their portraits; social links remain placeholders.
- **Photography:** every secondary article uses **real photographs** (not AI-generated, no AI illustrations), stored locally in `public/images/articles/`, credited under each image. Sources, creators, licences and required attribution are recorded in [`docs/image-sources.md`](docs/image-sources.md); editorial notes and references are in [`docs/editorial-references.md`](docs/editorial-references.md).
- **Contact (as supplied):** `class6group8term127@gmail.com` · 144 Đ. Xuân Thủy, Cầu Giấy, Hà Nội (shown in footer and About Us; social links remain placeholders).

---

## 1. Run

```bash
cd "c:/Users/LAPTOP/OneDrive/Desktop/vscode/web1"
npm install
npm run dev        # → http://localhost:5173  (#/ = homepage)
```

**Production build**

```bash
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # → http://localhost:4173
```

**QA scripts** (Playwright driving installed Microsoft Edge)

```bash
npm run qa:test    # 119 checks: feature page, game playthrough, magazine pages, photos/credits, mobile, overflow sweep, reduced motion
npm run qa:game    # plays the whole game and screenshots each scene (feature route)
npm run qa:mag     # screenshots every magazine route (W/H/TAG/ONLY env vars supported)
npm run qa:shots   # screenshots the feature page
npm run assets     # rebuild optimised images/video from originals (optional; Pillow, pillow-heif, imageio-ffmpeg)
```

Use `URL=http://localhost:4173/ npm run qa:test` to test the production build.

---

## 2. Routes

| Route | Page | Notes |
|---|---|---|
| `#/` | **HomePage** | Hero (Ha Den feature), Latest stories, Editor's picks, Category highlights (interactive tabs), Newsletter |
| `#/articles/more-than-wine` | **FeaturePage** | The existing Ha Den long-form feature, kept intact (chapters, video, game) |
| `#/articles/:slug` | **ArticlePage** | Reusable detail template for the 8 sample stories (real photos, credits, sources); unknown slug → NotFound |
| `#/categories` | **CategoriesPage** | All 9 stories; 7 wine-category chips + search; state lives in the URL (`?cat=…&q=…`), survives refresh |
| `#/about` | **AboutPage** | Mission, coverage, values, sample team, placeholder contact |
| `*` | **NotFoundPage** | Friendly 404 with links home / to categories |

Navigation (consistent on every page, from `SiteHeader`): **Home · More Than Wine · Categories · About Us** + Search + responsive menu. Header search opens an overlay with live results across titles, subtitles, excerpts, categories, tags and body text (accent-insensitive); Enter or “See all results” opens `/categories?q=…`.

---

## 3. Publication structure (homepage)

1. **Header** — thin issue strip (sample publication · Vol. 01 — Issue 02 · Hanoi · Vietnam), wordmark “Brewspaper”, nav, search button, mobile menu.
1b. **Advertisement banner** — a wide centred promo banner directly below the header (in the spirit of the reference newspaper’s top ad strip): the supplied promo graphic `qc.jpg` (728×407, Shopee 12.12 sale poster → `home-ad-qc-728.webp`) shown as-is, with a small “Advertisement” label and a gentle hover effect (soft zoom, slight lift, slow light sweep). Display only — it is not a link.
2. **Hero / featured story** — “More than wine: Ha Den Grape Liquor” with hero-vine photo, category, date, read time, excerpt, “Read the feature”.
3. **Latest stories** — newspaper grid: one lead card (2×2) + four standard cards; image, category, headline, excerpt, date, read time.
4. **Editor's picks** — large special-feature card (Ha Den, bar photo) + numbered list of three picks.
5. **Category highlights** — tabbed preview of all 7 wine sections (buttons really swap cards, each shows its real photos); each tab links to the filtered Categories page.
6. **Newsletter** — local validation + mock success; nothing is sent or stored.
7. **Footer** — brand & description, Explore links, all Sections, placeholder contact/social, copyright, back-to-top.

Other pages: **Categories** (search field, 8 filter chips with counts — All + 7 sections, result count, “Clear filters”, empty state, 3-col grid), **About Us** (intro + facts, mission, 7 wine sections, 4 editorial values, sample team, placeholder contact), **Article** (breadcrumb, section + “Editorial sample” pills, headline, standfirst, author/date/read time, 16:9 hero photograph with caption + credit, sticky aside with section/filed/reading time/back link, drop-cap body, section headings, pull quote, inline photographs with captions + credits, tags linking to search, sources & further reading, prev/next, related stories, editorial-sample end note, reading progress bar), **404**.

---

## 4. Wine articles (8 sample editorial stories + feature)

| # | Title | Section | Date | Author (sample staff) | Photos |
|---|---|---|---|---|---|
| 1 | The Art of the Grape Harvest | Viticulture | 2026-12-22 | An Le | 3 |
| 2 | Inside the Wine Cellar | Winemaking | 2026-12-19 | Duc Pham | 2 |
| 3 | Learning to Taste Wine | Wine Culture | 2026-12-16 | Mai Nguyen | 2 |
| 4 | The World's Great Wine Regions | Travel & Regions | 2026-12-13 | Linh Tran | 2 |
| 5 | The Story Behind the Bottle | Design & Heritage | 2026-12-10 | An Le | 3 |
| 6 | From Grape to Glass | Winemaking | 2026-12-07 | Duc Pham | 4 |
| 7 | Beyond the Wine Glass | Drinks & Mixology | 2026-12-04 | Mai Nguyen | 2 |
| 8 | The Future of Sustainable Winemaking | Industry & Sustainability | 2026-11-29 | Linh Tran | 3 |
| ★ | **More than wine — Ha Den Grape Liquor** *(feature)* | Drinks & Mixology | 2026-12-18 | Brewspaper Editorial Desk | archive photos/video |

Every sample story has a headline, standfirst, excerpt, 3+ sections, 5+ paragraphs, a pull quote, one or more inline photographs with captions and credits, tags, a conclusion, a "Sources & further reading" list (real organisations) and related stories. **Sections (7):** Viticulture · Winemaking · Wine Culture · Travel & Regions · Drinks & Mixology · Design & Heritage · Industry & Sustainability — every section has at least one story (Winemaking and Drinks & Mixology have two).

**Photography:** 20 real photographs, each used once (no repeats), sourced from **Wikimedia Commons** via the Openverse / Commons APIs — licences limited to **CC0, Public Domain and CC BY** (commercial use + modification allowed; CC BY-SA / NC excluded). Files live in `public/images/articles/` (≤1600 px wide JPEG). Unsplash and Pexels were also tried first, but both blocked automated access in this environment (bot challenge / HTTP 403), so Wikimedia Commons was used as the preferred open alternative. Attribution is shown on every image (e.g. "Photo: Name / CC BY 2.0, via Wikimedia Commons") and documented in [`docs/image-sources.md`](docs/image-sources.md).

## 5. Created / modified files

**New**
- `src/data/site.ts` — publication identity, nav, footer/contact placeholders, values, sample team, newsletter copy.
- `src/data/categories.ts` — the 7 wine sections with blurbs.
- `src/data/articles.ts` — `FEATURE` metadata, 8 sample wine articles with photo blocks + sources, helpers (`formatDate`, `latestStories`, `articlesByCategoryId`, `relatedArticles`, `neighbours`, `searchArticles`). `src/data/categories.ts` holds the 7 wine sections; `src/data/site.ts` the wine-focused identity.
- `public/images/articles/` — the 20 local article photographs (real photos, credited); `docs/image-sources.md`, `docs/editorial-references.md` — attribution and editorial documentation.
- `scripts/qa-mag-shots.mjs` — screenshots of all magazine routes (now wine articles).
- `src/components/SiteHeader.tsx` — sticky publication header, desktop nav, search overlay (portaled to `<body>`), mobile menu.
- `src/components/HomeAdBanner.tsx` — homepage advertisement banner showing the supplied `qc.jpg` (`public/assets/img/home-ad-qc-728.webp`, source copy in `Ảnh/qc.jpg`).
- `src/components/SiteFooter.tsx`, `NewsletterSection.tsx`, `ArticleCard.tsx` (+ `ArticleThumb`), `CategoryHighlights.tsx`.
- `src/hooks/usePageMeta.ts` — per-route title + meta description.
- `src/pages/HomePage.tsx`, `CategoriesPage.tsx`, `AboutPage.tsx`, `ArticlePage.tsx`, `FeaturePage.tsx`, `NotFoundPage.tsx`.
- `src/styles/site.css` (chrome, home, cards, newsletter), `src/styles/pages.css` (categories, about, article template).
- `scripts/qa-mag-shots.mjs` — screenshots of all magazine routes.

**Modified**
- `src/App.tsx` — router (`HashRouter` routes, shared `SiteLayout` with header/footer/BackToTop, instant scroll-to-top, article route wrapper).
- `src/main.tsx` — `HashRouter`, new stylesheets; `index.html` — publication title/description.
- `src/components/ClosingSection.tsx` — feature closing keeps “The final note” only; the old feature footer was replaced by the publication `SiteFooter`.
- `src/components/TopBar.tsx` + `src/styles/topbar.css` — reading bar now sits below the sticky header, skin probe moved below both bars, scroll offset for chapter jumps widened.
- `src/styles/tokens.css/.base.css` — `--hdr-h` (96px desktop / 56px ≤960px), scroll-padding, `.sr-only`.
- `scripts/qa-test.mjs` (rewritten for the wine publication, 115 checks), `scripts/qa-game.mjs`, `scripts/qa-shot.mjs` (navigate to the feature route), `src/styles/pages.css` (photo + credits + sources styles), `package.json`, `index.html`, `README.md`. The earlier SVG editorial illustrations (`ArticleArt.tsx`) were removed — the secondary articles now use real photography only.

**Preserved untouched:** `src/data/content.ts`, all feature section components (`Hero`, `StorySection`, `VietnamMap`, `PerspectiveSection`, `CraftSection`, `AfterDarkSection`, `AnatomySection`, `RoadSection`, `PlaySection`, `BrewingGame`, game data/art) and their styles, `public/assets/**`, `scripts/build-assets.py`, the original archive (`Ảnh/`, `Video/`, PDF, layout).

---

## 6. Preserved Ha Den feature

Rendered at `/#/articles/more-than-wine` through `FeaturePage` inside the publication layout (header above, footer below). Unchanged experience: liquid-fill hero title + grape plates, Vietnam map with 3 markers, draggable Before/After, price chart + harvest dial, four craft stages + “In the making”, After-dark film with the muted looping bar video, cocktail anatomy, “Three roads to B2B”, the **Say Nho Em Winery** game (3 scenes, tap/click + drag, temperature mini-game, 5 recipes), closing banner + final note. The feature's own reading bar (chapter links + Index overlay + progress) still works under the site header.

Asset mapping and content-fidelity notes from the original README remain valid (summary):
- Hero: `Ảnh/20231021_162046.jpg` → `hero-vine-*.webp` (photo below the title, no overlap); side plates `20231021_165121/165138.jpg`.
- Place: map drawn from Natural Earth boundary data (simplified, Phu Quoc + Con Dao), plus illustrative islet clusters for the Hoang Sa and Truong Sa archipelagos east of the mainland; markers at real coordinates; photos `20231021_162718.jpg` (canopy, beside “04 ha”) and `20231021_164122.jpg` (basket, under map).
- Perspective: packaging `486792147_…jpg` → `packaging-590.webp`; Craft: `IMG_20261223_175800.jpg` (steaming rice), `IMG_4712/4718/4719.HEIC`; **In the making**: `Video/[BCTT] công đoạn.mov` (1:24, HEVC 10-bit + AAC) transcoded to `public/assets/video/workshop-process.mp4` (H.264 1280×720, CRF 24, AAC 128 kb/s, faststart) with poster `workshop-video-poster-640/1280.webp`; starts paused (no autoplay sound), custom Play/Pause button + click-on-video, playsInline. After dark: `20261216_201347.jpg` band; Behind the bar: `Video/20261216_201353.mp4` transcoded to H.264, audio removed, autoplay muted in view, poster.
- Body copy is taken from the report PDF verbatim wherever possible (US spelling; proper names without diacritics as in the PDF/layout: Ha Den, Lam Thao, Phu Tho, Da Lat, Ninh Thuan, Viet Nam, ru ngam); headings/labels/captions follow the layout; extra editorial sentences were removed. Known missing assets: bartending video (the bar trial clip is a still-life film, not mixing footage), individual cocktail-ingredient photos, map/illustration originals.

---

## 7. QA results

Run on dev (`:5173`) and on the production build (`:4173`): **`RESULT: 115 passed, 0 failed`**, no console errors.

- **Feature page:** hero fill animation, fonts, Before/After drag + keyboard, bar-film autoplay/pause/play, **workshop film** (paused by default with poster, plays on click, 1:24 runtime, pause works), **complete game playthrough**, reading-bar nav below the header, light/dark skin, back-to-top.
- **Magazine:** homepage hero + latest grid (5) + picks + 7 wine category tabs (tab really swaps cards) + "View all" deep link; Categories page 9 stories, 8 chips, filters (Winemaking 2, Travel & Regions 1), empty state, clear filters, search "cellar", URL sync + refresh persistence; article template (headline, sample label, body, headings, pull quote, figure + captions, **photo credits**, **sources list**, hero photo loads, tags, 3 related, prev/next + scroll reset, back link); **all 8 wine articles opened and validated** (headings, paragraphs, quotes, figures, credits, sources, loaded hero photo); header search (open, live results "harvest", Esc, suggestion chip "Cellar", Enter → `/categories?q=…`, empty message); newsletter (error empty, error malformed, success + input cleared); About page (7 sections listed, 4 team portraits loaded, contact details); 404; direct load + refresh of an article URL.
- **Mobile 390×844:** feature overflow, reading-bar index overlay, stacked comparator, game at phone width, homepage overflow, mobile menu, search from menu, category chip filter, article & about overflow.
- **Overflow sweep:** 5 routes × 7 widths (360, 390, 768, 1024, 1280, 1440, 1920) → 0 px.
- **Reduced motion:** feature fills instant, no hidden reveals, video not autoplaying; homepage content visible without scrolling.
- Screenshots reviewed at 1440, 768, 390 and 360 for home, categories (all / filtered / searched), article, about, feature and overlays (search, mobile menu).

## 8. Limitations

- Sample wine articles are demonstration content; newsletter form and social links are placeholders (no backend, nothing is sent or stored). Contact email, desk address and the four team names/portraits on About Us are the details supplied for this project.
- Photographs are licensed from Wikimedia Commons (CC0 / Public Domain / CC BY); see `docs/image-sources.md` for per-file attribution. Some show identifiable winery names as neutral editorial illustration (no endorsement implied).
- The Ha Den feature now includes the supplied workshop film in “In the making”; a dedicated bartending/mixing video was not supplied (the bar clip is a looping still-life film used in “Behind the bar”).
- Hash-based routing was chosen so every route opens and refreshes on any static host without rewrite rules; if clean paths are preferred later, switch `HashRouter` → `BrowserRouter` and add SPA fallback rewrites for the chosen host.
- `react-router-dom` adds about 43 kB gzipped to the bundle (total JS 146 kB gzipped).
