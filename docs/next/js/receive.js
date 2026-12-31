// Getting music from the computer (same protocol as the computer app already speaks).
// Promises: a song is only added once its whole file arrived (size checked, retried); its audio is saved before
// the song appears; an interrupted transfer continues where it stopped; nothing on the phone is removed unless
// "mirror" is on; songs that only exist on the phone get a copy on the computer first.
import { S, byId, albumsById, plById, has, hasAudio, reindex, saveTrack, savePlaylist, saveAlbum, saveKV, putAudio, putCover, deleteTracks, audioBlob } from './store.js';
import { db } from './db.js';
import { syncPacket, applySync, syncStamp, syncSeen } from './listen.js';
import { fetchT, sleepMs } from './util.js';

export const META = ['title', 'artist', 'album', 'year', 'genre', 'description', 'format', 'duration', 'favorite', 'addedAt', 'albumId', 'albumArtist', 'trackNo', 'discNo', 'fp', 'kind', 'tags', 'lyrics'];
const err = (kind, msg) => Object.assign(new Error(msg || kind), { kind });

export function parsePair(text) {
  const t = String(text || '');
  const m = t.match(/([\w.-]+:\d{2,5})\/?\?k=(\d{6})/) || t.match(/([\w.-]+:\d{2,5})\/(\d{6})/);
  return m ? { host: m[1], token: m[2] } : null;
}

// ---- where the music comes from
export function wifiSource(pair) {
  const url = (p) => `http://${pair.host}${p}${p.includes('?') ? '&' : '?'}k=${encodeURIComponent(pair.token)}`;
  let opts = { targetAddressSpace: 'local', cache: 'no-store', mode: 'cors' };
  const plain = { cache: 'no-store', mode: 'cors' };
  const req = async (p, o = {}, ms = 120000) => {
    let r;
    try { r = await fetchT(url(p), { ...opts, ...o }, ms); } catch (e) {
      if (opts === plain) throw e.name === 'AbortError' ? err('timeout') : e;
      try { r = await fetchT(url(p), { ...plain, ...o }, ms); opts = plain; } catch (e2) { throw e2.name === 'AbortError' ? err('timeout') : e2; }
    }
    if (r.status === 403) throw err('code');
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r;
  };
  return {
    label: `Wi-Fi · ${pair.host.replace(/:\d+$/, '')}`,
    async init() { this.library = await (await req('/api/library', {}, 10000)).json(); this.label = `Wi-Fi · ${this.library.computer || pair.host}`; },
    audio: async (id) => (await req(`/api/audio/${id}`)).blob(),
    cover: async (id) => (await req(`/api/cover/${id}`, {}, 30000)).blob(),
    plcover: async (id) => (await req(`/api/plcover/${id}`, {}, 30000)).blob(),
    alcover: async (id) => (await req(`/api/alcover/${id}`, {}, 30000)).blob(),
    report: (o) => { req(`/api/status?${new URLSearchParams(o)}`, {}, 8000).catch(() => {}); },
    async post(path, body) {
      const r = await req(path, { method: 'POST', headers: { 'Content-Type': typeof body === 'string' ? 'text/plain' : 'application/octet-stream' }, body }, 600000);
      return r.json().catch(() => ({}));
    },
  };
}
// the page the computer serves (opened by the phone's camera) passes everything to this tab
export function bridgeSource(bridgeOrigin) {
  const opener = window.opener;
  if (!opener) throw err('noopener');
  let rid = 0;
  const pending = new Map();
  const onMsg = (e) => {
    if (e.origin !== bridgeOrigin || !e.data) return;
    const m = e.data;
    if (m.type === 'm3-hello-ok' && pending.has('hello')) { pending.get('hello').resolve(m); pending.delete('hello'); }
    if (m.type === 'm3-res' && pending.has(m.rid)) {
      const p = pending.get(m.rid); pending.delete(m.rid);
      if (m.ok) p.resolve(m.data); else p.reject(m.status === 403 ? err('code') : new Error(m.error || 'failed'));
    }
  };
  window.addEventListener('message', onMsg);
  const ask = (msg, ms) => new Promise((resolve, reject) => {
    const id = ++rid;
    pending.set(id, { resolve, reject });
    try { opener.postMessage({ ...msg, rid: id }, bridgeOrigin); } catch (e) { pending.delete(id); return reject(e); }
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(err('timeout')); } }, ms);
  });
  const call = (path, as = 'blob', ms = 180000) => ask({ type: 'm3-get', path, as }, ms);
  return {
    label: 'Wi-Fi',
    async init() {
      const hello = await new Promise((resolve, reject) => {
        pending.set('hello', { resolve, reject });
        opener.postMessage({ type: 'm3-hello' }, bridgeOrigin);
        setTimeout(() => { if (pending.has('hello')) { pending.delete('hello'); reject(err('bridge-timeout')); } }, 6000);
      });
      this.library = await call('/api/library', 'json', 20000);
      this.label = `Wi-Fi · ${hello.computer || this.library.computer || ''}`;
    },
    audio: (id) => call(`/api/audio/${id}`),
    cover: (id) => call(`/api/cover/${id}`, 'blob', 30000),
    plcover: (id) => call(`/api/plcover/${id}`, 'blob', 30000),
    alcover: (id) => call(`/api/alcover/${id}`, 'blob', 30000),
    report: (o) => { call(`/api/status?${new URLSearchParams(o)}`, 'json', 10000).catch(() => {}); },
    post: (path, body) => ask({ type: 'm3-post', path, body, as: 'json' }, 600000),
    close: () => window.removeEventListener('message', onMsg),
  };
}
// a library file exported on the computer (.m3r4k1)
export async function fileSource(file) {
  const head = await file.slice(0, 16).arrayBuffer();
  if (new TextDecoder().decode(new Uint8Array(head, 0, 8)) !== 'M3R4K1LB') throw err('notbundle');
  const jsonLen = new DataView(head).getUint32(12, true);
  const index = JSON.parse(await file.slice(16, 16 + jsonLen).text());
  const start = 16 + jsonLen;
  const files = new Map(index.files.map((f) => [f.name, f]));
  const part = (name) => { const f = files.get(name); if (!f) throw new Error(`missing ${name}`); return file.slice(start + f.offset, start + f.offset + f.size, f.type); };
  return {
    label: `File · ${file.name}`,
    library: { tracks: index.tracks, playlists: index.playlists, albums: index.albums || [], tags: index.tags || [], computer: index.computer },
    async init() {},
    audio: async (id) => part(`audio/${id}`),
    cover: async (id) => part(`cover/${id}`),
    plcover: async (id) => part(`plcover/${id}`),
    alcover: async (id) => part(`alcover/${id}`),
    report() {},
  };
}

