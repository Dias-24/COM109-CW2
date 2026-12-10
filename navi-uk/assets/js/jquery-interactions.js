/* jQuery-only resource guide interactions; site.js includes a native fallback. */
(function ($) {
  'use strict';
  if (!$) return;

  $(function () {
    $('.accordion-button').on('click', function () {
      const button = this;
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      if (!panel) return;

      if (open) {
        panel.hidden = false;
        $(panel).stop(true, true).hide().slideDown(190);
      } else {
        $(panel).stop(true, true).slideUp(190, function () {
          panel.hidden = true;
        });
      }
    });
  });
})(window.jQuery);
