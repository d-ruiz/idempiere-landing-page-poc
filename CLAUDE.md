# CLAUDE.md — iDempiere Website Rebuild

## Project Overview

This is the official website for **iDempiere**, a powerful open-source enterprise application platform. It is not a product page — it is a community hub. The goal is not to sell, but to:

1. Demonstrate that iDempiere is **robust, mature, and actively maintained** after more than a decade
2. Show the **community** behind the project: active, skilled, welcoming
3. Make it unmistakably clear that this is **100% free and open source** — no open-core, no vendor lock-in, no tricks
4. Encourage people to **join the community and contribute**
5. Promote **donations** as a key way to sustain the project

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
- **Styling:** Tailwind CSS v4, wired through the `@tailwindcss/vite` plugin in `astro.config.mjs` (not the `@astrojs/tailwind` integration)
- **Language:** TypeScript
- **Icons:** inline SVG, hand-written in each component. No icon library is installed.
- **Fonts:**
  - Display: `Cabinet Grotesk` (Fontshare) — bold, confident, not corporate
  - Body: `Satoshi` (Fontshare) — clean, readable, modern
- **Build-time data:** `src/lib/github.ts` fetches GitHub stats at build time (`getRepoStats`, `getTopContributors`). See "Build-Time GitHub Data" below.
- **Animations:** Subtle scroll-reveal using Intersection Observer. Respect `prefers-reduced-motion`. One implementation exists — the stat count-up in `TrustCommunity.astro`. Treat it as the reference pattern.

### Not built yet

Do not assume these exist just because they are described further down:

- **Content Collections** — there is no `src/content/` and no `src/content/config.ts`. `Showcase.astro` is a hardcoded `STORIES` const. Blog does not exist.
- **Routes** — only `index.astro`, `download.astro`, `donate.astro` and `design-test.astro` exist. Every other `navLinks` destination (`/about/*`, `/community/*`, `/develop/*`, `/support/*`, `/blog`) is currently a dead link.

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

Logo | About ▾ | Community ▾ | Develop ▾ | Support ▾ | Blog | [Get iDempiere →]
**"Get iDempiere →"** is the only CTA button in the nav. No donation button — donations live exclusively in the homepage section where context justifies the ask.

**About** — click-triggered panel with two columns:
- Left column "Why iDempiere": Community Governed, No Vendor Lock-in, OSGi Platform, Proven & Audited
- Right column "Explore": Solutions, Showcase
- Panel footer tagline: "Used as a full ERP out of the box — or as a foundation to build your own enterprise apps."

**Community** submenu — current 8 community pages

**Develop** submenu — current Build pages. Label is "Develop" to signal this is for builders and contributors, not just end-users.

**Support** submenu — current 3 support pages

**Blog** — standalone link, no submenu

On mobile: hamburger icon. Full-screen or bottom-sheet drawer with accordion sections for each submenu. "Get iDempiere →" pinned at the bottom of the drawer.

Dropdown behavior: click-triggered only, never hover. Panels close on outside click or Escape key. Keyboard navigable (arrow keys between items, Tab to move between top-level items).

### Homepage Sections (in order)

`src/pages/index.astro` renders exactly six sections. `Nav` and `Footer` come from `src/layouts/Base.astro`, not from the page.

The page was deliberately consolidated from nine sections down to these six. The rules that drove it are standing guidance — hold the line on them:

- **Each claim is made once**, in the section that owns it. If you catch yourself restating "no lock-in" or "community governed" in a new section, fold it into the value card that already owns it instead.
- **Vary the rhythm.** Not every section gets the eyebrow + h2 + body triplet, and section padding deliberately differs (Trust & Community and Contribute & Donate breathe wider; Core Values is tighter).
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
- The four stats are Years active, Countries represented, Median users (largest deployment), Have contributed back. Sourced from the 2025 community survey except years active, which is computed. No copy beyond numbers and labels — let them speak.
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
- Real deployment stories, each with monogram, label, summary, outcome, optional quote
- Must include at least one non-ERP (platform) use case
- Currently a hardcoded `STORIES` const — no content collection behind it yet

#### 6. Contribute & Donate — `ContributeDonate.astro`
Merged from the old Get Involved + Support the Project. One heading frames both: contribute time or money.

- Two paths side by side: **Contribute** (5 routes in: code, docs, testing, community support, translation/design/events) and **Donate**
- Framing: "iDempiere is free because people choose to keep it that way"
- Donate column explains what donations fund, from `FUNDS` in `src/data/donate.ts` (development incl. a share to the core team, infrastructure, promotion and events). These mirror the real idempiere.org donate page. Never add a use of funds it does not state. Warm visual treatment — grateful, not a fundraising campaign.
- **Exactly one CTA per column**: "Join the Community" and "Donate to iDempiere". Donations stay here, never in the nav.

