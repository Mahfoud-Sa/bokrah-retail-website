export const PRIMARY_REPO = 'Mahfoud-Sa/bokrahRetail';
export const REPO_RELEASES_URL = `https://github.com/${PRIMARY_REPO}/releases`;
export const GITHUB_RELEASES_API_URL = `https://api.github.com/repos/${PRIMARY_REPO}/releases?per_page=50`;
export const GITHUB_LATEST_RELEASE_API_URL = `https://api.github.com/repos/${PRIMARY_REPO}/releases/latest`;

export interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

export interface GitHubReleaseRaw {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url?: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
  assets: GitHubAsset[];
}

export interface NormalizedAsset {
  name: string;
  url: string;
  size: string;
  kind: 'windows-exe' | 'android-apk' | 'portable-zip' | 'other';
}

export interface NormalizedRelease {
  id: number;
  version: string;
  name: string;
  body: string;
  bodyAr?: string;
  releaseUrl: string;
  prerelease: boolean;
  publishedAt: string;
  installerUrl: string;
  installerFileName: string;
  installerSize: string;
  androidApkUrl?: string;
  androidApkFileName?: string;
  androidApkSize?: string;
  portableZipUrl?: string;
  portableZipFileName?: string;
  portableZipSize?: string;
  assets: NormalizedAsset[];
}

export const FALLBACK_RELEASES: NormalizedRelease[] = [
  {
    id: 475325158,
    version: 'v1.0.6',
    name: 'release v1.0.6',
    body: '**Full Changelog**: https://github.com/Mahfoud-Sa/bokrahRetail/compare/v1.0.3...v1.0.6',
    bodyAr:
      'أحدث إصدار رسمي مستقر من «بكرة للمتاجر» لنظام ويندوز (v1.0.6) مع مصمّم المستندات والقوالب، شجرة الحسابات، وتحسينات الأداء.',
    releaseUrl: `https://github.com/${PRIMARY_REPO}/releases/tag/v1.0.6`,
    prerelease: false,
    publishedAt: '2026-12-09T14:34:21Z',
    installerUrl: `https://github.com/${PRIMARY_REPO}/releases/download/v1.0.6/bokrah-retailer-setup-v1.0.6.exe`,
    installerFileName: 'bokrah-retailer-setup-v1.0.6.exe',
    installerSize: '13.2 MB',
    assets: [
      {
        name: 'bokrah-retailer-setup-v1.0.6.exe',
        url: `https://github.com/${PRIMARY_REPO}/releases/download/v1.0.6/bokrah-retailer-setup-v1.0.6.exe`,
        size: '13.2 MB',
        kind: 'windows-exe',
      },
    ],
  },
  {
    id: 460650472,
    version: 'v1.0.3',
    name: 'release v1.0.3',
    body: '**Full Changelog**: https://github.com/Mahfoud-Sa/bokrahRetail/compare/v1.0.0...v1.0.3',
    bodyAr:
      'إصدار رسمي مستقر من «بكرة للمتاجر» لنظام ويندوز (v1.0.3) مع تحسينات الأداء والاستقرار.',
    releaseUrl: `https://github.com/${PRIMARY_REPO}/releases/tag/v1.0.3`,
    prerelease: false,
    publishedAt: '2026-11-27T13:41:46Z',
    installerUrl: `https://github.com/${PRIMARY_REPO}/releases/download/v1.0.3/bokrah-retailer-setup-v1.0.3.exe`,
    installerFileName: 'bokrah-retailer-setup-v1.0.3.exe',
    installerSize: '12.7 MB',
    assets: [
      {
        name: 'bokrah-retailer-setup-v1.0.3.exe',
        url: `https://github.com/${PRIMARY_REPO}/releases/download/v1.0.3/bokrah-retailer-setup-v1.0.3.exe`,
        size: '12.7 MB',
        kind: 'windows-exe',
      },
    ],
  },
  {
    id: 449037796,
    version: 'v1.0.0',
    name: 'release v1.0.0',
    body: 'Flutter Windows Desktop Release',
    bodyAr: 'الإصدار المكتبي الأول من «بكرة للمتاجر» المبني بتقنية Flutter لنظام ويندوز.',
    releaseUrl: `https://github.com/${PRIMARY_REPO}/releases/tag/v1.0.0`,
    prerelease: false,
    publishedAt: '2026-11-17T18:31:50Z',
    installerUrl: `https://github.com/${PRIMARY_REPO}/releases/download/v1.0.0/bokrah-retailer-setup-v1.0.0.exe`,
    installerFileName: 'bokrah-retailer-setup-v1.0.0.exe',
    installerSize: '11.7 MB',
    assets: [
      {
        name: 'bokrah-retailer-setup-v1.0.0.exe',
        url: `https://github.com/${PRIMARY_REPO}/releases/download/v1.0.0/bokrah-retailer-setup-v1.0.0.exe`,
        size: '11.7 MB',
        kind: 'windows-exe',
      },
    ],
  },
];

