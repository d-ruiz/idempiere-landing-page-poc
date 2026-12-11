// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';
import { WP_PAGE_MAP } from './src/data/wpUrlMap.mjs';
import wpRedirects from './src/data/wpRedirects.json' with { type: 'json' };

// Old WordPress URLs, kept so existing links and search results keep working.
// Pages come from WP_PAGE_MAP; posts, categories and tags from wpRedirects.json
// (regenerate with `node scripts/wp-redirects.mjs`). An old path that is a real
// page on the new site (e.g. /support, /download) is served, not redirected.
/** @param {string} path */
const isPage = (path) =>
  existsSync(`./src/pages${path}.astro`) || existsSync(`./src/pages${path}/index.astro`);
const redirects = Object.fromEntries(
  Object.entries({ ...WP_PAGE_MAP, ...wpRedirects }).filter(
    ([from, to]) => !isPage(from) && from !== to.replace(/\/$/, ''),
  ),
);

export default defineConfig({
  site: 'https://idempiere.org',
  // design-test is an internal design-system reference, not a public page.
  integrations: [sitemap({ filter: (page) => !page.includes('/design-test') })],
  redirects,
  vite: {
    plugins: [tailwindcss()],
  },
});
