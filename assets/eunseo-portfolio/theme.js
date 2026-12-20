// Shared dark / light theme for the inner pages. Loaded in <head> (not deferred) so the page paints in the right theme.
// The homepage reads and writes the same localStorage key, so the choice follows the visitor across pages.
(function () {
  var root = document.documentElement, t;
  // own key: the site's al-folio template already uses 'theme' (with values like 'system')
  try { t = localStorage.getItem('eunseo-theme'); } catch (e) {}
  root.dataset.theme = t === 'dark' ? 'dark' : 'light'; // light is the default look

  document.addEventListener('DOMContentLoaded', function () {
    var slot = document.querySelector('.top-actions');
    if (!slot) return;
    var ko = root.lang === 'ko', b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme-toggle';
    b.setAttribute('aria-label', ko ? '다크 모드 전환' : 'Toggle dark mode');
    b.innerHTML = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
                  '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    b.addEventListener('click', function () {
      var n = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = n;
      try { localStorage.setItem('eunseo-theme', n); } catch (e) {}
    });
    slot.insertBefore(b, slot.firstChild);
  });
})();
