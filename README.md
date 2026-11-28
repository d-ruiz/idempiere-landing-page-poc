# idempiere.org

Source for the iDempiere community website, built with Astro 7 and Tailwind CSS v4.

iDempiere is a 100% free and open source (GPL v2) enterprise application platform:
a full ERP/CRM/SCM out of the box, and an OSGi framework for building your own
enterprise applications. Main repository: https://github.com/idempiere/idempiere

## Getting started

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static build into ./dist
npm run preview   # serve the build locally
```

## GitHub data

Release, contributor count and top contributors are fetched from the GitHub API
at build time (`src/lib/github.ts`). Builds are unauthenticated and limited to
60 requests per hour, so a rate-limited build falls back to the committed
snapshot in `src/data/contributors.json`. Refresh it with:

```sh
GITHUB_TOKEN=... npm run refresh:contributors   # token optional
```

## Layout

```text
src/
  components/   homepage sections, Nav, Footer
  data/         project facts, survey stats, nav trees, donation info
  layouts/      Base.astro (SEO, Nav, Footer)
  lib/          build-time GitHub fetchers
  pages/        routes (index, download, donate, design-test)
```

`CLAUDE.md` holds the design system, copy rules and site architecture. Read it
before changing copy or adding sections.
