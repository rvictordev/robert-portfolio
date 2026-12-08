# Fieldnotes Portfolio — Project Plan

Status: draft v16 · Last updated: 2026-12-08

Change from v1: the site is now two kinds of page, a single home page carrying all information and one inner page per project. Journal pages and a separate About page are out of the first release.

Change in v3: the header and footer are their own CMS globals (`header` and `footer`). `email`, `availability` and `social` moved out of `site`, so `site` now holds only the page copy.

Change in v4: the `site` global is organised as one named tab per page section (Hero, Quote, About, SEO), in page order. The data is now nested under each tab name, for example `site.hero.headline`. New editable fields were added for text that was hard-coded: the hero eyebrow and button label, the paragraph beside the quote, and the About eyebrow and heading.

Change in v5: project pages have no gallery. A project page is the hero banner plus text, and extra images, when needed, go inside the case study rich text. All home page cards share one 3:2 crop, and the same cover image is the project page hero, so the `ratio` field is no longer used.

Change in v6: the cover image is a plain homepage screenshot of the project's website, with no browser frame or mockup to maintain. It is shown whole, never cropped: it sits centred inside the 3:2 card on the card's plain background, with a soft shadow and even padding around it (7% on desktop, 4% on phones). Take every screenshot at the same browser window size so they all show at the same size.

Change in v7: Phase 2 is done. The home page renders entirely from Payload, and `site.ts`, the Journal section and the quote section are gone. Projects gained `url` (the live site) and `featured` (which projects get a large card), and 34 Born Digital projects were added by a seed script. The Index of work became a compact three-column A to Z list, the header is sticky, and the hero has a slow-moving gradient. The site is now Robert Ducusin's, a web developer.

Change in v8: Phase 3 is done. Every project has a page at `/work/<slug>`, and the home page cards and index rows now open it instead of the live site. The live site is linked from the project page ("Visit the live site"). Overview and case study only show when they have content, so a project with neither is a title, the screenshot, its details and the next project.

Change in v9: Phase 4 is done. The site has a sitemap, `robots.txt`, canonical links, an on-brand 404 page, an "R" monogram favicon and a skip link. An axe scan (WCAG 2.2 AA plus best practices) finds no violations on the home page, a project page or the 404 page, at 1440px and 375px. The public URL uses `SITE_URL` when set, otherwise Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, with a localhost fallback for local development.

Change in v10: the CMS content was tidied. The Quote tab is removed from the `site` global (fields and database columns). The hero intro, header tagline and SEO description now describe Robert as a web developer at Born Digital, with no Alex Rivera placeholder left. A 1200×630 link-preview card is set as the SEO image, and every project has the role "Web Developer". Project pages now read their project in the page itself, so edits in Payload show on the next refresh in `astro dev`.

Change in v11: a new colour scheme replaces the sage one: Chalk (`#f2f0ea`) for the background, Charcoal (`#343631`) for text, rules and a dark footer, and Cobalt (`#4668c8`) only for actions and the one thing on a screen that should catch the eye (60 / 30 / 10). The hero gradient is now Cobalt-tinted and can show an optional portrait from the CMS. About gained a Tech stack with real tool logos, the header became frosted glass, and the footer's call to action is a filled button on Charcoal. Impeccable's design hook is now on for this project.

Change in v12: two scrolling marquees were added: "Work with Me" (edge to edge, between the Index of work and About, linking to the contact footer) and "Let's Talk!" (on Charcoal at the top of the footer, running the other way, linking to email). The link-preview card was recoloured for v11 and the old sage card deleted. The design mockup now matches the live home page. A Cobalt scroll progress bar was added to the top of the header.

Change in v13: the project page is now a single screen with no site header or footer. The cover screenshot fills the top half edge to edge (cropped from the top), and the words sit in the bottom half, which scrolls on its own when a write-up is long. A thin bar at the foot holds "All work" and the next project. The scroll progress bar is hidden from screen readers.

Change in v14: the project page keeps the site header and footer after all. The cover-and-panel block fills the screen under the header (the header measures itself as `--header-h`), and the footer follows below. The cover is now centred in its crop. The bar holds the previous project on the left and the next on the right, each with a small thumbnail (`AdjacentProject.astro`), and "All work" (to `/#index`) in the centre. The design mockup gained a project page artboard (P. Cutajar).

