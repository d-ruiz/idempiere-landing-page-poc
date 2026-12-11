// Snapshot the current idempiere.org WordPress content through its public
// REST API into wp-export/ (gitignored). This is the frozen source of facts for
// the migration: later steps read these files instead of re-crawling the site.
//
//   npm run export:wp

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const API = 'https://idempiere.org/wp-json/wp/v2';
const OUT = new URL('../wp-export/', import.meta.url).pathname;
const TYPES = ['pages', 'posts', 'categories', 'tags', 'users', 'media'];
const HEADERS = { 'User-Agent': 'idempiere-site-migration' };
// Positions (1-based, default order) the server could not serialize.
const skipped = {};

// Some single records make the server answer HTTP 500 for the whole page they
// sit on (one media item does, as of 2026-12). When a page fails, refetch it one
// record at a time and log the records that still fail instead of aborting.
async function fetchAll(type) {
  const perPage = 100;
  const items = [];
  let page = 1;
  let totalPages = 1;
  do {
    const res = await fetch(`${API}/${type}?per_page=${perPage}&page=${page}`, { headers: HEADERS });
    if (res.ok) {
      totalPages = Number(res.headers.get('x-wp-totalpages') ?? 1);
      items.push(...(await res.json()));
    } else if (res.status >= 500) {
      if (page === 1) {
        // No page count from a failed page: read it from a tiny request.
        const head = await fetch(`${API}/${type}?per_page=1`, { headers: HEADERS });
        totalPages = Math.ceil(Number(head.headers.get('x-wp-total') ?? 0) / perPage);
      }
      const start = (page - 1) * perPage + 1;
      for (let pos = start; pos < start + perPage; pos++) {
        const one = await fetch(`${API}/${type}?per_page=1&page=${pos}`, { headers: HEADERS });
        if (one.status === 400) break; // past the last record
        if (!one.ok) {
          (skipped[type] ??= []).push(pos);
          console.warn(`  ${type} #${pos}: HTTP ${one.status}, skipped`);
          continue;
        }
        items.push(...(await one.json()));
      }
    } else {
      throw new Error(`${type} page ${page}: HTTP ${res.status}`);
    }
    page++;
  } while (page <= totalPages);
  return items;
}

await mkdir(OUT, { recursive: true });

const data = {};
for (const type of TYPES) {
  data[type] = await fetchAll(type);
  await writeFile(join(OUT, `${type}.json`), JSON.stringify(data[type], null, 2));
  console.log(`${type.padEnd(11)} ${data[type].length}`);
}

// Every public HTML URL the old site serves, for the "no old URL 404s" check.
const urls = [
  ...data.pages.map((p) => p.link),
  ...data.posts.map((p) => p.link),
  ...data.categories.filter((c) => c.count > 0).map((c) => c.link),
  ...data.tags.filter((t) => t.count > 0).map((t) => t.link),
].sort();
await writeFile(join(OUT, 'urls.txt'), urls.join('\n') + '\n');
await writeFile(
  join(OUT, 'meta.json'),
  JSON.stringify({ capturedAt: new Date().toISOString(), source: API, skipped }, null, 2),
);
console.log(`urls        ${urls.length}`);
