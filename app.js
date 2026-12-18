(() => {
  const checks = [...document.querySelectorAll('.check-row input[type="checkbox"]')];
  const progressCount = document.querySelector('#progress-count');
  const progressFill = document.querySelector('#progress-fill');
  const progressTrack = document.querySelector('.progress-track');
  const progressMessage = document.querySelector('#progress-message');
  const resetButton = document.querySelector('#reset-checklist');
  const storageKey = 'commbank-security-checklist-v1';

  const messages = [
    'Every step makes a difference.',
    'A good start. Keep building those habits.',
    'Nice work. You’re adding useful layers of protection.',
    'Great momentum. You’re nearly there.',
    'Strong habits are taking shape.',
    'Excellent. Keep these habits going.'
  ];

  function readSavedChecks() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
      checks.forEach((check) => {
        check.checked = saved[check.dataset.check] === true;
      });
    } catch {
      // Continue with the in-page checklist if storage is unavailable.
    }
  }

  function updateProgress(save = true) {
    const completed = checks.filter((check) => check.checked).length;
    const percentage = (completed / checks.length) * 100;

    progressCount.textContent = `${completed} of ${checks.length}`;
    progressFill.style.width = `${percentage}%`;
    progressTrack.setAttribute('aria-valuenow', String(completed));
    progressMessage.textContent = messages[completed];

    if (save) {
      try {
        const state = Object.fromEntries(checks.map((check) => [check.dataset.check, check.checked]));
        localStorage.setItem(storageKey, JSON.stringify(state));
      } catch {
        // The checklist remains interactive when local storage is unavailable.
      }
    }
  }

  readSavedChecks();
  updateProgress(false);

  checks.forEach((check) => check.addEventListener('change', () => updateProgress()));

  resetButton.addEventListener('click', () => {
    checks.forEach((check) => { check.checked = false; });
    updateProgress();
    checks[0].focus();
  });

  document.querySelectorAll('.nav-menu nav a').forEach((link) => {
    link.addEventListener('click', () => {
      const menu = link.closest('.nav-menu');
      if (menu) menu.open = false;
    });
  });
})();
