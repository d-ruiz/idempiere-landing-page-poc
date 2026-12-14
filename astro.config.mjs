// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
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

// Last-modified date of each blog post, for <lastmod> in the sitemap. Read
// from the posts' frontmatter (`updated`, else `date`). Other pages get no
// lastmod: a build date on every page would be inaccurate, and search engines
// stop trusting lastmod that changes without the content changing.
const BLOG_DIR = './src/content/blog';
/** @type {Map<string, string>} */
const postLastmod = new Map();
for (const dir of readdirSync(BLOG_DIR)) {
  const file = `${BLOG_DIR}/${dir}/index.md`;
  if (!existsSync(file)) continue;
  const fm = readFileSync(file, 'utf8').split('\n---', 1)[0];
  const field = (/** @type {string} */ name) =>
    fm.match(new RegExp(`^${name}:\\s*"?([^"\\n]+)"?`, 'm'))?.[1]?.trim();
  const slug = field('slug');
  const date = field('updated') ?? field('date');
  if (slug && date) postLastmod.set(`/blog/${slug}/`, new Date(date).toISOString());
}

export default defineConfig({
  site: 'https://idempiere.org',
  // design-test is an internal design-system reference, and short-donate the
  // iDempiere dashboard widget: neither is a public page.
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/design-test') &&
        !page.includes('/short-donate') && !page.endsWith('/404/'),
      serialize(item) {
        const lastmod = postLastmod.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  redirects,
  vite: {
    plugins: [tailwindcss()],
  },
});
