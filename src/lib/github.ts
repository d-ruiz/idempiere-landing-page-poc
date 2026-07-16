import snapshot from '../data/contributors.json';

export interface RepoStats {
  latestRelease: string;
  stars: number;
  forks: number;
  contributors: number;
}

export interface Contributor {
  login: string;
  avatarUrl: string;
  profileUrl: string;
  contributions: number;
}

const FALLBACK: RepoStats = {
  latestRelease: 'v10.0',
  stars: 186,
  forks: 168,
  contributors: 100,
};

export async function getRepoStats(): Promise<RepoStats> {
  try {
    const headers = { Accept: 'application/vnd.github.v3+json' };
    const base = 'https://api.github.com/repos/idempiere/idempiere';

    const [repoRes, releaseRes, contribRes] = await Promise.all([
      fetch(base, { headers }),
      fetch(`${base}/releases/latest`, { headers }),
      // Last-page link trick: per_page=1, then parse Link header for total
      fetch(`${base}/contributors?per_page=1&anon=true`, { headers }),
    ]);

    if (!repoRes.ok || !releaseRes.ok) return FALLBACK;

    const [repo, release] = await Promise.all([repoRes.json(), releaseRes.json()]);

    // Parse total contributor count from Link header
    let contributors = FALLBACK.contributors;
    const link = contribRes.headers.get('Link') ?? '';
    const match = link.match(/[&?]page=(\d+)>;\s*rel="last"/);
    if (match) contributors = parseInt(match[1], 10);

    return {
      latestRelease: release.tag_name ?? FALLBACK.latestRelease,
      stars: repo.stargazers_count ?? FALLBACK.stars,
      forks: repo.forks_count ?? FALLBACK.forks,
      contributors,
    };
  } catch {
    return FALLBACK;
  }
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
 * Live contributors, falling back to the committed snapshot in
 * src/data/contributors.json when the API is unavailable or rate limited
 * (unauthenticated builds get 60 requests per hour, per IP).
 * Refresh the snapshot with: npm run refresh:contributors
 */
export async function getTopContributors(count = 8): Promise<Contributor[]> {
  try {
    const headers = { Accept: 'application/vnd.github.v3+json' };
    const res = await fetch(
      `https://api.github.com/repos/idempiere/idempiere/contributors?per_page=${count}`,
      { headers }
    );
    if (!res.ok) return snapshot.contributors.slice(0, count);

    const data = (await res.json()) as Array<{
      login: string;
      avatar_url: string;
      html_url: string;
      contributions: number;
    }>;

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
