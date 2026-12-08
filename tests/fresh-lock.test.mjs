import test from 'node:test';
import assert from 'node:assert/strict';
import { freshKey, StaleStorageError, markWritten, waitFresh, withFreshLock } from '../src/fresh-lock.ts';

// Lot ship 11: the shared token (IndexedDB) and the local token (localStorage) are faked here.
const memoryStore = () => { const map = new Map(); return { map, get: async name => map.get(name) ?? null, put: async (name, token) => { map.set(name, token); } }; };
const memoryMirror = () => { const map = new Map(); return { map, getItem: key => map.get(key) ?? null, setItem: (key, value) => { map.set(key, value); } }; };
// One lock at a time per name, like navigator.locks.
globalThis.navigator ??= {};
if (!globalThis.navigator.locks) {
  const queues = new Map();
  globalThis.navigator.locks = { request: (name, run) => { const next = (queues.get(name) ?? Promise.resolve()).then(() => run()); queues.set(name, next.catch(() => undefined)); return next; } };
}

test('without any protected write, a holder reads at once', async () => {
  assert.equal(await waitFresh('trip', memoryMirror(), memoryStore(), 50), true);
});

test('a holder waits until the previous write reaches its own storage', async () => {
  const store = memoryStore(), writer = memoryMirror(), reader = memoryMirror();
  await markWritten('trip', writer, store);
  const token = writer.map.get(freshKey('trip'));
  setTimeout(() => reader.setItem(freshKey('trip'), token), 40); // late propagation
  const started = Date.now();
  assert.equal(await waitFresh('trip', reader, store, 1000), true);
  assert.ok(Date.now() - started >= 30, 'it waited for the token instead of reading the stale copy');
});

test('a write that never arrives makes the wait give up', async () => {
  const store = memoryStore();
  await markWritten('trip', memoryMirror(), store);
  assert.equal(await waitFresh('trip', memoryMirror(), store, 60), false);
});

test('a strict holder refuses a copy it could not refresh, and realigns the tokens', async () => {
  const store = memoryStore(), mirror = memoryMirror();
  await store.put('trip', 'token-of-a-tab-that-closed');
  let ran = false;
  await assert.rejects(withFreshLock('trip', () => { ran = true; }, () => true, { store, mirror, timeout: 40, strict: true }), StaleStorageError);
  assert.equal(ran, false);
  assert.equal(mirror.map.get(freshKey('trip')), store.map.get('trip'), 'the next holder does not wait again');
  await withFreshLock('trip', () => { ran = true; }, () => true, { store, mirror, timeout: 40, strict: true });
  assert.equal(ran, true);
});

test('an ordinary holder still writes after a timeout, and renews the token after its write', async () => {
  const store = memoryStore(), mirror = memoryMirror();
  await store.put('trip', 'lost');
  const result = await withFreshLock('trip', () => 'saved', () => true, { store, mirror, timeout: 30 });
  assert.equal(result, 'saved');
  assert.notEqual(store.map.get('trip'), 'lost');
  assert.equal(mirror.map.get(freshKey('trip')), store.map.get('trip'));
});

test('a holder that wrote nothing leaves the token alone', async () => {
  const store = memoryStore(), mirror = memoryMirror();
  await withFreshLock('trip', () => 'unchanged', () => false, { store, mirror });
  assert.equal(store.map.size, 0);
});

test('without IndexedDB, the lock behaves as before', async () => {
  assert.equal(typeof indexedDB, 'undefined');
  assert.equal(await waitFresh('trip', memoryMirror()), true);
});

test('the local token key never ends like a notebook key', () => {
  const name = 'a-l-est-trip-v2:some-trip';
  assert.ok(!freshKey(name).endsWith(name));
  assert.ok(!freshKey(name).startsWith('a-l-est-trip-v2:'));
});