// ---- room on the phone: never fill it so far that Chrome starts deleting saved website data
export async function roomFor(bytes) {
  try {
    const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
    if (!est || !est.quota) return true;
    return est.quota - (est.usage || 0) - (bytes || 0) > Math.max(300 * 1048576, est.quota * 0.05);
  } catch { return true; }
}
export async function protectStorage() {
  try { if (navigator.storage && navigator.storage.persist) return (await navigator.storage.persisted()) || (await navigator.storage.persist()); } catch { /* unknown */ }
  return null;
}

// one song's file: fetched, size checked, tried up to 3 times
async function fetchAudio(src, t) {
  let lastErr;
  for (let i = 0; i < 3; i++) {
    try {
      const b = await src.audio(t.id);
      if (!b || !b.size) throw new Error('empty file');
      if (t.audioSize && b.size !== t.audioSize) throw new Error(`incomplete (${b.size} of ${t.audioSize} bytes)`);
      return b;
    } catch (e) {
      if (['code', 'cancel', 'senderclosed', 'gone', 'full', 'locked'].includes(e.kind)) throw e;
      lastErr = e; await sleepMs(800 * (i + 1));
    }
  }
  throw lastErr;
}

// other parts of the app can add to the Wi-Fi sync (pairing for Friends & devices)
export const rxHooks = { syncExtra: null, syncBack: null };

function upsert(src, extra = {}, source = 'computer') {
  let t = byId.get(src.id);
  const isNew = !t;
  if (isNew) { t = { id: src.id, playCount: 0, source }; S.tracks.push(t); byId.set(t.id, t); }
  const keepMine = !isNew && (t.syncAt || 0) > (src.syncAt || 0); // a favourite changed here more recently
  const fav = t.favorite;
  const mine = t.localEdits || {}; // details changed on this phone stay as they are
  for (const k of META) if (src[k] !== undefined && !mine[k]) t[k] = src[k];
  if (keepMine) t.favorite = fav; else { if (src.syncAt) t.syncAt = src.syncAt; syncSeen(t); }
  t.playCount = Math.max(t.playCount || 0, src.playCount || 0);
  Object.assign(t, extra);
  return { t, isNew };
}

