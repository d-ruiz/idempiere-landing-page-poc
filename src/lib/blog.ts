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
