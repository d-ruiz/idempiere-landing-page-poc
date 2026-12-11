// One-shot importer: turns the WordPress blog snapshot (wp-export/, made by
// `npm run export:wp`) into the `blog` content collection.
//
//   npm run import:blog            # refuses if src/content/blog exists
//   npm run import:blog -- --force # regenerate, discarding hand edits
//
// Each post becomes src/content/blog/YYYY-MM-DD-slug/index.md with its images
// next to it, so Astro optimizes them and adds width/height/lazy loading.
// The `slug` frontmatter keeps the WordPress URL (/blog/YYYY/MM/DD/slug/).
// After import the Markdown is the source of truth: edit it, not this script.

import { existsSync } from 'node:fs';
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import GithubSlugger from 'github-slugger';
import TurndownService from 'turndown';
import { WP_PAGE_MAP } from '../src/data/wpUrlMap.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const EXPORT = join(ROOT, 'wp-export');
const OUT = join(ROOT, 'src/content/blog');
const PUBLIC = join(ROOT, 'public');
const CACHE = join(EXPORT, 'uploads'); // downloaded files, reused across runs
const API = 'https://idempiere.org/wp-json/wp/v2';
const HEADERS = { 'User-Agent': 'idempiere-site-migration' };

if (existsSync(OUT) && !process.argv.includes('--force')) {
  console.error(`${OUT} exists. Re-run with --force to regenerate it (hand edits are lost).`);
  process.exit(1);
}

const load = async (name) => JSON.parse(await readFile(join(EXPORT, `${name}.json`), 'utf8'));
const [posts, users, categories, tags, media] = await Promise.all(
  ['posts', 'users', 'categories', 'tags', 'media'].map(load),
);
const byId = (list) => new Map(list.map((x) => [x.id, x]));
const userById = byId(users);
const catById = byId(categories);
const tagById = byId(tags);
const mediaById = byId(media);

// Old WordPress posts were reachable under several permalink shapes over the
// years: /slug, /YYYY/MM/DD/slug and /blog/YYYY/MM/DD/slug. Map them all to
// the post's current URL by its slug (case-insensitive: /idempiereJuly).
const postUrlBySlug = new Map(
  posts.map((p) => [p.slug.toLowerCase(), new URL(p.link).pathname]),
);
const postUrlById = new Map(posts.map((p) => [String(p.id), new URL(p.link).pathname]));

/** Rewrite a root-relative link to the old site into its new-site URL. */
function newUrl(rel) {
  const [pathAndQuery, hash = ''] = rel.split('#');
  const [rawPath, query = ''] = pathAndQuery.split('?');
  const path = decodeURI(rawPath).replace(/\/+$/, '') || '/';
  const withHash = (u) => (hash && !u.includes('#') ? `${u}#${hash}` : u);

  const p = new URLSearchParams(query).get('p');
  if (path === '/' && p && postUrlById.has(p)) return withHash(postUrlById.get(p));
  if (path.startsWith('/wp-content/')) return rel;
  if (WP_PAGE_MAP[path]) return withHash(WP_PAGE_MAP[path]);
  // Tag, category and author archives are not rebuilt: the blog index replaces them.
  if (/^(\/blog)?\/(tag|category|author)\//.test(path)) return '/blog/';
  const last = path.split('/').pop().toLowerCase();
  if (postUrlBySlug.has(last)) return withHash(postUrlBySlug.get(last));
  return rel;
}

const warnings = [];
const warn = (msg) => {
  warnings.push(msg);
  console.warn(`  ! ${msg}`);
};

// ─── Text helpers ────────────────────────────────────────────────────────────

const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
};
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
const stripTags = (s) => s.replace(/<[^>]*>/g, '');
const plain = (html) => decode(stripTags(html)).replace(/\s+/g, ' ').trim();

// ─── URLs and downloads ──────────────────────────────────────────────────────

