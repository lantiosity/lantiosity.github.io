/* lantiosity.github.io — shared behaviour for project product pages. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* Pointer clicks never keep a focus outline; keyboard input restores it. */
  function markPointer() {
    root.setAttribute('data-input', 'pointer');
  }
  document.addEventListener('pointerdown', markPointer, { capture: true, passive: true });
  document.addEventListener('mousedown', markPointer, { capture: true, passive: true });
  document.addEventListener('touchstart', markPointer, { capture: true, passive: true });
  document.addEventListener('keydown', function () {
    root.setAttribute('data-input', 'keyboard');
  }, true);

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (button) {
    var label = button.querySelector('[data-copy-label]');
    var timer = 0;

    button.addEventListener('click', function () {
      var card = button.closest('.code-card');
      var code = card ? card.querySelector('code') : null;
      if (!code) return;
      var text = code.textContent || '';

      function done(ok) {
        window.clearTimeout(timer);
        button.classList.toggle('is-copied', ok);
        if (label) label.textContent = ok ? '已复制' : '复制失败';
        timer = window.setTimeout(function () {
          button.classList.remove('is-copied');
          if (label) label.textContent = '复制';
        }, 2200);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { done(true); },
          function () { done(legacyCopy(text)); }
        );
      } else {
        done(legacyCopy(text));
      }
    });
  });
})();