Change in v15: the project page's first screen is now split 70/30. The cover takes the top 70% and shows the whole screenshot (contained, never cropped) on the card panel colour; the words take the bottom 30%, pulled 100px up over the cover with a fade from clear to Chalk and 100px of top padding, so they start on the 70% line. The previous / All work / next bar moved below the first screen, just above the footer.

Change in v16: both marquees were removed ("Work with Me" on the home page and "Let's Talk!" at the top of the footer), and the `Marquee.astro` component was deleted. The footer now opens straight onto its headline.

## 1. Overview

**Fieldnotes** is an editorial-style portfolio website for Robert Ducusin, a web developer whose work is mostly websites built at Born Digital. (The design was first drafted for a placeholder designer, Alex Rivera; that copy was replaced on 2026-11-25.) It has two parts:

- **Web** (`apps/web`): a public, mostly static site built with Astro. It is what visitors see.
- **CMS** (`apps/cms`): a Payload CMS admin and API backed by Postgres. It is where the owner edits content.

The **Web** app reads content from the **CMS** over Payload's REST API at build time. The owner edits in the CMS and the public site reflects it after a rebuild.

**Goals**
- A fast, accessible, image-led portfolio with a magazine feel.
- All copy and projects editable without touching code.
- Cheap to host and easy to maintain by one person.

**Non-goals (for now)**
- Visitor accounts or logins.
- E-commerce, comments, or a contact form backend (contact is a `mailto:` link).
- Multi-language support.
- A journal or blog (see section 5.3).

## 2. Site structure

Two kinds of page.

| Page | URL | Purpose |
| --- | --- | --- |
| Home | `/` | Carries all the information: header and nav, intro, selected work, index of work, about, contact. |
| Project page | `/work/<slug>` | One inner page per project, built from a single template. Leads with what kind of project it is. |
| Not found | `/404` | On-brand error page. |

**Home sections, in order:** header and nav (sticky, frosted glass), intro (with the moving gradient and optional portrait), selected work (featured project cards), index of work (every project, A to Z), about (bio, facts and tech stack), contact footer.

**Where the home page content comes from.** The Home page reads from four places in the CMS: the `header` and `footer` globals for the parts that appear on every page, the `site` global for its page copy, and the `projects` collection for its work.

| Home section | Content comes from |
| --- | --- |
| Header and nav | `header` global: `brandName`, `brandTagline`, `navLinks[]`, `availability` (show and text) |
| Intro | `site` global, Hero tab: `hero.eyebrow`, `hero.headline`, `hero.headlineAccent`, `hero.introLead`, `hero.intro`, `hero.ctaLabel` |
| Selected work | `projects` collection: only projects with `featured` ticked, sorted by `order` |
| Index of work | `projects` collection: every project, sorted by name |
| About | `site` global, About tab: `about.eyebrow`, `about.heading`, `about.paragraphs[]`, `about.facts[]` |
| Contact footer | `footer` global: `eyebrow`, `headline`, `headlineAccent`, `email`, `ctaLabel`, `links[]`, `copyrightName`, `signOff` |
| Page title and sharing image (all pages) | `site` global, SEO tab: `seo.title`, `seo.description`, `seo.image` |

The `site` global has one tab per page section, in page order, so each tab matches a section of the Home page. Selected work and Index of work have no tab because their content comes from `projects`. The quote section and its CMS tab were removed.

The header and footer appear on every page, project pages included. Each page includes the `Header` and `Footer` components, which fetch their globals; during a production build each request is made once and shared. If the `site`, `header` or `footer` global is empty, the Home page is missing its copy, nav or contact details.

**Project page sections, in order:** site header; then one screen-high block: the cover screenshot (top 70%) and, below it, the title block (name, one-line description, "Visit the live site"), project type (disciplines shown as tags), details (studio, role, year, website), overview and case study (rich text; may include inline images) in the bottom 30%; then, below the first screen, a thin bar with the previous project, "All work" and the next project; then the site footer. There is no separate gallery.

