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

export interface RecentCommit {
  message: string;
  authorLogin: string | null;
  authorName: string;
  url: string;
  date: string;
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

export async function getTopContributors(count = 8): Promise<Contributor[]> {
  try {
    const headers = { Accept: 'application/vnd.github.v3+json' };
    const res = await fetch(
      `https://api.github.com/repos/idempiere/idempiere/contributors?per_page=${count}`,
      { headers }
    );
    if (!res.ok) return [];

    const data = (await res.json()) as Array<{
      login: string;
      avatar_url: string;
      html_url: string;
      contributions: number;
    }>;

    return data.map((c) => ({
      login: c.login,
      avatarUrl: c.avatar_url,
      profileUrl: c.html_url,
      contributions: c.contributions,
    }));
  } catch {
    return [];
  }
}

export async function getRecentCommits(count = 4): Promise<RecentCommit[]> {
  try {
    const headers = { Accept: 'application/vnd.github.v3+json' };
    const res = await fetch(
      `https://api.github.com/repos/idempiere/idempiere/commits?per_page=${count}`,
      { headers }
    );
    if (!res.ok) return [];

    const data = (await res.json()) as Array<{
      html_url: string;
      commit: { message: string; author: { name: string; date: string } };
      author: { login: string } | null;
    }>;

    return data.map((c) => ({
      message: c.commit.message.split('\n')[0],
      authorLogin: c.author?.login ?? null,
      authorName: c.commit.author.name,
      url: c.html_url,
      date: c.commit.author.date,
    }));
  } catch {
    return [];
  }
}
