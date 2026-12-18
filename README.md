# idempiere.org

Source for the iDempiere community website, built with Astro 7 and Tailwind CSS v4.

iDempiere is a 100% free and open source (GPL v2) enterprise application platform:
a full ERP/CRM/SCM out of the box, and an OSGi framework for building your own
enterprise applications. Main repository: https://github.com/idempiere/idempiere

This website's repository: https://github.com/idempiere/idempiere-website

## Getting started

Requires Node.js 22.23.4 or newer (`.nvmrc` pins the version: run `nvm use`).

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

## Deployment

The site is hosted on Cloudflare Workers as static assets only (`wrangler.jsonc`).
`.github/workflows/deploy.yml` builds and deploys on every push to `master`,
every Monday (to refresh build-time GitHub and SourceForge data), and on
manual dispatch. It needs two repository secrets: `CLOUDFLARE_API_TOKEN`
(the "Edit Cloudflare Workers" template) and `CLOUDFLARE_ACCOUNT_ID`.

The build also writes `dist/_redirects` (real 301s for the old WordPress URLs,
from `astro.config.mjs`), and `public/_headers` sets the response headers.
To check the production behavior locally:

```sh
npm run build
npx wrangler dev   # serves ./dist with _redirects and _headers applied
```

## Layout

```text
src/
  components/   homepage sections, Nav, Footer
  data/         project facts, survey stats, nav trees, sponsorship info
  layouts/      Base.astro (SEO, Nav, Footer)
  lib/          build-time GitHub fetchers
  pages/        routes (index, download, sponsor, sponsors, financial-reports, short-donate)
```

`CLAUDE.md` holds the design system, copy rules and site architecture. Read it
before changing copy or adding sections.
