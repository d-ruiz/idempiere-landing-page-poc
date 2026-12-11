#!/usr/bin/env node
// One-shot: write src/data/wpRedirects.json, the redirects for old WordPress
// URLs that are not pages (blog categories, tags, and older post permalinks).
// Page redirects live in src/data/wpUrlMap.mjs. astro.config.mjs merges both.
//
// Reads wp-export/ (from `npm run export:wp`), which is gitignored, so the
// output is committed and builds never need the export.
//
//   node scripts/wp-redirects.mjs

import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { WP_PAGE_MAP } from '../src/data/wpUrlMap.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const EXPORT = join(ROOT, 'wp-export');
const BLOG = join(ROOT, 'src/content/blog');
const OUT = join(ROOT, 'src/data/wpRedirects.json');

if (!existsSync(EXPORT)) {
  console.error('wp-export/ not found. Run `npm run export:wp` first.');
  process.exit(1);
}

const read = (f) => JSON.parse(readFileSync(join(EXPORT, f), 'utf8'));
const posts = read('posts.json');
const categories = read('categories.json');
const tags = read('tags.json');

// wpId → new post id, from the imported posts' frontmatter.
const idByWp = new Map();
for (const dir of readdirSync(BLOG)) {
  const md = readFileSync(join(BLOG, dir, 'index.md'), 'utf8');
  const fm = md.slice(0, md.indexOf('\n---', 4));
  const slug = fm.match(/^slug: "(.+)"$/m)?.[1];
  const wpId = fm.match(/^wpId: (\d+)$/m)?.[1];
  if (slug && wpId) idByWp.set(Number(wpId), slug);
}

// Paths that are, or will be, real pages: a redirect there would shadow them.
const taken = new Set(Object.keys(WP_PAGE_MAP));
const pagesDir = join(ROOT, 'src/pages');
for (const f of readdirSync(pagesDir, { recursive: true })) {
  const m = String(f).match(/^(.*?)(?:\/index)?\.astro$/);
  if (m && !m[1].includes('[')) taken.add(`/${m[1]}`);
}

/** @type {Record<string, string>} */
const redirects = {};
const add = (from, to) => {
  if (taken.has(from)) {
    console.warn(`  skip ${from}: a page uses that path`);
    return;
  }
  if (redirects[from] && redirects[from] !== to) {
    console.warn(`  skip ${from}: already → ${redirects[from]}`);
    return;
  }
  redirects[from] = to;
};

// 1. Older post permalinks: /YYYY/MM/DD/slug (before the /blog prefix) and /slug.
let missing = 0;
for (const p of posts) {
  const id = idByWp.get(p.id);
  if (!id) {
    console.warn(`  post ${p.id} (${p.slug}) was not imported`);
    missing++;
    continue;
  }
  const to = `/blog/${id}/`;
  add(`/${id}`, to);
  add(`/${p.slug}`, to);
}

// 2. Categories and tags. The new blog has no archive pages; send each to the
// closest section that exists, otherwise the blog index.
const CATEGORY_TARGET = {
  'community-events': '/community/events',
  'case-studies': '/about/showcase',
  testimonials: '/about/showcase',
  finances: '/donate/financial-reports',
};
for (const c of categories) {
  const to = CATEGORY_TARGET[c.slug] ?? '/blog/';
  add(`/blog/category/${c.slug}`, to);
  add(`/category/${c.slug}`, to);
}
for (const t of tags) {
  add(`/blog/tag/${t.slug}`, '/blog/');
  add(`/tag/${t.slug}`, '/blog/');
}

const sorted = Object.fromEntries(Object.entries(redirects).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(OUT, JSON.stringify(sorted, null, 2) + '\n');
console.log(`Wrote ${Object.keys(sorted).length} redirects to src/data/wpRedirects.json${missing ? ` (${missing} posts missing)` : ''}.`);
