import type { View } from './types';

/** Lot ship 02: each screen has its own address, so the browser's back button moves
 * inside Détours instead of leaving it. The address lives in the hash so the static
 * PWA shell (one index.html, offline) keeps serving every screen. */
export type Route = { tripId: string | null; view?: View };

const VIEWS: readonly View[] = ['now', 'planning', 'map', 'bonus', 'transport', 'notebook', 'practical', 'overview'];
const MARKER = 'detours-route';

/** `null` means "not a route": anchors such as `#main` or `#invite=…` belong to other features. */
export function parseRoute(hash: string): Route | null {
  if (hash === '' || hash === '#' || hash === '#/') return { tripId: null };
  const match = /^#\/carnet\/([^/]+)(?:\/([a-z]+))?\/?$/.exec(hash);
  if (!match) return null;
  let tripId: string;
  try { tripId = decodeURIComponent(match[1]); } catch { return null; }
  if (!tripId) return null;
  const view = VIEWS.find(item => item === match[2]);
  return view ? { tripId, view } : { tripId };
}

export function routeHash(tripId: string, view?: View) {
  return `#/carnet/${encodeURIComponent(tripId)}${view ? '/' + view : ''}`;
}

const homeUrl = () => location.pathname + location.search;
/** Entries written by Détours carry a marker; a reload keeps it, so setup runs once per entry. */
export const ownsEntry = () => (history.state as { [MARKER]?: boolean } | null)?.[MARKER] === true;

function write(method: 'pushState' | 'replaceState', url: string) {
  try { history[method]({ [MARKER]: true }, '', url); } catch { /* Navigation still works without the address. */ }
}

/** The address belongs to the account present at page load. After an account switch, a
 * notebook address from the previous account is not reopened: the address returns home. */
let routeScope: string | undefined;
export function takeInitialRoute(scope: string): Route | null {
  const route = parseRoute(location.hash);
  routeScope ??= scope;
  if (routeScope === scope) return route;
  if (route?.tripId) replaceWithHome();
  return null;
}

/** An address naming a notebook this device does not have falls back to the home address. */
export function replaceWithHome() { write('replaceState', homeUrl()); }

export function pushHome() { if (location.hash) write('pushState', homeUrl()); else if (!ownsEntry()) write('replaceState', homeUrl()); }

/** Writes the open notebook's address: a new entry for a new screen, a replacement when
 * only the view was missing, nothing when the address already matches. */
export function syncTripRoute(tripId: string, view: View) {
  const target = routeHash(tripId, view);
  if (location.hash === target) { if (!ownsEntry()) write('replaceState', target); return; }
  const current = parseRoute(location.hash);
  write(current?.tripId === tripId && !current.view ? 'replaceState' : 'pushState', target);
}

/** A screen change asked for by the person (link, button, back button) moves focus to the
 * new screen's title so a screen reader announces it. The first load keeps the browser's focus. */
let headingFocusPending = false;
export function requestHeadingFocus() { headingFocusPending = true; }
export function focusHeading(scope: string) {
  if (!headingFocusPending) return;
  headingFocusPending = false;
  requestAnimationFrame(() => document.querySelector<HTMLElement>(`${scope} h1`)?.focus({ preventScroll: true }));
}

/** A notebook opened straight from its address gets the home page beneath it, so the
 * first back press returns to Mes voyages instead of closing the app. */
export function seedHomeBeneath() {
  const route = parseRoute(location.hash);
  if (!route?.tripId || ownsEntry()) return;
  const target = location.hash;
  write('replaceState', homeUrl());
  write('pushState', target);
}