#### Footer — `Footer.astro` (via `Base.astro`)
- Full nav tree in columns (where the subpages live without crowding the header)
- Logo + one-line mission statement (uses `YEARS_ACTIVE`)
- License info (GPL v2) + an icon row (44px tiles in the brand column, under the CTA) of official channels from `socialLinks` in `navLinks.ts`: GitHub, YouTube, LinkedIn, Facebook, Mattermost, Google Groups. Single-color inline SVG, each with an `aria-label` and `title`. X/Twitter is deliberately not listed.
- "Get iDempiere" repeated once as a footer CTA
- Copyright

---

## Key Pages (beyond homepage)

These exist but the homepage wireframe is the priority. Build these after the homepage is approved:

- `/about/why-idempiere`
- `/about/solutions`
- `/about/showcase` — must include both ERP deployments AND custom app builds
- `/community/*` — 7 pages
- `/develop/*` — 3 pages (formerly "Build")
- `/support/*` — 3 pages
- `/blog` — uses Content Collections
- `/donate` — dedicated donation page expanding on homepage section

---

## Astro-Specific Implementation Notes

### Data sources

- **`src/data/project.ts`** — `FOUNDING_YEAR` (2011) and `YEARS_ACTIVE`, computed at build time. **Never hardcode a year count in copy.** Import `YEARS_ACTIVE`. Consumers: `Hero.astro` (badge text + aria-label), `Footer.astro` (mission line), `trustProof.ts` (the years-active stat). Because this is a static build, the value freezes at build time — the site must be rebuilt at least once a year to stay accurate.
- **`src/data/trustProof.ts`** — `TRUST_STATS` and `TRUST_ORGANIZATIONS` (14 orgs). Stats come from the 2025 community survey (88 respondents) and are the single source of truth. Do not duplicate a stat's value elsewhere in a derived field.
- **`src/data/contributors.json`** — committed snapshot of the top 20 contributors. Keys: `capturedAt`, `source`, `contributors`.
- **`src/data/navLinks.ts`** — nav trees shared by `Nav.astro` and `Footer.astro`, plus `socialLinks` for the footer icon row.
- **`src/data/donate.ts`** — `FUNDS`, PayPal donation links, financial report and sponsor URLs. Shared by `ContributeDonate.astro` and `/donate`. Sourced from idempiere.org/donate.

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

### Content Collections — not built

There is no `src/content/`. When adding it, define in `src/content/config.ts`:
- `blog` collection — posts with title, date, author, tags, excerpt
- `showcase` collection — entries with title, description, category (`erp` | `platform`), country, logo

`Showcase.astro` currently holds its stories in a local const and would migrate to the `showcase` collection.

### Routing

**What exists today:** `src/pages/index.astro`, `download.astro`, `donate.astro`, and `design-test.astro` (a standalone design-system reference page that does not use `Base.astro`). Every other nav and footer link to the routes below is currently dead — the nav trees in `navLinks.ts` are built out ahead of the pages.

Planned tree:

```
src/pages/
  index.astro          ← Homepage (built)
  download.astro       ← Get iDempiere (built)
  donate.astro         ← Dedicated donation page (built)
  blog/
    index.astro
    [slug].astro
  about/
    why-idempiere.astro
    solutions.astro
    showcase.astro
  community/
    index.astro
    [slug].astro
  develop/
    index.astro
    [slug].astro
  support/
    index.astro
    [slug].astro
```

### SEO

- `@astrojs/sitemap` is configured in `astro.config.mjs`; `site` is set to `https://idempiere.org`
- Preserve URL slugs from the current WordPress site where possible to avoid losing search equity
- Every page: `<title>`, `<meta name="description">`, Open Graph tags
- SEO lives in `src/layouts/Base.astro` — it takes `title`/`description`/optional `image` props (Open Graph + Twitter card) and derives the canonical URL from `Astro.site`. There is no `SEO.astro` component; pass props to `Base` instead of building one.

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
- [ ] Donation section has context, not just a button
- [ ] Showcase includes at least one non-ERP use case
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

- **GitHub repo:** https://github.com/idempiere/idempiere
- **Current site:** https://idempiere.org
- **Wiki:** https://wiki.idempiere.org
- **Community forum:** https://groups.google.com/g/idempiere
- **Mattermost:** https://mattermost.idempiere.org
- **Docs:** https://docs.idempiere.org
- **Migration notes:** https://wiki.idempiere.org/en/Migration_Notes
