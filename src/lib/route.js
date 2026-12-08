import { useEffect, useState } from 'react';
import { legal } from '../data/content';

/**
 * "Pages" without a server, each at its own hash so it has its own address: the landing
 * page, the Terms of Service (#terms-of-service) and the Privacy Policy (#privacy-policy).
 * A hash works on any static host and on the Node server alike. The Thank-You Page
 * (#thank-you) opens once the estimate form is sent, so it has its own address too.
 */
export const THANK_YOU_HASH = '#thank-you';

const ROUTES = {
  [THANK_YOU_HASH]: 'thank-you',
  [legal.terms.hash]: 'terms',
  [legal.privacy.hash]: 'privacy',
};

const current = () => ROUTES[window.location.hash] ?? 'home';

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

/* A section to show once the landing page is back (e.g. '#estimate'); read once by App. */
let pendingTarget = null;

export function takePendingTarget() {
  const target = pendingTarget;
  pendingTarget = null;
  return target;
}

/** Back to the landing page; with a target, it opens at that section instead of the top. */
export function goHome(target) {
  pendingTarget = typeof target === 'string' ? target : null;
  window.history.pushState(null, '', window.location.pathname + window.location.search);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
