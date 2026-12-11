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
