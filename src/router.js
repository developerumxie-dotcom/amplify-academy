import { useEffect, useState } from 'react';

export const ROUTES = {
  home: '#/',
  courses: '#/courses',
  services: '#/services',
  admissions: '#/admissions',
  refer: '#/refer',
};

const VALID_PAGES = new Set(Object.keys(ROUTES));

/** Map NAV / hash strings to a valid top-level page key. */
export function getPageFromHash(hash = window.location.hash) {
  const clean = (hash || '').replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (VALID_PAGES.has(clean)) return clean;
  return 'home';
}

/** Navigate to a page ('home' | 'courses' | 'services' | 'admissions' | 'refer'), optionally scrolling to an anchor on Home. */
export function navigate(page = 'home', anchorId = '') {
  const targetPage = VALID_PAGES.has(page) ? page : 'home';
  const prevPage = getPageFromHash();
  const nextHash = ROUTES[targetPage];
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  } else {
    window.dispatchEvent(new CustomEvent('aa:navigate', { detail: { page: targetPage } }));
  }

  if (anchorId) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.querySelector(anchorId);
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }, 40);
    });
  } else if (prevPage === targetPage) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
}

/** Reactive current page hook synced with URL hash. */
export function useRoute() {
  const [page, setPage] = useState(() => getPageFromHash());

  useEffect(() => {
    const sync = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', sync);
    window.addEventListener('aa:navigate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('aa:navigate', sync);
    };
  }, []);

  return page;
}
