/* lantiosity.github.io — small, dependency-free interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;

  /* Pointer clicks must not leave a focus outline behind; keyboard input
     restores the visible :focus-visible ring for navigation. */
  function markPointerInput() {
    root.setAttribute('data-input', 'pointer');
  }
  document.addEventListener('pointerdown', markPointerInput, { capture: true, passive: true });
  document.addEventListener('mousedown', markPointerInput, { capture: true, passive: true });
  document.addEventListener('touchstart', markPointerInput, { capture: true, passive: true });
  document.addEventListener('keydown', function () {
    root.setAttribute('data-input', 'keyboard');
  }, true);

  /* ---------------------------------------------------------------------
     Theme: light by default, optional dark theme remembered per browser.
     --------------------------------------------------------------------- */
  var themeKey = 'lantiosity-theme';
  var themeToggle = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.getElementById('meta-theme-color');
  var themeStatus = document.querySelector('[data-theme-status]');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, remember) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeToggle) {
      var next = theme === 'dark' ? '浅色' : '深色';
      themeToggle.setAttribute('aria-label', '切换到' + next + '模式');
      themeToggle.setAttribute('title', '切换到' + next + '模式');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0d0b1e' : '#f4f2fb');
    }
    if (remember) {
      try {
        localStorage.setItem(themeKey, theme);
      } catch (e) { /* storage can be unavailable in private modes */ }
    }
  }

  applyTheme(currentTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      if (themeStatus) {
        themeStatus.textContent = next === 'dark' ? '已切换到深色模式' : '已切换到浅色模式';
      }
    });
  }

  /* ---------------------------------------------------------------------
     Header state on scroll
     --------------------------------------------------------------------- */
  var header = document.querySelector('[data-header]');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 10);
      }
      updateScrollSpy();
      ticking = false;
    });
  }

  /* ---------------------------------------------------------------------
     Mobile navigation
     --------------------------------------------------------------------- */
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var siteNav = document.getElementById('site-nav');
  var mainEl = document.querySelector('main');
  var footerEl = document.querySelector('.site-footer');
  var skipLink = document.querySelector('.skip-link');
  var navOpen = false;
  var desktopQuery = window.matchMedia('(min-width: 901px)');

  function closeNav(restoreFocus) {
    if (!navOpen) return;
    navOpen = false;
    if (header) header.classList.remove('is-nav-open');
    body.classList.remove('is-nav-open');
    if (mainEl) mainEl.removeAttribute('inert');
    if (footerEl) footerEl.removeAttribute('inert');
    if (skipLink) skipLink.removeAttribute('inert');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', '打开导航菜单');
    }
    if (restoreFocus && menuToggle && !desktopQuery.matches) {
      menuToggle.focus();
    }
  }

  function openNav() {
    if (navOpen || !siteNav || !menuToggle) return;
    navOpen = true;
    if (header) header.classList.add('is-nav-open');
    body.classList.add('is-nav-open');
    if (mainEl) mainEl.setAttribute('inert', '');
    if (footerEl) footerEl.setAttribute('inert', '');
    if (skipLink) skipLink.setAttribute('inert', '');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', '关闭导航菜单');
    var firstLink = siteNav.querySelector('a');
    if (firstLink) {
      window.requestAnimationFrame(function () {
        firstLink.focus();
      });
    }
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      if (navOpen) {
        closeNav(true);
      } else {
        openNav();
      }
    });

    siteNav.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link && !link.classList.contains('nav-link--ext')) {
        closeNav(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navOpen) {
        closeNav(true);
      }
    });

    var handleDesktopChange = function (event) {
      if (event.matches) closeNav(false);
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ---------------------------------------------------------------------
     Scroll-spy for the desktop navigation
     --------------------------------------------------------------------- */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
  var spySections = ['work', 'approach', 'about', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function updateScrollSpy() {
    if (!spyLinks.length) return;
    var marker = window.scrollY + window.innerHeight * 0.38;
    var currentId = '';
    spySections.forEach(function (section) {
      var top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) currentId = section.id;
    });
    spyLinks.forEach(function (link) {
      if (link.getAttribute('data-nav') === currentId) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  /* ---------------------------------------------------------------------
     Reveal-on-scroll (with a reduced-motion / no-observer fallback)
     --------------------------------------------------------------------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function showAllReveals() {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  if (motionQuery.matches || !('IntersectionObserver' in window)) {
    showAllReveals();
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });

    revealEls.forEach(function (el) { revealObserver.observe(el); });

    var handleMotionChange = function (event) {
      if (event.matches) showAllReveals();
    };
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(handleMotionChange);
    }
  }

  /* ---------------------------------------------------------------------
     Work filters
     --------------------------------------------------------------------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter[data-filter]'));
  var workItems = Array.prototype.slice.call(document.querySelectorAll('[data-work-item]'));
  var workGrid = document.querySelector('[data-work-grid]');
  var filterStatus = document.querySelector('[data-filter-status]');
  var filterLabels = {
    all: '全部',
    hardware: '硬件与固件',
    software: '软件与工具'
  };

  function applyFilter(filter) {
    var shown = 0;

    filterButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-filter') === filter ? 'true' : 'false');
      button.classList.toggle('is-active', button.getAttribute('data-filter') === filter);
    });

    workItems.forEach(function (item) {
      var visible = filter === 'all' || item.getAttribute('data-category') === filter;
      if (visible) {
        item.removeAttribute('hidden');
        // A filter click is an explicit request to see these cards. Reveal
        // them right away so results below the fold never stay transparent.
        item.classList.add('is-visible');
        shown += 1;
      } else {
        item.setAttribute('hidden', '');
      }
    });

    if (workGrid) {
      workGrid.classList.toggle('is-filtered', filter !== 'all');
      workGrid.setAttribute('data-filter-state', filter);
    }
    if (filterStatus) {
      filterStatus.textContent = '已显示 ' + shown + ' 件作品：' + (filterLabels[filter] || filter);
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.getAttribute('data-filter') || 'all');
    });
  });

  /* ---------------------------------------------------------------------
     Copy e-mail address
     --------------------------------------------------------------------- */
  var copyButton = document.querySelector('[data-copy-email]');

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  if (copyButton) {
    var copyLabel = copyButton.querySelector('[data-copy-label]');
    var copyFeedback = document.querySelector('[data-copy-feedback]');
    var copyTimer = 0;

    copyButton.addEventListener('click', function () {
      var email = copyButton.getAttribute('data-copy-email') || '';
      var done = function (ok) {
        window.clearTimeout(copyTimer);
        copyButton.classList.toggle('is-copied', ok);
        if (copyLabel) copyLabel.textContent = ok ? '已复制' : '复制邮箱';
        if (copyFeedback) {
          copyFeedback.textContent = ok
            ? '邮箱已复制到剪贴板。'
            : '复制失败，请手动选择上方邮箱地址。';
          copyFeedback.classList.toggle('is-error', !ok);
        }
        copyTimer = window.setTimeout(function () {
          copyButton.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = '复制邮箱';
          if (copyFeedback) {
            copyFeedback.textContent = '';
            copyFeedback.classList.remove('is-error');
          }
        }, 3600);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () { done(true); },
          function () { done(legacyCopy(email)); }
        );
      } else {
        done(legacyCopy(email));
      }
    });
  }

  /* --------------------------------------------------------------------- */
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