const SITE_HOST = /^https?:\/\/(?:www\.|wordpress\.)?idempiere\.org(?=\/|$)/i;
const canonical = (url) =>
  url.startsWith('/') && !url.startsWith('//')
    ? `https://idempiere.org${url}` // a few posts use root-relative src
    : url.replace(SITE_HOST, 'https://idempiere.org');
const isUpload = (url) => /^https:\/\/idempiere\.org\/wp-content\/uploads\//.test(canonical(url));
const uploadPath = (url) => new URL(canonical(url)).pathname; // /wp-content/uploads/...

/** Download once into wp-export/uploads, return the cached path or null. */
async function fetchToCache(url) {
  const target = isUpload(url)
    ? join(CACHE, uploadPath(url).replace('/wp-content/uploads/', ''))
    : join(CACHE, 'external', Buffer.from(url).toString('base64url').slice(-80));
  if (existsSync(target)) return target;
  try {
    const res = await fetch(isUpload(url) ? canonical(url) : url, { headers: HEADERS });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const type = res.headers.get('content-type') ?? '';
    if (!isUpload(url) && !type.startsWith('image/')) throw new Error(`not an image (${type})`);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    return target;
  } catch (err) {
    warn(`download failed: ${url} (${err.message})`);
    return null;
  }
}

const EXT_BY_TYPE = { jpeg: 'jpg', jpg: 'jpg', png: 'png', gif: 'gif', webp: 'webp' };
function localName(url, used) {
  let name = isUpload(url)
    ? basename(uploadPath(url))
    : `external-${used.size + 1}.jpg`; // Google-hosted images carry no extension
  name = decodeURIComponent(name).toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
  const ext = name.split('.').pop();
  if (!EXT_BY_TYPE[ext]) name += '.jpg';
  let candidate = name;
  for (let i = 2; used.has(candidate); i++) candidate = name.replace(/(\.[a-z]+)$/, `-${i}$1`);
  used.add(candidate);
  return candidate;
}

async function featuredUrl(id) {
  let m = mediaById.get(id);
  if (!m) {
    // Not in the snapshot (the export skips a record the API can't list); ask for it alone.
    const res = await fetch(`${API}/media/${id}`, { headers: HEADERS }).catch(() => null);
    if (res?.ok) m = await res.json();
  }
  if (!m) {
    warn(`featured media ${id} unavailable`);
    return null;
  }
  // The "large" rendition (≈1024px) is plenty for a cover, and keeps the repo lean.
  return { url: m.media_details?.sizes?.large?.source_url ?? m.source_url, alt: plain(m.alt_text ?? '') };
}

// ─── HTML → Markdown ─────────────────────────────────────────────────────────

const hasClass = (node, cls) => (node.getAttribute?.('class') ?? '').split(/\s+/).includes(cls);