**Navigation**
- A card in Selected work, or a row in the Index of work, opens that project's page at `/work/<slug>`. The live site (`url`) is linked only from the project page, in a new tab, with "(opens in a new tab)" for screen readers.
- A project page keeps the site header and footer; its bar links to the previous project, the index on the home page (`/#index`) and the next project.
- The nav links come from the `header` global. Write anchors as `/#work`, not `#work`, so they also work from project pages. Today's nav: Selected Work (`/#work`), Index (`/#index`), Contact (`/#contact`).
- The header is sticky, so the nav stays reachable while scrolling. `scroll-padding-top` (96px desktop, 130px phones) makes anchor jumps land below it.

One template generates one page per project (34 projects today, all Born Digital websites). Adding a project in the CMS adds a page after the next build.

**Home layout details**
- **Intro:** the eyebrow sits on its own grid row; the headline and the intro note share the next row ("split anchor"). The intro paragraph's capitals line up with the headline's first line and the link's underline sits on the headline's last baseline, using CSS `text-box` trimming (Chrome, Edge, Safari 18.2+; Firefox falls back to slightly looser spacing).
- **Hero gradient:** a soft wash of Cobalt, pale blue and warm paper, drifting on a 16-second loop. The layer is at least 1920px wide (`max(100vw, 1920px)`), centred, fades out at top and bottom, is hidden from screen readers, and stands still under `prefers-reduced-motion`. `html { overflow-x: clip }` stops it causing sideways scroll without breaking the sticky header.
- **Scroll progress bar** (in `Header.astro`): a 4px Cobalt (`var(--accent)`) line fixed to the top of the window that fills from left to right as the page scrolls; a small script sets its width on scroll and resize. It appears on every page that uses the header. Hidden from screen readers (`aria-hidden`).
- **Selected work:** featured projects only, in staggered two-column cards; the first two images load eagerly, the rest lazily. 140px (95px on phones) separates it from the Index, the same gap the Index leaves before About.
- **Index of work:** a book-style index that runs A to Z down three columns on desktop, two on tablets (at most 1024px) and one on phones. On phones it shows 8 rows and a "Show all N projects" button (`aria-expanded`); without JavaScript the full list shows. Each row shows the name, the project type and, once filled in, the year.

## 3. Repository layout

| Path | Purpose |
| --- | --- |
| `package.json`, `pnpm-workspace.yaml` | pnpm workspace root (packages list not yet configured) |
| `apps/web` | Astro 7 public site |
| `apps/cms` | Next 16 + Payload 3.93 admin/API, Postgres via `@payloadcms/db-postgres` |
| `apps/cms/docker-compose.yml` | Postgres 17 for local development |
| `apps/cms/src/collections` | Payload collections (`Users`, `Media`, `Projects`) |
| `apps/cms/src/globals` | Payload globals (`Site`, `Header`, `Footer`) |
| `apps/web/src/components` | Astro section components: `Header`, `Intro`, `SelectedWork`, `WorkIndex`, `About`, `Footer` |
| `apps/web/src/lib/payload.ts` | Typed fetchers for the Payload REST API (projects, globals), plus `mediaUrl` and `projectType` helpers |
| `apps/cms/seed/` | `seed-projects.ts` and `projects.json`: uploads screenshots to Media and creates projects; skips existing slugs |
| `docs/PROJECT.md` | This document |

## 4. Architecture

```
Owner ──edits──▶ Payload Admin (apps/cms, :3000) ──writes──▶ Postgres (:5432)
                         │                                       │
                         └──── REST API  /api/<slug> ◀───────────┘
                                      │
                          build-time fetch (src/lib/payload.ts)
                                      │
                                      ▼
                       Astro build (apps/web) ──▶ static HTML + optimised images
                                      │
                                      ▼
                                   Visitors
```

Key relationships
- `apps/web` depends on `apps/cms` for content at build time (not at runtime).
- `apps/cms` depends on Postgres for storage.
- Images are uploaded to Payload `Media`, then optimised by Astro's `<Image>` component at build.
- A change in the CMS must trigger a rebuild of `apps/web` to go live.
- The home page and every project page are generated from the same CMS data.
- The Home page depends on the `site` global for its hero, about and SEO content, on the `header` global for its brand, nav links and status line, on the `footer` global for its contact details and links, and on the `projects` collection for its work cards and index.
- Every page depends on the `header` and `footer` globals. Project pages also depend on `projects` and `media`, but not on `site`, except for the default page metadata in `site.seo`.

