# Graph Report - docs  (2026-12-04)

## Corpus Check
- 1 files · ~6,037 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 209 nodes · 372 edges · 10 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.83)
- Token cost: 86,739 input · 0 output

## Community Hubs (Navigation)
- Plan, Architecture and History
- Project Cover and Mockup
- Content Model and Decisions
- Globals and Seeds
- Navigation and Project Template
- Conventions and Hosting
- Home Page and Hero
- Colour System
- SEO, Accessibility and 404
- Project Bar and Selected Work

## God Nodes (most connected - your core abstractions)
1. `Fieldnotes Portfolio Project Plan (draft v16)` - 43 edges
2. `Projects collection` - 16 edges
3. `Phase 4: Polish and SEO (done 2026-11-24)` - 13 edges
4. `Project page template (/work/[slug]; site header, screen-high cover-and-panel block, bar, site footer)` - 12 edges
5. `Home page (/)` - 12 edges
6. `v7 change: Phase 2 done, home renders from Payload, url and featured fields, 34 projects, compact index, sticky header, hero gradient` - 11 edges
7. `Conventions (content in CMS, scoped styles, alt text)` - 11 edges
8. `v9 change: Phase 4 done, sitemap, robots, canonical, 404, favicon, skip link, axe scan clean` - 10 edges
9. `v15 change: project page first screen split 70/30, whole screenshot contained, words pulled 100px up with fade, bar moved below first screen` - 10 edges
10. `v11 change: Chalk / Charcoal / Cobalt redesign, Cobalt hero gradient with portrait, tech stack, frosted header, Charcoal footer, Impeccable hook` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Hero gradient (Cobalt, pale blue, warm paper; 16s drift; >=1920px wide; still under prefers-reduced-motion; aria-hidden)` --semantically_similar_to--> `Panel fade from clear to Chalk (100px over the cover bottom; none on phones)`  [INFERRED] [semantically similar]
  PROJECT.md → PROJECT.md  _Bridges community 6 → community 1_
- `v14 change: project page keeps site header and footer, screen-high block under header, cover centred, bar with previous/All work/next thumbnails, mockup project page artboard` --conceptually_related_to--> `v13 change: project page is one screen without site header or footer, cover top half, scrolling panel, foot bar; progress bar hidden from screen readers`  [INFERRED]
  PROJECT.md → PROJECT.md  _Bridges community 9 → community 1_
- `scroll-padding-top (96px desktop, 130px phones) so anchors land below header` --semantically_similar_to--> `--header-h CSS variable (measured and shared by Header.astro; header wraps to two lines on phones)`  [INFERRED] [semantically similar]
  PROJECT.md → PROJECT.md  _Bridges community 1 → community 4_
- `Architecture (Payload admin to Postgres, REST API, build-time fetch, Astro static build)` --references--> `Astro <Image> optimisation of CMS media (WebP)`  [EXTRACTED]
  PROJECT.md → PROJECT.md  _Bridges community 0 → community 5_
- `Architecture (Payload admin to Postgres, REST API, build-time fetch, Astro static build)` --references--> `Decision: rendering mode (static, decided)`  [EXTRACTED]
  PROJECT.md → PROJECT.md  _Bridges community 0 → community 8_

## Hyperedges (group relationships)
- **CMS edit to static build content flow** — docs_project_cms_app, docs_project_postgres, docs_project_payload_rest_api, docs_project_payload_fetcher, docs_project_web_app, docs_project_c5_rebuild_hook [EXTRACTED 1.00]
- **Chalk / Charcoal / Cobalt 60/30/10 scheme** — docs_project_color_chalk, docs_project_color_charcoal, docs_project_color_cobalt, docs_project_design_direction [EXTRACTED 1.00]
- **Project page 70/30 first screen (v15)** — docs_project_screen_high_block, docs_project_project_cover_top_half, docs_project_project_panel, docs_project_project_panel_chalk_fade, docs_project_panel_top_padding_100, docs_project_cover_phone_height [EXTRACTED 1.00]

## Communities (10 total, 0 thin omitted)

### Community 0 - "Plan, Architecture and History"
Cohesion: 0.10
Nodes (30): Architecture (Payload admin to Postgres, REST API, build-time fetch, Astro static build), Original single-file layout index.html, Visual plan artifact (https://claude.ai/artifact/VXseQFuE3wEY3eTytX2tos), Astro section components (Header, Intro, SelectedWork, WorkIndex, About, Footer), C5: Rebuild hook on save (afterChange to deploy webhook, planned), v16 change: both marquees (Work with Me, Let's Talk!) removed and Marquee.astro deleted; footer opens on headline, v1 change: home page plus one page per project, CMS app (apps/cms, Payload 3.93 on Next 16) (+22 more)

### Community 1 - "Project Cover and Mockup"
Cohesion: 0.13
Nodes (23): AA Travel (next project on mockup artboard), Design mockup canvas (https://claude.ai/artifact/5WAmyEXAkZdVRhVJk2Y1ap; matched live home page as of 2026-11-27; snapshot; both artboards now out of date), Arts Council Malta (previous project on mockup artboard), v14 change: project page keeps site header and footer, screen-high block under header, cover centred, bar with previous/All work/next thumbnails, mockup project page artboard, v15 change: project page first screen split 70/30, whole screenshot contained, words pulled 100px up with fade, bar moved below first screen, v6 change: plain homepage screenshot shown whole in 3:2 card, Close popups, cookie banners, chat widgets and WordPress admin bar before screenshot, Even cover padding: 7% desktop, 4% phones (+15 more)

### Community 2 - "Content Model and Decisions"
Cohesion: 0.11
Nodes (20): Alex Rivera (placeholder name from the first draft; copy replaced 2026-11-25), Born Digital, C4: Public read, login to write (done), v10 change: CMS content tidy (Quote tab removed, web-developer copy, link-preview card, Web Developer role), v5 change: no gallery, shared 3:2 card, ratio unused, Not done: disciplines/descriptions drafts, Year empty, Overview and Case study empty, Home section: quote (removed in v7; CMS tab removed in v10), Later: filter home index by project type (+12 more)

### Community 3 - "Globals and Seeds"
Cohesion: 0.11
Nodes (20): C1: Projects collection (done, 34 projects), C2: Site, Header and Footer globals (done, filled in), v3 change: header and footer as own globals, v4 change: Site global as named tabs per section, Footer.email (required), Footer global, Footer.eyebrow, headline and headlineAccent, Footer.links[] (social links; email added automatically) (+12 more)

### Community 4 - "Navigation and Project Template"
Cohesion: 0.11
Nodes (21): v8 change: Phase 3 done, project pages at /work/<slug>, cards open them, live site linked from page, Header.navLinks[] (1-6 links, /#work anchors; Selected Work, Index, Contact), Home section: intro (with moving gradient), Nav label arrow (Contact ↗) hidden from screen readers, Navigation (cards/index rows open /work/<slug>; project page keeps header and footer, bar links previous, /#index, next; /#work anchors), Phase 3: Project pages (done 2026-11-24), Project page: overview and case study (rich text, inline images, shown only with content), Project page: details (project type, studio, role, year, website; empty fields left out) (+13 more)

### Community 5 - "Conventions and Hosting"
Cohesion: 0.11
Nodes (15): Astro <Image> optimisation of CMS media (WebP), Convention: bulk-add projects via projects.json and SEED_IMAGES seed run, C3: Media with required alt text, Environment variables (PAYLOAD_URL, SITE_URL, DATABASE_URL, PAYLOAD_SECRET), Convention: project pages look up their project in the page, not getStaticPaths (astro dev caches it), Media collection (alt required), Phase 5: Deploy, Convention: port clash, run CMS on 3001 and site on 4322 with PAYLOAD_URL (+7 more)

### Community 6 - "Home Page and Hero"
Cohesion: 0.14
Nodes (15): v7 change: Phase 2 done, home renders from Payload, url and featured fields, 34 projects, compact index, sticky header, hero gradient, Frosted-glass header (v11), Hero gradient (Cobalt, pale blue, warm paper; 16s drift; >=1920px wide; still under prefers-reduced-motion; aria-hidden), Hero small text #4f4f48 (5:1 instead of ~3.5:1 over gradient), Home section: header and nav (sticky), Home section: index of work (every project, A to Z), Home section: journal (removed in Phase 2), Index phone toggle: 8 rows and Show all N projects button (aria-expanded, full list without JS) (+7 more)

### Community 7 - "Colour System"
Cohesion: 0.16
Nodes (17): v11 change: Chalk / Charcoal / Cobalt redesign, Cobalt hero gradient with portrait, tech stack, frosted header, Charcoal footer, Impeccable hook, v12 change: two scrolling marquees, link-preview card recoloured for v11 (sage card deleted), design mockup matches live home page, Charcoal footer with filled Cobalt call-to-action button (v11), Chalk #f2f0ea (background, 60%), Charcoal #343631 (text, rules, dark footer, 30%), Cobalt #4668c8 (actions and one eye-catching thing, 10%), Impeccable exception: cream-palette check off for og-card/card.html, Design direction (Chalk, Charcoal, Cobalt 60/30/10; Playfair Display, DM Sans, DM Mono) (+9 more)

### Community 8 - "SEO, Accessibility and 404"
Cohesion: 0.22
Nodes (15): axe-core scan (WCAG 2.2 AA plus best practices) with no violations at 1440px and 375px, Production build outputs 36 pages and optimised WebP images, Canonical links and og:url built from SITE_URL, v9 change: Phase 4 done, sitemap, robots, canonical, 404, favicon, skip link, axe scan clean, Favicon: Chalk R on Charcoal tile with Cobalt dot #6d8ae0 (favicon.svg, .ico, apple-touch-icon; recoloured for v11), 404 page (Nothing lives here., split anchor, link to index, first four projects, noindex), Performance: 4 to 11 kB CSS and JS per page; only above-fold images load eagerly, Phase 4: Polish and SEO (done 2026-11-24) (+7 more)

### Community 9 - "Project Bar and Selected Work"
Cohesion: 0.15
Nodes (14): AdjacentProject.astro (thumbnail of cover beside Previous/Next label and name), Adjacent project thumbnail (64px, 44px on phones; its side shows direction), Previous/Next labels hidden on phones (thumbnail side shows direction), Long adjacent project names cut with an ellipsis, v13 change: project page is one screen without site header or footer, cover top half, scrolling panel, foot bar; progress bar hidden from screen readers, Home section: selected work (featured project cards), Project page bar below the first screen, just above the footer: previous project, All work centred, next project, Bar: All work exactly centred, links to /#index (+6 more)

## Knowledge Gaps
- **37 isolated node(s):** `Original single-file layout index.html`, `Visual plan artifact (https://claude.ai/artifact/VXseQFuE3wEY3eTytX2tos)`, `CMS tests: Vitest and Playwright (already configured)`, `Goals (fast, accessible, image-led; editable without code; cheap to host)`, `Footer.eyebrow, headline and headlineAccent` (+32 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 46 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Fieldnotes Portfolio Project Plan (draft v16)` connect `Plan, Architecture and History` to `Project Cover and Mockup`, `Content Model and Decisions`, `Globals and Seeds`, `Navigation and Project Template`, `Conventions and Hosting`, `Home Page and Hero`, `Colour System`, `SEO, Accessibility and 404`, `Project Bar and Selected Work`?**
  _High betweenness centrality (0.665) - this node is a cross-community bridge._
- **What connects `Original single-file layout index.html`, `Visual plan artifact (https://claude.ai/artifact/VXseQFuE3wEY3eTytX2tos)`, `CMS tests: Vitest and Playwright (already configured)` to the rest of the system?**
  _37 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Plan, Architecture and History` be split into smaller, more focused modules?**
  _Cohesion score 0.0989247311827957 - nodes in this community are weakly interconnected._
- **Why does `v7 change: Phase 2 done, home renders from Payload, url and featured fields, 34 projects, compact index, sticky header, hero gradient` connect `Home Page and Hero` to `Plan, Architecture and History`, `Content Model and Decisions`, `Navigation and Project Template`, `Conventions and Hosting`, `Project Bar and Selected Work`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `Project Cover and Mockup` be split into smaller, more focused modules?**
  _Cohesion score 0.12666666666666668 - nodes in this community are weakly interconnected._
- **Why does `Home page (/)` connect `Plan, Architecture and History` to `Globals and Seeds`, `Navigation and Project Template`, `Conventions and Hosting`, `Home Page and Hero`, `Project Bar and Selected Work`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `Content Model and Decisions` be split into smaller, more focused modules?**
  _Cohesion score 0.11067193675889328 - nodes in this community are weakly interconnected._