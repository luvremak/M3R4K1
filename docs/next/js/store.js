// The library in memory, and how each piece is saved. Small records, saved one at a time.
import { db, oldDb } from './db.js';
import { NATIVE, files } from './native.js';
import { sleepMs } from './util.js';

export const DEFAULTS = {
  theme: 'dark', accent: '#d71921', repeat: 'off', shuffle: false, deviceName: '', resume: true,
  syncOn: true, syncPrivate: false, backupToPc: true, mirror: false, loopSounds: true, showSounds: true, discreet: 'off',
};
export const S = {
  tracks: [], playlists: [], albums: [], tags: [],
  settings: { ...DEFAULTS }, queue: [], queueIndex: -1, resume: { time: 0 },
  history: { days: {}, th: {}, nights: {} }, journal: {}, remote: {}, syncDel: {}, p2p: null,
};
export const byId = new Map();
export const albumsById = new Map();
export const plById = new Map();
// which songs have their audio here (new storage) or in the old app's storage
export const has = { audio: new Set(), oldAudio: new Set(), covers: new Set(), oldCovers: new Set() };
export const hasAudio = (id) => has.audio.has(id) || has.oldAudio.has(id);

export function reindex() {
  byId.clear(); for (const t of S.tracks) byId.set(t.id, t);
  albumsById.clear(); for (const a of S.albums) albumsById.set(a.id, a);
  plById.clear(); for (const p of S.playlists) plById.set(p.id, p);
}

// ---- loading: every read is retried; if one still fails, the app opens locked (nothing written)
const KV_KEYS = ['settings', 'queue', 'resume', 'history', 'journal', 'remote', 'syncDel', 'tags', 'meta', 'p2p'];
async function tryRead(fn, tries = 4) {
  let last;
  for (let i = 0; i < tries; i++) {
    try { return await fn(); } catch (e) { last = e; await sleepMs(400 * (i + 1)); db.handle = null; }
  }
  throw last;
}
export async function load() {
  await tryRead(() => db.ready());
  const [tracks, playlists, albums, audioKeys, coverKeys] = await Promise.all([
    tryRead(() => db.all('tracks')), tryRead(() => db.all('playlists')), tryRead(() => db.all('albums')),
    tryRead(() => db.keys('audio')), tryRead(() => db.keys('covers')),
  ]);
  const kv = {};
  for (const k of KV_KEYS) kv[k] = await tryRead(() => db.get('kv', k));
  S.tracks = tracks; S.playlists = playlists; S.albums = albums;
  S.tags = Array.isArray(kv.tags) ? kv.tags : [];
  S.settings = { ...DEFAULTS, ...(kv.settings || {}) };
  if (kv.queue) { S.queue = kv.queue.items || []; S.queueIndex = Number.isInteger(kv.queue.index) ? kv.queue.index : -1; }
  S.resume = kv.resume || { time: 0 };
  S.history = kv.history && kv.history.days ? kv.history : { days: {}, th: {}, nights: {} };
  S.journal = kv.journal || {};
  S.remote = kv.remote || {};
  S.syncDel = kv.syncDel || {};
  S.p2p = kv.p2p || null; // this app's own Friends & devices identity and contacts (never the old app's)
  for (const k of audioKeys) has.audio.add(k);
  for (const k of coverKeys) has.covers.add(k);
  // songs the old app already has: play them from there (nothing copied, nothing doubled)
  try {
    const [oa, oc] = await Promise.all([oldDb.keys('audio'), oldDb.keys('covers')]);
    for (const k of oa || []) has.oldAudio.add(k);
    for (const k of oc || []) has.oldCovers.add(k);
  } catch { /* the old app isn't there, fine */ }
  reindex();
  return { meta: kv.meta || null };
}

// First start: bring over the old app's library info (songs stay where they are, see above)
export async function migrateFromOld() {
  const tracks = await oldDb.all('tracks');
  if (!tracks || !tracks.length) return null;
  const state = (await oldDb.get('kv', 'state')) || {};
  S.tracks = tracks.map((t) => { const c = { ...t }; delete c.syncAt; return c; });
  S.playlists = (state.playlists || []).map((p) => ({ ...p, items: (p.items || []).slice() }));
  S.albums = (state.albums || []).map((a) => ({ ...a, items: (a.items || []).slice() }));
  S.tags = state.tags || [];
  const keep = { ...(state.settings || {}) };
  delete keep.deviceKey; // a new app is a new device: sharing the old app's id would mix up the computer's stats
  for (const k of ['p2pOn', 'p2pRelays', 'turnConfig']) delete keep[k];
  S.settings = { ...DEFAULTS, ...keep };
  S.journal = state.journal || {};
  S.syncDel = state.syncDel || {};
  // the old app's listening stays visible here, but it's never sent again as this phone's own (the computer already has it)
  S.remote = { ...(state.remote || {}) };
  if (state.history && state.history.days) S.remote['old-phone-app'] = { name: 'Earlier on this phone', at: Date.now(), days: state.history.days, nights: state.history.nights || {}, th: state.history.th || {} };
  S.history = { days: {}, th: {}, nights: {} };
  reindex();
  await db.putMany('tracks', S.tracks);
  await db.putMany('playlists', S.playlists);
  await db.putMany('albums', S.albums);
  for (const k of ['settings', 'tags', 'journal', 'syncDel', 'remote', 'history']) await saveKVNow(k);
  await db.put('kv', { migratedFrom: 'old-app', at: Date.now(), tracks: S.tracks.length }, 'meta');
  return { tracks: S.tracks.length, playlists: S.playlists.length, albums: S.albums.length };
}

