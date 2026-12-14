import { STABLE } from '../data/releases';

// Installers are hosted on SourceForge, which publishes per-folder download
// stats as JSON (no auth). The homepage uses the number of countries that
// downloaded the current stable release, counted from its release date to the
// build date. It follows STABLE, so a new LTS switches folders on its own.
const PROJECT = 'idempiere';
const TIMEOUT_MS = 10_000;

// Used when the request fails (network, timeout, API change) or returns no
// countries. Checked 2026-12-14: v13, 2026-03-06 to 2026-12-14, 110 countries
// (5,722 downloads). Keep it a value SourceForge actually reported.
export const FALLBACK_DOWNLOAD_COUNTRIES = 110;

interface StatsResponse {
  countries?: [string, number][];
}

let cached: Promise<number> | undefined;

async function fetchDownloadCountries(): Promise<number> {
  const end = new Date().toISOString().slice(0, 10);
  const url =
    `https://sourceforge.net/projects/${PROJECT}/files/${STABLE.version}/stats/json` +
    `?start_date=${STABLE.released}&end_date=${end}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
    const data = (await res.json()) as StatsResponse;
    const count = (data.countries ?? []).filter(([, downloads]) => downloads > 0).length;
    if (count === 0) throw new Error(`no countries in ${url}`);
    return count;
  } catch (err) {
    console.warn(
      `[sourceforge] download countries unavailable, using fallback ${FALLBACK_DOWNLOAD_COUNTRIES}:`,
      err instanceof Error ? err.message : err,
    );
    return FALLBACK_DOWNLOAD_COUNTRIES;
  }
}

/**
 * Number of countries that downloaded the current stable release from
 * SourceForge since it was released. Never throws. Memoized per process, so
 * a build or dev server asks SourceForge once.
 */
export function getDownloadCountries(): Promise<number> {
  cached ??= fetchDownloadCountries();
  return cached;
}