## 5. Features

### 5.1 Current state

**Done**
- Design direction: Chalk, Charcoal and Cobalt (60 / 30 / 10; replaced the first cream-and-sage scheme in v11), with Playfair Display + DM Sans + DM Mono. The tokens and their measured contrast ratios are at the top of `apps/web/src/styles/global.css`.
- Payload project scaffolded with `Users` and `Media`, Postgres adapter, Docker Compose for the database.
- `Projects` collection and `Site`, `Header` and `Footer` globals defined, registered and filled in.
- 34 projects in Payload, each with a 1496×720 homepage screenshot and alt text; four are featured.
- Home page renders entirely from Payload (Phase 2): header, intro, selected work, index, about, footer, and the page title, description and Open Graph tags.
- `site.ts`, the Journal section and the quote section removed.
- Sticky header, hero gradient, compact A to Z index, split-anchor intro. Checked at 1440px, 900px and 375px.
- A production build succeeds and outputs optimised WebP images.
- Project pages at `/work/<slug>` for all 34 projects (Phase 3). Checked at 1440px and 375px.
- Sitemap, robots, canonical links, 404 page, favicon, skip link, and an accessibility scan with no violations (Phase 4). The build outputs 36 pages.

**Not done**
- Project disciplines and descriptions are drafts written from each homepage; Year is empty on every project (hidden on the page until filled in). Role is "Web Developer" on all of them.
- Overview and Case study are empty on every project, so project pages show neither yet.
- No deployment, CI, or rebuild trigger.

### 5.2 First release

**Public site**

| # | Feature | Status | Phase |
| --- | --- | --- | --- |
| W1 | Home page carrying all information | **Done: renders from Payload** | 2 |
| W2 | Project page template at `/work/[slug]`: hero, project type, details, overview, case study, next project | **Done** | 3 |
| W3 | Links between pages: cards and index rows open project pages; project pages link back and to the next project | **Done** | 3 |
| W4 | SEO basics: per-page title and description, Open Graph image, `sitemap.xml`, `robots.txt` | **Done.** Addresses use `SITE_URL` when set, then Vercel's production project domain, with a localhost fallback for local development | 4 |
| W5 | Responsive and accessible: works at 375px, keyboard-navigable, contrast-checked | **Done:** axe finds no violations; skip link; focus styles; contrast checked, including over the hero gradient | 4 |
| W6 | 404 page | **Done** | 4 |

**CMS**

| # | Feature | Status | Phase |
| --- | --- | --- | --- |
| C1 | Projects collection | **Done: 34 projects** | 1 |
| C2 | Site, Header and Footer globals | **Done: filled in** | 1 |
| C3 | Media with required alt text | Built | None |
| C4 | Public read, login to write | **Done**: `read: () => true` on projects, media and the globals | 1 |
| C5 | Rebuild hook on save | Planned | 5 |

### 5.3 Later, if wanted
- Journal collection with `/journal` and `/journal/[slug]` pages.
- Filter the home index by project type.
- Live preview of unpublished content.
- Contact form with email sending.
- Newsletter sign-up, dark mode, RSS, search.

## 6. Data model

**Projects** (`projects`)

| Field | Type | Notes |
| --- | --- | --- |
| `name` | text, required | Title on cards and the project page |
| `slug` | text, unique | Used in the URL |
| `disciplines` | select, multiple, required | The project type, chosen from a fixed list (not free typing): Identity, Digital, Packaging, Strategy, Editorial, Art Direction, E-commerce. Shown as tags on the project page and joined as "Identity · Digital" on cards and the index. Stored values are lowercase slugs such as `art-direction`; do not rename a value once content exists. |
| `description` | text | One line shown on cards |
| `company` | select, required | Which company the project was made under, not an end client. Options today: Born Digital (`born-digital`) and Personal (`personal`). Shown in the details block; add an option when work comes in under a new company. |
| `role` | text | Details block |
| `year` | text | Details block, the index of work, and the Selected work year range. Empty today; nothing shows until it is filled in. |
| `url` | text | The live website, labelled "Website URL". Cards and index rows link here until project pages exist; later the project page links to it. |
| `image` | upload → `media` | Cover image: a plain screenshot of the top of the project's homepage. Shown whole inside the 3:2 card on the home page, and as the hero banner on the project page. Nothing is cropped, so any size works; use the same browser window size every time, and close popups, cookie banners, chat widgets and the WordPress admin bar first. |
| `featured` | checkbox (sidebar) | Ticked projects appear as large cards in Selected work. Every project appears in the Index of work either way. |
| `order` | number (sidebar) | Sort order in Selected work; lower comes first. The Index is sorted by name. |
| `overview` | textarea | Short paragraph at the top of the project page |
| `body` | rich text | Case study content. Extra images go inline here; there is no gallery field. |