// ---- saving
export const saveTrack = (t) => db.put('tracks', t);
export const saveTracks = (list) => db.putMany('tracks', list);
// a playlist change made here: stamped with the time, so the newest change wins when syncing
export function savePlaylist(p, { touch = true } = {}) { if (touch) p.updatedAt = Date.now(); plById.set(p.id, p); return db.put('playlists', p); }
export async function deletePlaylist(id) {
  S.playlists = S.playlists.filter((p) => p.id !== id); plById.delete(id);
  S.syncDel[id] = Date.now(); saveKV('syncDel');
  await db.del('playlists', id);
  if (has.covers.has('pl:' + id)) { await db.del('covers', 'pl:' + id); has.covers.delete('pl:' + id); }
}
export function saveAlbum(a) { albumsById.set(a.id, a); return db.put('albums', a); }
export async function deleteAlbum(id) {
  S.albums = S.albums.filter((a) => a.id !== id); albumsById.delete(id);
  await db.del('albums', id);
}
const kvValue = (k) => (k === 'queue' ? { items: S.queue, index: S.queueIndex } : k === 'meta' ? undefined : S[k]);
export function saveKVNow(k) { return db.put('kv', kvValue(k), k); }
const kvTimers = new Map();
export function saveKV(k, ms = 600) {
  clearTimeout(kvTimers.get(k));
  kvTimers.set(k, setTimeout(() => { kvTimers.delete(k); saveKVNow(k).catch(() => { /* reported by db.onError */ }); }, ms));
}
export function flushKV() { for (const [k, t] of kvTimers) { clearTimeout(t); saveKVNow(k).catch(() => {}); } kvTimers.clear(); }
export const saveSettings = () => saveKV('settings', 200);

// ---- audio: read only when a song is played
export async function audioBlob(id) {
  if (has.audio.has(id)) { const b = await db.get('audio', id); if (b) return b; }
  if (has.oldAudio.has(id)) { const b = await oldDb.get('audio', id); if (b) return b; }
  return null;
}
export async function putAudio(id, blob) { await db.put('audio', blob, id); has.audio.add(id); }
// what the player plays: in the Android app the file itself (streamed, nothing loaded into memory)
export async function audioSrc(id) {
  if (NATIVE && has.audio.has(id)) return { url: await db.fileURL('audio', id), temp: false };
  const b = await audioBlob(id);
  return b ? { url: URL.createObjectURL(b), temp: true } : null;
}

// ---- covers: a small cache of image addresses, filled when a cover is first shown
const coverCache = new Map();
export function coverKeyOf(t) {
  if (!t) return null;
  if (has.covers.has(t.id) || has.oldCovers.has(t.id)) return t.id;
  if (t.albumId && (has.covers.has('al:' + t.albumId) || has.oldCovers.has('al:' + t.albumId))) return 'al:' + t.albumId;
  return null;
}
export function albumCoverKey(a) {
  if (has.covers.has('al:' + a.id) || has.oldCovers.has('al:' + a.id)) return 'al:' + a.id;
  for (const id of a.items || []) { const t = byId.get(id); const k = coverKeyOf(t); if (k) return k; }
  return null;
}
export function playlistCoverKey(p) {
  if (has.covers.has('pl:' + p.id) || has.oldCovers.has('pl:' + p.id)) return 'pl:' + p.id;
  for (const id of p.items || []) { const k = coverKeyOf(byId.get(id)); if (k) return k; }
  return null;
}
export const cachedCover = (key) => coverCache.get(key) || null;
export async function coverURL(key) {
  if (!key) return null;
  if (coverCache.has(key)) return coverCache.get(key);
  if (NATIVE && has.covers.has(key)) { const u = await db.fileURL('covers', key) + '?v=' + Date.now().toString(36); coverCache.set(key, u); return u; }
  let b = null;
  try { if (has.covers.has(key)) b = await db.get('covers', key); if (!b && has.oldCovers.has(key)) b = await oldDb.get('covers', key); } catch { b = null; }
  const url = b ? URL.createObjectURL(b) : null;
  coverCache.set(key, url);
  return url;
}
export async function coverBlob(key) {
  if (has.covers.has(key)) { const b = await db.get('covers', key); if (b) return b; }
  if (has.oldCovers.has(key)) { const b = await oldDb.get('covers', key); if (b) return b; }
  return null;
}
export async function putCover(key, blob) {
  const old = coverCache.get(key); if (old && old.startsWith('blob:')) URL.revokeObjectURL(old);
  coverCache.delete(key);
  if (blob) { await db.put('covers', blob, key); has.covers.add(key); } else if (has.covers.has(key)) { await db.del('covers', key); has.covers.delete(key); }
}

