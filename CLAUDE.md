# CLAUDE.md — iDempiere Website Rebuild

## Project Overview

This is the official website for **iDempiere**, a powerful open-source enterprise application platform. It is not a product page — it is a community hub. The goal is not to sell, but to:

1. Demonstrate that iDempiere is **robust, mature, and actively maintained** after more than a decade
2. Show the **community** behind the project: active, skilled, welcoming
3. Make it unmistakably clear that this is **100% free and open source** — no open-core, no vendor lock-in, no tricks
4. Encourage people to **join the community and contribute**
5. Promote **sponsorship** as a key way to sustain the project

iDempiere is used both as a **full ERP/CRM/SCM system out of the box** and as a **low-code enterprise application framework** for companies that build custom enterprise software on top of it (not ERP). Both audiences must feel seen on the homepage.

---

## Brand & Identity

### Brand Colors
- **Primary:** `#1074b4` (iDempiere Blue)
- **White:** `#ffffff`
- Build the palette around these two anchors. Derive neutrals (surfaces, borders, text) and accents from the primary blue using OKLCH for perceptually accurate tints and shades.

### Core Values (design and copy must reflect these)
- **Freedom** — No lock-in, no vendor control, no restrictions. GPL v2 licensed.
- **Community** — Supported by a worldwide network of skilled contributors, developers, implementors, and end-users.
- **High Quality** — Proven in production. Has passed compliance audits in many countries.
- **Flexibility** — The software adapts to the business — not the other way around. Highly customizable via OSGi plugin architecture.

### Mission (use as copy inspiration, do not copy verbatim)
> "To help companies around the world to grow with freedom. We focus on high-quality code and a culture that supports, recognizes, and respects our great community."

### Value Proposition (use as copy inspiration, do not copy verbatim)
> "iDempiere helps organizations grow with freedom by providing high-quality enterprise software without restrictions, made by a worldwide community of highly skilled members."

### Tone
- Professional but human — this is a community project, not a SaaS startup
- Confident without being salesy
- Honest and direct — no hype, no vague claims
- Welcoming to newcomers, respectful of experts
- Avoid: "seamlessly", "streamline", "powerful solution", "unlock", "revolutionize"
- Avoid em dashes (—). Use short sentences or periods instead.

---

## Tech Stack

