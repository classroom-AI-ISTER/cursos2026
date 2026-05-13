document.addEventListener('DOMContentLoaded', function () {
  // Mark active sidebar link
  const current = window.location.pathname.replace(/\\/g, '/');
  document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && current.endsWith(href.replace(/^\.\.\//, '').replace(/^\.\//, ''))) {
      link.classList.add('active');
      // Expand parent collapse
      const parent = link.closest('.collapse');
      if (parent) {
        parent.classList.add('show');
        const trigger = document.querySelector('[data-bs-target="#' + parent.id + '"]');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
      }
    }
  });

  // Dark mode toggle
  const toggle = document.getElementById('darkModeToggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  if (toggle) {
    toggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-bs-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
    }
  }
});
