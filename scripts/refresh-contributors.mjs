/**
 * Regenerates src/data/contributors.json, the snapshot the homepage falls back
 * to when the GitHub API is unavailable or rate limited.
 *
 * Run with: npm run refresh:contributors
 *
 * Reads the official API first, so the snapshot matches what the site shows on
 * a normal build. Unauthenticated callers get 60 requests per hour per IP; set
 * GITHUB_TOKEN to raise that to 5000.
 *
 * If the API is rate limited it falls back to the endpoint behind the
 * contributors graph, which lives on github.com rather than api.github.com and
 * so has a separate budget. That source attributes commits slightly
 * differently (it disagreed with the API by up to ~40% on some counts), so it
 * is a last resort and says so when used.
 */
import { writeFile } from 'node:fs/promises';

const REPO = 'idempiere/idempiere';
const COUNT = 20;
const AVATAR_PX = 120;
const OUT = new URL('../src/data/contributors.json', import.meta.url);

const API = `https://api.github.com/repos/${REPO}/contributors?per_page=${COUNT}`;
const GRAPH = `https://github.com/${REPO}/graphs/contributors-data`;

function sizedAvatar(url) {
  try {
    const u = new URL(url);
    u.searchParams.set('s', String(AVATAR_PX));
    return u.toString();
  } catch {
    return url;
  }
}

async function fromApi() {
  const headers = { Accept: 'application/vnd.github.v3+json' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(API, { headers });
  if (!res.ok) {
    const limited = res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0';
    throw new Error(limited ? 'rate-limited' : `${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) throw new Error('unexpected response shape');

  return {
    source: API,
    contributors: data.map((c) => ({
      login: c.login,
      avatarUrl: sizedAvatar(c.avatar_url),
      profileUrl: c.html_url,
      contributions: c.contributions,
    })),
  };
}

async function fromGraph() {
  const res = await fetch(GRAPH, {
    headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

  const raw = await res.json();
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error('unexpected response shape, GitHub may still be generating the graph');
  }

  return {
    source: GRAPH,
    totalContributors: raw.length,
    contributors: raw
      .sort((a, b) => b.total - a.total)
      .slice(0, COUNT)
      .map((r) => ({
        login: r.author.login,
        avatarUrl: `https://avatars.githubusercontent.com/u/${r.author.id}?s=${AVATAR_PX}&v=4`,
        profileUrl: `https://github.com${r.author.path}`,
        contributions: r.total,
      })),
  };
}

let result;
try {
  result = await fromApi();
} catch (err) {
  console.warn(`API unavailable (${err.message}), falling back to the contributors graph.`);
  console.warn('Commit counts from this source can differ from the API by a few percent.');
  try {
    result = await fromGraph();
  } catch (graphErr) {
    console.error(`Both sources failed. Graph: ${graphErr.message}`);
    process.exit(1);
  }
}

await writeFile(
  OUT,
  JSON.stringify({ capturedAt: new Date().toISOString().slice(0, 10), ...result }, null, 2) + '\n'
);
console.log(`Wrote ${result.contributors.length} contributors from ${result.source}`);