- **Framework:** Astro 7 (`^7.1.0`)
- **Node:** `>=22.23.4` (Astro 7's minimum, also in `engines`). `.nvmrc` pins 22.24.0: run `nvm use` in a shell that still has an older Node on its PATH.
- **Styling:** Tailwind CSS v4, wired through the `@tailwindcss/vite` plugin in `astro.config.mjs` (not the `@astrojs/tailwind` integration)
- **Language:** TypeScript
- **Icons:** inline SVG, hand-written in each component. No icon library is installed.
- **Fonts:**
  - Display: `Cabinet Grotesk` (Fontshare) — bold, confident, not corporate
  - Body: `Satoshi` (Fontshare) — clean, readable, modern
- **Build-time data:** `src/lib/github.ts` fetches GitHub stats at build time (`getRepoStats`, `getTopContributors`). See "Build-Time GitHub Data" below.
- **Animations:** Subtle scroll-reveal using Intersection Observer. Respect `prefers-reduced-motion`. One implementation exists — the stat count-up in `TrustCommunity.astro`. Treat it as the reference pattern.

### Migrated from WordPress (2026-12)

Every page of the old WordPress idempiere.org has a home on this site, and every nav and footer link resolves. See "Routing" for the route list and "WordPress migration" for the scripts and redirects. The only old page not ported is `/privacy-policy` (deliberately skipped; it returns 404).

---

## Design System

### Color Palette (OKLCH-based)

Build from `#1074b4` as the primary anchor and white as the surface anchor.

```css
:root {
  /* Primary (iDempiere Blue) */
  --color-primary:           #1074b4;
  --color-primary-hover:     #0d5f9a;
  --color-primary-active:    #0a4a7a;
  --color-primary-highlight: #d0e6f5;

  /* Surfaces — warm-neutral, clean */
  --color-bg:             #f8f9fb;
  --color-surface:        #ffffff;
  --color-surface-2:      #f2f5f9;
  --color-surface-offset: #e8edf4;
  --color-divider:        #dce3ec;
  --color-border:         #cdd6e2;

  /* Text */
  --color-text:           #14202e;
  --color-text-muted:     #4a6077;
  --color-text-faint:     #8da3b8;
  --color-text-inverse:   #ffffff;

  /* Semantic */
  --color-success:        #2d7d46;
  --color-warning:        #a05c10;
  --color-error:          #b02a2a;
}

```

The site is **light-only, on purpose**. Dark mode was built and then removed (2026-11). Do not add `[data-theme]` rules or a theme toggle back.

### Typography Tokens

```css
:root {
  --font-display: 'Cabinet Grotesk', 'Helvetica Neue', sans-serif;
  --font-body:    'Satoshi', 'Inter', sans-serif;

  --text-xs:   clamp(0.75rem,  0.7rem  + 0.25vw, 0.875rem);
  --text-sm:   clamp(0.875rem, 0.8rem  + 0.35vw, 1rem);
  --text-base: clamp(1rem,     0.95rem + 0.25vw, 1.125rem);
  --text-lg:   clamp(1.125rem, 1rem    + 0.75vw, 1.5rem);
  --text-xl:   clamp(1.5rem,   1.2rem  + 1.25vw, 2.25rem);
  --text-2xl:  clamp(2rem,     1.2rem  + 2.5vw,  3.5rem);
  --text-3xl:  clamp(2.5rem,   1rem    + 4vw,    5rem);
}
```

### Spacing (4px base)

Use standard 4px spacing tokens: `--space-1` (4px) through `--space-32` (128px).

---

## Site Architecture

### Navigation (6 top-level items)

Logo | About ▾ | Community ▾ | Develop ▾ | Support ▾ | Blog | ♥ Become a sponsor | [Get iDempiere →]
**"Get iDempiere →"** is the only CTA button in the nav. "♥ Become a sponsor" is a plain text link styled like the other nav links (only the heart is blue), never a button. Every comparable project (Godot, Django, KDE, Krita, LibreOffice) keeps one quiet giving link in its header; it was added on 2026-12-11 because giving was too hard to find.

**About** — click-triggered panel with two columns:
- Left column "Why iDempiere": Community Governed, No Vendor Lock-in, OSGi Platform, Proven & Audited
- Right column "Explore": Solutions, Showcase, FAQ
- Panel footer tagline: "Used as a full ERP out of the box — or as a foundation to build your own enterprise apps."

**Community** submenu: Get Involved, Chat and Forums, Contributors, Organizations, Sponsors, Events, Code of Conduct, Governance (8 items; Sponsors lives at `/sponsors`. The `/community` index is not in the menu)

**Develop** submenu: Developer Guide, Plugin Development, Contributing. Label is "Develop" to signal this is for builders and contributors, not just end-users.

**Support** submenu: Documentation, Bug Tracker, Professional Support (plus a `/support` index that is not in the menu)

**Blog** — standalone link, no submenu

On mobile: hamburger icon. Full-screen or bottom-sheet drawer with accordion sections for each submenu. A "♥ Become a sponsor" drawer link after Blog. "Get iDempiere →" pinned at the bottom of the drawer.

Dropdown behavior: click-triggered only, never hover. Panels close on outside click or Escape key. Keyboard navigable (arrow keys between items, Tab to move between top-level items).

### Homepage Sections (in order)

`src/pages/index.astro` renders exactly six sections. `Nav` and `Footer` come from `src/layouts/Base.astro`, not from the page.

The page was deliberately consolidated from nine sections down to these six. The rules that drove it are standing guidance — hold the line on them:

- **Each claim is made once**, in the section that owns it. If you catch yourself restating "no lock-in" or "community governed" in a new section, fold it into the value card that already owns it instead.
- **Vary the rhythm.** Not every section gets the eyebrow + h2 + body triplet, and section padding deliberately differs (Trust & Community and Contribute & Sponsor breathe wider; Core Values is tighter).
- **One destination per path.** No two links to the same content in one section.

#### 1. Hero — `Hero.astro`
- Headline: broad enough to cover both ERP and platform use cases
- Sub-copy: one sentence acknowledging the dual nature (ERP out-of-the-box OR build your own enterprise apps on the platform)
- Primary CTA: "Get iDempiere". Secondary CTA: "Explore the Community" (ghost button)
- Live maturity badge: `v[latest] · {YEARS_ACTIVE}+ years active · [N] contributors · GPL v2`, all resolved at build time
- No stock photography. Uses an inline SVG architecture diagram reflecting the OSGi/modular metaphor.

#### 2. Trust & Community — `TrustCommunity.astro`
Merged from the old Trust Bar + Community Spotlight. Proof and the people behind it belong together; split apart they restated each other.

- Two sub-columns: **left** = stats + organization tiles, **right** = contributor list
- The four stats are Years active, Countries downloading iDempiere, Median users (largest deployment), Have contributed back. Years active is computed, countries comes from SourceForge download stats at build time (see "Build-Time SourceForge Data"), the other two from the 2025 community survey. No copy beyond numbers and labels — let them speak.
- Stat values count up on scroll (see "Animations"). Contributor rows are avatar + login + commit count, from `getTopContributors(15)`.
- Degrades to a **single column** when contributor data is unavailable, rather than rendering an empty half.
- **No activity/commit/ticket feed.** It was built and deliberately removed. Do not reintroduce one.

#### 3. How People Use iDempiere — `HowPeopleUse.astro`
- Two cards: "As an ERP system" and "As a development platform"
- ERP card: full-featured ERP/CRM/SCM, production-proven, audit-ready
- Platform card: OSGi framework, low-code enterprise app builder, bring your own business logic
- Resolves the dual-audience tension cleanly and immediately

#### 4. Core Values — `CoreValues.astro`
Also carries the open-source promise, which used to be its own section. The promise's claims now live inside the value cards that own them:

- **Freedom** — no paid tier, no paid plugins in the core, nothing held back. Carries the license link (GPL v2).
- **Community** — no single company controls the roadmap; decisions made in the open. Carries the governance link.
- **High Quality** — proven in regulated industries. Compliance audits passed in multiple countries.
- **Flexibility** — adapts to your processes. Built on OSGi, so nothing is hardcoded.

Do not add a separate "Open Source Promise" section back. Avoid icon-in-colored-circle layout; typography-led cards.

#### 5. Showcase — `Showcase.astro`
- Real deployment stories, each with label, summary, outcome, optional quote and optional `media`
- Three stories, those marked `homepage` in `STORIES`: Palich leads with its testimonial video, U Palicha and ISO 22000 sit beside each other as photo cards. Stories without a photo (Triniti, the basketball live ticker) are only on `/about/showcase`; the homepage looked worse with them (user decision, 2026-12).
- Media is real project material only, never stock: the video, photos from the stories' blog posts (copied into `src/assets/showcase`), and for the anonymous platform story the `StoryDiagram.astro` illustration (used on `/about/showcase`).
- Videos go through `VideoFacade.astro`: a link to youtube.com over a self-hosted poster, swapped for a youtube-nocookie player on click. Never embed a YouTube iframe directly; nothing should load from YouTube before someone presses play.
- No platform (non-ERP) story here: the platform use is covered by How People Use iDempiere, and the platform story lives on `/about/showcase`
- Stories come from `STORIES` in `src/data/showcase.ts`, shared with `/about/showcase` (which opens with the same video)

#### 6. Contribute & Sponsor — `ContributeSponsor.astro`
Merged from the old Get Involved + Support the Project. One heading frames both: contribute time or money.

- Two paths side by side: **Contribute** (5 routes in: code, docs, testing, community support, translation/design/events) and **Sponsor**
- Framing: "iDempiere is free because people choose to keep it that way"
- Sponsor column explains what sponsorship funds, from `FUNDS` in `src/data/sponsorship.ts` (development incl. a share to the core team, infrastructure, promotion and events). These mirror the old idempiere.org donate page. Never add a use of funds it does not state. Warm visual treatment — grateful, not a fundraising campaign.
- The sponsor column is headed "Support the project" and ends with a line of real counts from `ACTIVE_SPONSOR_COUNT` / `ACTIVE_SPONSOR_COUNTRIES` (`src/data/sponsors.ts`), linking the sponsors page and the financial reports.
- **Exactly one CTA per column**: "Join the Community" and "Become a sponsor". Other links in the column are text links.

#### Where the site asks for sponsorship

Wording: the project says **"sponsor" and "sponsorship", never "donate" or "donation"** (team decision, 2026-12-18). Short links say **"Become a sponsor"** ("Support" already names the help menu). PayPal givers are "PayPal sponsors". Headings and sentences use the "support the project" framing. Only PayPal's own URLs and the `/short-donate` path still say "donate". Historical blog post wording is left as written. The ask appears only where it is calm and earned:

- Nav and footer text links (see above), the homepage sponsor column, and `/sponsor`.
- `SponsorNote.astro`, a tinted aside with one text link, at the end of `/download` and `/download/releases`: the moment someone has just been given something.
- One muted line after every blog post (`blog/[...slug].astro`, outside the Markdown body), and a "Build a business on iDempiere?" section on `/support/professional`.
- `/sponsor` credits recent PayPal sponsors by name (`SponsorList` with `ACTIVE_PAYPAL_SPONSORS`).
- `/short-donate`, the "Donate" widget inside iDempiere itself (see "Key Pages"). It reaches people actively using iDempiere, so it speaks to them directly.

Never: pop-ups, banners (sticky or dismissible), countdowns, fake urgency, a sponsor button styled like the primary CTA, or a funding goal or progress bar the project has not supplied.

#### Footer — `Footer.astro` (via `Base.astro`)
- Full nav tree in columns (where the subpages live without crowding the header)
- Logo + one-line mission statement (uses `YEARS_ACTIVE`)
- License info (GPL v2) + an icon row (44px tiles in the brand column, under the CTA) of official channels from `socialLinks` in `navLinks.ts`: GitHub, YouTube, LinkedIn, Facebook, Mattermost, Google Groups. Single-color inline SVG, each with an `aria-label` and `title`. X/Twitter is deliberately not listed.
- "Get iDempiere" repeated once as a footer CTA, with a "♥ Become a sponsor" text link under it (it is not in the Support column: there "Support" means getting help)
- Copyright

---

## Key Pages (beyond homepage)

All built. Rules that still apply when changing them:

- `/about/showcase` must include both ERP deployments and custom app builds
- `/support/professional` lists only organizations already on `/community/organizations` with a service role. No new claims about any company.
- `/sponsors` and `/financial-reports` list only what the project publishes. Never add a sponsor or report it has not.
- `/short-donate` is not a site page: it is the "Donate" panel of the iDempiere home dashboard, which every install since 8.2 embeds as `<iframe src="https://www.idempiere.org/short-donate/" style="...height:450px">` (migration `i8.2z/202109161712_IDEMPIERE-4906.sql`). That iframe cannot change in existing installs, so: never redirect or remove the URL (its copy says "sponsor", its path stays), it must fit 450px high in a ~200px column without scrolling (and look right maximized), links open a new tab (`<base target="_blank">`), no JS and no third-party requests (no font CDN), and framing must stay allowed (no `X-Frame-Options`/`frame-ancestors` on that path). Standalone: no `Base`, `noindex`, out of the sitemap.
- Pages with no WordPress source (e.g. a new events, policy or governance page): ask before writing anything, and build only from facts the project supplies.

---

## Astro-Specific Implementation Notes

### Data sources

- **`src/data/project.ts`** — `FOUNDING_YEAR` (2011) and `YEARS_ACTIVE`, computed at build time. **Never hardcode a year count in copy.** Import `YEARS_ACTIVE`. Consumers: `Hero.astro` (badge text + aria-label), `Footer.astro` (mission line), `trustProof.ts` (the years-active stat). Because this is a static build, the value freezes at build time — the site must be rebuilt at least once a year to stay accurate.
- **`src/data/trustProof.ts`** — `TRUST_STATS` and `TRUST_ORGANIZATIONS` (13 orgs). Median deployment and contributed back come from the 2025 community survey (88 respondents); the countries value there is only the SourceForge fallback. This file is the single source of truth for the stats. Do not duplicate a stat's value elsewhere in a derived field.
- **`src/data/contributors.json`** — committed snapshot of the top 20 contributors. Keys: `capturedAt`, `source`, `contributors`.
- **`src/data/navLinks.ts`** — nav trees shared by `Nav.astro` and `Footer.astro`, plus `socialLinks` for the footer icon row.
- **`src/data/contribute.ts`** — contribution areas and their verified links: `HOMEPAGE_PATHS` (the homepage's 5) and `AREAS` (the full list on `/community/get-involved`). Sourced from idempiere.org/makeidempiere. Only link Mattermost channels the official site names.
- **`src/data/solutions.ts`** — `IMPLEMENTORS`: 26 real solutions from 7 implementors, sourced from idempiere.org/solutions. Never add an entry that isn't from that source or confirmed by the implementor. Each entry has a preview image in `src/assets/solutions` (downloaded by `scripts/fetch-solution-images.mjs`). `/about/solutions` renders them alphabetically and then shuffles the cards and implementors in the browser on every load, as the old site did, so no implementor is favored. Keep it that way: do not sort them editorially or shuffle them at build time, which would freeze one order until the next deploy.
- **`src/data/sponsorship.ts`** — `FUNDS`, PayPal sponsorship links (`SPONSORSHIP_OPTIONS`, `ONE_TIME_SPONSORSHIP`), `FINANCIAL_REPORTS` (the PDFs, served from `public/wp-content/uploads/` at their old paths), and the sponsor, sponsors and report page URLs. Shared by `ContributeSponsor.astro`, `/sponsor` and `/short-donate`. Sourced from the old idempiere.org/donate.
- **`src/data/organizations.ts`** — `ORG_PROFILES` (url, roles, about) keyed by `TRUST_ORGANIZATIONS` names, and `orgId()` for their anchors on `/community/organizations`. Pages throw at build time if an organization has no profile.
- **`src/data/community.ts`** — core team, founders, contributors, support channels and the code of conduct URL, from the old contributors, founders and forums pages.
- **`src/data/showcase.ts`** — `STORIES` (homepage + `/about/showcase`), awards and the testimonial.
- **`src/data/events.ts`** — data for `/community/events`. `CONFERENCES`: one entry per world conference edition, newest first, with its blog posts, YouTube talks playlist and photos (files in `src/assets/events/<edition id>/`, resolved by `src/lib/events.ts`; the build throws on a missing file). The first photo is the large mosaic tile, the next four the small ones, the rest are lightbox-only. Editions with one photo render in the "Earlier conferences" row. `CONFERENCE_VIDEOS`: the Watch strip (posters self-hosted in `src/assets/events/posters/`, a 9:16 `aspect` for Shorts). `EVENT_GROUPS`: Hacktoberfest and community days, blog post ids plus optional photos. New event photos must be real, resized to ≤2400px and **stripped of metadata (EXIF/GPS)** before committing. Alt text describes the scene and never names someone a blog post does not. The mosaic and lightbox are `EventGallery.astro` (native `<dialog>`, scroll-snap, works as plain image links without JS). No carousel.
- **`src/data/releases.ts`** — `STABLE`, `DEVELOPMENT` and `ARCHIVE` installer links (SourceForge). `/download/releases` warns at build time when `STABLE.version` falls behind GitHub's latest `release-N` branch: update it then.
- **`src/data/sponsors.ts`** — developer sponsors, PayPal sponsors and infrastructure sponsors, from idempiere.org/sponsors.
- **`src/data/faq.ts`** — `FAQS` for `/about/faq`, its `FAQPage` structured data and `/llms-full.txt`. Every answer links its source (a page on this site, the docs or the repo). Never add a claim that is not published on one of them. Versions and years come from `releases.ts` / `project.ts`. Anchor ids are linked from outside: keep them stable.
- **`src/data/project.ts`** also holds `SITE_DESCRIPTION`, the one-sentence definition of iDempiere (default meta description, structured data, `/llms.txt`), plus `REPO_URL` and `LICENSE_URL`.

### Build-Time GitHub Data

`src/lib/github.ts` exports two functions, both awaited in component frontmatter:

- **`getRepoStats()`** — `{ latestRelease, contributors }`.
  - `latestRelease` is the latest **stable** version, e.g. `v13`. iDempiere publishes no GitHub Releases. Each version is a `release-N` branch, so it reads `git/matching-refs/heads/release-` and takes the highest. Master is the next version in development and is deliberately not shown.
  - `contributors` is the total on **master**, from the `Link` header's `rel="last"` page. The `/contributors` endpoint counts the default branch, so it warns at build time if that stops being `master`.
  - Each field falls back to the `FALLBACK` const **on its own** (`Promise.allSettled`), so one failed request does not discard the other. The fallback contributor count is a verified lower bound (named accounts only), so "N+" stays true. It does **not** use the snapshot.
- **`getTopContributors(count)`** — top contributors to master. On any failure (non-ok, empty, throw) returns `snapshot.contributors.slice(0, count)` from `contributors.json`. Avatars are normalized to `?s=120` for a 40px slot.

**Rate limiting — read this before touching the fetch layer.** Both functions send `Authorization: Bearer $GITHUB_TOKEN` when it is set (any token, no scopes needed). Put it in `.env` (gitignored; read via `import.meta.env`, and by the refresh script via `node --env-file-if-exists`) or export it in the environment. That raises the limit from 60 to 5000 requests/hour. Without it, builds are unauthenticated, and hitting the 60/hour limit is routine during local dev because the dev server re-renders on every save. The committed snapshot is what keeps a rate-limited build correct — it is not decoration. Set `GITHUB_TOKEN` in CI.

Refresh the snapshot with:

```bash
npm run refresh:contributors
```

`scripts/refresh-contributors.mjs` reads the official API first (so the snapshot matches what a normal build renders), honors `GITHUB_TOKEN`, and falls back to `github.com/.../graphs/contributors-data` — a different host with a separate rate budget. That fallback attributes commits slightly differently (it disagreed with the API by up to ~40% on some counts), so it warns when used and is a last resort.

### Build-Time SourceForge Data

`src/lib/sourceforge.ts` exports `getDownloadCountries()`: the number of countries that downloaded the stable release (`STABLE.version` and `STABLE.released` from `releases.ts`, up to the build date), from SourceForge's `files/<version>/stats/json` endpoint. No auth. Memoized per process, 10 s timeout. On any failure or an empty result it warns and returns `FALLBACK_DOWNLOAD_COUNTRIES`, a value SourceForge actually reported (update it with its date when you check it). It follows `STABLE`, so after a new LTS the count restarts from that release's date and will be small for its first weeks.

### Content Collections

Defined in `src/content.config.ts`:

- **`blog`** — `src/content/blog/YYYY-MM-DD-slug/index.md`, images next to each post. Frontmatter: `title`, `slug` (`YYYY/MM/DD/slug`, which becomes the URL `/blog/YYYY/MM/DD/slug/`, same as WordPress), `date`, `updated?`, `author`, `categories`, `tags`, `excerpt`, `cover?`, `coverAlt?`, `wpId?`. Helpers in `src/lib/blog.ts` (`getPosts`, `postHref`, `postHrefBySlug`, date formatting). Rendered inside `src/components/Prose.astro`, the shared markdown typography.
- **`repoDocs`** — the repo's `CODE_OF_CONDUCT.md`, fetched from GitHub at build time, falling back to `src/data/snapshots/CODE_OF_CONDUCT.md` with a warning. Used by `/community/code-of-conduct`.

### Routing

```
src/pages/
  index.astro  download.astro  sponsor.astro  sponsors.astro  financial-reports.astro
  404.astro  short-donate.astro
  rss.xml.ts  llms.txt.ts  llms-full.txt.ts
  about/      why-idempiere  solutions  showcase  faq
  community/  index  get-involved  channels  contributors  organizations
              events  code-of-conduct  governance
  develop/    guide  plugins  contributing
  download/   releases  try
  support/    index  docs  bugs  professional
  blog/       index  [...slug]
```

`short-donate` is the iDempiere dashboard widget (see "Key Pages"): it does not use `Base.astro` and is excluded from the sitemap.

**Layouts:** content pages use `src/layouts/Page.astro` (wraps `Base`; props `title`, `description`, `heading`, `eyebrow?`, `lede?`, `image?`). It provides shared content classes under `.pg-body`: `pg-section`, `pg-h2`, `pg-intro`, `pg-list`, `pg-item`, `pg-item-title`, `pg-item-desc`, `pg-links`, `pg-link`, and an optional `header` slot rendered under the lede. Every page except the homepage and `short-donate` uses it. All pages share one container width, `--container` (1200px) in `global.css`; narrow the reading measure on text, never the container.

**Old URLs** (WordPress, and `/donate/*` from before the sponsorship rename) redirect via `redirects` in `astro.config.mjs`, built from two sources (see "WordPress migration"). Never redirect a path that is a real page; the config skips those automatically.

### WordPress migration

The old site was migrated through its public REST API. Scripts, in the order they were run:

- `npm run export:wp` (`scripts/wp-export.mjs`) — snapshots pages, posts, categories, tags, users and media into `wp-export/` (gitignored), plus `urls.txt`, the list of every old URL.
- `npm run import:blog` (`scripts/wp-import-blog.mjs`) — one-shot HTML to Markdown import of the posts into `src/content/blog`. Refuses to overwrite without `--force`. Posts may have been edited by hand since, so do not rerun it with `--force` casually.
- `node scripts/wp-redirects.mjs` — writes `src/data/wpRedirects.json`: older post permalinks (`/YYYY/MM/DD/slug`, `/slug`) and category and tag pages. Committed, so builds never need `wp-export/`.

`src/data/wpUrlMap.mjs` (`WP_PAGE_MAP`) is the single map of old page paths to new routes. The importer rewrites in-post links with it, and `astro.config.mjs` merges it with `wpRedirects.json` into `redirects`. When a page moves, change it there. Astro builds them as meta-refresh pages, and the `host-redirects` integration in `astro.config.mjs` writes the same map (plus `HOST_REDIRECTS`, the old sitemap URLs) to `dist/_redirects` as real 301s, both with and without a trailing slash. Cloudflare allows 2000 static rules; the build warns past that.

### Hosting

Cloudflare Workers, static assets only (`wrangler.jsonc`, no Worker script). The domain's other DNS records (wildcard, wiki, docs, mattermost…) are not part of this site.

- **Deploy:** `.github/workflows/deploy.yml` on push to `master`, weekly (keeps contributors, download countries and `YEARS_ACTIVE` fresh) and by hand. The build uses the Actions `GITHUB_TOKEN`.
- **Headers:** `public/_headers`. Every page gets `X-Frame-Options: SAMEORIGIN` except `/short-donate`, which detaches it so iDempiere installs can frame it. Keep it that way.
- **HSTS, HTTPS and www → apex** are Cloudflare dashboard settings, not files in this repo.
- Check production behavior locally with `npm run build && npx wrangler dev`.

### SEO

- `@astrojs/sitemap` is configured in `astro.config.mjs`; `site` is set to `https://idempiere.org`
- Preserve URL slugs from the current WordPress site where possible to avoid losing search equity
- Every page: `<title>`, `<meta name="description">`, Open Graph tags
- SEO lives in `src/layouts/Base.astro` — it takes `title`/`description`/optional `image` props (Open Graph + Twitter card) and derives the canonical URL from `Astro.site`. There is no `SEO.astro` component; pass props to `Base` instead of building one.
- **Structured data (JSON-LD):** builders in `src/lib/schema.ts`. `Base` always emits `Organization` + `WebSite` and merges a page's `jsonLd` prop into one `@graph`. `Page.astro` adds a `BreadcrumbList` (Home > section, when the section has its own page > page heading). The homepage adds `SoftwareApplication` + `SoftwareSourceCode`, blog posts `BlogPosting`, `/about/faq` `FAQPage`. Build nodes from the data the page renders, never hand-written JSON.
- **For AI crawlers (GEO):** `public/robots.txt` allows all crawlers, AI training and search bots included (user decision, 2026-12-11), and names the AI agents explicitly. `/llms.txt` and `/llms-full.txt` (llmstxt.org) are generated from `src/lib/llms.ts`, `SITE_DESCRIPTION`, `STABLE` and `FAQS`. When adding a top-level page, add it to `SECTIONS` in `src/lib/llms.ts`.
- **Internal links end in `/`** (`/about/faq/`, `/about/why-idempiere/#freedom`), matching the canonicals and the sitemap. Without the slash every link costs crawlers a redirect on Cloudflare. Applies to data files, components and blog Markdown alike.
- **Meta descriptions and titles:** descriptions ≤160 characters, titles ≤65 where the content allows. `SITE_DESCRIPTION` stays within that. Blog posts get theirs from `postDescription()` in `src/lib/blog.ts` (cuts the excerpt to fit, and builds a unique one for the "Hero of the month" posts, whose excerpts are shared boilerplate); long post titles drop "Blog" from the ` | iDempiere Blog` suffix.
- **RSS:** `/rss.xml` (`@astrojs/rss`), linked from `Base`. The old WordPress `/feed` redirects to it.
- **Sitemap `lastmod`:** blog posts only, from frontmatter `updated ?? date` (in `astro.config.mjs`). Other pages deliberately have none: a build date would be inaccurate.

---

## Anti-Patterns to Avoid

- No icon-in-colored-circle grids for the values section
- No 3-column symmetrical feature cards (the "SaaS template" look)
- No gradient buttons — solid primary color only
- No purple/violet/indigo color schemes
- No centered text everywhere — left-align body content, center only hero headings
- No stock photos of handshakes, offices, or diverse-team-at-laptop
- No generic hero copy ("Empowering your journey", "Unlock the power of...")
- No sticky cookie banner + sticky header + sticky footer stacking on mobile
- No colored side borders on cards
- No em dashes in copy
- No restating the same claim in a second section — fold it into the one that owns it
- No hardcoded year counts or license names in copy — import `YEARS_ACTIVE`, and the license is GPL v2
- No mock, dummy, or invented contributors. If real data is unavailable, use the snapshot or show nothing.
- No staggered stat reveals or bouncy/overshooting counters — that is the SaaS-template tell

---

## Quality Checklist Before Shipping

- [ ] Homepage renders correctly at 375px (mobile) and 1280px+ (desktop), with no horizontal overflow
- [ ] All nav dropdowns work on mobile (touch)
- [ ] Trust stats are real (fetched or manually verified against the survey)
- [ ] Years active and license are never hardcoded — years come from `YEARS_ACTIVE`, the license is GPL v2
- [ ] "Get iDempiere" is the clearest primary action on every page
- [ ] Sponsorship section has context, not just a button
- [ ] `/about/showcase` includes at least one non-ERP use case
- [ ] No placeholder content shipped, and **no invented people or fabricated data** — contributor names, avatars and counts must be real (live API or the committed snapshot), never mock
- [ ] No claim is restated across sections
- [x] GitHub data degrades gracefully when the API is rate limited — `getTopContributors` falls back to `contributors.json`, `getRepoStats` to its `FALLBACK` const per field
- [ ] `prefers-reduced-motion` respected in all animations. JS-driven motion (the count-up) needs a `matchMedia` guard — a CSS `@media` block cannot stop it
- [ ] JS-driven enhancements degrade: the real value is server-rendered and correct with no JS
- [ ] All images have `alt`, `width`, `height`, `loading="lazy"`
- [ ] Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- [ ] One `<h1>` per page, heading hierarchy never skips levels
- [x] `@astrojs/sitemap` configured
- [x] Open Graph tags (in `Base.astro`)

---

## Resources & References

- **GitHub repo (iDempiere):** https://github.com/idempiere/idempiere
- **Website repo (this project):** https://github.com/idempiere/idempiere-website
- **Current site:** https://idempiere.org
- **Wiki:** https://wiki.idempiere.org
- **Community forum:** https://groups.google.com/g/idempiere
- **Mattermost:** https://mattermost.idempiere.org
- **Docs:** https://docs.idempiere.org
- **Migration notes:** https://wiki.idempiere.org/en/Migration_Notes
