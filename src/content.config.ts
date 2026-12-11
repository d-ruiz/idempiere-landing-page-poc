import { readFile } from 'node:fs/promises';
import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts, imported from the old WordPress site by scripts/wp-import-blog.mjs.
// One folder per post (index.md + its images). `slug` is the entry id and keeps
// the WordPress URL shape: /blog/YYYY/MM/DD/slug/.
const blog = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string().regex(/^\d{4}\/\d{2}\/\d{2}\/[^/]+$/),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string(),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      excerpt: z.string(),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      /** WordPress post id, kept for tracing back to the export. */
      wpId: z.number().optional(),
    }),
});

// Documents that live in the iDempiere repo and are shown on the site. Fetched
// at build time so the site follows the repo; on any failure the committed
// snapshot in src/data/snapshots/ is used instead, and the build warns.
// Refresh a snapshot by downloading the raw file over it.
const REPO_DOCS = [
  {
    id: 'code-of-conduct',
    url: 'https://raw.githubusercontent.com/idempiere/idempiere/master/CODE_OF_CONDUCT.md',
    view: 'https://github.com/idempiere/idempiere/blob/master/CODE_OF_CONDUCT.md',
    snapshot: './src/data/snapshots/CODE_OF_CONDUCT.md',
  },
];

const repoDocsLoader: Loader = {
  name: 'repo-docs',
  async load({ store, logger, renderMarkdown, parseData }) {
    store.clear();
    for (const doc of REPO_DOCS) {
      let markdown: string;
      let source: 'live' | 'snapshot' = 'live';
      try {
        const res = await fetch(doc.url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        markdown = await res.text();
      } catch (err) {
        logger.warn(`${doc.id}: fetch failed (${(err as Error).message}), using snapshot`);
        markdown = await readFile(doc.snapshot, 'utf8');
        source = 'snapshot';
      }
      // The page renders its own h1; drop the document's.
      const body = markdown.replace(/^#\s+.*\n+/, '');
      const data = await parseData({ id: doc.id, data: { view: doc.view, source } });
      store.set({ id: doc.id, data, body, rendered: await renderMarkdown(body) });
    }
  },
};

const repoDocs = defineCollection({
  loader: repoDocsLoader,
  schema: z.object({ view: z.string().url(), source: z.enum(['live', 'snapshot']) }),
});

export const collections = { blog, repoDocs };