function makeConverter({ images, levelMap, anchorMap }) {
  const td = new TurndownService({
    headingStyle: 'atx',
    hr: '---',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '_',
  });

  td.remove(['script', 'style', 'noscript', 'button', 'svg']);
  td.remove((node) => hasClass(node, 'wp-block-spacer'));

  let prevLevel = 1; // the page title
  td.addRule('heading', {
    filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    replacement: (content, node) => {
      const text = content.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
      if (!text) return '';
      // Clamp in document order too: posts that open with an h2 and use an
      // h1 later would otherwise start one level too deep.
      const level = Math.min(levelMap.get(Number(node.nodeName[1])) ?? 2, prevLevel + 1);
      prevLevel = level;
      return `\n\n${'#'.repeat(level)} ${text}\n\n`;
    },
  });

  td.addRule('image', {
    filter: 'img',
    replacement: (_, node) => {
      const local = images.get(node.getAttribute('src'));
      if (!local) return '';
      const alt = (node.getAttribute('alt') ?? '').replace(/[[\]]/g, '');
      return `![${alt}](./${local})`;
    },
  });

  // Images linked to their own full-size file or attachment page: drop the link.
  td.addRule('imageLink', {
    filter: (node) =>
      node.nodeName === 'A' &&
      node.querySelector('img') &&
      !node.textContent.trim() &&
      /\/wp-content\/uploads\/|attachment_id=|\/attachment\//.test(node.getAttribute('href') ?? ''),
    replacement: (content) => content,
  });

  td.addRule('figcaption', {
    filter: 'figcaption',
    replacement: (content) => (content.trim() ? `\n\n_${content.trim()}_\n\n` : ''),
  });

  // Older galleries are <ul> of images: render them as consecutive images.
  td.addRule('galleryList', {
    filter: (node) => hasClass(node, 'blocks-gallery-grid') || hasClass(node, 'blocks-gallery-item'),
    replacement: (content) => `\n\n${content.trim()}\n\n`,
  });

  td.addRule('iframe', {
    filter: 'iframe',
    replacement: (_, node) => {
      // youtube-nocookie: the same player without third-party cookies.
      const src = node.getAttribute('src')?.replace('://www.youtube.com/', '://www.youtube-nocookie.com/');
      if (!src) return '';
      const title = (node.getAttribute('title') ?? 'Embedded video').replace(/"/g, '&quot;');
      return `\n\n<div class="embed"><iframe src="${src}" title="${title}" loading="lazy" allowfullscreen></iframe></div>\n\n`;
    },
  });

  // A name list styled with <pre> is prose, not code.
  td.addRule('preProse', {
    filter: (node) => node.nodeName === 'PRE' && hasClass(node, 'contributors-list'),
    replacement: (_, node) => `\n\n${node.textContent.trim()}\n\n`,
  });

  td.addRule('pre', {
    filter: 'pre',
    replacement: (_, node) => {
      const lang = hasClass(node, 'java-code') ? 'java' : '';
      const code = node.textContent.replace(/\n+$/, '');
      const fence = code.includes('```') ? '````' : '```';
      return `\n\n${fence}${lang}\n${code}\n${fence}\n\n`;
    },
  });

  // Links with no text and no image, e.g. Google Sites' "link to this heading"
  // icons copied into 2020 posts. Invisible, announced as empty links by screen
  // readers, and many point at another post's anchors.
  td.addRule('emptyLink', {
    filter: (node) => node.nodeName === 'A' && !node.textContent.trim() && !node.querySelector('img'),
    replacement: () => '',
  });

  td.addRule('anchorLink', {
    filter: (node) => node.nodeName === 'A' && (node.getAttribute('href') ?? '').startsWith('#'),
    replacement: (content, node) => {
      const id = node.getAttribute('href').slice(1);
      return content.trim() ? `[${content.trim()}](#${anchorMap.get(id) ?? id})` : '';
    },
  });

  return td;
}

// ─── Per post ────────────────────────────────────────────────────────────────

const yaml = (v) => JSON.stringify(v); // JSON strings and arrays are valid YAML
const publicFiles = new Set(); // non-image uploads linked from posts

async function convertPost(post) {
  const datePart = post.date.slice(0, 10); // WP local date, matches the URL
  const permalink = new URL(post.link).pathname.replace(/^\/blog\/|\/$/g, ''); // 2026/03/12/slug
  const dir = join(OUT, `${datePart}-${post.slug}`);
  let html = post.content.rendered;

  // Heading levels: the page title is the h1, so the post's own levels are
  // renumbered from h2 down with no gaps.
  // Empty headings (WordPress spacing hacks) are dropped, so they don't count.
  const headingTags = [...html.matchAll(/<h([1-6])([^>]*)>([\s\S]*?)<\/h[1-6]>/g)].filter((m) => plain(m[3]));
  const levels = [...new Set(headingTags.map((m) => Number(m[1])))].sort();
  const levelMap = new Map(levels.map((l, i) => [l, Math.min(2 + i, 6)]));

  // In-post anchors (#section1) point at WordPress heading ids; Markdown
  // headings get github-slugger ids, so map old id → new id in document order.
  const slugger = new GithubSlugger();
  const anchorMap = new Map();
  for (const m of headingTags) {
    const slug = slugger.slug(plain(m[3]));
    const id = m[2].match(/\bid="([^"]+)"/)?.[1];
    if (id) anchorMap.set(id, slug);
  }

  // Images: download each <img src> and give it a local file name.
  const used = new Set();
  const images = new Map();
  await mkdir(dir, { recursive: true });
  for (const [, src] of html.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)) {
    const url = decode(src); // the DOM hands turndown the decoded attribute
    if (images.has(url)) continue;
    const cached = await fetchToCache(url);
    if (!cached) continue;
    const name = localName(url, used);
    await copyFile(cached, join(dir, name));
    images.set(url, name);
  }

  // Links to the old site become root-relative. Upload links (PDFs, full-size
  // images) are served from public/ at their original path, so old URLs keep working.
  html = html.replace(/href="([^"]+)"/g, (whole, href) => {
    const url = decode(href);
    const relative = url.startsWith('/') && !url.startsWith('//');
    if (!relative && !SITE_HOST.test(url)) return whole;
    // Image links only wrap inline images (lightbox) and are unwrapped below.
    if (isUpload(url) && !/\.(jpe?g|png|gif|webp)$/i.test(url)) publicFiles.add(url);
    return `href="${newUrl(canonical(url).replace('https://idempiere.org', '') || '/')}"`;
  });

  const td = makeConverter({ images, levelMap, anchorMap });
  const body = td.turndown(html).replace(/\n{3,}/g, '\n\n').trim();

  let cover = null;
  if (post.featured_media) {
    const f = await featuredUrl(post.featured_media);
    const cached = f && (await fetchToCache(f.url));
    if (cached) {
      const name = `cover.${(cached.split('.').pop() ?? 'jpg').toLowerCase().replace('jpeg', 'jpg')}`;
      await copyFile(cached, join(dir, name));
      cover = { name, alt: f.alt };
    }
  }

  // WordPress's auto-excerpt runs headings into the text, so use the first
  // real paragraph instead, cut at a word boundary for meta descriptions.
  const paragraphs = [...post.content.rendered.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => plain(m[1]));
  // Skip link lists ("PostgreSQL: https://…"): they make poor summaries.
  const lead =
    paragraphs.find((t) => t.length >= 80 && !/https?:\/\//.test(t)) ?? plain(post.excerpt.rendered);
  const excerpt = lead.length <= 200 ? lead : `${lead.slice(0, 200).replace(/\s+\S*$/, '')}…`;

  const front = [
    '---',
    `title: ${yaml(plain(post.title.rendered))}`,
    `slug: ${yaml(permalink)}`,
    `date: ${datePart}`,
    `updated: ${post.modified.slice(0, 10)}`,
    `author: ${yaml(userById.get(post.author)?.name ?? 'iDempiere')}`,
    `categories: ${yaml(post.categories.map((id) => catById.get(id)?.name).filter((n) => n && n !== 'Uncategorized'))}`,
    `tags: ${yaml(post.tags.map((id) => tagById.get(id)?.name).filter(Boolean).map(plain))}`,
    `excerpt: ${yaml(excerpt)}`,
    ...(cover ? [`cover: ${yaml(`./${cover.name}`)}`, `coverAlt: ${yaml(cover.alt)}`] : []),
    `wpId: ${post.id}`,
    '---',
  ];
  await writeFile(join(dir, 'index.md'), `${front.join('\n')}\n\n${body}\n`);
}

// ─── Run ─────────────────────────────────────────────────────────────────────

await rm(OUT, { recursive: true, force: true });
let n = 0;
for (const post of posts) {
  await convertPost(post);
  if (++n % 20 === 0) console.log(`${n}/${posts.length}`);
}

for (const url of publicFiles) {
  const cached = await fetchToCache(url);
  if (!cached) continue;
  const target = join(PUBLIC, uploadPath(url));
  await mkdir(dirname(target), { recursive: true });
  await copyFile(cached, target);
}

console.log(`\nImported ${n} posts into src/content/blog, ${publicFiles.size} linked uploads into public/.`);
if (warnings.length) console.log(`${warnings.length} warning(s), listed above.`);
