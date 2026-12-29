/* One appearance preference for the homepage, reference, blog, and book. */
(() => {
  const key = 'wick-theme';
  const valid = value => ['light', 'dark', 'system'].includes(value) ? value : 'system';
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try { preference = valid(localStorage.getItem(key)); } catch (_) { /* Storage is optional. */ }
  function apply() {
    const theme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    if (document.body) document.body.dataset.mdColorScheme = theme === 'dark' ? 'slate' : 'default';
    document.querySelectorAll('[data-wick-theme]').forEach(control => { control.value = preference; });
  }
  apply();
  function injectStudioLinks() {
    if (typeof document.createElement !== 'function' || typeof btoa !== 'function') return;
    const isJa = (document.documentElement.lang || '').startsWith('ja') ||
      (typeof location !== 'undefined' && location.pathname.startsWith('/ja/'));
    const label = isJa ? 'Wick Studio で実行 →' : 'Open in Wick Studio →';
    const blocks = document.querySelectorAll ? document.querySelectorAll('pre > code') : [];
    blocks.forEach(codeEl => {
      const pre = codeEl.parentElement;
      if (!pre || pre.dataset.wickStudioReady) return;
      const src = (codeEl.textContent || '').trim();
      // Only attach to real runnable Wick snippets (contain fn draw or lt.* calls)
      if (!/\b(fn\s+draw|lt\.[a-z_]+\s*\()/.test(src)) return;
      pre.dataset.wickStudioReady = '1';
      let runnable = src;
      if (!/\bfn\s+draw\s*\(/.test(runnable)) {
        runnable = `${runnable}\n\nfn draw() {\n  lt.clear(0.08, 0.11, 0.14)\n  lt.print("WICK SNIPPET", 8, 8, 1, 1, 1, 1)\n}\n`;
      }
      const bytes = new TextEncoder().encode(runnable);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      const token = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const bar = document.createElement('div');
      bar.className = 'wick-studio-bar';
      const link = document.createElement('a');
      link.className = 'wick-studio-launch';
      link.href = `https://play.famemu.aulenor.com/studio#wick=${token}`;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = label;
      bar.appendChild(link);
      pre.insertAdjacentElement('afterend', bar);
    });
  }
  function initHomeHeader() {
    const header = document.querySelector('[data-home-header]');
    if (!header) return;
    const menuToggle = header.querySelector('[data-header-menu-toggle]');
    const links = header.querySelector('#home-navigation');
    const searchToggle = header.querySelector('[data-header-search-toggle]');
    const searchPanel = header.querySelector('#home-search');
    const searchInput = header.querySelector('#site-query');
    const searchClear = header.querySelector('[data-header-search-clear]');
    const searchClose = header.querySelector('[data-header-search-close]');
    const desktop = window.matchMedia('(min-width: 1100px)');
    if (!menuToggle || !links || !searchToggle || !searchPanel || !searchInput || !searchClear || !searchClose) return;
    let menuOpen = false;
    let searchOpen = false;
    function syncMenu() {
      menuToggle.hidden = desktop.matches;
      menuToggle.setAttribute('aria-expanded', String(menuOpen && !desktop.matches));
      links.hidden = !desktop.matches && !menuOpen;
    }
    function setMenu(open, restoreFocus = false) {
      menuOpen = open;
      syncMenu();
      if (restoreFocus && !desktop.matches) menuToggle.focus();
    }
    function syncSearchClear() { searchClear.disabled = searchInput.value.length === 0; }
    function setSearch(open, restoreFocus = false) {
      searchOpen = open;
      searchPanel.hidden = !open;
      searchToggle.setAttribute('aria-expanded', String(open));
      if (open) {
        setMenu(false);
        searchInput.focus();
      } else {
        searchInput.value = '';
        if (restoreFocus) searchToggle.focus();
      }
      syncSearchClear();
    }
    searchToggle.hidden = false;
    searchClear.hidden = false;
    searchClose.hidden = false;
    searchPanel.hidden = true;
    syncMenu();
    syncSearchClear();
    menuToggle.addEventListener('click', () => {
      if (searchOpen) setSearch(false);
      setMenu(!menuOpen);
    });
    links.addEventListener('click', event => {
      if (event.target.closest('a')) setMenu(false);
    });
    searchToggle.addEventListener('click', () => setSearch(!searchOpen, searchOpen));
    searchClose.addEventListener('click', () => setSearch(false, true));
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      syncSearchClear();
      searchInput.focus();
    });
    searchInput.addEventListener('input', syncSearchClear);
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (searchOpen) {
        event.preventDefault();
        setSearch(false, true);
      } else if (menuOpen) {
        event.preventDefault();
        setMenu(false, true);
      }
    });
    desktop.addEventListener('change', () => {
      const active = document.activeElement;
      setMenu(false);
      if (!desktop.matches && links.contains(active)) menuToggle.focus();
      if (desktop.matches && active === menuToggle) links.querySelector('a')?.focus();
    });
  }
  document.addEventListener('DOMContentLoaded', () => { apply(); injectStudioLinks(); initHomeHeader(); }, { once: true });
  document.addEventListener('change', event => {
    if (!event.target.matches('[data-wick-theme]')) return;
    preference = valid(event.target.value);
    try { localStorage.setItem(key, preference); } catch (_) { /* Keep the choice for this page. */ }
    apply();
  });
  media.addEventListener('change', () => { if (preference === 'system') apply(); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { preference = valid(event.newValue); apply(); }
  });
})();
