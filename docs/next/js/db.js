// Storage for the new phone app.
// Rules this file keeps, because breaking them is what lost people's music before:
// 1. Every song, playlist and album is its own record. There is no single big file whose loss takes everything.
// 2. A read that fails is an error, never "empty". The caller decides what to do; nothing is ever written in its place.
// 3. Every failed write is reported (onError), never silently ignored.
// 4. If the library couldn't be read, the database is locked: nothing can be written at all until the app reopens.

import { NATIVE, files } from './native.js';

const NAME = 'm3r4k1-next';
// in the Android app, songs and covers are files (see native.js), not database records
const FILE_STORES = NATIVE ? new Set(['audio', 'covers']) : new Set();
const VERSION = 1;
const STORES = { tracks: 'id', playlists: 'id', albums: 'id', audio: null, covers: null, kv: null };

function reqP(req) {
  return new Promise((resolve, reject) => { req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });
}
function openDb(name, version, upgrade) {
  return new Promise((resolve, reject) => {
    const r = version ? indexedDB.open(name, version) : indexedDB.open(name);
    if (upgrade) r.onupgradeneeded = () => upgrade(r.result);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error || new Error('open failed'));
    r.onblocked = () => reject(new Error('Storage is busy in another tab. Close other M3R4K1 tabs and try again.'));
  });
}

export const db = {
  handle: null,
  locked: false,
  onError: null, // (error, what) → shown to the person
  onWrite: null, // tells other open copies that something changed
  log: [],

  async open() {
    this.handle = await openDb(NAME, VERSION, (d) => {
      for (const [s, key] of Object.entries(STORES)) if (!d.objectStoreNames.contains(s)) d.createObjectStore(s, key ? { keyPath: key } : undefined);
    });
    // another tab upgrading, or the browser closing the connection: let go, reopen on the next use
    this.handle.onversionchange = () => { try { this.handle.close(); } catch { /* closed */ } this.handle = null; };
    this.handle.onclose = () => { this.handle = null; };
  },
  async ready() { if (!this.handle) await this.open(); return this.handle; },

  // one transaction; if the connection was dropped under us, reopen once and try again
  async tx(stores, mode, fn) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const h = await this.ready();
        return await new Promise((resolve, reject) => {
          const t = h.transaction(stores, mode);
          let result;
          Promise.resolve(fn(t)).then((r) => { result = r; }, (e) => { try { t.abort(); } catch { /* done */ } reject(e); });
          t.oncomplete = () => resolve(result);
          t.onerror = () => reject(t.error || new Error('transaction failed'));
          t.onabort = () => reject(t.error || new Error('transaction aborted'));
        });
      } catch (e) {
        const closed = e && (e.name === 'InvalidStateError' || /closing|closed/i.test(String(e.message)));
        if (closed && attempt === 0) { this.handle = null; continue; }
        throw e;
      }
    }
    throw new Error('unreachable');
  },
  fail(e, what) {
    this.log.push({ at: Date.now(), what, error: String((e && e.message) || e) });
    if (this.log.length > 50) this.log.shift();
    if (this.onError) this.onError(e, what);
    throw e;
  },
  wrote() { if (this.onWrite) { try { this.onWrite(); } catch { /* fine */ } } },
  guard(what) {
    if (this.locked) { const e = new Error('The library could not be read, so nothing is saved right now. Close M3R4K1 and open it again.'); e.kind = 'locked'; return this.fail(e, what); }
  },

  // ---- reads (errors propagate)
  get(store, key) { if (FILE_STORES.has(store)) return files.blob(store, key); return this.tx(store, 'readonly', (t) => reqP(t.objectStore(store).get(key))); },
  all(store) { return this.tx(store, 'readonly', (t) => reqP(t.objectStore(store).getAll())); },
  keys(store) { if (FILE_STORES.has(store)) return files.list(store); return this.tx(store, 'readonly', (t) => reqP(t.objectStore(store).getAllKeys())); },
  fileURL(store, key) { return FILE_STORES.has(store) ? files.url(store, key) : null; },
  isFileStore: (store) => FILE_STORES.has(store),
  count(store) { return this.tx(store, 'readonly', (t) => reqP(t.objectStore(store).count())); },

  // ---- writes (refused while locked; failures reported)
  async put(store, value, key) {
    this.guard(`save ${store}`);
    if (FILE_STORES.has(store)) { try { await files.write(store, key, value); this.wrote(); return key; } catch (e) { return this.fail(e, `save ${store}`); } }
    try { const r = await this.tx(store, 'readwrite', (t) => reqP(key === undefined ? t.objectStore(store).put(value) : t.objectStore(store).put(value, key))); this.wrote(); return r; }
    catch (e) { return this.fail(e, `save ${store}`); }
  },
  async putMany(store, values) {
    this.guard(`save ${store}`);
    if (!values.length) return;
    try { await this.tx(store, 'readwrite', (t) => { const s = t.objectStore(store); for (const v of values) s.put(v); }); this.wrote(); }
    catch (e) { return this.fail(e, `save ${store}`); }
  },
  async del(store, key) {
    this.guard(`delete from ${store}`);
    if (FILE_STORES.has(store)) { try { await files.remove(store, key); this.wrote(); return; } catch (e) { return this.fail(e, `delete from ${store}`); } }
    try { await this.tx(store, 'readwrite', (t) => reqP(t.objectStore(store).delete(key))); this.wrote(); }
    catch (e) { return this.fail(e, `delete from ${store}`); }
  },
  async clearAll() {
    this.guard('delete everything');
    for (const s of FILE_STORES) await files.clear(s);
    if (NATIVE) { await files.removeText('library.json'); await files.removeText('library-prev.json'); }
    return this.tx(Object.keys(STORES), 'readwrite', (t) => { for (const s of Object.keys(STORES)) t.objectStore(s).clear(); });
  },
};

// The old app's database (same website, so the same storage). Only ever read, never written:
// the old app keeps working, and the new one can play the songs already there without copying them.
export const oldDb = {
  handle: null,
  async open() {
    if (this.handle) return this.handle;
    if (NATIVE) return null; // the Android app has no old app next to it
    try {
      // only if it really exists: opening a database that doesn't exist would create an empty one and break the old app
      if (!indexedDB.databases) return null;
      const list = await indexedDB.databases();
      if (!list.some((d) => d.name === 'm3r4k1')) return null;
      // open without a version: never upgrades, never changes anything
      const h = await openDb('m3r4k1', 0, null);
      if (!h.objectStoreNames.contains('tracks')) { h.close(); return null; }
      h.onversionchange = () => { try { h.close(); } catch { /* closed */ } this.handle = null; };
      this.handle = h;
      return h;
    } catch { return null; }
  },
  async exists() { return !!(await this.open()); },
  async read(store, fn) {
    const h = await this.open();
    if (!h || !h.objectStoreNames.contains(store)) return null;
    return new Promise((resolve, reject) => {
      const t = h.transaction(store, 'readonly');
      const r = fn(t.objectStore(store));
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
  },
  get(store, key) { return this.read(store, (s) => s.get(key)); },
  all(store) { return this.read(store, (s) => s.getAll()); },
  keys(store) { return this.read(store, (s) => s.getAllKeys()); },
};