export function findWindowsInstallerAsset(assets: GitHubAsset[] | undefined): GitHubAsset | null {
  if (!Array.isArray(assets) || assets.length === 0) return null;

  let exeAsset = assets.find((a) => {
    const name = (a.name || '').toLowerCase();
    return (
      (name.includes('bokrah-retailer-setup') ||
        name.includes('bokrah-retail-setup') ||
        name.includes('bokrah-setup')) &&
      name.endsWith('.exe')
    );
  });

  if (!exeAsset) {
    exeAsset = assets.find((a) => {
      const name = (a.name || '').toLowerCase();
      return (
        (name.includes('setup') || name.includes('retail') || name.includes('install')) &&
        name.endsWith('.exe')
      );
    });
  }

  if (!exeAsset) {
    exeAsset = assets.find((a) => (a.name || '').toLowerCase().endsWith('.exe'));
  }

  return exeAsset ?? null;
}

function findAssetByExtension(
  assets: GitHubAsset[] | undefined,
  extension: string
): GitHubAsset | null {
  if (!Array.isArray(assets) || assets.length === 0) return null;
  return assets.find((a) => (a.name || '').toLowerCase().endsWith(extension)) ?? null;
}

function classifyAsset(name: string): NormalizedAsset['kind'] {
  const lower = name.toLowerCase();
  if (lower.endsWith('.exe') || lower.endsWith('.msi') || lower.endsWith('.msix')) {
    return 'windows-exe';
  }
  if (lower.endsWith('.apk') || lower.endsWith('.aab')) {
    return 'android-apk';
  }
  if (lower.endsWith('.zip')) {
    return 'portable-zip';
  }
  return 'other';
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || Number.isNaN(bytes)) return '~13.2 MB';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatReleaseDate(isoString: string, lang: 'en' | 'ar' = 'en'): string {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  return date.toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function normalizeRelease(release: GitHubReleaseRaw): NormalizedRelease {
  const version = release.tag_name || release.name || 'v1.0.6';
  const rawAssets = Array.isArray(release.assets) ? release.assets : [];
  const exeAsset = findWindowsInstallerAsset(rawAssets);
  const apkAsset = findAssetByExtension(rawAssets, '.apk');
  const zipAsset = findAssetByExtension(rawAssets, '.zip');

  const installerFileName = exeAsset?.name || `bokrah-retailer-setup-${version}.exe`;
  const installerUrl =
    exeAsset?.browser_download_url ||
    `https://github.com/${PRIMARY_REPO}/releases/download/${version}/${installerFileName}`;
  const installerSize = exeAsset?.size ? formatFileSize(exeAsset.size) : '~13.2 MB';

  const normalizedAssets: NormalizedAsset[] =
    rawAssets.length > 0
      ? rawAssets.map((asset) => ({
          name: asset.name,
          url: asset.browser_download_url,
          size: formatFileSize(asset.size),
          kind: classifyAsset(asset.name),
        }))
      : [
          {
            name: installerFileName,
            url: installerUrl,
            size: installerSize,
            kind: 'windows-exe',
          },
        ];

  return {
    id: release.id,
    version,
    name: release.name || version,
    body: (release.body || '').trim(),
    releaseUrl: release.html_url || `https://github.com/${PRIMARY_REPO}/releases/tag/${version}`,
    prerelease: release.prerelease,
    publishedAt: release.published_at || release.created_at,
    installerUrl,
    installerFileName,
    installerSize,
    androidApkUrl: apkAsset?.browser_download_url,
    androidApkFileName: apkAsset?.name,
    androidApkSize: apkAsset?.size ? formatFileSize(apkAsset.size) : undefined,
    portableZipUrl: zipAsset?.browser_download_url,
    portableZipFileName: zipAsset?.name,
    portableZipSize: zipAsset?.size ? formatFileSize(zipAsset.size) : undefined,
    assets: normalizedAssets,
  };
}

function mergeReleases(
  list: GitHubReleaseRaw[] | null,
  latest: GitHubReleaseRaw | null
): NormalizedRelease[] {
  const byTag = new Map<string, NormalizedRelease>();

  if (latest && !latest.draft) {
    const normLatest = normalizeRelease(latest);
    byTag.set(normLatest.version, normLatest);
  }

  if (Array.isArray(list)) {
    for (const raw of list) {
      if (raw.draft) continue;
      const norm = normalizeRelease(raw);
      if (!byTag.has(norm.version)) {
        byTag.set(norm.version, norm);
      }
    }
  }

  return Array.from(byTag.values()).sort((a, b) => {
    const timeA = Date.parse(a.publishedAt) || 0;
    const timeB = Date.parse(b.publishedAt) || 0;
    return timeB - timeA;
  });
}

const GITHUB_HEADERS = {
  Accept: 'application/vnd.github.v3+json',
  'User-Agent': 'bokrah-retail-website',
};

async function fetchLatestRepoRelease(): Promise<GitHubReleaseRaw | null> {
  try {
    const res = await fetch(GITHUB_LATEST_RELEASE_API_URL, {
      headers: GITHUB_HEADERS,
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;
    const data = (await res.json()) as GitHubReleaseRaw;
    return data && data.tag_name ? data : null;
  } catch {
    return null;
  }
}

async function fetchRepoReleases(): Promise<GitHubReleaseRaw[] | null> {
  try {
    const res = await fetch(GITHUB_RELEASES_API_URL, {
      headers: GITHUB_HEADERS,
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;
    const data = (await res.json()) as GitHubReleaseRaw[];
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export async function getLatestRelease(): Promise<NormalizedRelease> {
  const latest = await fetchLatestRepoRelease();
  if (latest && !latest.draft) {
    return normalizeRelease(latest);
  }

  const releases = await fetchRepoReleases();
  if (releases) {
    const stable =
      releases.find((r) => !r.draft && !r.prerelease) ?? releases.find((r) => !r.draft);
    if (stable) {
      return normalizeRelease(stable);
    }
  }

  return FALLBACK_RELEASES[0];
}

export async function getAllReleases(): Promise<{
  releases: NormalizedRelease[];
  latest: NormalizedRelease;
  fromFallback: boolean;
}> {
  const [rawList, rawLatest] = await Promise.all([
    fetchRepoReleases(),
    fetchLatestRepoRelease(),
  ]);

  const merged = mergeReleases(rawList, rawLatest);
  if (merged.length > 0) {
    const latest = merged.find((r) => !r.prerelease) ?? merged[0];
    return {
      releases: merged,
      latest,
      fromFallback: false,
    };
  }

  return {
    releases: FALLBACK_RELEASES,
    latest: FALLBACK_RELEASES[0],
    fromFallback: true,
  };
}

export async function fetchLiveReleasesFromGitHub(): Promise<{
  releases: NormalizedRelease[];
  latest: NormalizedRelease;
} | null> {
  try {
    const headers = { Accept: 'application/vnd.github.v3+json' };
    const [listRes, latestRes] = await Promise.all([
      fetch(GITHUB_RELEASES_API_URL, { headers, cache: 'no-store' }).catch(() => null),
      fetch(GITHUB_LATEST_RELEASE_API_URL, { headers, cache: 'no-store' }).catch(() => null),
    ]);

    const rawList =
      listRes && listRes.ok ? ((await listRes.json()) as GitHubReleaseRaw[]) : null;
    const rawLatest =
      latestRes && latestRes.ok ? ((await latestRes.json()) as GitHubReleaseRaw) : null;

    const merged = mergeReleases(rawList, rawLatest);
    if (merged.length === 0) return null;

    const latest = merged.find((r) => !r.prerelease) ?? merged[0];
    return {
      releases: merged,
      latest,
    };
  } catch {
    return null;
  }
}
