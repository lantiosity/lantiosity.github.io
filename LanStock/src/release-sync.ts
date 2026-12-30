/**
 * Live release binding for the LanStock product page.
 *
 * The root Pages workflow rewrites /release-data.json from the GitHub Releases
 * API on push, manual dispatch and a 6-hour schedule. Static HTML keeps
 * complete fallback copy; this module upgrades the visible version, download
 * links and SoftwareApplication JSON-LD once the manifest arrives.
 */
type ReleaseInfo = {
  tag: string;
  name?: string;
  url?: string;
  publishedAt?: string;
};

type ProjectRelease = {
  repo?: string;
  releasesUrl?: string;
  checkedAt?: string;
  stable?: ReleaseInfo | null;
  prerelease?: ReleaseInfo | null;
};

type ReleaseManifest = {
  projects?: Record<string, ProjectRelease>;
};

function tagLabel(tag: string): string {
  return /^v/i.test(tag) ? tag : `v${tag}`;
}

function safeGithubUrl(url: string | undefined): string | null {
  return typeof url === 'string' && url.startsWith('https://github.com/') ? url : null;
}

function applyReleaseData(entry: ProjectRelease): void {
  const stable = entry.stable || null;
  const prerelease = entry.prerelease || null;

  document.querySelectorAll<HTMLElement>('[data-release-project="lanstock"][data-release]').forEach((node) => {
    const field = node.dataset.release || '';
    const release = field.startsWith('prerelease') ? prerelease : stable;

    if (!release) {
      if (node.hasAttribute('data-release-optional')) node.hidden = true;
      return;
    }

    if (field === 'stable-version' || field === 'prerelease-version') {
      node.textContent = tagLabel(release.tag);
    } else if (field === 'stable-label' || field === 'prerelease-label') {
      node.textContent = node.dataset.releaseLabel || '稳定版已发布';
    } else if (field === 'stable-link' || field === 'prerelease-link') {
      const href = safeGithubUrl(release.url);
      if (href) node.setAttribute('href', href);
      else if (node.hasAttribute('data-release-optional')) node.hidden = true;
    }
  });

  if (stable) {
    const jsonLd = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (jsonLd) {
      try {
        const data = JSON.parse(jsonLd.textContent || '{}') as Record<string, unknown>;
        if (data['@type'] === 'SoftwareApplication') {
          data.softwareVersion = stable.tag.replace(/^v/i, '');
          const downloadUrl = safeGithubUrl(stable.url);
          if (downloadUrl) data.downloadUrl = downloadUrl;
          jsonLd.textContent = JSON.stringify(data, null, 2);
        }
      } catch {
        // Keep the authored JSON-LD if anything is unexpected.
      }
    }
  }

  document.dispatchEvent(new CustomEvent('release-data-applied', { detail: entry }));
}

export async function syncReleases(): Promise<void> {
  if (typeof fetch !== 'function') return;
  try {
    const endpoint = new URL('../release-data.json', window.location.href).href;
    const response = await fetch(endpoint, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) return;
    const manifest = (await response.json()) as ReleaseManifest;
    const entry = manifest?.projects?.lanstock;
    if (entry) applyReleaseData(entry);
  } catch {
    // Network/API failures leave the static fallback version and links intact.
  }
}
