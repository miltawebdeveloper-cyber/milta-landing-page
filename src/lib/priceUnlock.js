import { useSyncExternalStore } from 'react';

/*
 * Whether this visitor has sent their email for a section's price. Each section asks on its
 * own: an email in Your Industry. Your Fixed Price. opens every industry's price, and one in
 * For CPA and Accounting Firms opens the firms' partner rate; neither opens the other. It is
 * remembered for the rest of the visit: in this tab (sessionStorage) and, where the browser
 * does not allow that (some private modes), until the page is closed.
 */
const KEYS = {
  industry: 'milta-price-request-sent',
  cpa: 'milta-cpa-price-request-sent',
};
const listeners = new Set();

const unlocked = Object.fromEntries(
  Object.entries(KEYS).map(([section, key]) => {
    try {
      return [section, sessionStorage.getItem(key) === '1'];
    } catch {
      return [section, false];
    }
  }),
);

/** section: 'industry' or 'cpa' */
export function pricesUnlocked(section) {
  return Boolean(unlocked[section]);
}

/** Opens the section's price, and tells whatever shows it. */
export function unlockPrices(section) {
  if (unlocked[section]) return;
  unlocked[section] = true;
  try {
    sessionStorage.setItem(KEYS[section], '1');
  } catch {
    /* remembered until the page is closed */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** True once the section's price is open; what uses it shows the price as soon as it is. */
export function usePricesUnlocked(section) {
  const read = () => pricesUnlocked(section);
  return useSyncExternalStore(subscribe, read, read);
}
