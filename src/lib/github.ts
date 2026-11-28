import snapshot from '../data/contributors.json';

const REPO = 'idempiere/idempiere';
const API = `https://api.github.com/repos/${REPO}`;

// Contributor and commit counts are for master. GitHub's /contributors endpoint
// counts commits on the repository's default branch, so getRepoStats() checks
// that the default branch is still master and warns if it ever changes.
const EXPECTED_DEFAULT_BRANCH = 'master';

export interface RepoStats {
  /** Latest stable version, e.g. "v13", from the highest release-N branch. */
  latestRelease: string;
  /** Total contributors to master, anonymous included. */
  contributors: number;
}

export interface Contributor {
  login: string;
  avatarUrl: string;
  profileUrl: string;
  contributions: number;
}

// Used per field when its request fails (rate limit, network, API change).
// Checked 2026-11-28:
// - release-13 is the newest release branch.
// - 79 named contributors on master, per github.com/.../graphs/contributors-data.
//   That excludes commits with no GitHub account, so it is a lower bound of
//   the live anon=true count and "79+" stays true either way.
const FALLBACK: RepoStats = {
  latestRelease: 'v13',
  contributors: 79,
};

/**
 * Builds are unauthenticated by default: 60 requests per hour per IP, which
 * the dev server exhausts quickly. Set GITHUB_TOKEN (any token, no scopes
 * needed for a public repo) in .env or the environment to raise that to 5000.
 */
function headers(): Record<string, string> {
  const h: Record<string, string> = { Accept: 'application/vnd.github.v3+json' };
  // import.meta.env covers a .env file (Vite does not copy it into
  // process.env); process.env covers an exported variable or a CI secret.
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

async function getJson<T>(url: string): Promise<{ data: T; res: Response }> {
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return { data: (await res.json()) as T, res };
}

/**
 * iDempiere publishes no GitHub Releases: each version lives on a release-N
 * branch (release-8.2 ... release-13), while master is the next version in
 * development. The newest release branch is therefore the latest stable.
 */
export function latestReleaseFromBranches(names: string[]): string | null {
  const versions = names
    .map((n) => n.match(/^release-(\d+(?:\.\d+)*)$/)?.[1])
    .filter((v): v is string => Boolean(v))
    .map((v) => v.split('.').map(Number));

  if (versions.length === 0) return null;

  versions.sort((a, b) => {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const d = (a[i] ?? 0) - (b[i] ?? 0);
      if (d !== 0) return d;
    }
    return 0;
  });

  return `v${versions.at(-1)!.join('.')}`;
}

async function fetchLatestRelease(): Promise<string> {
  const { data } = await getJson<Array<{ ref: string }>>(
    `${API}/git/matching-refs/heads/release-`
  );
  const latest = latestReleaseFromBranches(
    data.map((r) => r.ref.replace('refs/heads/', ''))
  );
  if (!latest) throw new Error('no release-N branches found');
  return latest;
}

async function fetchContributorCount(): Promise<number> {
  // per_page=1, so the rel="last" page number in the Link header is the total.
  const { res } = await getJson<unknown>(`${API}/contributors?per_page=1&anon=true`);
  const match = (res.headers.get('Link') ?? '').match(/[&?]page=(\d+)>;\s*rel="last"/);
  if (!match) throw new Error('no rel="last" in Link header');
  return parseInt(match[1], 10);
}

async function checkDefaultBranch(): Promise<void> {
  const { data } = await getJson<{ default_branch?: string }>(API);
  if (data.default_branch && data.default_branch !== EXPECTED_DEFAULT_BRANCH) {
    console.warn(
      `[github] default branch is "${data.default_branch}", not "${EXPECTED_DEFAULT_BRANCH}". ` +
        'Contributor and commit counts now reflect that branch.'
    );
  }
}

export async function getRepoStats(): Promise<RepoStats> {
  const [release, contributors] = await Promise.allSettled([
    fetchLatestRelease(),
    fetchContributorCount(),
    // Advisory only; its result never affects the returned stats.
    checkDefaultBranch().catch(() => {}),
  ]);

  return {
    latestRelease: release.status === 'fulfilled' ? release.value : FALLBACK.latestRelease,
    contributors: contributors.status === 'fulfilled' ? contributors.value : FALLBACK.contributors,
  };
}

// The API hands back full-size avatars (~460px) for a 40px slot. Ask the CDN
// for a size that suits the display instead, matching the snapshot's URLs.
const AVATAR_PX = 120;

function sizedAvatar(url: string): string {
  try {
    const u = new URL(url);
    u.searchParams.set('s', String(AVATAR_PX));
    return u.toString();
  } catch {
    return url;
  }
}

/**
 * Top contributors to master, falling back to the committed snapshot in
 * src/data/contributors.json when the API is unavailable or rate limited.
 * Refresh the snapshot with: npm run refresh:contributors
 */
export async function getTopContributors(count = 8): Promise<Contributor[]> {
  try {
    const { data } = await getJson<
      Array<{ login: string; avatar_url: string; html_url: string; contributions: number }>
    >(`${API}/contributors?per_page=${count}`);

    if (!Array.isArray(data) || data.length === 0) {
      return snapshot.contributors.slice(0, count);
    }

    return data.map((c) => ({
      login: c.login,
      avatarUrl: sizedAvatar(c.avatar_url),
      profileUrl: c.html_url,
      contributions: c.contributions,
    }));
  } catch {
    return snapshot.contributors.slice(0, count);
  }
}
