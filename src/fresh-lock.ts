/**
 * Lot ship 11: a Web Lock that also guarantees a fresh read of localStorage.
 *
 * localStorage reaches other tabs asynchronously in Chromium, while a lock is handed over at once.
 * A tab could therefore get the lock before it sees the write the previous holder made just
 * before releasing it, and overwrite that write with its stale copy.
 *
 * Each protected write leaves a fresh token in two places, inside the lock:
 * - in IndexedDB, which every tab reads consistently;
 * - in localStorage (freshKey), right after the data, so it reaches other tabs in the same order as the data.
 * The next holder compares both: while its localStorage token lags behind IndexedDB, the data it
 * would read is stale, so it waits for it. Writes made without this lock leave no token and are
 * never waited for.
 */

export const FRESH_PREFIX = 'detours-fresh-v1:';
/** Ends with ':token' so that no code matching a trip key by its end mistakes it for a notebook. */
export const freshKey = (name: string) => FRESH_PREFIX + name + ':token';
const DB_NAME = 'detours-fresh-locks', STORE = 'tokens';
/** How long a holder waits for a write it knows about before giving up. */
export const FRESH_TIMEOUT_MS = 3000;

export class StaleStorageError extends Error {
  constructor() { super('Le carnet ou les droits ont changé. Ferme cet aperçu et recommence.'); this.name = 'StaleStorageError'; }
}

/** The shared, consistent side of the token. Injected in tests. */
export type TokenStore = { get(name: string): Promise<string | null>; put(name: string, token: string): Promise<void> };
/** The local, asynchronously propagated side of the token. */
export type TokenMirror = { getItem(key: string): string | null; setItem(key: string, value: string): void };

let opened: Promise<IDBDatabase | null> | null = null;
function database(): Promise<IDBDatabase | null> {
  if (opened) return opened;
  opened = new Promise(resolve => {
    try {
      if (typeof indexedDB === 'undefined') { resolve(null); return; }
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => { if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE); };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch { resolve(null); }
  });
  return opened;
}
function transact<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T | null> {
  return database().then(db => db && new Promise<T | null>(resolve => {
    try {
      const transaction = db.transaction(STORE, mode), request = run(transaction.objectStore(STORE));
      let value: T | null = null;
      request.onsuccess = () => { value = request.result ?? null; };
      transaction.oncomplete = () => resolve(value);
      transaction.onerror = transaction.onabort = () => resolve(null);
    } catch { resolve(null); }
  }));
}
/** IndexedDB token store. Without IndexedDB, it is inert and the lock behaves as before. */
export const indexedTokens: TokenStore = {
  get: name => transact<string>('readonly', store => store.get(name) as IDBRequest<string>).then(value => typeof value === 'string' ? value : null),
  put: (name, token) => transact('readwrite', store => store.put(token, name)).then(() => undefined),
};

const newToken = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Resolves true once this tab's localStorage holds the last protected write under `name`. */
export async function waitFresh(name: string, mirror: TokenMirror, store: TokenStore = indexedTokens, timeout = FRESH_TIMEOUT_MS): Promise<boolean> {
  const expected = await store.get(name);
  if (!expected) return true;
  const deadline = Date.now() + timeout;
  for (;;) {
    let local: string | null;
    try { local = mirror.getItem(freshKey(name)); } catch { return true; }
    if (local === expected) return true;
    if (Date.now() >= deadline) return false;
    await pause(10);
  }
}
/** Records that a protected write under `name` happened. Call it inside the lock, after the data. */
export async function markWritten(name: string, mirror: TokenMirror, store: TokenStore = indexedTokens) {
  const token = newToken();
  try { mirror.setItem(freshKey(name), token); } catch { return; }
  await store.put(name, token);
}

export type FreshLockOptions = {
  mirror?: TokenMirror; store?: TokenStore; timeout?: number;
  /** Strict callers (assistant, undo) refuse to act on a copy that may be stale. */
  strict?: boolean;
};
/**
 * Runs `work` under the Web Lock `name`, after this tab has caught up with the last protected
 * write. `work` returns whether it wrote; when it did, the token is renewed before release.
 */
export async function withFreshLock<T>(name: string, work: () => T | Promise<T>, wrote: (result: T) => boolean, options: FreshLockOptions = {}): Promise<T> {
  const mirror = options.mirror ?? window.localStorage, store = options.store ?? indexedTokens;
  return navigator.locks.request(name, async () => {
    const fresh = await waitFresh(name, mirror, store, options.timeout);
    if (!fresh) {
      // A tab closed between its two token writes leaves them apart for good: realign them so
      // the next holder does not wait again. A strict caller still refuses this one action.
      await markWritten(name, mirror, store);
      if (options.strict) throw new StaleStorageError();
    }
    const result = await work();
    if (wrote(result)) await markWritten(name, mirror, store);
    return result;
  });
}
