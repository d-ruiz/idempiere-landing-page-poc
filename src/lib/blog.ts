import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** /blog/YYYY/MM/DD/slug/, the same URL the WordPress site used. */
export const postHref = (post: Post) => `/blog/${post.id}/`;

// Dates are stored as calendar days (UTC midnight); format in UTC so the
// displayed day always matches the one in the URL.
const fmt = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
const fmtShort = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
export const formatDate = (d: Date) => fmt.format(d);
export const formatDay = (d: Date) => fmtShort.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/**
 * URL of the post with this WordPress slug (the last segment of its id).
 * Throws when there is none, so a data file can't link to a post that was
 * renamed or removed without the build noticing.
 */
export async function postHrefBySlug(slug: string): Promise<string> {
  const post = (await getCollection('blog')).find((p) => p.id.endsWith(`/${slug}`));
  if (!post) throw new Error(`No blog post with slug "${slug}"`);
  return postHref(post);
}

// ─── Covers worth showing on the index ───────────────────────────────────────
// Many posts reuse one generic banner as their cover (25 share the "iDempiere
// Bloggers" image). A cover file used by GENERIC_THRESHOLD or more posts says
// nothing about the post, so the index treats it as no cover. Detected by
// content hash at build time, so a newly reused banner is caught too.
const GENERIC_THRESHOLD = 3;
let coverHashes: Promise<Map<string, string>> | undefined;

async function hashCovers(): Promise<Map<string, string>> {
  const { createHash } = await import('node:crypto');
  const { readdir, readFile } = await import('node:fs/promises');
  const { dirname, join } = await import('node:path');
  const byPost = new Map<string, string>();
  for (const post of await getCollection('blog')) {
    if (!post.data.cover || !post.filePath) continue;
    const dir = dirname(post.filePath);
    const file = (await readdir(dir)).find((f) => f.startsWith('cover.'));
    if (!file) continue;
    byPost.set(post.id, createHash('md5').update(await readFile(join(dir, file))).digest('hex'));
  }
  return byPost;
}

/** True when the post has a cover that is its own, not a banner shared by many posts. */
export async function hasUsefulCover(post: Post): Promise<boolean> {
  coverHashes ??= hashCovers();
  const hashes = await coverHashes;
  const hash = hashes.get(post.id);
  if (!hash) return false;
  let uses = 0;
  for (const h of hashes.values()) if (h === hash) uses++;
  return uses < GENERIC_THRESHOLD;
}

// ─── Meta descriptions ───────────────────────────────────────────────────────
// Search results show about 160 characters. Excerpts stay as written (the
// index, RSS and llms-full use them whole); the meta description is cut to
// fit, at a sentence end when one falls late enough, else at a word.
const DESCRIPTION_MAX = 160;

export function fitDescription(text: string, max = DESCRIPTION_MAX): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const head = t.slice(0, max + 1);
  const sentence = Math.max(head.lastIndexOf('. '), head.lastIndexOf('? '), head.lastIndexOf('! '));
  if (sentence >= max * 0.6) return t.slice(0, sentence + 1);
  return `${t.slice(0, t.lastIndexOf(' ', max - 1)).replace(/[\s,;:.–-]+$/, '')}…`;
}

// The "Hero of the month" posts all share one boilerplate excerpt, so their
// descriptions would be identical. Those get one built from the post itself:
// its title and the hero's name, the post's first ## heading.
const HERO_BOILERPLATE = 'iDempiere enthusiasts share';

/** The meta description of a post: its excerpt, unique and short enough for search results. */
export function postDescription(post: Post): string {
  const { title, excerpt } = post.data;
  if (excerpt.startsWith(HERO_BOILERPLATE)) {
    const name = post.body
      ?.match(/^## (.+)$/m)?.[1]
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .trim();
    if (name) {
      return fitDescription(
        `Meet ${name}, ${title.replace(/^iDempiere /, '')}. A profile of a community member and the contributions the iDempiere community recognized.`,
      );
    }
    return fitDescription(`${title}. ${excerpt}`);
  }
  return fitDescription(excerpt);
}
