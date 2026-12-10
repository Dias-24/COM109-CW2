/* Navi UK coursework demo: client-side interactions only. */
(function () {
  'use strict';

  const keys = {
    saved: 'navi.savedJobs',
    applications: 'navi.demoApplications',
    profile: 'navi.profile',
    vacancies: 'navi.demoVacancies'
  };

  function read(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { return false; }
  }
  function safeText(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }
  function showStatus(target, text, type) {
    if (!target) return;
    target.className = 'form-status is-visible form-status--' + (type || 'success');
    target.textContent = text;
  }

  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-primary-nav]');
  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
  }

  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach(function (link) {
    if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
  });

  function savedJobs() { return read(keys.saved, []); }
  function applications() { return read(keys.applications, []); }
  function updateSavedButtons() {
    const saved = savedJobs();
    document.querySelectorAll('[data-save-job]').forEach(function (button) {
      const active = saved.includes(button.dataset.saveJob);
      button.setAttribute('aria-pressed', String(active));
      button.textContent = active ? 'Saved ✓' : 'Save job';
      button.classList.toggle('button--purple', active);
    });
    document.querySelectorAll('[data-saved-count]').forEach(function (item) { item.textContent = String(saved.length); });
  }
  function updateApplications() {
    const applied = applications();
    document.querySelectorAll('[data-apply-job]').forEach(function (button) {
      const active = applied.includes(button.dataset.applyJob);
      button.textContent = active ? 'Applied ✓' : 'Quick apply';
      button.disabled = active;
      if (active) button.setAttribute('aria-label', 'Demo application submitted');
    });
  }
  document.addEventListener('click', function (event) {
    const save = event.target.closest('[data-save-job]');
    if (save) {
      event.preventDefault();
      const id = save.dataset.saveJob;
      const saved = savedJobs();
      const next = saved.includes(id) ? saved.filter(function (item) { return item !== id; }) : saved.concat(id);
      if (!write(keys.saved, next)) window.alert('Your browser could not save this demo preference.');
      updateSavedButtons();
    }
    const apply = event.target.closest('[data-apply-job]');
    if (apply && !apply.disabled) {
      event.preventDefault();
      const next = applications().concat(apply.dataset.applyJob);
      if (write(keys.applications, next)) updateApplications();
      else window.alert('Your browser could not save this demo application.');
    }
  });
  updateSavedButtons();
  updateApplications();

  const searchForm = document.querySelector('[data-job-search]');
  if (searchForm) {
    searchForm.addEventListener('submit', function (event) {
      const term = searchForm.querySelector('[name="q"]')?.value.trim() || '';
      const location = searchForm.querySelector('[name="location"]')?.value.trim() || '';
      const target = new URL(searchForm.getAttribute('action'), window.location.href);
      if (term) target.searchParams.set('q', term);
      if (location) target.searchParams.set('location', location);
      window.location.href = target.href;
      event.preventDefault();
    });
  }

  const filterForm = document.querySelector('[data-job-filters]');
  const jobCards = Array.from(document.querySelectorAll('[data-job-card]'));
  const noJobs = document.querySelector('[data-no-jobs]');
  function filterJobs() {
    if (!filterForm || !jobCards.length) return;
    const values = new FormData(filterForm);
    const term = String(values.get('q') || '').toLowerCase().trim();
    const location = String(values.get('location') || '').toLowerCase().trim();
    const type = String(values.get('type') || '').toLowerCase();
    const student = values.get('student') === 'on';
    let visible = 0;
    jobCards.forEach(function (card) {
      const text = (card.dataset.title + ' ' + card.dataset.company + ' ' + card.dataset.industry).toLowerCase();
      const matches = (!term || text.includes(term)) && (!location || card.dataset.location.toLowerCase().includes(location)) && (!type || card.dataset.type.toLowerCase() === type) && (!student || card.dataset.student === 'true');
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    if (noJobs) noJobs.classList.toggle('is-visible', visible === 0);
    const count = document.querySelector('[data-results-count]');
    if (count) count.textContent = visible + (visible === 1 ? ' example role' : ' example roles');
  }
  if (filterForm) {
    filterForm.addEventListener('input', filterJobs);
    filterForm.addEventListener('change', filterJobs);
    const params = new URLSearchParams(window.location.search);
    ['q', 'location'].forEach(function (name) {
      const field = filterForm.elements.namedItem(name);
      if (field && params.has(name)) field.value = params.get(name);
    });
    filterJobs();
  }

  const profileForm = document.querySelector('[data-profile-form]');
  if (profileForm) {
    const savedProfile = read(keys.profile, null);
    if (savedProfile) {
      Object.keys(savedProfile).forEach(function (name) {
        const field = profileForm.elements.namedItem(name);
        if (!field) return;
        if (name === 'visibility' || name === 'cvVisibility') {
          profileForm.querySelectorAll('input[type="radio"][name="' + name + '"]').forEach(function (choice) { choice.checked = choice.value === savedProfile[name]; });
        } else if (field.type === 'checkbox') field.checked = Boolean(savedProfile[name]);
        else if (field.type !== 'file') field.value = savedProfile[name];
      });
      const name = profileForm.elements.namedItem('name')?.value || 'Your profile';
      const nameTarget = document.querySelector('[data-profile-name]');
      if (nameTarget) nameTarget.textContent = name;
    }
    const cvInput = profileForm.querySelector('[name="cv"]');
    if (cvInput) cvInput.addEventListener('change', function () {
      const label = document.querySelector('[data-cv-name]');
      if (label) label.textContent = cvInput.files.length ? cvInput.files[0].name + ' selected on this device' : 'No file selected';
    });
    profileForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!profileForm.reportValidity()) return;
      const data = new FormData(profileForm);
      const profile = {};
      ['name', 'course', 'location', 'skills', 'languages', 'experience', 'visibility', 'cvVisibility'].forEach(function (key) { profile[key] = data.get(key) || ''; });
      profile.profileConsent = data.get('profileConsent') === 'on';
      profile.cvConsent = data.get('cvConsent') === 'on';
      if ((profile.visibility === 'employers' && !profile.profileConsent) || (profile.cvVisibility === 'employers' && !profile.cvConsent)) {
        showStatus(document.querySelector('[data-profile-status]'), 'To mark profile or CV details as shareable, choose the matching consent box. You can keep either private at any time.', 'error');
        return;
      }
      if (write(keys.profile, profile)) {
        showStatus(document.querySelector('[data-profile-status]'), 'Profile preferences saved on this device. No CV was uploaded or shared.', 'success');
        const target = document.querySelector('[data-profile-name]');
        if (target) target.textContent = profile.name || 'Your profile';
      } else showStatus(document.querySelector('[data-profile-status]'), 'Could not save in this browser. Your information has not been sent.', 'error');
    });
  }

  const downloadButton = document.querySelector('[data-download-profile]');
  if (downloadButton) downloadButton.addEventListener('click', function () {
    const profile = read(keys.profile, {});
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'navi-profile-data.json'; link.click(); URL.revokeObjectURL(url);
  });
  const deleteButton = document.querySelector('[data-delete-profile]');
  if (deleteButton) deleteButton.addEventListener('click', function () {
    try { localStorage.removeItem(keys.profile); } catch (error) {}
    if (profileForm) profileForm.reset();
    const target = document.querySelector('[data-profile-name]');
    if (target) target.textContent = 'Your profile';
    showStatus(document.querySelector('[data-profile-status]'), 'Your saved profile preferences were removed from this browser.', 'success');
  });

  const vacancyForm = document.querySelector('[data-vacancy-form]');
  const vacancyList = document.querySelector('[data-vacancy-list]');
  function renderVacancies() {
    if (!vacancyList) return;
    const vacancies = read(keys.vacancies, []);
    vacancyList.innerHTML = vacancies.length ? vacancies.map(function (job) {
      return '<article class="job-card" data-local-vacancy="' + safeText(job.id) + '"><div class="company-mark" aria-hidden="true">' + safeText(job.company.slice(0,2).toUpperCase()) + '</div><div><h3>' + safeText(job.title) + '</h3><p>' + safeText(job.company) + ' · ' + safeText(job.location) + '</p><div class="job-meta"><span>' + safeText(job.type) + '</span><span>' + safeText(job.pay) + '</span><span class="tag tag--amber">Demo draft • review needed</span></div></div><div class="job-actions"><button class="button button--light button--small" type="button" data-remove-vacancy="' + safeText(job.id) + '">Remove</button></div></article>';
    }).join('') : '<p class="muted small">No demo vacancies added yet.</p>';
  }
  renderVacancies();
  if (vacancyForm) vacancyForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!vacancyForm.reportValidity()) return;
    const data = new FormData(vacancyForm);
    const vacancy = { id: 'local-' + Date.now(), title: data.get('title'), company: data.get('company'), location: data.get('location'), type: data.get('type'), pay: data.get('pay') || 'Pay details to confirm' };
    const next = read(keys.vacancies, []).concat(vacancy);
    if (write(keys.vacancies, next)) {
      renderVacancies(); vacancyForm.reset();
      showStatus(document.querySelector('[data-vacancy-status]'), 'Demo vacancy added on this device as a draft. It has not been published to job seekers.', 'success');
    } else showStatus(document.querySelector('[data-vacancy-status]'), 'Could not save this demo vacancy in the browser.', 'error');
  });
  document.addEventListener('click', function (event) {
    const remove = event.target.closest('[data-remove-vacancy]');
    if (!remove) return;
    const next = read(keys.vacancies, []).filter(function (job) { return job.id !== remove.dataset.removeVacancy; });
    write(keys.vacancies, next); renderVacancies();
  });

  document.querySelectorAll('[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const entries = Array.from(data.entries()).filter(function (entry) { return entry[1] instanceof File ? false : entry[0] !== 'website'; });
      const output = document.querySelector(form.dataset.output);
      const status = form.querySelector('[data-form-status]');
      showStatus(status, form.dataset.success || 'Thanks. This is a front-end demo: your message was not sent.', 'success');
      if (output) {
        output.innerHTML = '<strong>What you entered (shown for this demo)</strong>' + entries.map(function (entry) { return '<p><b>' + safeText(entry[0]) + ':</b> ' + safeText(entry[1] || 'Not provided') + '</p>'; }).join('');
        output.hidden = false;
      }
      form.reset();
    });
  });

  const cvInfo = document.querySelector('[data-cv-reset]');
  if (cvInfo) cvInfo.addEventListener('click', function () {
    const status = document.querySelector('[data-profile-status]');
    showStatus(status, 'No CV is uploaded by this demo. The file name is only shown on your device.', 'success');
  });

  if (!window.jQuery) {
    const buttons = document.querySelectorAll('[data-accordion-button]');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        if (panel) panel.hidden = !open;
      });
    });
  }
})();
