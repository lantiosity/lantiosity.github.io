#!/usr/bin/env node
/**
 * Fetch the latest GitHub Releases for the projects shown on this site.
 *
 * The site itself stays static: this script writes a small JSON manifest at
 * build time (and on a schedule from GitHub Actions), and the front-end binds
 * the latest stable version and download links from that manifest. If the
 * GitHub API is unavailable, the previous committed manifest is used as a
 * per-project fallback so a transient failure never blanks the pages.
 *
 * Usage:
 *   node scripts/fetch-releases.mjs
 *   node scripts/fetch-releases.mjs --output _site/release-data.json --fallback release-data.json
 *
 * Environment:
 *   GITHUB_TOKEN  optional; lifts the API rate limit in CI.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const args = process.argv.slice(2);

function argValue(flag, fallback) {
  const index = args.indexOf(flag);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
}

const outputPath = path.resolve(root, argValue('--output', 'release-data.json'));
const fallbackPath = path.resolve(root, argValue('--fallback', 'release-data.json'));
const configPath = path.resolve(root, argValue('--config', 'scripts/release-config.json'));
const token = process.env.GITHUB_TOKEN || '';
const checkedAt = new Date().toISOString();

async function readJson(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

function normalizeRelease(item) {
  if (!item || typeof item !== 'object') return null;
  const tag = typeof item.tag === 'string' ? item.tag : '';
  if (!tag) return null;
  return {
    tag,
    name: item.name || tag,
    url: item.url || item.html_url || '',
    publishedAt: item.publishedAt || item.published_at || '',
    prerelease: Boolean(item.prerelease),
    assets: Array.isArray(item.assets)
      ? item.assets.map((asset) => ({
          name: asset.name || '',
          size: Number(asset.size) || 0,
          url: asset.url || asset.browser_download_url || ''
        }))
      : []
  };
}

function pickReleases(items) {
  const usable = (Array.isArray(items) ? items : [])
    .filter((item) => item && !item.draft && item.tag_name)
    .map((item) =>
      normalizeRelease({
        tag: item.tag_name,
        name: item.name || item.tag_name,
        url: item.html_url || '',
        publishedAt: item.published_at || item.created_at || '',
        prerelease: Boolean(item.prerelease),
        assets: item.assets || []
      })
    )
    .filter(Boolean);

  const newestFirst = (a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime();
  const stable = usable.filter((item) => !item.prerelease).sort(newestFirst)[0] || null;
  const prerelease = usable.filter((item) => item.prerelease).sort(newestFirst)[0] || null;
  return { stable, prerelease };
}

async function fetchReleases(repo) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'lantiosity-github-io-release-sync',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=30`, {
    headers,
    signal: AbortSignal.timeout(20_000)
  });

  if (response.status === 404) {
    return { ok: true, status: 404, releases: [] };
  }
  if (!response.ok) {
    return { ok: false, status: response.status, error: `HTTP ${response.status}` };
  }
  const payload = await response.json();
  return { ok: true, status: response.status, releases: Array.isArray(payload) ? payload : [] };
}

async function main() {
  const config = await readJson(configPath);
  if (!config || typeof config !== 'object') throw new Error(`Invalid release config: ${configPath}`);

  const fallback = (await readJson(fallbackPath))?.projects || {};
  const projects = {};
  let failures = 0;

  for (const [project, repo] of Object.entries(config)) {
    const previous = normalizeEntry(fallback[project]);
    const releasesUrl = `https://github.com/${repo}/releases`;
    let entry;
    try {
      const result = await fetchReleases(repo);
      if (!result.ok) throw new Error(result.error || `HTTP ${result.status}`);
      const { stable, prerelease } = pickReleases(result.releases);
      entry = {
        repo,
        releasesUrl,
        checkedAt,
        stable,
        prerelease
      };
      console.log(
        `${project.padEnd(18)} ${repo.padEnd(42)} stable=${stable ? stable.tag : '-'}${prerelease ? ` pre=${prerelease.tag}` : ''}`
      );
    } catch (error) {
      failures += 1;
      if (previous) {
        entry = previous;
        console.warn(`${project}: release fetch failed (${error.message}); keeping ${previous.checkedAt || 'fallback'}`);
      } else {
        entry = { repo, releasesUrl, checkedAt, stable: null, prerelease: null };
        console.warn(`${project}: release fetch failed (${error.message}); no releases known yet`);
      }
    }
    projects[project] = { ...entry, repo, releasesUrl };
  }

  const output = {
    schema: 1,
    generatedAt: new Date().toISOString(),
    source: 'https://api.github.com/repos/{owner}/{repo}/releases',
    projects
  };

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
  console.log(`\nWrote ${path.relative(root, outputPath)} (${Object.keys(projects).length} projects, ${failures} fetch failure(s)).`);
}

function normalizeEntry(entry) {
  if (!entry || typeof entry !== 'object' || !entry.repo) return null;
  return {
    ...entry,
    stable: normalizeRelease(entry.stable),
    prerelease: normalizeRelease(entry.prerelease)
  };
}

await main();