**Site** (global `site`): the page copy for the Home page, organised as one named tab per page section, in page order. Because the tabs are named, the API returns the data nested under each tab's name.

| Tab | Fields |
| --- | --- |
| Hero (`hero`) | `portrait` (optional upload; shown in a circle on Charcoal to the right of the hero; best as a square transparent PNG, head and shoulders, at least 1000px wide; without one the hero stays text-only), `eyebrow`, `headline` (multi-line; a new line becomes a line break), `headlineAccent` (the italic accent word, stored separately), `introLead` (shown in bold, e.g. "I'm Robert Ducusin"), `intro` (follows the lead directly, so it starts with the comma), `ctaLabel` |
| About (`about`) | `eyebrow`, `heading` (a new line becomes a line break), `paragraphs[]` (text), `facts[]` (label, value), `techStack[]` (name, group: Build / CMS & data / Tooling / Design, icon: a logo file from `apps/web/public/icons`). Tools show grouped, one row per group, in list order. |
| SEO (`seo`) | `title`, `description`, `image` (upload → `media`; today the 1200×630 card made from `apps/cms/seed/og-card/card.html`) |

Structural labels such as "Selected work", "Index of work" and "A — Z" stay in code. Each tab maps to a Home section in the table in section 2.

**Header** (global `header`): shown on every page. Fields: `brandName` (required), `brandTagline`, `navLinks[]` (label, href; one to six links; write anchors as `/#work`), `availability` (group: `show` checkbox, and `text`, shown only when `show` is on). Defaults match today's header text.

**Footer** (global `footer`): shown on every page. Fields: `eyebrow`, `headline` and `headlineAccent` (same split as the hero), `email` (required), `ctaLabel`, `links[]` (label, URL, for social links; the email link is added automatically), `copyrightName` (the year is added at build time), `signOff`. Defaults match today's footer text.

**Media** (`media`): file, `alt` (required). Already implemented.

**Users** (`users`): CMS login accounts. Already implemented.

Relationships: `projects.image` references `media` (and any images placed inside `projects.body`); `site.seo.image` references `media`.

## 7. Content flow

1. Owner logs in to `/admin` on the CMS and edits a project, the site copy, the header or the footer.
2. Payload saves to Postgres. Once the rebuild hook exists, an `afterChange` hook calls the host's deploy webhook.
3. The host runs `pnpm build` for `apps/web`. During the build, `src/lib/payload.ts` fetches `/api/projects?depth=1`, `/api/globals/site?depth=1`, `/api/globals/header` and `/api/globals/footer`, once each. Astro generates the home page and one `/work/<slug>` page per project.
   In `astro dev` nothing is cached, so a save in Payload shows on the next refresh.
4. Astro optimises images and the host serves the new static files.

## 8. Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | Astro 7, scoped component CSS, global tokens in `src/styles/global.css` |
| CMS | Payload 3.93 on Next 16 |
| Database | Postgres 17 |
| Package manager | pnpm (workspace) |
| Tests (CMS) | Vitest, Playwright (already configured) |
| Fonts | Google Fonts: Playfair Display, DM Sans, DM Mono |

## 9. Build plan

**Phase 0: Workspace hygiene** (size S)
- Add `packages: ['apps/*']` to `pnpm-workspace.yaml`.
- Add a root README and an `.env.example` for each app.
- Exit: one `pnpm install` at the root sets up both apps.
- Status: not started.

