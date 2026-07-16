# CLAUDE.md — iDempiere Website Rebuild

## Project Overview

This is the official website for **iDempiere**, a powerful open-source enterprise application platform. It is not a product page — it is a community hub. The goal is not to sell, but to:

1. Demonstrate that iDempiere is **robust, mature, and actively maintained** after 11+ years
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
- **Freedom** — No lock-in, no vendor control, no restrictions.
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

- **Framework:** Astro 5 (latest stable)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Content:** Astro Content Collections for Blog and Showcase
- **Icons:** Lucide icons via `@lucide/astro`
- **Fonts:**
  - Display: `Cabinet Grotesk` (Fontshare) — bold, confident, not corporate
  - Body: `Satoshi` (Fontshare) — clean, readable, modern
- **Build-time data:** Fetch GitHub API stats (contributors, latest release, commit count) at build time using Astro `fetch()` in `.astro` components
- **Animations:** Subtle scroll-reveal using Intersection Observer. Respect `prefers-reduced-motion`.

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

[data-theme="dark"] {
  --color-bg:             #0d1520;
  --color-surface:        #131e2d;
  --color-surface-2:      #192637;
  --color-surface-offset: #1e2f42;
  --color-divider:        #243648;
  --color-border:         #2d4259;
  --color-text:           #c8d8e8;
  --color-text-muted:     #6b8aaa;
  --color-text-faint:     #3d5a77;
  --color-text-inverse:   #0d1520;
  --color-primary:        #4da3e0;
  --color-primary-hover:  #2b8fd4;
  --color-primary-active: #1074b4;
  --color-primary-highlight: #1a3a55;
}
```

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

**Community** submenu — current 7 community pages

**Develop** submenu — current Build pages. Label is "Develop" to signal this is for builders and contributors, not just end-users.

**Support** submenu — current 3 support pages

**Blog** — standalone link, no submenu

On mobile: hamburger icon. Full-screen or bottom-sheet drawer with accordion sections for each submenu. "Get iDempiere →" pinned at the bottom of the drawer.

Dropdown behavior: click-triggered only, never hover. Panels close on outside click or Escape key. Keyboard navigable (arrow keys between items, Tab to move between top-level items).

### Homepage Sections (in order)

#### 1. Hero
- Headline: broad enough to cover both ERP and platform use cases
- Sub-copy: one sentence acknowledging the dual nature (ERP out-of-the-box OR build your own enterprise apps on the platform)
- Primary CTA: "Get iDempiere"
- Secondary CTA: "Explore the Community" (ghost button)
- Live maturity badge: "v[latest] · 11+ years active · [N] contributors"
- No stock photography. Use a clean UI screenshot or abstract geometric that reflects the OSGi/modular architecture metaphor.

#### 2. Trust Bar
- 4–5 bold statistics pulled at build time from GitHub or displayed as static values:
  - Years active
  - Contributors
  - Countries with deployments
  - Plugin count
  - Compliance audits passed (if data available)
- No copy beyond the numbers and their labels. Let the numbers speak.

#### 3. How People Use iDempiere
- Two cards or tabs: "As an ERP System" and "As a Development Platform"
- ERP card: full-featured ERP/CRM/SCM, production-proven, audit-ready
- Platform card: OSGi framework, low-code enterprise app builder, bring your own business logic
- This section resolves the dual-audience tension cleanly and immediately

#### 4. Core Values
- Four values with short, honest descriptions — not marketing slogans:
  - **Freedom** — No lock-in. No vendor. No open-core. Apache/MPL licensed and community-governed.
  - **Community** — 11+ years of active contributors, worldwide. Not a company project.
  - **High Quality** — Proven in regulated industries. Compliance audits passed in multiple countries.
  - **Flexibility** — Adapts to your processes. Built on OSGi, so nothing is hardcoded.
- Avoid icon-in-colored-circle layout. Use a 2x2 grid with typography-led cards.

#### 5. Community Spotlight
- This is the emotional core of the page. Show the humans.
- Recent activity: latest commits, forum posts, or releases (fetched at build time or static snapshot)
- Contributor count or avatar grid
- One or two authentic community quotes (from real members if available)
- Link to Mattermost and community forum
- CTA: "Join the Community"

#### 6. Open Source Promise
- Short, clear, no fluff
- Three statements:
  1. 100% open source. Always. (link to license)
  2. No premium tier. No paid plugins in the core. No bait-and-switch.
  3. Community governed. No single company controls the roadmap.
- Simple layout. Let the words carry the weight.

#### 7. Support the Project (Donations)
- This deserves its own full section with context, NOT a nav button
- Framing: "iDempiere is free because people choose to keep it that way"
- Explain what donations fund: infrastructure, community events, documentation, development bounties
- Primary CTA: "Donate to iDempiere" (warm, not transactional)
- Secondary: "Other ways to contribute" (code, docs, testing, translation)
- Use a warm visual treatment — this section should feel human and grateful, not like a fundraising campaign

#### 8. Footer
- Full nav tree in columns (this is where the 19+ subpages live without crowding the header)
- Logo + one-line mission statement
- License info + GitHub link + social links (Mattermost, Google Groups)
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

### Content Collections

Define in `src/content/config.ts`:
- `blog` collection — posts with title, date, author, tags, excerpt
- `showcase` collection — entries with title, description, category (`erp` | `platform`), country, logo

### Build-Time GitHub Data

Fetch in a shared `src/lib/github.ts` utility used by homepage components:

```ts
// src/lib/github.ts
export async function getRepoStats() {
  const repo = await fetch('https://api.github.com/repos/idempiere/idempiere').then(r => r.json());
  const contributors = await fetch('https://api.github.com/repos/idempiere/idempiere/contributors?per_page=1&anon=true', {
    headers: { 'Accept': 'application/vnd.github.v3+json' }
  });
  const latestRelease = await fetch('https://api.github.com/repos/idempiere/idempiere/releases/latest').then(r => r.json());
  return {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    latestRelease: latestRelease.tag_name,
  };
}
```

Use `Astro.glob` or `getCollection` for blog and showcase pages.

### Routing

```
src/pages/
  index.astro          ← Homepage
  donate.astro         ← Dedicated donation page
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

