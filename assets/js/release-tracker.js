/* lantiosity.github.io — bind GitHub Release data into static product pages.
 *
 * The manifest at /release-data.json is rebuilt by scripts/fetch-releases.mjs
 * in the Pages workflow (on push, manual run and a 6-hour schedule). Static
 * fallback text in the HTML keeps every page complete without JavaScript.
 *
 * Attributes:
 *   data-release-project="<key>"
 *   data-release="stable-version" | "stable-label" | "stable-link"
 *              | "prerelease-version" | "prerelease-link"
 * Optional:
 *   data-release-label="稳定版已发布"  label text to use when a release exists
 *   data-release-optional             hide this node when the requested item is absent
 */
(function () {
  'use strict';

  var script = document.currentScript;
  var dataUrl;
  try {
    /* This file lives at /assets/js/, so the site-root manifest is two levels up. */
    dataUrl = new URL('../../release-data.json', script && script.src ? script.src : window.location.href).href;
  } catch (error) {
    dataUrl = 'release-data.json';
  }

  function tagLabel(tag) {
    if (typeof tag !== 'string' || !tag) return '';
    return tag.charAt(0).toLowerCase() === 'v' ? tag : 'v' + tag;
  }

  function githubUrl(url) {
    return typeof url === 'string' && url.indexOf('https://github.com/') === 0 ? url : '';
  }

  function applyReleaseData(data) {
    if (!data || !data.projects) return;

    var nodes = document.querySelectorAll('[data-release-project][data-release]');
    Array.prototype.forEach.call(nodes, function (node) {
      var entry = data.projects[node.getAttribute('data-release-project')];
      if (!entry) return;

      var field = node.getAttribute('data-release');
      var stable = entry.stable || null;
      var prerelease = entry.prerelease || null;
      var release = field.indexOf('prerelease') === 0 ? prerelease : stable;
      var hasRelease = Boolean(release && release.tag);

      if (field === 'stable-version' || field === 'prerelease-version') {
        if (hasRelease) node.textContent = tagLabel(release.tag);
        else if (node.hasAttribute('data-release-optional')) node.hidden = true;
      } else if (field === 'stable-label' || field === 'prerelease-label') {
        if (hasRelease) node.textContent = node.getAttribute('data-release-label') || '稳定版已发布';
        else if (node.hasAttribute('data-release-optional')) node.hidden = true;
      } else if (field === 'stable-link' || field === 'prerelease-link') {
        var href = hasRelease ? githubUrl(release.url) : '';
        if (href) node.setAttribute('href', href);
        else if (node.hasAttribute('data-release-optional')) node.hidden = true;
      }
    });

    document.dispatchEvent(new CustomEvent('release-data-applied', { detail: data }));
  }

  function init() {
    if (typeof fetch !== 'function') return;
    fetch(dataUrl, { cache: 'no-cache', credentials: 'same-origin' })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) { if (data) applyReleaseData(data); })
      .catch(function () { /* keep the static fallback text */ });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