**Phase 1: Content model** (size M)
- Add `Projects` and the `Site`, `Header` and `Footer` globals to the CMS and register them in `payload.config.ts`. (Defined; not yet run.)
- Run `payload generate:types`.
- Enter the four projects and upload real photos.
- Fill in the Site, Header and Footer globals once.
- Exit: `/api/projects` returns the projects with images, and `/api/globals/site`, `/api/globals/header` and `/api/globals/footer` return their content.
- Status: **done** (2026-11-24). Projects were added with `apps/cms/seed/seed-projects.ts`.

**Phase 2: Connect Web to CMS** (size M)
- Add `src/lib/payload.ts` with typed fetchers and set `PAYLOAD_URL`.
- Refactor components to take props instead of importing `site.ts`.
- Remove the Journal section and nav link from the home page.
- Allow the CMS host in `astro.config.mjs` so remote images are optimised.
- Exit: the home page renders entirely from CMS data.
- Status: **done** (2026-11-24). Components fetch their own data rather than taking props, and `site.ts` was deleted entirely (the nav comes from the `header` global).

**Phase 3: Project pages** (size M)
- Add `src/pages/work/[slug].astro` with `getStaticPaths` from the projects list.
- Build the page template: hero banner, project type tags, details, overview, case study, next project.
- Render Payload rich text.
- Point the card and index links at `/work/<slug>`.
- Exit: every project card and index row leads to a real page.
- Status: **done** (2026-11-24). Rich text is turned into HTML by a small renderer in `src/lib/richtext.ts` (no extra dependency).

