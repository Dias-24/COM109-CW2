/* Contact form validation with a native site.js fallback. */
(function ($) {
  'use strict';
  if (!$) return;

  $(function () {
    const form = document.querySelector('[data-jquery-validation]');
    if (!form) return;

    const $form = $(form);
    const fields = Array.from(form.querySelectorAll('input, select, textarea'));
    const status = form.querySelector('[data-form-status]');
    let attempted = false;

    function setStatus(message, type) {
      if (!status) return;
      status.className = 'form-status is-visible form-status--' + type;
      status.textContent = message;
    }

    function findInvalidFields() {
      const invalid = [];
      fields.forEach(function (field) {
        if (!field.checkValidity()) {
          field.setAttribute('aria-invalid', 'true');
          invalid.push(field);
        } else {
          field.removeAttribute('aria-invalid');
        }
      });
      return invalid;
    }

    $form.on('input change', 'input, select, textarea', function () {
      if (!attempted) return;
      const invalid = findInvalidFields();
      if (invalid.length) {
        setStatus('Please complete all required fields and enter a valid email address.', 'error');
      } else {
        setStatus('All fields are valid. Submit to preview your report.', 'success');
      }
    });

    $form.on('submit', function (event) {
      attempted = true;
      const invalid = findInvalidFields();
      if (!invalid.length) return;

      event.preventDefault();
      form.reportValidity();
      setStatus('Please complete all required fields and enter a valid email address.', 'error');
    });

    $form.on('reset', function () {
      attempted = false;
      fields.forEach(function (field) { field.removeAttribute('aria-invalid'); });
    });
  });
})(window.jQuery);
