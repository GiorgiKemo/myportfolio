// Shared lightweight GA4 event helper and site-wide interaction tracking.
// Keeps every event safe when analytics is blocked by the visitor's browser.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    __gkAnalyticsInit?: boolean;
  }
}

export const pageLang = () => document.documentElement.lang || 'en';

export const track = (event: string, params: Record<string, unknown> = {}) => {
  window.gtag?.('event', event, { site_language: pageLang(), ...params });
};

const placementOf = (el: HTMLElement): string =>
  el.dataset.trackPlacement ||
  el.dataset.hubPlacement ||
  el.closest('header')?.getAttribute('aria-label') ||
  (el.closest('header') ? 'header' : '') ||
  (el.closest('footer') ? 'footer' : '') ||
  el.closest('section[id]')?.id ||
  (el.closest('main') ? 'main' : 'page');

export function initGlobalTracking() {
  if (window.__gkAnalyticsInit) return;
  window.__gkAnalyticsInit = true;

  // Delegated click tracking for contact channels, language switches, projects, and outbound links.
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!a) return;

      const rawHref = a.getAttribute('href') || '';
      const placement = placementOf(a);

      // Language switcher links
      if (a.hasAttribute('data-lang-link')) {
        track('language_switch', {
          from_lang: pageLang(),
          to_lang: a.getAttribute('hreflang') || '',
          destination: rawHref,
        });
        return;
      }

      // Skip affiliate and Reachline store buttons so they are never double-counted.
      if (a.hasAttribute('data-affiliate-program') || a.hasAttribute('data-store')) return;

      if (rawHref.startsWith('mailto:')) {
        track('contact_click', { method: 'email', placement, destination: rawHref.split('?')[0] });
        return;
      }
      if (rawHref.startsWith('tel:')) {
        track('contact_click', { method: 'phone', placement, destination: rawHref });
        return;
      }

      let url: URL;
      try {
        url = new URL(a.href, location.href);
      } catch {
        return;
      }

      // Internal project case-study links
      if (url.origin === location.origin) {
        const m = url.pathname.match(/^(?:\/(?:ka|ru))?\/work\/([^/]+)\/?$/);
        if (m && url.pathname !== location.pathname) {
          track('project_click', { project_slug: m[1], placement });
        }
        return;
      }

      const host = url.hostname.replace(/^www\./, '').toLowerCase();
      if (host === 'wa.me') {
        track('contact_click', { method: 'whatsapp', placement, destination: url.href });
        return;
      }
      if (host === 't.me') {
        track('contact_click', { method: 'telegram', placement, destination: url.href });
        return;
      }
      if (host === 'upwork.com') {
        track('contact_click', { method: 'upwork', placement, destination: url.href });
        return;
      }
      if (host === 'apps.apple.com') {
        const app = url.href.includes('6832631661')
          ? 'reachline'
          : url.href.includes('6836751232')
            ? 'resumeats'
            : 'other';
        track('app_store_click', { app, placement, destination: url.href });
        if (app === 'reachline') track('reachline_app_store_click', { placement });
        return;
      }

      if (url.protocol === 'http:' || url.protocol === 'https:') {
        track('outbound_click', {
          destination: url.href,
          link_domain: host,
          link_text: (a.textContent || '').trim().slice(0, 80),
          placement,
        });
      }
    },
    { capture: true },
  );

  // Scroll depth milestones (once each per page load).
  const marks = [25, 50, 75, 90];
  const hit = new Set<number>();
  let raf = 0;
  const checkScroll = () => {
    raf = 0;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const pct = Math.min(100, Math.round((scrollY / max) * 100));
    for (const m of marks) {
      if (pct >= m && !hit.has(m)) {
        hit.add(m);
        track('scroll_depth', { percent: m, page_path: location.pathname });
      }
    }
    if (hit.size === marks.length) removeEventListener('scroll', onScroll);
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(checkScroll);
  };
  addEventListener('scroll', onScroll, { passive: true });

  // Section visibility (once per section per page load).
  const sections = document.querySelectorAll<HTMLElement>('main section[id]');
  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).id;
          if (id) track('section_view', { section_id: id, page_path: location.pathname });
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    );
    sections.forEach((s) => io.observe(s));
  }
}