- Use `@astrojs/sitemap`
- Preserve URL slugs from the current WordPress site where possible to avoid losing search equity
- Every page: `<title>`, `<meta name="description">`, Open Graph tags
- Use the `<SEO>` component pattern in a shared `src/components/SEO.astro`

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

---

## Quality Checklist Before Shipping

- [ ] Homepage renders correctly at 375px (mobile) and 1280px+ (desktop)
- [ ] All nav dropdowns work on mobile (touch)
- [ ] Trust Bar numbers are real (fetched or manually verified)
- [ ] "Get iDempiere" is the clearest primary action on every page
- [ ] Donation section has context, not just a button
- [ ] Showcase includes at least one non-ERP use case
- [ ] No placeholder content shipped
- [ ] GitHub stats fetch gracefully degrades if API is unavailable (show static fallback values)
- [ ] `prefers-reduced-motion` respected in all animations
- [ ] All images have `alt`, `width`, `height`, `loading="lazy"`
- [ ] Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- [ ] One `<h1>` per page, heading hierarchy never skips levels
- [ ] `@astrojs/sitemap` configured
- [ ] Open Graph tags on every page

---

## Resources & References

- **GitHub repo:** https://github.com/idempiere/idempiere
- **Current site:** https://idempiere.org
- **Wiki:** https://wiki.idempiere.org
- **Community forum:** https://groups.google.com/g/idempiere
- **Mattermost:** https://mattermost.idempiere.org
- **Docs:** https://docs.idempiere.org
- **Migration notes:** https://wiki.idempiere.org/en/Migration_Notes
