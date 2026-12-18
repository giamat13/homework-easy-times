// analytics.js — Google Analytics 4 (אותו stream של פרויקט ה-Firebase). נטען רק אם analyticsId קיים ב-config.js.
// נשלחים רק שמות רכיבי ממשק (id / class / aria-label), לעולם לא תוכן שהמשתמש הקליד.

let started = false;

export async function initAnalytics() {
  if (started || ['localhost', '127.0.0.1', ''].includes(location.hostname)) return;
  started = true;
  let id;
  try { id = (await import('../config.js')).analyticsId; } catch { return; }
  if (!id) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(s);

  document.addEventListener('click', (e) => {
    const el = e.target.closest?.('button, a, [role="button"], [role="tab"], summary, input[type="checkbox"]');
    if (!el) return;
    const label = el.id || el.getAttribute('aria-label') || el.getAttribute('data-action') || el.className?.toString().split(' ')[0] || el.tagName.toLowerCase();
    gtag('event', 'ui_click', { element: String(label).slice(0, 80), page: location.pathname });
  }, true);
}
