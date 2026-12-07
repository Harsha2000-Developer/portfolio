import { useEffect, useState } from 'react';

/** Returns the id of the section currently in the middle of the viewport. */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    // Most sections are lazy-loaded, so they may not exist yet on mount: observe each one as it appears.
    const observed = new Set<string>();
    const observeAvailable = () => {
      ids.forEach((id) => {
        if (observed.has(id)) return;
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
          observed.add(id);
        }
      });
      if (observed.size === ids.length) mutations?.disconnect();
    };

    const mutations = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(observeAvailable);
    mutations?.observe(document.body, { childList: true, subtree: true });
    observeAvailable();

    return () => {
      mutations?.disconnect();
      observer.disconnect();
    };
  }, [ids]);

  return active;
}