**Project page layout details**
- **Screen-high block:** under the site header, the block is exactly the rest of the window (`100dvh` minus `--header-h`, which `Header.astro` measures and shares, since the header wraps onto two lines on phones; at least 520px). It holds the cover and the words; the bar and the site footer follow below it.
- **Cover (top 70%):** the whole screenshot, never cropped (contained with `max-width`/`max-height: 100%` inside a fixed-size grid cell), centred on the card panel colour with even padding and a soft shadow, like the home cards. The bottom 100px sit under the panel's fade. On phones, where a wide screenshot would leave most of the space empty, the cover is only as tall as the screenshot and the words get the rest.
- **Panel (bottom 30%):** pulled 100px up over the cover; those 100px fade from clear to Chalk, and 100px of top padding keeps the words below the fade (no fade on phones, where it would hide half the short cover). At 1440×900 the words get about 245px: the title, description, link and details just fit (about 10px short), and anything longer scrolls inside the panel, with soft fades at its edges and a thin scrollbar.
- **Title block:** the same split anchor as the home intro. The project name on the left; the one-line `description` and "Visit the live site" on the right.
- **Details:** Project type (each discipline as a tag), Studio (`company`), Role, Year and Website. Empty fields are left out.
- **Overview** (`overview`, in large serif) and **Case study** (`body`), each with a small label in a narrow left column. Each only appears when it has content.
- **Bar (below the first screen, before the footer):** three columns with "All work" (to `/#index`) exactly centred. The previous project sits on the left and the next on the right (by Order, wrapping at both ends), each as `AdjacentProject.astro`: a 64px thumbnail of its cover (44px on phones) beside "Previous" or "Next" and its name, which is cut with an ellipsis if long. On phones the labels are hidden; the thumbnail's side shows the direction.
- The page title is "<project name> — <brand name>"; the description is the overview, or the one-line description when there is no overview; the Open Graph image is the cover screenshot.
- Case study headings start at h2 (the project name is the page's only h1). Links in the case study open in a new tab when they go to another site, and only `http`, `https`, `mailto`, `/` and `#` links are kept.

**Phase 4: Polish and SEO** (size M)
- Meta tags and Open Graph (done in Phase 2), sitemap, robots, 404, favicon.
- Accessibility and responsive pass; performance check.
- Exit: pages share well as links and pass an accessibility scan.
- Status: **done** (2026-11-24).
  - `sitemap.xml` and `robots.txt` are generated from the projects list by `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts` (no extra package). The 404 page is left out of the sitemap and marked `noindex`.
  - Every page has a canonical link and `og:url`. `SITE_URL` overrides the public URL; Vercel builds fall back to `VERCEL_PROJECT_PRODUCTION_URL`, and local builds fall back to `http://localhost:4322`.
  - 404 page: "Nothing lives here." in the split-anchor layout, a link to the index and the first four projects by Order.
  - Favicon: a Chalk "R" on a Charcoal tile with a Cobalt dot (`#6d8ae0`) (recoloured for v11) (`favicon.svg`, plus `favicon.ico` and `apple-touch-icon.png` made from it).
  - Accessibility: axe-core (WCAG 2.2 AA and best practices) found no violations. Added a skip link and themed text selection. The arrow in a nav label typed in the CMS ("Contact ↗") is hidden from screen readers. The hero's small text is `#4f4f48` instead of the usual greys, because at the gradient's darkest point the usual greys measured about 3.5:1; it is now 5:1.
  - Performance: each page loads 4 to 11 kB of CSS and JavaScript; only the images above the fold load straight away.

**Phase 5: Deploy** (size M)
- Choose hosting, set environment variables, add the rebuild webhook (C5).
- Move media to object storage if the host is stateless.
- Exit: saving in the live admin updates the public site without a manual build.

Sizes are rough guesses: S is under an hour, M is a session, L is a few sessions.

## 10. Open decisions

| Decision | Options | Recommendation | Needed by |
| --- | --- | --- | --- |
| Project type model | Free text, or a fixed select list | **Decided: fixed select list**, pick one or more (confirmed 2026-11-19). Tags stay consistent and can drive filters later. | Phase 1 |
| Client vs company | A free-text client, or a select of the company the work was made under | **Decided: a `company` select** (Born Digital, Personal). There are no end clients yet. A separate `client` field can be added later if that changes. | Phase 1 |
| How the Site global is organised | One flat list of fields, or one tab per page section | **Decided: one named tab per page section** (confirmed 2026-11-19). Matches how you edit the page, avoids name clashes such as two eyebrows, and exposed text that was still hard-coded. | Phase 1 |
| Where email, availability and social live | In `site`, or in the header and footer globals | **Decided: header and footer** (confirmed 2026-11-19). `availability` is in `header`; `email` and `links[]` (social) are in `footer`. `site` keeps only the page copy. | Phase 1 |
| Case study depth | Hero, text and gallery, or flexible blocks | **Decided: hero banner and rich text, no gallery** (confirmed 2026-11-19). Extra images go inline in the case study. Blocks can come later. | Phase 1 |
| Card and hero image shape | Per-project card ratio, or one shared crop | **Decided: one shared 3:2 card, screenshot shown whole** (confirmed 2026-11-20). Cards are equal in size. The cover screenshot sits inside the card uncropped, with padding, instead of filling it with a crop. The same image is the project page cover, where (since v15) it is shown whole in the top 70%. `ratio` is unused. | Phase 1 |
| Cover image style | Browser-frame mockup, or plain screenshot | **Decided: plain screenshot** (confirmed 2026-11-20). Mockups looked good but each needed the same frame recreated by hand. A plain screenshot is uploaded as-is. | Phase 1 |
| Journal | Drop for now, or keep | **Decided and done: dropped from the first release** (removed 2026-11-24). Revisit under "Later". | Phase 2 |
| How many projects get a card | All projects, the first few by order, or a Featured checkbox | **Decided: a `featured` checkbox** (confirmed 2026-11-24). With 34 projects, cards for all would make the page very long. Selected work shows featured projects; the Index lists all. | Phase 2 |
| Index of work layout | One tall row per project, or a compact list | **Decided: three A to Z columns, with 8 rows and a Show all button on phones** (confirmed 2026-11-24). The one-row-per-project list was 2,935px at 1440px wide; the columns are about 1,050px. | Phase 2 |
| Intro alignment | Bottom-aligned, top-aligned, or split anchor | **Decided: split anchor** (confirmed 2026-11-24). The paragraph starts on the headline's first line and the link sits on its last baseline. | Phase 2 |
| Header behaviour | Scrolls away, or sticky | **Decided: sticky** (confirmed 2026-11-24), so Contact is always one click away. | Phase 2 |
| Hero background | Plain paper, or a moving gradient | **Decided: slow-moving gradient from the site palette**, at least 1920px wide, still under reduced motion (2026-11-24). No reference image was provided; replace it if a specific gradient was intended. | Phase 2 |
| Project photos | Keep Unsplash images, or use your own | **Done:** all 34 projects use 1496×720 homepage screenshots of Born Digital websites, stored in Payload Media. Their disciplines and descriptions are drafts to review. | Phase 1 |
| Rendering mode | Static with rebuild hook, or server-rendered | **Decided: static** (the build outputs the home page, one page per project, and optimised images) | Phase 2 |
| Site hosting | Netlify, Vercel, Cloudflare Pages | Any static host with a rebuild hook | Phase 5 |
| CMS and database hosting | VPS with Docker, Railway, Fly, managed Postgres | Whichever needs least upkeep | Phase 5 |
| Media storage in production | Local disk, or S3/R2 adapter | Object storage in production | Phase 5 |

## 11. Conventions

- Content lives in the CMS, not in code. Layout and copy that never changes can stay in components.
- Components are Astro files with scoped `<style>`; shared colors and type come from CSS variables in `global.css`.
- Every image has meaningful alt text; the CMS enforces it on `Media`.
- Environment variables: `PAYLOAD_URL` for the CMS API and optional `SITE_URL` override for canonical links and the sitemap in `apps/web` (Vercel otherwise uses `VERCEL_PROJECT_PRODUCTION_URL`); `DATABASE_URL` and `PAYLOAD_SECRET` for `apps/cms`.
- Remote images: the CMS host must be listed in `image.remotePatterns` in `apps/web/astro.config.mjs` (today any `http://localhost` port, so the local CMS can run on another port). Add the production CMS or storage host in Phase 5.
- Local database: Postgres runs in Docker (`cms-postgres-1`, volume `cms_pgdata`). If Payload says "There was an error initializing Payload", the container has usually stopped: run `docker compose up -d postgres` in `apps/cms`.
- Port clash: another local project may already use 3000 and 4321. Then run the CMS with `pnpm dev -p 3001` in `apps/cms` and the site with `PAYLOAD_URL=http://localhost:3001 pnpm dev --port 4322` in `apps/web` (also for `pnpm build`).
- Link-preview card: edit `apps/cms/seed/og-card/card.html`, run `node seed/og-card/render.cjs` in `apps/cms` to make `og-card.png` (1200×630), then upload it in Media and pick it in the SEO tab. The current card (`robert-ducusin-og-cobalt.png`, media 38) uses the v11 colours. The older sage card was deleted on 2026-11-27.
- Project pages look up their project in the page, not in `getStaticPaths`: `astro dev` caches `getStaticPaths`, so data passed from it goes stale until a restart.
- Tech stack logos: each logo is an SVG in `apps/web/public/icons`, with its source and licence in `icons-credits.json`. To add a tool with a new logo, add the file there first, then its name to the `icon` options in `apps/cms/src/globals/Site.ts`. `seed/seed-tech-stack.ts` fills an empty list; `seed/seed-tech-stack-more.ts` adds JavaScript, PHP, WordPress, MySQL and Claude Code; both leave admin edits alone.
- Design hook: Impeccable checks UI files after each edit (settings in `.impeccable/config.json`; turn off with `/impeccable hooks off`). One deliberate exception: the cream-palette check is off for `apps/cms/seed/og-card/card.html`.
- Adding projects in bulk: put screenshots (1496×720) in a folder, list them in `apps/cms/seed/projects.json`, then run `SEED_IMAGES=<folder> pnpm payload run seed/seed-projects.ts` in `apps/cms`.
- Motion respects `prefers-reduced-motion`; anything that only appears with JavaScript (such as the index toggle) must leave the content fully visible without it.

## 12. Related artifacts

- Visual plan (private page): https://claude.ai/artifact/VXseQFuE3wEY3eTytX2tos
- Design mockup (private canvas): https://claude.ai/artifact/5WAmyEXAkZdVRhVJk2Y1ap. Matches the live home page as of 2026-11-27: Robert Ducusin's copy, the four featured projects and all 34 in the A to Z index, the portrait, the two marquees, About with the tech stack, and the Chalk / Charcoal / Cobalt colours. It is a snapshot: later edits in Payload do not reach it. A second artboard shows the project page (P. Cutajar, with Arts Council Malta and AA Travel as previous and next). Since then the live site has moved on: the marquees are gone (v16) and the project page uses the 70/30 split with a contained cover (v15), so both artboards are out of date.
- Original single-file layout: `~/Documents/Codex/2026-11-11/cre/outputs/index.html`