// the whole receive: returns a summary; onProgress({done, total, title, phase})
// source: where new songs come from ('computer', 'device' = my other device, 'friend'); partial: only what was sent
// (never removes anything, no backup or sync)
export async function runImport(src, { onProgress = () => {}, signal = {}, source = 'computer', partial = false } = {}) {
  syncStamp();
  const lib = src.library;
  if (!lib || !Array.isArray(lib.tracks)) throw new Error('The library from the computer looks empty or damaged.');
  protectStorage();
  const sum = { added: 0, updated: 0, failed: [], removed: 0, backedUp: 0, synced: false, back: null };
  const jobs = [];
  const metaOnly = [];
  for (const t of lib.tracks) {
    const local = byId.get(t.id);
    const needAudio = !local || !hasAudio(t.id) || (local.audioSize && t.audioSize && local.audioSize !== t.audioSize && !local.shrunk);
    const needCover = (t.coverKey || null) !== (local ? local.coverKey || null : null) || (t.coverKey && !has.covers.has(t.id) && !has.oldCovers.has(t.id));
    if (needAudio || needCover) jobs.push({ t, needAudio, needCover });
    else metaOnly.push(t);
  }
  // songs already here: just their details
  const changed = [];
  for (const t of metaOnly) { const before = JSON.stringify(META.map((k) => byId.get(t.id)[k])); const r = upsert(t, {}, source); if (JSON.stringify(META.map((k) => r.t[k])) !== before) { changed.push(r.t); sum.updated++; } }
  if (changed.length) await db.putMany('tracks', changed);
  const total = jobs.length;
  let done = 0;
  onProgress({ done, total, title: total ? 'Receiving…' : 'Checking…', phase: 'songs' });
  const worker = async () => {
    while (jobs.length) {
      if (signal.cancel) return;
      const j = jobs.shift();
      try {
        const extra = {};
        if (j.needAudio) {
          if (!(await roomFor(j.t.audioSize || 0))) throw err('full', 'Your phone is almost full. Stopped here so Chrome doesn\'t start deleting saved data.');
          const blob = await fetchAudio(src, j.t);
          await putAudio(j.t.id, blob); // the file first...
          extra.audioSize = j.t.audioSize || blob.size;
          extra.shrunk = null;
        }
        if (j.needCover) {
          try { if (j.t.coverKey) await putCover(j.t.id, await src.cover(j.t.id)); else await putCover(j.t.id, null); extra.coverKey = j.t.coverKey || null; } catch { /* the song matters more than its cover */ }
        }
        const r = upsert(j.t, extra, source);
        await saveTrack(r.t); // ...then the song
        if (r.isNew) sum.added++; else sum.updated++;
      } catch (e) {
        if (e && ['code', 'full', 'locked', 'cancel', 'senderclosed', 'gone'].includes(e.kind)) throw e;
        sum.failed.push({ title: j.t.title || 'Untitled', why: String((e && e.message) || e) });
      }
      done++;
      onProgress({ done, total, title: j.t.title, phase: 'songs' });
      src.report({ state: 'syncing', done, total, title: j.t.title });
    }
  };
  await Promise.all([worker(), worker()]);
  if (signal.cancel) { reindex(); return { ...sum, cancelled: true }; }

  // tags: the computer's names and colours
  if (Array.isArray(lib.tags)) { for (const g of lib.tags) { const ex = S.tags.find((x) => x.id === g.id); if (ex) Object.assign(ex, { name: g.name, color: g.color }); else S.tags.push({ id: g.id, name: g.name, color: g.color }); } saveKV('tags'); }
  // playlists: whichever side changed it last wins; songs not on this phone stay in the list
  for (const p of lib.playlists || []) {
    let local = plById.get(p.id);
    const mineNewer = local && (local.updatedAt || 0) > (p.updatedAt || 0);
    if (mineNewer || (S.syncDel[p.id] || 0) >= (p.updatedAt || p.createdAt || 0)) continue;
    const fields = { name: p.name, description: p.description || '', items: (p.items || []).slice(), secs: p.secs || {}, updatedAt: p.updatedAt || 0 };
    if (!local) { local = { id: p.id, createdAt: p.createdAt || Date.now(), source: 'computer', ...fields }; S.playlists.push(local); }
    else Object.assign(local, fields);
    if (p.smart) local.smart = p.smart; else delete local.smart;
    syncSeen(local);
    if ((p.coverKey || null) !== (local.coverKey || null)) { try { await putCover('pl:' + p.id, p.coverKey ? await src.plcover(p.id) : null); local.coverKey = p.coverKey || null; } catch { /* keep the old cover */ } }
    await savePlaylist(local, { touch: false });
  }
  // albums: the computer's version
  for (const a of lib.albums || []) {
    let local = albumsById.get(a.id);
    const fields = { title: a.title, artist: a.artist || '', year: a.year || '', genre: a.genre || '', description: a.description || '', items: (a.items || []).slice() };
    if (!local) { local = { id: a.id, createdAt: a.createdAt || Date.now(), source: 'computer', ...fields }; S.albums.push(local); }
    else if (!local.editedAt) Object.assign(local, fields); // an album changed on this phone stays as it is
    if ((a.coverKey || null) !== (local.coverKey || null) || (a.coverKey && !has.covers.has('al:' + a.id) && !has.oldCovers.has('al:' + a.id))) { try { await putCover('al:' + a.id, a.coverKey ? await src.alcover(a.id) : null); local.coverKey = a.coverKey || null; } catch { /* keep */ } }
    await saveAlbum(local);
  }
  reindex();

  // songs only on this phone: a copy goes to the computer first
  if (src.post && S.settings.backupToPc !== false) {
    const there = new Set(lib.tracks.map((t) => t.id));
    const todo = S.tracks.filter((t) => t.source !== 'computer' && !there.has(t.id) && hasAudio(t.id));
    let n = 0;
    for (const t of todo) {
      if (signal.cancel) break;
      onProgress({ done: n, total: todo.length, title: `Copying to your computer · ${t.title}`, phase: 'backup' });
      try {
        const blob = await audioBlob(t.id);
        if (!blob) continue;
        const meta = {}; for (const k of ['title', 'artist', 'album', 'albumArtist', 'year', 'genre', 'duration', 'format', 'kind', 'favorite', 'tags', 'addedAt', 'fp', 'description', 'trackNo']) if (t[k] !== undefined && t[k] !== null) meta[k] = t[k];
        const q = new URLSearchParams({ id: t.id, m: JSON.stringify(meta) });
        const r = await src.post(`/api/backup?${q}`, blob);
        if (r && (r.ok || r.exists)) { t.source = 'computer'; t.backedUp = Date.now(); await saveTrack(t); n++; }
      } catch (e) { console.warn('backup', e); break; }
    }
    sum.backedUp = n;
  }
  // removing songs the computer no longer has: only with "mirror" on, and never ones that failed just now
  if (S.settings.mirror && !partial && source === 'computer') {
    const keep = new Set(lib.tracks.map((t) => t.id));
    const gone = S.tracks.filter((t) => t.source === 'computer' && !keep.has(t.id)).map((t) => t.id);
    if (gone.length) { await deleteTracks(gone); sum.removed = gone.length; }
  }
  // two-way sync: plays, favourites, playlists, stats
  if (src.post && S.settings.syncOn !== false) {
    try {
      onProgress({ done: 1, total: 1, title: 'Syncing with your computer…', phase: 'sync' });
      const packet = syncPacket();
      if (rxHooks.syncExtra) { try { Object.assign(packet, rxHooks.syncExtra()); } catch { /* fine */ } }
      const r = await src.post('/api/sync', JSON.stringify(packet));
      if (r && r.v) { sum.back = r; await applyAndSave(r); sum.synced = true; }
      if (r && rxHooks.syncBack) { try { await rxHooks.syncBack(r); } catch (e) { console.warn('pair', e); } }
    } catch (e) { console.warn('sync', e); }
  }
  src.report({ state: 'done', summary: `${sum.added} new · ${sum.updated} updated${sum.failed.length ? ` · ${sum.failed.length} failed` : ''}` });
  return sum;
}

// apply another device's changes and save exactly what changed
export async function applyAndSave(packet) {
  const before = new Map(S.playlists.map((p) => [p.id, JSON.stringify(p)]));
  const r = applySync(packet);
  if (!r) return null;
  const now = new Map(S.playlists.map((p) => [p.id, p]));
  for (const [id, p] of now) if (before.get(id) !== JSON.stringify(p)) await savePlaylist(p, { touch: false });
  for (const id of before.keys()) if (!now.has(id)) await db.del('playlists', id);
  for (const k of ['remote', 'syncDel', 'journal', 'settings']) saveKV(k, 300);
  reindex();
  return r;
}
