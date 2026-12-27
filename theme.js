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
  document.addEventListener('DOMContentLoaded', () => { apply(); injectStudioLinks(); }, { once: true });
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