// ---- removing songs (only when the person asks, or the computer removed them and "mirror" is on)
export async function deleteTracks(ids) {
  const set = new Set(ids);
  S.tracks = S.tracks.filter((t) => !set.has(t.id));
  for (const p of S.playlists) { const before = p.items.length; p.items = p.items.filter((x) => !set.has(x)); if (p.items.length !== before) await savePlaylist(p); }
  for (const a of S.albums) { const before = a.items.length; a.items = a.items.filter((x) => !set.has(x)); if (a.items.length !== before) await saveAlbum(a); }
  const cur = S.queue[S.queueIndex];
  S.queue = S.queue.filter((q) => !set.has(q.id));
  S.queueIndex = cur ? S.queue.indexOf(cur) : -1;
  saveKV('queue');
  for (const id of ids) {
    await db.del('tracks', id);
    if (has.audio.has(id)) { await db.del('audio', id); has.audio.delete(id); }
    has.oldAudio.delete(id); // the old app keeps its copy; this app just stops using it
    if (has.covers.has(id)) await putCover(id, null);
  }
  reindex();
}

// ---- the Android app: the whole library info in a file too (library.json), restored if the database is ever empty
const SNAP_KV = ['settings', 'queue', 'resume', 'history', 'journal', 'remote', 'syncDel', 'tags', 'p2p'];
let snapTimer = 0, snapTracks = -1, wipingOnPurpose = false;
export function scheduleSnapshot(ms = 15000) {
  if (!NATIVE || db.locked || wipingOnPurpose) return;
  clearTimeout(snapTimer);
  snapTimer = setTimeout(() => { writeSnapshot().catch((e) => console.warn('library.json', e)); }, ms);
}
export async function writeSnapshot() {
  clearTimeout(snapTimer);
  if (!NATIVE || db.locked || wipingOnPurpose) return;
  // never replace a library that had songs with an empty one (unless the person deleted everything on purpose)
  if (!S.tracks.length && !wipingOnPurpose) {
    if (snapTracks < 0) { const old = await files.readText('library.json').catch(() => null); snapTracks = old ? ((JSON.parse(old).tracks || []).length) : 0; }
    if (snapTracks > 0) return;
  }
  const kv = {};
  for (const k of SNAP_KV) kv[k] = kvValue(k);
  const text = JSON.stringify({ v: 1, at: Date.now(), tracks: S.tracks, playlists: S.playlists, albums: S.albums, kv });
  // once a day, keep yesterday's copy too
  const today = new Date().toISOString().slice(0, 10);
  if (S.lastSnapDay !== today) { await files.copy('library.json', 'library-prev.json'); S.lastSnapDay = today; }
  await files.writeText('library.json', text);
  snapTracks = S.tracks.length;
}
export function wipeOnPurpose() { wipingOnPurpose = true; clearTimeout(snapTimer); }
// read the file; if it has a library and the database doesn't, put it back. Returns how many songs came back.
export async function restoreFromSnapshot() {
  if (!NATIVE) return 0;
  let text = await files.readText('library.json');
  let snap = null;
  try { snap = text ? JSON.parse(text) : null; } catch { snap = null; }
  if (!snap || !(snap.tracks || []).length) {
    text = await files.readText('library-prev.json');
    try { snap = text ? JSON.parse(text) : null; } catch { snap = null; }
  }
  if (!snap || !(snap.tracks || []).length) return 0;
  await db.putMany('tracks', snap.tracks);
  await db.putMany('playlists', snap.playlists || []);
  await db.putMany('albums', snap.albums || []);
  for (const k of SNAP_KV) if (snap.kv && snap.kv[k] !== undefined && snap.kv[k] !== null) await db.put('kv', snap.kv[k], k);
  await db.put('kv', { restoredFrom: 'library.json', at: Date.now(), tracks: snap.tracks.length }, 'meta');
  return snap.tracks.length;
}
