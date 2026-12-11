// The blog's RSS feed. Replaces WordPress's /feed/, which redirects here (see
// WP_PAGE_MAP in src/data/wpUrlMap.mjs).
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref } from '../lib/blog';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'iDempiere Blog',
    description:
      'News, release notes, community heroes and how-to articles from the iDempiere project and its contributors.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      link: postHref(post),
      pubDate: post.data.date,
      description: post.data.excerpt,
      categories: [...post.data.categories, ...post.data.tags],
    })),
    customData: '<language>en</language>',
    trailingSlash: true,
  });
}
