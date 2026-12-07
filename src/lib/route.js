import { useEffect, useState } from 'react';

/**
 * Two "pages" without a server: the landing page, and the thank-you page at #thank-you.
 * A hash works on any static host and gives the thank-you page its own URL for
 * conversion tracking.
 */
export const THANK_YOU_HASH = '#thank-you';

const current = () => (window.location.hash === THANK_YOU_HASH ? 'thank-you' : 'home');

export function useRoute() {
  const [route, setRoute] = useState(current);

  useEffect(() => {
    const sync = () => setRoute(current());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  return route;
}

export function goToThankYou() {
  window.location.hash = THANK_YOU_HASH;
}

export function goHome() {
  window.history.pushState(null, '', window.location.pathname + window.location.search);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
