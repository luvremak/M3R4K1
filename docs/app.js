/* M3R4K1 phone — meraki blues */
'use strict';
const APP_VERSION = '2.5.4';

// ---------------------------------------------------------------- icons
const sv = (inner, { fill = false, cls = '' } = {}) =>
  `<svg class="${cls}" viewBox="0 0 24 24" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}>${inner}</svg>`;
const ic = {
  play: sv('<path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/>', { fill: true }),
  pause: sv('<rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/>', { fill: true }),
  next: sv('<path d="M5 5.5v13a.8.8 0 0 0 1.25.66l9.25-6.5a.8.8 0 0 0 0-1.32L6.25 4.84A.8.8 0 0 0 5 5.5z"/><rect x="17" y="4.5" width="2.6" height="15" rx="1.2"/>', { fill: true }),
  prev: sv('<path d="M19 5.5v13a.8.8 0 0 1-1.25.66L8.5 12.66a.8.8 0 0 1 0-1.32l9.25-6.5A.8.8 0 0 1 19 5.5z"/><rect x="4.4" y="4.5" width="2.6" height="15" rx="1.2"/>', { fill: true }),
  shuffle: sv('<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'),
  repeat: sv('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>'),
  repeat1: sv('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>'),
  heart: sv('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'),
  heartFill: sv('<path fill="currentColor" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'),
  queue: sv('<path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/>'),
  queueAdd: sv('<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>'),
  playNext: sv('<path d="M16 12H3"/><path d="M16 18H3"/><path d="M10 6H3"/><path d="M21 18V8a2 2 0 0 0-2-2h-5"/><path d="m16 8-2-2 2-2"/>'),
  more: sv('<circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/>', { fill: true }),
  edit: sv('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'),
  trash: sv('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>'),
  image: sv('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),
  library: sv('<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>'),
  settings: sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
  search: sv('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  x: sv('<path d="M18 6 6 18M6 6l12 12"/>'),
  grip: sv('<circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/>', { fill: true }),
  copy: sv('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
  note: (cls = 'ph') => sv('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', { cls }),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  minus: sv('<path d="M5 12h14"/>'),
  playlist: sv('<path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/>'),
  back: sv('<path d="m15 18-6-6 6-6"/>'),
  fwd: sv('<path d="m9 18 6-6-6-6"/>'),
  shrink: sv('<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="m14 10 7-7"/><path d="m3 21 7-7"/>'),
  target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
  down: sv('<path d="m6 9 6 6 6-6"/>'),
  up: sv('<path d="m18 15-6-6-6 6"/>'),
  receive: sv('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>'),
  eq: sv('<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>'),
  glyph: sv('<circle cx="5" cy="17" r="1.6"/><circle cx="9" cy="13" r="1.6"/><circle cx="9" cy="17" r="1.6"/><circle cx="13" cy="9" r="1.6"/><circle cx="13" cy="13" r="1.6"/><circle cx="13" cy="17" r="1.6"/><circle cx="17" cy="13" r="1.6"/><circle cx="17" cy="17" r="1.6"/>', { fill: true }),
  expand: sv('<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>'),
  send: sv('<path d="M21.5 2.5 10.6 13.4"/><path d="m21.5 2.5-6.9 19-4-8.1-8.1-4z"/>'),
  scan: sv('<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>'),
  file: sv('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>'),
  phone: sv('<rect width="12" height="20" x="6" y="2" rx="3"/><path d="M11 18h2"/>'),
  install: sv('<rect width="12" height="20" x="6" y="2" rx="3"/><path d="M12 7v7"/><path d="m9 11 3 3 3-3"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  home: sv('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
  rain: sv('<path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>'),
  album: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>'),
  tag: sv('<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
  user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  chart: sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  lyrics: sv('<path d="M4 6h12M4 11h9M4 16h6"/><circle cx="17.5" cy="17" r="2.5"/><path d="M20 17V8l2 1"/>'),
  moon: sv('<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>'),
  spark: sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'),
  sort: sv('<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/>'),
  section: sv('<path d="M3 5h18"/><path d="M3 12h18" stroke-dasharray="2 3"/><path d="M3 19h18"/>'),
  undo: sv('<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>'),
  chev: sv('<path d="m6 9 6 6 6-6"/>'),
  wifi: sv('<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/>'),
};

// ---------------------------------------------------------------- helpers
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function fmt(sec) {
  if (!isFinite(sec) || sec < 0) sec = 0;
  sec = Math.floor(sec);
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
}
function fmtLong(sec) { sec = Math.round(sec || 0); const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return h ? `${h} hr ${m} min` : `${m} min`; }
const fmtBytes = (b) => (b > 1e9 ? `${(b / 1e9).toFixed(1)} GB` : b > 1e6 ? `${Math.round(b / 1e6)} MB` : `${Math.max(0, Math.round(b / 1e3))} KB`);
function shuffleArr(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const RAIN = ['#...#...#', '#...#...#', '..#...#..', '..#...#..', '#...#...#', '#...#...#', '..#...#..', '..#...#..'];
const NOTE = ['...######', '...######', '...#....#', '...#....#', '...#....#', '.###..###', '####.####', '.##...##.'];
function dotGlyph(rows, cls = 'ph') {
  const h = rows.length, w = Math.max(...rows.map((r) => r.length)), n = Math.max(w, h);
  let c = '';
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') c += `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.41"/>`; }));
  return `<svg class="${cls}" viewBox="${(w - n) / 2} ${(h - n) / 2} ${n} ${n}" fill="currentColor">${c}</svg>`;
}
const EQ = '<span class="eq"><i></i><i></i><i></i></span>';
function ringSVG(id, n = 40, r = 43, dot = 2) {
  let c = '';
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 - Math.PI / 2; c += `<circle cx="${(50 + r * Math.cos(a)).toFixed(2)}" cy="${(50 + r * Math.sin(a)).toFixed(2)}" r="${dot}"/>`; }
  return `<svg class="ring" id="${id}" viewBox="0 0 100 100">${c}</svg>`;
}
function setRing(id, frac) {
  const ring = document.getElementById(id);
  if (!ring) return;
  const dots = ring.querySelectorAll('circle');
  const on = Math.round(clamp(frac, 0, 1) * dots.length);
  dots.forEach((d, k) => { d.classList.toggle('on', k < on); d.classList.toggle('head', on > 0 && k === on - 1); });
}

// ---------------------------------------------------------------- storage (IndexedDB)
const DB = {
  db: null,
  open() {
    return new Promise((resolve, reject) => {
      const r = indexedDB.open('m3r4k1', 1);
      r.onupgradeneeded = () => {
        const d = r.result;
        d.createObjectStore('tracks', { keyPath: 'id' });
        d.createObjectStore('audio');
        d.createObjectStore('covers');
        d.createObjectStore('kv');
      };
      r.onsuccess = () => { this.db = r.result; resolve(); };
      r.onerror = () => reject(r.error);
    });
  },
  tx(store, mode, fn) {
    return new Promise((resolve, reject) => {
      const t = this.db.transaction(store, mode);
      const req = fn(t.objectStore(store));
      t.oncomplete = () => resolve(req ? req.result : undefined);
      t.onerror = t.onabort = () => reject(t.error);
    });
  },
  // while the library couldn't be read, nothing may be written: an empty app must never overwrite the real data
  locked: false,
  guard() { if (this.locked) return Promise.reject(Object.assign(new Error('Library not loaded'), { kind: 'locked' })); return null; },
  get(store, key) { return this.tx(store, 'readonly', (s) => s.get(key)); },
  put(store, val, key) { return this.guard() || this.tx(store, 'readwrite', (s) => (key === undefined ? s.put(val) : s.put(val, key))); },
  del(store, key) { return this.guard() || this.tx(store, 'readwrite', (s) => s.delete(key)); },
  all(store) { return this.tx(store, 'readonly', (s) => s.getAll()); },
  count(store) { return this.tx(store, 'readonly', (s) => s.count()); },
  clear(store) { return this.guard() || this.tx(store, 'readwrite', (s) => s.clear()); },
  entries(store) {
    return new Promise((resolve, reject) => {
      const out = [];
      const t = this.db.transaction(store, 'readonly');
      const req = t.objectStore(store).openCursor();
      req.onsuccess = () => { const c = req.result; if (c) { out.push([c.key, c.value]); c.continue(); } };
      t.oncomplete = () => resolve(out);
      t.onerror = t.onabort = () => reject(t.error || new Error('aborted'));
    });
  },
};

// ---------------------------------------------------------------- organizing: sections, sorting, grouping, tags, smart playlists
// Shared by the desktop and phone apps. Needs: S, byId, uid, esc, shuffleArr, genresOf.
const SEC = '§';
const isSec = (x) => typeof x === 'string' && x[0] === SEC;
const secKey = (x) => x.slice(1);
function plSecs(pl) { if (!pl.secs || typeof pl.secs !== 'object') pl.secs = {}; return pl.secs; }
function plItems(pl) { return pl.smart ? smartTracks(pl).map((t) => t.id) : pl.items; }
function plTrackIds(pl) { return plItems(pl).filter((x) => !isSec(x) && byId.has(x)); }
function plBlocks(pl) {
  const blocks = [{ marker: null, ids: [] }];
  for (const x of pl.items) { if (isSec(x)) blocks.push({ marker: x, ids: [] }); else blocks[blocks.length - 1].ids.push(x); }
  return blocks;
}
function plFromBlocks(pl, blocks) { pl.items = blocks.flatMap((b) => (b.marker ? [b.marker, ...b.ids] : b.ids)); }
function sectionIds(pl, marker) {
  const i = pl.items.indexOf(marker);
  const out = [];
  for (let k = i + 1; k < pl.items.length && !isSec(pl.items[k]); k++) if (byId.has(pl.items[k]) || albumsById.has(pl.items[k])) out.push(pl.items[k]);
  return out;
}
function plSnapshot(pl) { pl.undo = (pl.undo || []).concat([{ items: pl.items.slice(), secs: JSON.parse(JSON.stringify(pl.secs || {})) }]).slice(-15); }
function plUndo(pl) { const u = (pl.undo || []).pop(); if (!u) return false; pl.items = u.items; pl.secs = u.secs; return true; }
function plAddedOrder(pl) { if (!Array.isArray(pl.added)) pl.added = pl.items.filter((x) => !isSec(x)); return pl.added; }
function plAdd(pl, ids) { plAddedOrder(pl); pl.items.push(...ids); pl.added.push(...ids); }
function plRemoveAt(pl, idx) {
  const [x] = pl.items.splice(idx, 1);
  if (isSec(x)) delete plSecs(pl)[secKey(x)];
  else if (Array.isArray(pl.added)) { const k = pl.added.lastIndexOf(x); if (k >= 0) pl.added.splice(k, 1); }
  return x;
}
function plAddSection(pl, title, note = '', at = pl.items.length) {
  const id = uid();
  plSecs(pl)[id] = { title: (title || '').trim() || 'Section', note: note || '' };
  pl.items.splice(at, 0, SEC + id);
  return SEC + id;
}
function plRemoveSection(pl, marker, withSongs) {
  plSnapshot(pl);
  const i = pl.items.indexOf(marker);
  if (i < 0) return;
  let end = i + 1;
  while (end < pl.items.length && !isSec(pl.items[end])) end++;
  if (withSongs) { for (let k = end - 1; k > i; k--) plRemoveAt(pl, k); }
  plRemoveAt(pl, i);
}
function plMoveToSection(pl, idx, marker) {
  plSnapshot(pl);
  const [x] = pl.items.splice(idx, 1);
  let i = marker ? pl.items.indexOf(marker) + 1 : 0;
  while (i < pl.items.length && !isSec(pl.items[i])) i++;
  pl.items.splice(i, 0, x);
}
const SORT_FIELDS = {
  title: ['Title A–Z', (t) => (t.title || '').toLowerCase()],
  artist: ['Artist', (t) => (t.artist || '~').toLowerCase()],
  album: ['Album', (t) => (t.album || '~').toLowerCase()],
  track: ['Album track order', (t) => `${(t.album || '~').toLowerCase()}\u0000${String(t.discNo || 1).padStart(3, '0')}${String(t.trackNo || 999).padStart(4, '0')}`],
  genre: ['Genre', (t) => (genresOf(t)[0] || '~').toLowerCase()],
  year: ['Year (oldest first)', (t) => parseInt(t.year, 10) || 9999],
  duration: ['Length (shortest first)', (t) => t.duration || 0],
  plays: ['Plays (least first)', (t) => t.playCount || 0],
  added: ['Date added (oldest first)', (t) => t.addedAt || 0],
};
function cmpIds(field, dir = 1) {
  const f = SORT_FIELDS[field][1];
  return (a, b) => { const x = f(itemOf(a) || {}), y = f(itemOf(b) || {}); return (x < y ? -1 : x > y ? 1 : 0) * dir; };
}
function plSort(pl, field, dir = 1) { plSnapshot(pl); const bl = plBlocks(pl); bl.forEach((b) => b.ids.sort(cmpIds(field, dir))); plFromBlocks(pl, bl); }
function plSortSection(pl, marker, field, dir = 1) { plSnapshot(pl); const bl = plBlocks(pl); bl.forEach((b) => { if (b.marker === marker) b.ids.sort(cmpIds(field, dir)); }); plFromBlocks(pl, bl); }
function plReverse(pl) { plSnapshot(pl); const bl = plBlocks(pl); bl.forEach((b) => b.ids.reverse()); plFromBlocks(pl, bl); }
function plShuffleOrder(pl) { plSnapshot(pl); const bl = plBlocks(pl); bl.forEach((b) => shuffleArr(b.ids)); plFromBlocks(pl, bl); }
function plDupes(pl) { const seen = new Set(); let n = 0; for (const x of pl.items) { if (isSec(x)) continue; if (seen.has(x)) n++; else seen.add(x); } return n; }
function plDedupe(pl) { plSnapshot(pl); const seen = new Set(); const before = pl.items.length; pl.items = pl.items.filter((x) => isSec(x) || (!seen.has(x) && seen.add(x))); return before - pl.items.length; }
function plClearSections(pl) { plSnapshot(pl); pl.items = pl.items.filter((x) => !isSec(x)); pl.secs = {}; }
function plReset(pl) { plSnapshot(pl); pl.items = plAddedOrder(pl).filter((x) => byId.has(x)); pl.secs = {}; }
const GROUP_BY = {
  artist: ['Artist', (t) => t.artist || 'Unknown artist'],
  album: ['Album', (t) => t.album || 'No album'],
  genre: ['Genre', (t) => genresOf(t)[0] || 'No genre'],
  tag: ['Tag', (t) => (trackTags(t)[0] || {}).name || 'No tag'],
  year: ['Year', (t) => (t.year ? String(t.year) : 'Unknown year')],
  decade: ['Decade', (t) => (parseInt(t.year, 10) ? `${Math.floor(parseInt(t.year, 10) / 10) * 10}s` : 'Unknown decade')],
  added: ['Month added', (t) => (t.addedAt ? new Date(t.addedAt).toLocaleString('en', { month: 'long', year: 'numeric' }) : 'Unknown')],
};
// [[groupName, [tracks]]] keeping the incoming order inside each group
function groupTracks(tracks, by) {
  const m = new Map();
  for (const t of tracks) { const k = GROUP_BY[by][1](t); if (!m.has(k)) m.set(k, []); m.get(k).push(t); }
  const keys = [...m.keys()];
  if (by === 'added') keys.sort((a, b) => (m.get(b)[0].addedAt || 0) - (m.get(a)[0].addedAt || 0));
  else keys.sort((a, b) => (/^(Unknown|No )/.test(a) - /^(Unknown|No )/.test(b)) || a.localeCompare(b, undefined, { numeric: true }));
  return keys.map((k) => [k, m.get(k)]);
}
function plGroup(pl, by) {
  plSnapshot(pl);
  const tracks = pl.items.filter((x) => !isSec(x)).map(itemOf).filter(Boolean);
  pl.secs = {}; pl.items = [];
  for (const [name, ts] of groupTracks(tracks, by)) { const id = uid(); pl.secs[id] = { title: name, note: '' }; pl.items.push(SEC + id, ...ts.map((t) => t.id)); }
}

// tags
const TAG_COLORS = ['#d71921', '#ff6b4a', '#f5b13d', '#c6e05a', '#34d399', '#2dd4bf', '#5aa9ff', '#8b7bff', '#e46bf0', '#f2f2f2'];
let _tagsById = null;
function tagsById() { if (!_tagsById) _tagsById = new Map((S.tags || []).map((g) => [g.id, g])); return _tagsById; }
function tagsChanged() { _tagsById = null; }
function createTag(name, color) {
  const clean = (name || '').trim();
  const existing = (S.tags || []).find((g) => g.name.toLowerCase() === clean.toLowerCase());
  if (existing) return existing;
  const g = { id: uid(), name: clean, color: color || TAG_COLORS[(S.tags || []).length % TAG_COLORS.length] };
  S.tags = (S.tags || []).concat(g);
  tagsChanged();
  return g;
}
function trackTags(t) { return (t.tags || []).map((id) => tagsById().get(id)).filter(Boolean); }
function setTagOn(ids, tagId, on) {
  for (const id of ids) {
    const t = byId.get(id); if (!t) continue;
    const has = (t.tags || []).includes(tagId);
    if (on && !has) t.tags = (t.tags || []).concat(tagId);
    if (!on && has) t.tags = t.tags.filter((x) => x !== tagId);
  }
}
function deleteTag(tagId) {
  S.tags = (S.tags || []).filter((g) => g.id !== tagId);
  for (const t of S.tracks) if (t.tags && t.tags.includes(tagId)) t.tags = t.tags.filter((x) => x !== tagId);
  for (const pl of S.playlists) if (pl.smart) pl.smart.rules = (pl.smart.rules || []).filter((r) => !(r.field === 'tag' && r.value === tagId));
  tagsChanged();
}
const tagTracks = (tagId) => S.tracks.filter((t) => (t.tags || []).includes(tagId));
function tagChipsHTML(t, max = 3) {
  const g = trackTags(t);
  if (!g.length) return '';
  return `<span class="tchips">${g.slice(0, max).map((x) => `<span class="tchip" style="--c:${x.color}">${esc(x.name)}</span>`).join('')}${g.length > max ? `<span class="tchip more">+${g.length - max}</span>` : ''}</span>`;
}

// smart playlists
const RULE_FIELDS = {
  genre: { label: 'Genre', type: 'text', get: (t) => genresOf(t).join(', ') },
  tag: { label: 'Tag', type: 'tag' },
  artist: { label: 'Artist', type: 'text', get: (t) => t.artist },
  album: { label: 'Album', type: 'text', get: (t) => t.album },
  title: { label: 'Title', type: 'text', get: (t) => t.title },
  year: { label: 'Year', type: 'num', get: (t) => parseInt(t.year, 10) || 0 },
  plays: { label: 'Plays', type: 'num', get: (t) => t.playCount || 0 },
  length: { label: 'Length (minutes)', type: 'num', get: (t) => (t.duration || 0) / 60 },
  favorite: { label: 'Favorite', type: 'bool', get: (t) => !!t.favorite },
  inalbum: { label: 'In an album', type: 'bool', get: (t) => !!t.albumId },
  kind: { label: 'Type', type: 'kind' },
  added: { label: 'Added', type: 'days', get: (t) => (Date.now() - (t.addedAt || 0)) / 86400000 },
  format: { label: 'Format', type: 'text', get: (t) => t.format },
};
const RULE_OPS = {
  text: [['contains', 'contains'], ['not', "doesn't contain"], ['is', 'is exactly'], ['isnot', 'is not'], ['starts', 'starts with']],
  num: [['gt', 'more than'], ['lt', 'less than'], ['gte', 'at least'], ['lte', 'at most'], ['eq', 'exactly']],
  tag: [['has', 'is'], ['hasnot', 'is not']],
  bool: [['yes', 'yes'], ['no', 'no']],
  kind: [['music', 'music'], ['sound', 'sound']],
  days: [['within', 'in the last … days'], ['before', 'more than … days ago']],
};
const ruleNeedsValue = (field) => ['text', 'num', 'tag', 'days'].includes((RULE_FIELDS[field] || {}).type);
function ruleMatch(t, r) {
  const f = RULE_FIELDS[r.field];
  if (!f) return true;
  const v = r.value;
  switch (f.type) {
    case 'text': {
      const x = String(f.get(t) || '').toLowerCase(), y = String(v || '').toLowerCase().trim();
      if (!y) return true;
      return r.op === 'contains' ? x.includes(y) : r.op === 'not' ? !x.includes(y) : r.op === 'is' ? x === y : r.op === 'isnot' ? x !== y : x.startsWith(y);
    }
    case 'num': { const x = f.get(t), y = parseFloat(v) || 0; return r.op === 'gt' ? x > y : r.op === 'lt' ? x < y : r.op === 'gte' ? x >= y : r.op === 'lte' ? x <= y : Math.round(x) === Math.round(y); }
    case 'tag': { const has = (t.tags || []).includes(v); return r.op === 'hasnot' ? !has : has; }
    case 'bool': return f.get(t) === (r.op !== 'no');
    case 'kind': return (t.kind === 'sound') === (r.op === 'sound');
    case 'days': { const x = f.get(t), y = parseFloat(v) || 0; return r.op === 'before' ? x > y : x <= y; }
  }
  return true;
}
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function smartTracks(pl) {
  const sm = pl.smart || {};
  const rules = sm.rules || [];
  let list = S.tracks.filter((t) => (!rules.length ? true : sm.match === 'any' ? rules.some((r) => ruleMatch(t, r)) : rules.every((r) => ruleMatch(t, r))));
  if (!sm.includeSounds && !rules.some((r) => r.field === 'kind')) list = list.filter((t) => t.kind !== 'sound');
  if (sm.sort === 'random') { const seed = String(sm.seed || 1); list.sort((a, b) => hashStr(a.id + seed) - hashStr(b.id + seed)); }
  else if (sm.sort && SORT_FIELDS[sm.sort]) { const f = SORT_FIELDS[sm.sort][1]; const d = sm.desc ? -1 : 1; list.sort((a, b) => { const x = f(a), y = f(b); return (x < y ? -1 : x > y ? 1 : 0) * d; }); }
  if (sm.limit > 0) list = list.slice(0, sm.limit);
  return list;
}
function ruleText(r) {
  const f = RULE_FIELDS[r.field]; if (!f) return '';
  const op = (RULE_OPS[f.type].find((o) => o[0] === r.op) || RULE_OPS[f.type][0])[1];
  if (f.type === 'tag') return `Tag ${op} ${(tagsById().get(r.value) || {}).name || '?'}`;
  if (f.type === 'bool') return `${f.label}: ${op}`;
  if (f.type === 'kind') return `Type is ${op}`;
  if (f.type === 'days') return `Added ${op.replace('…', r.value || 0)}`;
  return `${f.label} ${op} ${r.value}`;
}
// move a whole section (header + its songs) before/after the section that holds targetIdx
function plMoveBlock(pl, marker, targetIdx, after) {
  const bl = plBlocks(pl);
  const from = bl.findIndex((b) => b.marker === marker);
  if (from < 1) return false;
  let pos = 0, tb = bl.length - 1;
  for (let k = 0; k < bl.length; k++) { const len = (bl[k].marker ? 1 : 0) + bl[k].ids.length; if (targetIdx < pos + len) { tb = k; break; } pos += len; }
  if (tb === from) return false;
  plSnapshot(pl);
  const [b] = bl.splice(from, 1);
  let at = (tb > from ? tb - 1 : tb) + (after ? 1 : 0);
  if (at < 1) at = 1;
  bl.splice(at, 0, b);
  plFromBlocks(pl, bl);
  return true;
}
// the Sounds page layout: works like a playlist (sounds + section markers), so all the section tools apply
function soundBoard() {
  const sounds = S.tracks.filter((t) => t.kind === 'sound');
  const set = new Set(sounds.map((t) => t.id));
  if (!S.soundBoard || !Array.isArray(S.soundBoard.items)) S.soundBoard = { items: [], secs: {} };
  const b = S.soundBoard;
  if (!b.secs || typeof b.secs !== 'object') b.secs = {};
  const seen = new Set();
  b.items = b.items.filter((x) => (isSec(x) ? !!b.secs[secKey(x)] : set.has(x) && !seen.has(x) && seen.add(x)));
  const cat = (t) => (t.genre || '').trim() || 'Other';
  const fresh = sounds.filter((t) => !seen.has(t.id))
    .sort((a, x) => (cat(a) === 'Other') - (cat(x) === 'Other') || cat(a).localeCompare(cat(x)) || (a.title || '').localeCompare(x.title || ''));
  for (const t of fresh) {
    // a new sound joins the section named like its category (made if needed)
    let m = b.items.find((x) => isSec(x) && String((b.secs[secKey(x)] || {}).title || '').toLowerCase() === cat(t).toLowerCase());
    if (!m) { const id = uid(); b.secs[id] = { title: cat(t), note: '' }; m = SEC + id; b.items.push(m); }
    let i = b.items.indexOf(m) + 1;
    while (i < b.items.length && !isSec(b.items[i])) i++;
    b.items.splice(i, 0, t.id);
  }
  return b;
}
// move one item (a sound) from index `from` so it lands at index `to` (counted before removal)
function boardMove(b, from, to) {
  if (to === from || to === from + 1) return false;
  plSnapshot(b);
  const [x] = b.items.splice(from, 1);
  b.items.splice(to > from ? to - 1 : to, 0, x);
  return true;
}
function sectionEnd(b, marker) { let i = marker ? b.items.indexOf(marker) + 1 : 0; while (i < b.items.length && !isSec(b.items[i])) i++; return i; }
function boardResetToCategories(b) { plSnapshot(b); b.items = []; b.secs = {}; return b === S.musicBoard ? musicBoard() : soundBoard(); }
function boardSortAll(b) { plSort(b, 'title'); }

// albums can sit on a board next to songs: give them the fields the sorters and groupers look at
function albumItem(id) {
  const a = albumsById.get(id);
  if (!a) return null;
  const ts = (a.items || []).map((x) => byId.get(x)).filter(Boolean);
  const f = ts[0] || {};
  return { id: a.id, title: a.title, artist: a.artist || f.artist, album: a.title, genre: a.genre || f.genre, year: a.year || f.year, duration: ts.reduce((s, t) => s + (t.duration || 0), 0), playCount: ts.reduce((s, t) => s + (t.playCount || 0), 0), addedAt: a.createdAt || Math.max(0, ...ts.map((t) => t.addedAt || 0)), tags: [...new Set(ts.flatMap((t) => t.tags || []))], isAlbum: true };
}
function itemOf(x) { return byId.get(x) || albumItem(x); }
function boardTrackIds(ids) { return ids.flatMap((x) => { const a = albumsById.get(x); return a ? a.items.filter((id) => byId.has(id)) : byId.has(x) ? [x] : []; }); }
// the Library page layout: albums + singles (songs not in an album) with your own sections
function musicBoard() {
  const albums = S.albums.filter((a) => (a.items || []).some((id) => byId.has(id) && !isSound(byId.get(id))));
  const singles = S.tracks.filter((t) => !isSound(t) && !(t.albumId && albumsById.has(t.albumId)));
  const valid = new Set([...albums.map((a) => a.id), ...singles.map((t) => t.id)]);
  if (!S.musicBoard || !Array.isArray(S.musicBoard.items)) S.musicBoard = { items: [], secs: {} };
  const b = S.musicBoard;
  if (!b.secs || typeof b.secs !== 'object') b.secs = {};
  const first = !b.items.length;
  const seen = new Set();
  b.items = b.items.filter((x) => (isSec(x) ? !!b.secs[secKey(x)] : valid.has(x) && !seen.has(x) && seen.add(x)));
  const newAlbums = albums.filter((a) => !seen.has(a.id)).sort((a, x) => (a.artist || '~').localeCompare(x.artist || '~') || String(a.year || '').localeCompare(String(x.year || '')) || (a.title || '').localeCompare(x.title || ''));
  const newSingles = singles.filter((t) => !seen.has(t.id)).sort((a, x) => (x.addedAt || 0) - (a.addedAt || 0));
  const place = (ids, name) => {
    if (!ids.length) return;
    let m = b.items.find((x) => isSec(x) && String((b.secs[secKey(x)] || {}).title || '').toLowerCase() === name.toLowerCase());
    if (first) {
      if (!m) { const id = uid(); b.secs[id] = { title: name, note: '' }; m = SEC + id; b.items.push(m); }
      b.items.splice(sectionEnd(b, m), 0, ...ids);
    } else b.items.splice(m ? b.items.indexOf(m) + 1 : 0, 0, ...ids); // new stuff goes to the top of its section (or the very top)
  };
  place(newAlbums.map((a) => a.id), 'Albums');
  place(newSingles.map((t) => t.id), 'Singles');
  return b;
}

// artists ("A feat. B", "A, B" count for both)
function artistsOf(t) {
  const raw = String((t && t.artist) || '').trim();
  if (!raw) return ['Unknown artist'];
  const parts = raw.split(/\s*(?:,|;|\s(?:feat\.?|ft\.?|featuring|with)\s)\s*/i).map((s) => s.trim()).filter(Boolean);
  return parts.length ? [...new Set(parts)] : ['Unknown artist'];
}
function artistIndex() {
  const m = new Map();
  for (const t of S.tracks) {
    if (isSound(t)) continue;
    for (const n of artistsOf(t)) {
      const k = n.toLowerCase();
      if (!m.has(k)) m.set(k, { key: k, names: new Map(), ids: [] });
      const e = m.get(k);
      e.ids.push(t.id);
      e.names.set(n, (e.names.get(n) || 0) + 1);
    }
  }
  return [...m.values()].map((e) => ({ key: e.key, name: [...e.names.entries()].sort((a, b) => b[1] - a[1])[0][0], ids: e.ids }))
    .sort((a, b) => (a.key === 'unknown artist') - (b.key === 'unknown artist') || a.name.localeCompare(b.name));
}
function artistAlbums(ar) {
  const set = new Set(ar.ids);
  return S.albums.filter((a) => (a.items || []).length && (artistsOf({ artist: a.artist }).some((n) => n.toLowerCase() === ar.key) || a.items.filter((id) => set.has(id)).length >= Math.ceil(a.items.length / 2)));
}
// "Filter" in the songs list: artist / album / tag / genre
function filterTracks(list, f) {
  if (!f) return list;
  const i = f.indexOf(':'), kind = f.slice(0, i), v = f.slice(i + 1);
  if (kind === 'artist') return list.filter((t) => artistsOf(t).some((n) => n.toLowerCase() === v));
  if (kind === 'album') return list.filter((t) => t.albumId === v);
  if (kind === 'tag') return list.filter((t) => (t.tags || []).includes(v));
  if (kind === 'genre') return list.filter((t) => genresOf(t).some((g) => g.toLowerCase() === v));
  return list;
}
function filterSelectHTML(cur) {
  cur = cur || '';
  const o = (v, l) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`;
  const ar = artistIndex();
  const al = S.albums.filter((a) => (a.items || []).some((id) => byId.has(id) && !isSound(byId.get(id)))).sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  const tg = (S.tags || []).slice().sort((a, b) => a.name.localeCompare(b.name));
  const ge = genreIndex();
  const known = new Set(['', ...ar.map((x) => 'artist:' + x.key), ...al.map((x) => 'album:' + x.id), ...tg.map((x) => 'tag:' + x.id), ...ge.map((x) => 'genre:' + x.key)]);
  return `<select class="select ${cur ? 'on' : ''}" id="songfilter" title="Filter">${o('', 'Filter: everything')}${known.has(cur) ? '' : o(cur, 'Filter: (gone)')}
    ${ar.length ? `<optgroup label="Artists">${ar.map((x) => o('artist:' + x.key, x.name)).join('')}</optgroup>` : ''}
    ${al.length ? `<optgroup label="Albums">${al.map((x) => o('album:' + x.id, x.title)).join('')}</optgroup>` : ''}
    ${tg.length ? `<optgroup label="Tags">${tg.map((x) => o('tag:' + x.id, x.name)).join('')}</optgroup>` : ''}
    ${ge.length ? `<optgroup label="Genres">${ge.map((x) => o('genre:' + x.key, x.name)).join('')}</optgroup>` : ''}</select>`;
}

// ---------------------------------------------------------------- lyrics (.lrc) + listening history
// "[01:23.45]line" (several stamps per line allowed, [offset:+300] supported). Plain text works too: shown without timing.
function parseLrc(text) {
  const out = [];
  let offset = 0, stamped = 0;
  for (const raw of String(text || '').replace(/\r/g, '').split('\n')) {
    const off = raw.match(/^\[offset:\s*([+-]?\d+)\]/i);
    if (off) { offset = +off[1] / 1000; continue; }
    if (/^\[(ar|ti|al|by|length|re|ve|au|#):/i.test(raw)) continue;
    const stamps = [...raw.matchAll(/\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)];
    const words = raw.replace(/\[[^\]]*\]/g, '').replace(/<\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?>/g, '').trim();
    if (stamps.length) { stamped++; for (const s of stamps) out.push({ t: +s[1] * 60 + parseFloat(s[2].replace(':', '.')) - offset, text: words }); }
    else if (words || out.length) out.push({ t: null, text: words });
  }
  if (stamped) { const timed = out.filter((l) => l.t != null).sort((a, b) => a.t - b.t); return { synced: true, lines: timed }; }
  while (out.length && !out[out.length - 1].text) out.pop();
  return { synced: false, lines: out };
}
function lyricIndex(ly, time) {
  if (!ly || !ly.synced) return -1;
  let lo = 0, hi = ly.lines.length - 1, at = -1;
  while (lo <= hi) { const mid = (lo + hi) >> 1; if (ly.lines[mid].t <= time + 0.15) { at = mid; lo = mid + 1; } else hi = mid - 1; }
  return at;
}

const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// adds listened seconds to today's entry: { days: { 'YYYY-MM-DD': { s: { trackId: seconds }, h: [24 hour buckets] } } }
// ---------------------------------------------------------------- listening data (all on this device): time, listens, nights, goals, journal
// S.history = { days: { 'YYYY-MM-DD': { s: {id: sec}, h: [24 sec], p: {id: listens} } }, th: {id: [24 sec]}, nights: { 'YYYY-MM-DD' (the morning): { s, t: {id: sec}, loops, first, last } } }
const NIGHT_FROM = 22, NIGHT_TO = 7; // a night is 22:00 – 07:00, named after its morning
const nightKeyOf = (d) => { if (d.getHours() >= NIGHT_FROM) { const n = new Date(d); n.setDate(n.getDate() + 1); return ymd(n); } return d.getHours() < NIGHT_TO ? ymd(d) : null; };
function histLocal() {
  if (!S.history || typeof S.history !== 'object' || !S.history.days) S.history = { days: {} };
  if (!S.history.th) S.history.th = {};
  if (!S.history.nights) S.history.nights = {};
  return S.history;
}
const r1 = (x) => Math.round(x * 10) / 10;
// sounds and anything with a daily goal (subliminals) are kept apart from music everywhere: Home, Stats, mixes
const isPrivate = (t) => !!t && (t.kind === 'sound' || t.goal > 0);
// listening per hour for one side; days from before 2.4 have no split, so they are shared out by that day's time
function dayHours(day, side) {
  const h = day.h || [], tot = h.reduce((a, b) => a + b, 0);
  let hp = day.hp;
  if (!hp) { let ps = 0, all = 0; for (const [id, s] of Object.entries(day.s || {})) { all += s; if (isPrivate(byId.get(id))) ps += s; } const f = all ? ps / all : 0; hp = h.map((v) => v * f); }
  return side === 'sub' ? hp.slice(0, 24) : h.map((v, i) => Math.max(0, v - (hp[i] || 0)));
}
function histAdd(trackId, sec) {
  if (!trackId || !(sec > 0) || sec > 5) return;
  const d = new Date(), key = ymd(d), hr = d.getHours(), H = histLocal();
  histVer++;
  const day = H.days[key] || (H.days[key] = { s: {}, h: new Array(24).fill(0) });
  day.s[trackId] = r1((day.s[trackId] || 0) + sec);
  day.h[hr] = r1((day.h[hr] || 0) + sec);
  if (isPrivate(byId.get(trackId))) { day.hp = day.hp || new Array(24).fill(0); day.hp[hr] = r1((day.hp[hr] || 0) + sec); }
  const th = H.th[trackId] || (H.th[trackId] = new Array(24).fill(0));
  th[hr] = r1(th[hr] + sec);
  const nk = nightKeyOf(d);
  if (nk) {
    const n = H.nights[nk] || (H.nights[nk] = { s: 0, t: {}, loops: 0, first: Date.now(), last: Date.now() });
    n.s = r1(n.s + sec); n.t[trackId] = r1((n.t[trackId] || 0) + sec); n.last = Date.now();
  }
}
// one full listen (a song that played to its end, or one more loop)
function histPlay(trackId) {
  if (!trackId) return;
  const d = new Date(), H = histLocal();
  histVer++;
  const day = H.days[ymd(d)] || (H.days[ymd(d)] = { s: {}, h: new Array(24).fill(0) });
  day.p = day.p || {};
  day.p[trackId] = (day.p[trackId] || 0) + 1;
  const nk = nightKeyOf(d);
  if (nk) { const n = H.nights[nk] || (H.nights[nk] = { s: 0, t: {}, loops: 0, first: Date.now(), last: Date.now() }); n.loops++; n.last = Date.now(); }
  if (typeof onListen === 'function') onListen(trackId);
}
const listensOn = (key, id) => { const day = hist().days[key]; return (day && day.p && day.p[id]) || 0; };

// ---- the night report: last night, or any night
function nightReport(key) {
  const n = hist().nights[key];
  if (!n || n.s < 60) return null;
  const top = Object.entries(n.t).sort((a, b) => b[1] - a[1]).filter(([id]) => byId.has(id)).slice(0, 3);
  return { key, sec: n.s, loops: n.loops, top, from: n.first, to: n.last };
}
function lastNight() {
  const keys = Object.keys(hist().nights).sort().reverse();
  for (const k of keys.slice(0, 3)) { const r = nightReport(k); if (r) return r; }
  return null;
}
function recentNights(n = 7) {
  const out = [];
  const d = new Date();
  for (let i = 0; i < n; i++) { const k = ymd(d); out.push({ key: k, r: nightReport(k) }); d.setDate(d.getDate() - 1); }
  return out.reverse();
}

// ---- daily goals and streaks (a goal is set per track: t.goal = listens a day)
const goalTracks = () => S.tracks.filter((t) => t.goal > 0);
function goalsDay(key) {
  const gs = goalTracks();
  if (!gs.length) return { goals: 0, met: 0, any: false };
  let met = 0, any = false;
  for (const t of gs) { const n = listensOn(key, t.id); if (n > 0) any = true; if (n >= t.goal) met++; }
  return { goals: gs.length, met, any };
}
function streak() {
  // days in a row with every goal met; today only counts once it's done, so an unfinished today doesn't break it
  const gs = goalTracks();
  if (!gs.length) return { days: 0, today: false };
  const d = new Date();
  const today = goalsDay(ymd(d));
  const todayDone = today.met === today.goals;
  let days = todayDone ? 1 : 0;
  d.setDate(d.getDate() - 1);
  for (let i = 0; i < 3650; i++) { const g = goalsDay(ymd(d)); if (g.met === g.goals) { days++; d.setDate(d.getDate() - 1); } else break; }
  let best = 0, run = 0;
  let prev = null;
  for (const key of Object.keys(hist().days).sort()) {
    const g = goalsDay(key);
    if (prev) { const d2 = new Date(prev + 'T12:00:00'); d2.setDate(d2.getDate() + 1); if (ymd(d2) !== key) run = 0; } // a day with nothing breaks the run
    prev = key;
    if (g.met === g.goals) { run++; best = Math.max(best, run); } else run = 0;
  }
  return { days, today: todayDone, best: Math.max(best, days) };
}
// a month of days for the calendar: 'full' (every goal met) · 'part' (some listening of goal tracks) · 'heard' (listened to anything) · ''
function monthCells(y, m) {
  const first = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // weeks start on Monday
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  const todayKey = ymd(new Date());
  for (let d = 1; d <= n; d++) {
    const key = ymd(new Date(y, m, d));
    const day = hist().days[key];
    const g = goalsDay(key);
    const heard = !!(day && Object.entries(day.s || {}).some(([id, v]) => v > 20 && isPrivate(byId.get(id))));
    const night = !!nightReport(key);
    cells.push({ d, key, today: key === todayKey, future: key > todayKey, state: g.goals && g.met === g.goals && (g.any || heard) ? 'full' : g.goals && g.any ? 'part' : heard ? 'heard' : '', night, journal: !!(S.journal && S.journal[key]) });
  }
  return cells;
}

// ---- smart mixes, rebuilt from what you actually play
function smartMixes() {
  const H = hist(), now = new Date();
  const cut = new Date(now); cut.setDate(cut.getDate() - 30);
  const cutKey = ymd(cut);
  const recent = new Map(), older = new Map(), plays = new Map();
  for (const [key, day] of Object.entries(H.days)) {
    const into = key >= cutKey ? recent : older;
    for (const [id, sec] of Object.entries(day.s || {})) into.set(id, (into.get(id) || 0) + sec);
    if (key >= cutKey) for (const [id, n] of Object.entries(day.p || {})) plays.set(id, (plays.get(id) || 0) + n);
  }
  const music = (id) => { const t = byId.get(id); return t && t.kind !== 'sound'; };
  const top = (pairs, n = 25) => pairs.sort((a, b) => b[1] - a[1]).slice(0, n).map(([id]) => id);
  const onRepeat = top([...recent.entries()].filter(([id, s]) => music(id) && s >= 90).map(([id, s]) => [id, s + (plays.get(id) || 0) * 30]));
  const forgotten = top([...older.entries()].filter(([id, s]) => music(id) && s >= 240 && (recent.get(id) || 0) < 30)
    .concat(S.tracks.filter((t) => t.favorite && t.kind !== 'sound' && !(recent.get(t.id) > 30) && !older.has(t.id)).map((t) => [t.id, 1])));
  const morning = top(Object.entries(H.th).filter(([id]) => music(id)).map(([id, h]) => {
    const m = h.slice(5, 12).reduce((a, b) => a + b, 0), all = h.reduce((a, b) => a + b, 0);
    return [id, all > 0 && m / all >= 0.45 && m >= 120 ? m : 0];
  }).filter(([, m]) => m > 0));
  const nightT = new Map();
  for (const n of Object.values(H.nights)) for (const [id, s] of Object.entries(n.t || {})) nightT.set(id, (nightT.get(id) || 0) + s);
  const nightLoops = top([...nightT.entries()].filter(([id, s]) => byId.has(id) && s >= 300), 15);
  return [
    { id: 'mix-repeat', name: 'On repeat', sub: 'What you play most this month', ids: onRepeat },
    { id: 'mix-forgotten', name: 'Forgotten favourites', sub: 'Songs you loved and haven’t played lately', ids: forgotten },
    { id: 'mix-morning', name: 'Your morning sound', sub: 'What you play between 5 and noon', ids: morning },
    { id: 'mix-night', name: 'Your night loops', sub: 'What plays while you sleep', ids: nightLoops },
  ].map((m) => ({ ...m, ready: m.ids.length >= 3 }));
}

// ---- private journal (only on this device): S.journal = { 'YYYY-MM-DD': { mood: 1-5, note, at } }
function journalSet(key, patch) {
  S.journal = S.journal && typeof S.journal === 'object' ? S.journal : {};
  const cur = S.journal[key] || {};
  const nx = { ...cur, ...patch, at: Date.now() };
  if (!nx.mood && !(nx.note || '').trim()) delete S.journal[key]; else S.journal[key] = nx;
}
// ---------------------------------------------------------------- two-way sync between your own devices
// What travels between your own devices (never to friends, never to a server): this device's own listening per day,
// favourites, playlists and the newest change to each. Sounds stats, goals, code names and the journal only when you turn that on.
const deviceKey = () => { if (!S.settings.deviceKey) S.settings.deviceKey = uid() + uid(); return S.settings.deviceKey; };
// Notice what changed since the last save and stamp it with the time, so the newest change wins everywhere
let syncSigs = null;
const trackSig = (t) => `${t.favorite ? 1 : 0}|${t.goal || 0}|${t.alias || ''}`;
const plSig = (p) => JSON.stringify([p.name, p.description || '', p.items || [], p.secs || {}, p.smart || null]);
function syncStamp(reset) {
  if (!S.syncDel || typeof S.syncDel !== 'object') S.syncDel = {};
  if (!syncSigs || reset) { syncSigs = { t: new Map(S.tracks.map((t) => [t.id, trackSig(t)])), p: new Map(S.playlists.map((p) => [p.id, plSig(p)])) }; return; }
  const now = Date.now();
  for (const t of S.tracks) { const g = trackSig(t); if (syncSigs.t.get(t.id) !== g) { if (syncSigs.t.has(t.id)) { t.syncAt = now; syncDirty(t); } syncSigs.t.set(t.id, g); } }
  const live = new Set();
  for (const p of S.playlists) { live.add(p.id); const g = plSig(p); if (syncSigs.p.get(p.id) !== g) { p.updatedAt = now; syncSigs.p.set(p.id, g); } }
  for (const id of [...syncSigs.p.keys()]) if (!live.has(id)) { S.syncDel[id] = now; syncSigs.p.delete(id); }
}
const syncName = () => phoneName();
const syncDirty = (t) => saveTrack(t);
function afterSync(r) {
  if (!r) return;
  saveState(); renderAll();
  if (r.favs || r.pls) toast(`Synced with ${r.name}${r.pls ? ` · ${plural(r.pls, 'playlist')} updated` : ''}`, 2600);
}
async function syncNowUI() {
  if (!p2pEnabled() || !P2P.contacts().some((c) => c.mine)) return toast('Add your computer in Friends & devices, or get music over Wi‑Fi: both sync', 3600);
  toast('Syncing…', 1200);
  const n = await P2P.syncAll().catch(() => 0);
  if (!n) toast("Your other devices aren't online right now", 3000); else { toast(`Synced with ${plural(n, 'device')}`); renderMain(); }
}
function syncPacket() {
  syncStamp();
  const priv = !!S.settings.syncPrivate;
  const keep = (id) => priv || !isPrivate(byId.get(id));
  const L = histLocal(), days = {}, th = {};
  for (const [k, d] of Object.entries(L.days || {})) {
    const s = {}, p = {};
    for (const [id, v] of Object.entries(d.s || {})) if (keep(id)) s[id] = v;
    for (const [id, v] of Object.entries(d.p || {})) if (keep(id)) p[id] = v;
    if (!Object.keys(s).length && !Object.keys(p).length) continue;
    days[k] = { s, p, h: priv ? d.h : dayHours(d, 'music') };
    if (priv && d.hp) days[k].hp = d.hp;
  }
  for (const [id, v] of Object.entries(L.th || {})) if (keep(id)) th[id] = v;
  const tr = {};
  for (const t of S.tracks) if (t.syncAt && keep(t.id)) tr[t.id] = priv ? [t.favorite ? 1 : 0, t.goal || 0, t.alias || '', t.syncAt] : [t.favorite ? 1 : 0, null, null, t.syncAt];
  return {
    v: 1, dev: deviceKey(), name: syncName(), at: Date.now(), priv, days, th, tr,
    nights: priv ? L.nights || {} : {},
    pls: S.playlists.map((p) => ({ id: p.id, name: p.name, description: p.description || '', items: p.items || [], secs: p.secs || {}, smart: p.smart || null, createdAt: p.createdAt, updatedAt: p.updatedAt || p.createdAt || 0 })),
    del: S.syncDel || {},
    jr: priv ? S.journal || {} : {},
  };
}
// returns a short summary of what changed here
function applySync(m) {
  if (!m || m.v !== 1 || !m.dev || m.dev === deviceKey()) return null;
  syncStamp();
  S.remote = S.remote && typeof S.remote === 'object' ? S.remote : {};
  const old = S.remote[m.dev];
  // their own listening replaces what we had from them (it's theirs, and it only grows)
  const remotePlays = (r) => { const out = new Map(); for (const d of Object.values((r && r.days) || {})) for (const [id, n] of Object.entries(d.p || {})) out.set(id, (out.get(id) || 0) + n); return out; };
  const before = remotePlays(old), after = remotePlays(m);
  S.remote[m.dev] = { name: String(m.name || 'Device').slice(0, 60), at: Date.now(), days: m.days || {}, nights: m.nights || {}, th: m.th || {} };
  for (const id of new Set([...before.keys(), ...after.keys()])) { const t = byId.get(id); if (!t) continue; const d = (after.get(id) || 0) - (before.get(id) || 0); if (d) { t.playCount = Math.max(0, (t.playCount || 0) + d); syncDirty(t); } }
  let favs = 0, pls = 0;
  for (const [id, x] of Object.entries(m.tr || {})) {
    const t = byId.get(id);
    if (!t || !Array.isArray(x) || !(x[3] > (t.syncAt || 0))) continue;
    if (!!t.favorite !== !!x[0]) favs++;
    t.favorite = !!x[0];
    if (x[1] !== null && x[1] !== undefined) { if (x[1] > 0) t.goal = x[1]; else delete t.goal; }
    if (x[2] !== null && x[2] !== undefined) { if (x[2]) t.alias = String(x[2]).slice(0, 80); else delete t.alias; }
    t.syncAt = x[3];
    syncDirty(t);
  }
  S.syncDel = S.syncDel || {};
  for (const [id, at] of Object.entries(m.del || {})) {
    if (!((S.syncDel[id] || 0) >= at)) S.syncDel[id] = at;
    const i = S.playlists.findIndex((p) => p.id === id);
    if (i >= 0 && (S.playlists[i].updatedAt || S.playlists[i].createdAt || 0) <= at) { S.playlists.splice(i, 1); pls++; }
  }
  for (const p of m.pls || []) {
    if (!p || !p.id || (S.syncDel[p.id] || 0) >= (p.updatedAt || 0)) continue;
    const local = S.playlists.find((x) => x.id === p.id);
    const fields = { name: String(p.name || 'Playlist').slice(0, 120), description: String(p.description || ''), items: Array.isArray(p.items) ? p.items.slice() : [], secs: p.secs || {}, updatedAt: p.updatedAt || 0 };
    if (p.smart) fields.smart = p.smart; else if (local) delete local.smart;
    if (!local) { S.playlists.push({ id: p.id, cover: null, createdAt: p.createdAt || Date.now(), ...fields }); pls++; }
    else if ((p.updatedAt || 0) > (local.updatedAt || local.createdAt || 0)) { Object.assign(local, fields); pls++; }
  }
  if (m.priv && m.jr && typeof m.jr === 'object') {
    S.journal = S.journal || {};
    for (const [k, e] of Object.entries(m.jr)) if (e && (e.at || 0) > ((S.journal[k] || {}).at || 0)) S.journal[k] = e;
  }
  histVer++;
  syncStamp(true);
  return { favs, pls, name: S.remote[m.dev].name };
}
// listening from all your devices, added up (only built when there's another device's data)
let histVer = 0, histMerged = null, histMergedVer = -1;
function hist() {
  const L = histLocal();
  const R = S.remote && typeof S.remote === 'object' ? Object.values(S.remote) : [];
  if (!R.length) return L;
  if (histMerged && histMergedVer === histVer) return histMerged;
  const M = { days: {}, nights: {}, th: {} };
  const z = () => new Array(24).fill(0);
  const addDay = (k, d) => {
    const m = M.days[k] || (M.days[k] = { s: {}, p: {}, h: z(), hp: z() });
    for (const [id, v] of Object.entries(d.s || {})) m.s[id] = r1((m.s[id] || 0) + v);
    for (const [id, v] of Object.entries(d.p || {})) m.p[id] = (m.p[id] || 0) + v;
    (d.h || []).forEach((v, i) => { m.h[i] = r1(m.h[i] + (v || 0)); });
    dayHours(d, 'sub').forEach((v, i) => { m.hp[i] = r1(m.hp[i] + (v || 0)); });
  };
  const addNight = (k, n) => {
    const m = M.nights[k] || (M.nights[k] = { s: 0, t: {}, loops: 0, first: n.first, last: n.last });
    m.s = r1(m.s + (n.s || 0)); m.loops += n.loops || 0;
    for (const [id, v] of Object.entries(n.t || {})) m.t[id] = r1((m.t[id] || 0) + v);
    m.first = Math.min(m.first || n.first, n.first || m.first); m.last = Math.max(m.last || 0, n.last || 0);
  };
  const addTh = (th) => { for (const [id, a] of Object.entries(th || {})) { const m = M.th[id] || (M.th[id] = z()); (a || []).forEach((v, i) => { m[i] = r1(m[i] + (v || 0)); }); } };
  for (const src of [L, ...R]) {
    for (const [k, d] of Object.entries(src.days || {})) addDay(k, d);
    for (const [k, n] of Object.entries(src.nights || {})) addNight(k, n);
    addTh(src.th);
  }
  histMerged = M; histMergedVer = histVer;
  return M;
}
// something arrived from another device as it is there: not a change made here
const syncSeen = (x) => { if (!syncSigs) return; if (x.items) syncSigs.p.set(x.id, plSig(x)); else syncSigs.t.set(x.id, trackSig(x)); };
// devices this one has synced with, newest first
const syncedDevices = () => Object.values(S.remote || {}).sort((a, b) => (b.at || 0) - (a.at || 0));
const MOODS = ['', 'Low', 'Meh', 'Okay', 'Good', 'Great'];
// what you listened to that day, for the journal
function dayListening(key) {
  const day = hist().days[key];
  if (!day) return [];
  return Object.entries(day.s || {}).filter(([id, s]) => isPrivate(byId.get(id)) && s > 30).sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([id, s]) => ({ t: byId.get(id), sec: s, plays: (day.p && day.p[id]) || 0 }));
}

// ---- discreet mode + code names: what the lock screen, notifications and lists may show
const discreetOn = (t) => { const m = S.settings.discreet || 'off'; return m === 'all' || (m === 'sounds' && t && t.kind === 'sound'); };
const shownTitle = (t) => (t ? (discreetOn(t) && (t.alias || '').trim() ? t.alias.trim() : t.title) : '');
function statsFor(fromKey, toKey, side = 'music') {
  const days = hist().days;
  const r = { music: 0, sound: 0, tracks: new Map(), artists: new Map(), albums: new Map(), genres: new Map(), months: new Map(), hours: new Array(24).fill(0), activeDays: 0, firstDay: null };
  const bump = (m, k, v) => m.set(k, (m.get(k) || 0) + v);
  for (const [key, day] of Object.entries(days)) {
    if ((fromKey && key < fromKey) || (toKey && key > toKey)) continue;
    let dayMusic = 0;
    for (const [id, sec] of Object.entries(day.s || {})) {
      const t = byId.get(id);
      if (isPrivate(t) !== (side === 'sub')) { r.sound += sec; continue; }
      r.music += sec; dayMusic += sec;
      bump(r.tracks, id, sec);
      bump(r.months, key.slice(0, 7), sec);
      if (!t) continue;
      for (const n of artistsOf(t)) if (n !== 'Unknown artist') bump(r.artists, n, sec);
      const al = t.albumId && albumsById.get(t.albumId);
      if (al) bump(r.albums, al.id, sec);
      for (const g of genresOf(t)) bump(r.genres, g, sec);
    }
    dayHours(day, side).forEach((v, i) => { r.hours[i] += v; });
    if (dayMusic > 30) r.activeDays++;
    if (!r.firstDay || key < r.firstDay) r.firstDay = key;
  }
  const top = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  r.topTracks = top(r.tracks, 10).filter(([id]) => byId.has(id));
  r.topArtists = top(r.artists, 8);
  r.topAlbums = top(r.albums, 6).filter(([id]) => albumsById.has(id));
  r.topGenres = top(r.genres, 8);
  r.peakHour = r.hours.indexOf(Math.max(...r.hours));
  return r;
}
function statsRange(period) {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth();
  if (period === 'month') return [ymd(new Date(y, m, 1)), ymd(d), d.toLocaleString('en', { month: 'long' })];
  if (period === 'lastmonth') return [ymd(new Date(y, m - 1, 1)), ymd(new Date(y, m, 0)), new Date(y, m - 1, 1).toLocaleString('en', { month: 'long' })];
  if (period === 'year') return [`${y}-01-01`, ymd(d), String(y)];
  if (/^\d{4}$/.test(period)) return [`${period}-01-01`, `${period}-12-31`, period];
  return [null, null, 'All time'];
}
const hrs = (sec) => (sec >= 3600 ? `${(sec / 3600).toFixed(sec >= 36000 ? 0 : 1)} h` : `${Math.round(sec / 60)} min`);

// where dragged songs can be dropped
function dockTargets() {
  return [
    { k: 'queue', label: 'Queue', kind: 'act' }, { k: 'next', label: 'Play next', kind: 'act' }, { k: 'fav', label: 'Favorite', kind: 'act' },
    ...(S.tags || []).map((g) => ({ k: 'tag:' + g.id, label: g.name, color: g.color, kind: 'tag' })),
    { k: 'newtag', label: 'New tag', kind: 'tag', add: true },
    ...S.playlists.filter((p) => !p.smart).map((p) => ({ k: 'pl:' + p.id, label: p.name, kind: 'pl' })),
    { k: 'newpl', label: 'New playlist', kind: 'pl', add: true },
  ];
}

// ---------------------------------------------------------------- state
const DEFAULT_SETTINGS = { backupToPc: true, homeMode: 'music', showSounds: true, discreet: 'off', shrinkKbps: 128, shrinkNew: false, syncOn: true, syncPrivate: false, loopSounds: true, theme: 'dark', accent: '#d71921', coverAccent: false, dotStyle: 'bold', repeat: 'off', shuffle: false, sort: 'added', tap: 'playNow', mirror: false, resume: true, groupBy: '', songFilter: '' };
const S = { tracks: [], playlists: [], albums: [], tags: [], soundBoard: null, musicBoard: null, queue: [], queueIndex: -1, settings: { ...DEFAULT_SETTINGS }, resume: { time: 0 } };
let byId = new Map();
const audioURLs = new Map();
const coverURLs = new Map();
let view = { tab: 'home', lib: 'overview', pl: null, al: null, ge: null, tg: null, ar: null };
let selectMode = false;
let selected = new Set();
let searchQ = '';
let shuffleHistory = [];

let albumsById = new Map();
function reindex() { byId = new Map(S.tracks.map((t) => [t.id, t])); albumsById = new Map(S.albums.map((a) => [a.id, a])); tagsChanged(); }
let saveTimer = null;
function saveState() { clearTimeout(saveTimer); saveTimer = setTimeout(saveStateNow, 300); }
let lastPrevDay = '', bootTracks = 0, staleTab = false, wipeOnPurpose = false;
// Two copies of the app open at once (the home-screen app and a Chrome tab, say): the one that saved last wins.
// So when another copy saves, this one stops saving and reloads as soon as it can, instead of writing old data back.
const TAB = Math.random().toString(36).slice(2);
const tabs = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('m3r4k1-tabs') : null;
if (tabs) tabs.onmessage = (e) => { if (e.data && e.data.saved && e.data.tab !== TAB) { staleTab = true; if (audio.paused && !layers.length) location.reload(); } };
document.addEventListener('visibilitychange', () => { if (staleTab && document.visibilityState === 'visible') location.reload(); });
function saveStateNow() {
  clearTimeout(saveTimer);
  if (DB.locked || staleTab) return Promise.resolve();
  if (!S.tracks.length && bootTracks && !wipeOnPurpose) return Promise.resolve(); // never save an empty library over one that had songs
  syncStamp();
  // once a day, keep the library info as it was aside (a second copy inside the phone, in case something goes wrong)
  const today = ymd(new Date());
  if (lastPrevDay !== today && S.tracks.length) {
    lastPrevDay = today;
    DB.get('kv', 'state').then((old) => { if (old && (old.playlists || []).length + (old.albums || []).length) return DB.put('kv', { day: today, state: old }, 'state-prev'); }).catch(() => {});
  }
  if (tabs) setTimeout(() => tabs.postMessage({ saved: true, tab: TAB }), 0);
  return DB.put('kv', { playlists: S.playlists, albums: S.albums, tags: S.tags, soundBoard: S.soundBoard, musicBoard: S.musicBoard, history: S.history, journal: S.journal || {}, remote: S.remote || {}, syncDel: S.syncDel || {}, queue: S.queue, queueIndex: S.queueIndex, settings: S.settings, resume: { time: audio.currentTime || 0 }, p2p: S.p2p || null }, 'state').catch(() => {});
}
const saveTrack = (t) => (staleTab ? Promise.resolve() : DB.put('tracks', t).catch(() => {}));

function setAudioURL(id, blob) {
  const old = audioURLs.get(id);
  if (old) URL.revokeObjectURL(old);
  if (blob) audioURLs.set(id, URL.createObjectURL(blob)); else audioURLs.delete(id);
}
// Turn any picked/received image into a small JPEG (fixes huge camera photos, HEIC and unreadable picker files)
async function normalizeCover(blob, max = 900) {
  let bmp;
  try { bmp = await createImageBitmap(blob); } catch {
    // some browsers can't decode via createImageBitmap: try an <img>
    bmp = await new Promise((resolve, reject) => {
      const u = URL.createObjectURL(blob);
      const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); resolve(im); };
      im.onerror = () => { URL.revokeObjectURL(u); reject(new Error('decode')); };
      im.src = u;
    });
  }
  const w = bmp.width || bmp.naturalWidth, h = bmp.height || bmp.naturalHeight;
  if (!w || !h) throw new Error('decode');
  const scale = Math.min(1, max / Math.max(w, h));
  const cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
  const canvas = document.createElement('canvas');
  canvas.width = cw; canvas.height = ch;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cw, ch);
  ctx.drawImage(bmp, 0, 0, cw, ch);
  if (bmp.close) bmp.close();
  const out = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88));
  if (!out) throw new Error('encode');
  return out;
}
async function setCover(key, blob) {
  if (blob) {
    let img = blob;
    try { img = await normalizeCover(blob); } catch (err) {
      if (!/^image\/(jpeg|png|webp|gif)$/.test(blob.type || '')) throw Object.assign(new Error('unsupported image'), { kind: 'image' });
    }
    await DB.put('covers', img, key);
    const old = coverURLs.get(key);
    coverURLs.set(key, URL.createObjectURL(img));
    if (old) setTimeout(() => URL.revokeObjectURL(old), 4000);
  } else {
    await DB.del('covers', key);
    const old = coverURLs.get(key);
    coverURLs.delete(key);
    if (old) setTimeout(() => URL.revokeObjectURL(old), 4000);
  }
}
// ---------------------------------------------------------------- cover cropper: pick exactly the square you want
// cropperUI(host, img, { onChange }) → { render(), export(size) → Promise<Blob>, reset() }
// drag to move · wheel / pinch / slider to zoom · zoom out to fit the whole picture (the gap gets a soft blurred fill) · rotate
function cropperUI(host, img, opts = {}) {
  host.innerHTML = `<div class="crop-stage"><div class="crop-bg"></div><img class="crop-img" alt="" draggable="false"/><div class="crop-grid"><i></i><i></i><i></i><i></i></div></div>
    <div class="crop-tools"><button class="crop-btn" data-crop="fit" title="Show the whole picture">Fit</button><input type="range" class="crop-zoom" min="0" max="1000" value="0" aria-label="Zoom"/><button class="crop-btn" data-crop="fill" title="Fill the square">Fill</button><button class="crop-btn" data-crop="rot" title="Rotate">↻</button></div>`;
  const stage = host.querySelector('.crop-stage'), el = host.querySelector('.crop-img'), bg = host.querySelector('.crop-bg'), zoom = host.querySelector('.crop-zoom');
  el.src = img.src; bg.style.backgroundImage = `url("${img.src}")`;
  const W = img.naturalWidth || img.width, H = img.naturalHeight || img.height;
  const st = { rot: 0, s: 1, x: 0, y: 0 }; // s = scale in frame px per image px, x/y = image centre offset from frame centre (frame px)
  let F = 1;
  const dims = () => (st.rot % 180 ? [H, W] : [W, H]);
  const lim = () => { const [rw, rh] = dims(); return { fill: F / Math.min(rw, rh), fit: F / Math.max(rw, rh) }; };
  const range = () => { const l = lim(); return { min: l.fit, max: l.fill * 6 }; };
  const clamp = () => {
    const r = range(); st.s = Math.min(r.max, Math.max(r.min, st.s));
    const [rw, rh] = dims();
    const mx = Math.abs(rw * st.s - F) / 2, my = Math.abs(rh * st.s - F) / 2;
    st.x = Math.min(mx, Math.max(-mx, st.x)); st.y = Math.min(my, Math.max(-my, st.y));
  };
  const toSlider = () => { const r = range(); zoom.value = Math.round((Math.log(st.s / r.min) / Math.log(r.max / r.min)) * 1000) || 0; };
  function render() {
    F = stage.clientWidth || 300;
    clamp();
    el.style.width = `${W * st.s}px`; el.style.height = `${H * st.s}px`;
    el.style.transform = `translate(-50%, -50%) translate(${st.x}px, ${st.y}px) rotate(${st.rot}deg)`;
    const [rw, rh] = dims();
    bg.style.opacity = rw * st.s < F - 0.5 || rh * st.s < F - 0.5 ? 1 : 0;
    bg.style.transform = `rotate(${st.rot}deg)`;
    toSlider();
    if (opts.onChange) opts.onChange();
  }
  function zoomAt(ns, cx, cy) {
    // keep the point under the cursor / fingers where it is
    const k = ns / st.s;
    st.x = cx - (cx - st.x) * k; st.y = cy - (cy - st.y) * k; st.s = ns;
    render();
  }
  function reset() { F = stage.clientWidth || 300; st.s = lim().fill; st.x = 0; st.y = 0; render(); }
  // pointer: one finger / mouse drags, two fingers pinch
  const pts = new Map();
  let last = null;
  stage.addEventListener('pointerdown', (e) => { try { stage.setPointerCapture(e.pointerId); } catch { /* synthetic */ } pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); last = null; stage.classList.add('dragging'); });
  stage.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { st.x += e.clientX - prev.x; st.y += e.clientY - prev.y; render(); return; }
    const [a, b] = [...pts.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), r = stage.getBoundingClientRect();
    const cx = (a.x + b.x) / 2 - r.left - r.width / 2, cy = (a.y + b.y) / 2 - r.top - r.height / 2;
    if (last) { st.x += cx - last.cx; st.y += cy - last.cy; zoomAt(st.s * (d / last.d), cx, cy); }
    last = { d, cx, cy };
  });
  const up = (e) => { pts.delete(e.pointerId); last = null; if (!pts.size) stage.classList.remove('dragging'); };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const r = stage.getBoundingClientRect();
    zoomAt(st.s * Math.exp(-e.deltaY * 0.0015), e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
  }, { passive: false });
  stage.addEventListener('dblclick', () => reset());
  zoom.addEventListener('input', () => { const r = range(); zoomAt(r.min * Math.pow(r.max / r.min, zoom.value / 1000), 0, 0); });
  host.querySelector('.crop-tools').addEventListener('click', (e) => {
    const b = e.target.closest('[data-crop]');
    if (!b) return;
    if (b.dataset.crop === 'fit') { st.s = lim().fit; st.x = 0; st.y = 0; render(); }
    if (b.dataset.crop === 'fill') { st.s = lim().fill; st.x = 0; st.y = 0; render(); }
    if (b.dataset.crop === 'rot') { st.rot = (st.rot + 90) % 360; st.s = lim().fill; st.x = 0; st.y = 0; render(); }
  });
  new ResizeObserver(() => { const old = F; const nf = stage.clientWidth; if (nf && old && nf !== old) { const k = nf / old; st.s *= k; st.x *= k; st.y *= k; } render(); }).observe(stage);
  async function exportBlob(OUT = 1000) {
    const [rw, rh] = dims();
    // as sharp as the picture allows, never bigger than OUT
    const size = Math.round(Math.min(OUT, Math.max(320, F / st.s)));
    const cv = document.createElement('canvas');
    cv.width = cv.height = size;
    const g = cv.getContext('2d');
    const k = size / F;
    g.fillStyle = '#000'; g.fillRect(0, 0, size, size);
    if (rw * st.s < F - 0.5 || rh * st.s < F - 0.5) {
      // the soft fill behind a picture that doesn't cover the square
      g.save(); g.filter = 'blur(28px) brightness(0.55) saturate(1.2)';
      const fs = Math.max(size / rw, size / rh) * 1.15;
      g.translate(size / 2, size / 2); g.rotate((st.rot * Math.PI) / 180);
      g.drawImage(img, (-W * fs) / 2, (-H * fs) / 2, W * fs, H * fs);
      g.restore();
    }
    g.save();
    g.translate(size / 2 + st.x * k, size / 2 + st.y * k);
    g.rotate((st.rot * Math.PI) / 180);
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, (-W * st.s * k) / 2, (-H * st.s * k) / 2, W * st.s * k, H * st.s * k);
    g.restore();
    return new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', 0.9));
  }
  requestAnimationFrame(reset);
  return { render, reset, export: exportBlob, state: st };
}
// load a picture for the cropper
function loadImage(src) {
  return new Promise((resolve, reject) => { const im = new Image(); im.onload = () => resolve(im); im.onerror = () => reject(new Error('decode')); im.src = src; });
}
// picked cover -> you choose the square -> checked, shrunk blob (or a clear message)
async function pickCoverImage() {
  const f = await pickFile('#file-image');
  if (!f) return null;
  let big;
  try { big = await normalizeCover(f[0], 2400); } catch {
    toast("That picture can't be read. Pick a JPG or PNG (HEIC photos: take a screenshot of it first).", 4500);
    return null;
  }
  return cropCoverSheet(big);
}
function cropCoverSheet(blob) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    loadImage(url).then((img) => {
      let out = null;
      const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-x="no" aria-label="Cancel">${ic.x}</button><span class="label">Crop the cover</span><button class="btn primary sm" data-x="ok">${ic.check} Done</button></div>
        <div class="crop-host"></div><p class="hint" style="text-align:center;margin:14px 8px">Drag to move · pinch to zoom · Fit shows the whole picture</p>`,
      { type: 'full', cls: 'crop-layer', onClose: () => { URL.revokeObjectURL(url); resolve(out); } });
      const cr = cropperUI(el.querySelector('.crop-host'), img);
      el.querySelector('[data-x="no"]').onclick = () => closeTop();
      el.querySelector('[data-x="ok"]').onclick = async () => {
        try { out = await cr.export(900); } catch { out = blob; }
        closeTop();
      };
    }).catch(() => { URL.revokeObjectURL(url); resolve(blob); });
  });
}
const glyphCache = new Map();
function coverHTML(url, cls = '', extra = '', glyph = NOTE) {
  if (!glyphCache.has(glyph)) glyphCache.set(glyph, dotGlyph(glyph));
  return `<div class="cover ${cls}">${url ? '' : glyphCache.get(glyph)}${url ? `<img src="${esc(url)}" alt="" draggable="false" loading="lazy" decoding="async">` : ''}${extra}</div>`;
}
const trackCoverURL = (t) => (t ? coverURLs.get(t.id) || (t.albumId && coverURLs.get('al:' + t.albumId)) || null : null);
const trackCover = (t, cls, extra) => coverHTML(trackCoverURL(t), cls, extra, t && t.kind === 'sound' ? RAIN : NOTE);
const isSound = (t) => !!t && t.kind === 'sound';
function albumCoverURL(al) {
  if (coverURLs.has('al:' + al.id)) return coverURLs.get('al:' + al.id);
  for (const id of al.items) if (coverURLs.has(id)) return coverURLs.get(id);
  return null;
}
function playlistCoverURL(pl) {
  if (coverURLs.has('pl:' + pl.id)) return coverURLs.get('pl:' + pl.id);
  for (const id of plTrackIds(pl)) if (coverURLs.has(id)) return coverURLs.get(id);
  return null;
}
document.addEventListener('error', (e) => { if (e.target && e.target.tagName === 'IMG') e.target.remove(); }, true);

// ---------------------------------------------------------------- audio engine
const audio = new Audio();
// ---------------------------------------------------------------- seamless loop: no gap or click when a track repeats, plus loop rules
// A second, hidden player starts the track again a moment before it ends, the two blend for a split second,
// and the main player quietly takes over from there. Rules: forever · N times · for a while, then stop.
const LOOP_LEAD = 0.09; // seconds of overlap at the seam
const looper = {
  B: null, handing: false, finishing: false, count: 0, startedAt: 0, trackId: null, timer: 0, routeB: null,
  rule() { return S.settings.loopRule && typeof S.settings.loopRule === 'object' ? S.settings.loopRule : { kind: 'forever' }; },
  wants() { const t = currentTrack(); return !!t && (S.settings.repeat === 'one' || (t.kind === 'sound' && S.settings.loopSounds !== false)); },
  reset() { this.count = 0; this.startedAt = Date.now(); this.finishing = false; this.handing = false; if (this.B) { this.B.pause(); } },
  ensureB() {
    if (!this.B) { this.B = new Audio(); this.B.preload = 'auto'; if (this.routeB) this.routeB(this.B); }
    if (this.B.src !== audio.src) this.B.src = audio.src;
    return this.B;
  },
  // has the rule been met once this loop finishes?
  doneAfterThis() {
    const r = this.rule();
    if (r.kind === 'times') return this.count + 1 >= r.n;
    if (r.kind === 'time') return Date.now() - this.startedAt >= r.ms;
    return false;
  },
  status() {
    const r = this.rule();
    if (!this.wants()) return '';
    if (r.kind === 'times') return `${Math.min(this.count + 1, r.n)}/${r.n}`;
    if (r.kind === 'time') { const left = Math.max(0, r.ms - (Date.now() - this.startedAt)); const m = Math.ceil(left / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} m` : `${m} min`; }
    return this.count ? `×${this.count + 1}` : '';
  },
  tick() {
    if (audio.paused || !this.wants() || this.handing || this.finishing) return;
    const d = audio.duration;
    if (!d || !isFinite(d) || d < 1.5) return;
    if (d - audio.currentTime > LOOP_LEAD + 0.03) return;
    if (this.doneAfterThis()) { this.finishing = true; return; } // let it end, then stop
    this.handoff();
  },
  handoff() {
    this.handing = true;
    const B = this.ensureB(), base = audio.volume;
    B.volume = 0; B.currentTime = 0; B.playbackRate = audio.playbackRate || 1;
    const p = B.play();
    if (p && p.catch) p.catch(() => {});
    // blend: the tail of A fades as the head of B rises
    const t0 = performance.now(), ms = LOOP_LEAD * 1000;
    const ramp = () => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      B.volume = base * k;
      if (k < 1 && this.handing) requestAnimationFrame(ramp);
    };
    requestAnimationFrame(ramp);
    this.count++;
    histPlay(currentTrack() && currentTrack().id);
    if (typeof onLoopCount === 'function') onLoopCount();
    this.base = base;
  },
  // A reached its end: catch up with B and take over
  takeOver() {
    const B = this.B;
    if (!B) { this.handing = false; return false; }
    const target = Math.min((audio.duration || 0) - 0.5, B.currentTime + 0.04);
    const vol = this.base != null ? this.base : audio.volume;
    audio.volume = vol;
    audio.currentTime = Math.max(0, target);
    const p = audio.play();
    const fadeB = () => {
      const t0 = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / 70);
        B.volume = vol * (1 - k);
        if (k < 1) requestAnimationFrame(step); else { B.pause(); this.handing = false; }
      };
      requestAnimationFrame(step);
    };
    if (p && p.then) p.then(fadeB, () => { B.pause(); this.handing = false; }); else fadeB();
    return true;
  },
  start() { clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 20); },
};
looper.start();

audio.preload = 'auto';
let loadedQid = null;
let seeking = false;
const currentItem = () => S.queue[S.queueIndex] || null;
const currentTrack = () => { const it = currentItem(); return it ? byId.get(it.id) : null; };

function loadIndex(i, { autoplay = true, startAt = 0 } = {}) {
  if (i < 0 || i >= S.queue.length) return;
  looper.reset();
  S.queueIndex = i;
  const t = currentTrack();
  if (!t) return;
  loadedQid = S.queue[i].qid;
  const url = audioURLs.get(t.id);
  if (!url) { toast("This song's audio is missing. Receive it again from your computer."); onTrackChanged(); return; }
  audio.src = url;
  audio.loop = false;
  if (startAt > 0) audio.addEventListener('loadedmetadata', () => { audio.currentTime = Math.min(startAt, Math.max(0, (audio.duration || startAt) - 1)); }, { once: true });
  if (autoplay) {
    audio.play().catch(() => {});
    t.playCount = (t.playCount || 0) + 1;
    saveTrack(t);
  }
  updateMediaSession();
  onTrackChanged();
  saveState();
}
function stopAudio() { audio.pause(); audio.removeAttribute('src'); audio.load(); loadedQid = null; onTrackChanged(); }
function togglePlay() {
  const it = currentItem();
  if (!it) {
    if (S.queue.length) return loadIndex(0);
    const ids = visibleTracks().map((t) => t.id);
    return ids.length ? playList(ids, 0) : toast('No music yet');
  }
  if (loadedQid !== it.qid) return loadIndex(S.queueIndex);
  if (audio.paused) audio.play().catch(() => {}); else audio.pause();
}
// a track reached its end: count the listen, loop again, stop when the loop rule is met, or go on
function onEnded() {
  const t = currentTrack();
  if (looper.wants()) {
    looper.count++;
    histPlay(t && t.id);
    if (looper.finishing || looper.doneAfterThis()) {
      const n = looper.count;
      looper.reset();
      audio.currentTime = 0;
      renderLoopState();
      toast(`Looped ${n === 1 ? 'once' : n + ' times'} · stopped`, 3500);
      if (typeof onLoopRuleDone === 'function') onLoopRuleDone();
      return;
    }
    audio.currentTime = 0; audio.play().catch(() => {});
    return;
  }
  histPlay(t && t.id);
  next(true);
}
function setLoopRule(rule) {
  S.settings.loopRule = rule;
  const t = currentTrack();
  if (t && !(t.kind === 'sound' && S.settings.loopSounds !== false)) S.settings.repeat = 'one';
  looper.reset();
  saveState();
  renderLoopState();
  const what = rule.kind === 'times' ? `${rule.n} times` : rule.kind === 'time' ? (rule.ms >= 3600000 ? `${rule.ms / 3600000} h` : `${rule.ms / 60000} min`) : 'forever';
  toast(`Looping ${what}${rule.kind !== 'forever' ? ', then it stops' : ''}`, 2500);
}
const LOOP_CHOICES = [
  ['Forever', { kind: 'forever' }], ['3 times', { kind: 'times', n: 3 }], ['5 times', { kind: 'times', n: 5 }], ['10 times', { kind: 'times', n: 10 }], ['21 times', { kind: 'times', n: 21 }],
  ['30 minutes', { kind: 'time', ms: 1800000 }], ['1 hour', { kind: 'time', ms: 3600000 }], ['3 hours', { kind: 'time', ms: 10800000 }], ['8 hours (all night)', { kind: 'time', ms: 28800000 }],
];
const loopRuleIs = (r) => JSON.stringify(looper.rule()) === JSON.stringify(r);
const loopLabel = () => (looper.wants() ? `Loop ${looper.rule().kind === 'forever' ? (looper.count ? '×' + (looper.count + 1) : 'forever') : looper.status()}` : 'Loop');
function renderLoopState() { const el = document.querySelector('[data-loop-label]'); if (el) el.textContent = loopLabel(); }
var onLoopCount = () => renderLoopState();
function loopSheet(trackId) {
  actionSheet('<span class="label">Loop, then stop</span>', [
    ...LOOP_CHOICES.map(([label, r]) => ({ label: `${loopRuleIs(r) && looper.wants() ? '● ' : ''}${label}`, icon: ic.repeat1, act: () => { if (trackId) playList([trackId], 0); setLoopRule(r); renderNP(); } })),
    ...(S.settings.repeat === 'one' ? ['-', { label: 'Stop looping', icon: ic.x, act: () => { S.settings.repeat = 'off'; S.settings.loopRule = { kind: 'forever' }; looper.reset(); saveState(); renderNP(); } }] : []),
  ]);
}

function next(auto = false) {
  const n = S.queue.length;
  if (!n) return;
  if (auto && S.settings.repeat === 'one') { audio.currentTime = 0; audio.play().catch(() => {}); return; }
  if (S.settings.shuffle && n > 1) {
    shuffleHistory.push(S.queueIndex);
    let i; do { i = Math.floor(Math.random() * n); } while (i === S.queueIndex);
    return loadIndex(i);
  }
  let i = S.queueIndex + 1;
  if (i >= n) {
    if (S.settings.repeat === 'all') i = 0;
    else { if (auto) { audio.pause(); audio.currentTime = 0; renderPlayState(); } else toast('End of the queue'); return; }
  }
  loadIndex(i);
}
function prev() {
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  if (S.settings.shuffle && shuffleHistory.length) { const i = shuffleHistory.pop(); if (i < S.queue.length) return loadIndex(i); }
  if (S.queueIndex > 0) loadIndex(S.queueIndex - 1);
  else if (S.queue.length && S.settings.repeat === 'all') loadIndex(S.queue.length - 1);
  else audio.currentTime = 0;
}
audio.addEventListener('ended', () => { if (looper.handing && looper.takeOver()) return; if (sleep && sleep.end === 'track') { histPlay(currentTrack() && currentTrack().id); return sleepStop(); } onEnded(); });
audio.addEventListener('play', () => { document.body.classList.remove('is-paused'); renderPlayState(); if (view.tab === 'sounds') renderMain(); });
audio.addEventListener('pause', () => { document.body.classList.add('is-paused'); renderPlayState(); saveState(); if (view.tab === 'sounds') renderMain(); });
audio.addEventListener('loadedmetadata', () => {
  const t = currentTrack();
  if (t && isFinite(audio.duration) && Math.abs((t.duration || 0) - audio.duration) > 1) { t.duration = audio.duration; saveTrack(t); }
  updateProgress();
});
audio.addEventListener('timeupdate', updateProgress);
let histLast = null;
audio.addEventListener('timeupdate', () => {
  const t = currentTrack(), now = audio.currentTime;
  if (t && !audio.paused && histLast && histLast.id === t.id) { const d = now - histLast.at; if (d > 0 && d < 2) histAdd(t.id, d); }
  histLast = t ? { id: t.id, at: now } : null;
  if (npOpen || lyFull) npLyricsTick();
});
setInterval(() => { if (!audio.paused) saveState(); }, 60000);
let lastSave = 0;
function updateProgress() {
  renderLoopState();
  const t = currentTrack();
  const d = audio.duration || (t && t.duration) || 0;
  const c = audio.currentTime || 0;
  const frac = d ? c / d : 0;
  const mini = $('#mini .mini-bar');
  if (mini) mini.style.setProperty('--fill', `${frac * 100}%`);
  if (!seeking) {
    const sb = document.getElementById('np-seekbar');
    if (sb) { sb.value = Math.round(frac * 1000); sb.parentElement.style.setProperty('--fill', `${frac * 100}%`); }
    const cur = document.getElementById('np-cur'); if (cur) cur.textContent = fmt(c);
    const el = document.getElementById('np-elapsed'); if (el) el.textContent = fmt(c);
  }
  const du = document.getElementById('np-dur'); if (du) du.textContent = fmt(d);
  setRing('np-ring', frac);
  if (!audio.paused && Date.now() - lastSave > 10000) {
    lastSave = Date.now();
    saveState();
    if ('mediaSession' in navigator && navigator.mediaSession.setPositionState && d) {
      try { navigator.mediaSession.setPositionState({ duration: d, position: Math.min(c, d), playbackRate: 1 }); } catch { /* ignore */ }
    }
  }
}
function updateMediaSession() {
  if (!('mediaSession' in navigator)) return;
  const t = currentTrack();
  if (!t) { navigator.mediaSession.metadata = null; return; }
  const art = trackCoverURL(t);
  if (discreetOn(t)) { navigator.mediaSession.metadata = new MediaMetadata({ title: (t.alias || '').trim() || 'M3R4K1', artist: '', album: '', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }); return; }
  navigator.mediaSession.metadata = new MediaMetadata({
    title: t.title, artist: t.artist || '', album: t.album || '',
    artwork: art ? [{ src: art, sizes: '512x512' }] : [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }],
  });
}
if ('mediaSession' in navigator) {
  const ms = navigator.mediaSession;
  const h = (a, f) => { try { ms.setActionHandler(a, f); } catch { /* unsupported */ } };
  h('play', () => togglePlay());
  h('pause', () => audio.pause());
  h('previoustrack', () => prev());
  h('nexttrack', () => next());
  h('seekto', (d) => { audio.currentTime = d.seekTime; });
  h('seekbackward', () => { audio.currentTime = Math.max(0, audio.currentTime - 10); });
  h('seekforward', () => { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); });
}

// ---------------------------------------------------------------- queue operations
const mkItem = (id) => ({ qid: uid(), id });
function afterQueueChange(curQid) {
  if (curQid !== undefined) S.queueIndex = curQid ? S.queue.findIndex((q) => q.qid === curQid) : -1;
  if (S.queueIndex >= S.queue.length) S.queueIndex = S.queue.length - 1;
  shuffleHistory = [];
  saveState();
  renderTabs(); renderMini();
  if (view.tab === 'queue') renderMain();
  renderNP();
}
function addToQueue(ids, { playNext = false, silent = false } = {}) {
  if (!ids.length) return;
  const items = ids.map(mkItem);
  const cur = currentItem();
  if (playNext && S.queueIndex >= 0) S.queue.splice(S.queueIndex + 1, 0, ...items); else S.queue.push(...items);
  if (!cur) S.queueIndex = S.queue.indexOf(items[0]);
  afterQueueChange(cur ? cur.qid : S.queue[S.queueIndex].qid);
  if (!silent) {
    const what = ids.length === 1 ? `"${(byId.get(ids[0]) || {}).title || 'Song'}"` : plural(ids.length, 'song');
    toast(playNext ? `${what} plays next` : `${what} added to queue`);
  }
}
function playNow(id) {
  const pos = S.queueIndex >= 0 ? S.queueIndex + 1 : S.queue.length;
  S.queue.splice(pos, 0, mkItem(id));
  shuffleHistory = [];
  loadIndex(pos);
}
function playList(ids, start = 0, shuffled = false) {
  if (!ids.length) return;
  const list = ids.slice();
  if (shuffled) { shuffleArr(list); start = 0; }
  S.queue = list.map(mkItem);
  shuffleHistory = [];
  loadIndex(start);
}
function removeQueueAt(i) {
  const cur = currentItem();
  const wasCurrent = i === S.queueIndex;
  const playing = !audio.paused;
  S.queue.splice(i, 1);
  if (wasCurrent) {
    if (!S.queue.length) { S.queueIndex = -1; stopAudio(); afterQueueChange(); return; }
    loadIndex(Math.min(i, S.queue.length - 1), { autoplay: playing });
    afterQueueChange();
    return;
  }
  afterQueueChange(cur ? cur.qid : null);
}
function moveQueue(from, to) {
  const cur = currentItem();
  const [x] = S.queue.splice(from, 1);
  if (to > from) to--;
  S.queue.splice(to, 0, x);
  afterQueueChange(cur ? cur.qid : null);
}
function duplicateQueueAt(i, times = 1) {
  const cur = currentItem();
  S.queue.splice(i + 1, 0, ...Array.from({ length: times }, () => mkItem(S.queue[i].id)));
  afterQueueChange(cur ? cur.qid : null);
}
function clearUpcoming() { const cur = currentItem(); S.queue = S.queueIndex >= 0 ? S.queue.slice(0, S.queueIndex + 1) : []; afterQueueChange(cur ? cur.qid : null); }
function clearQueue() { S.queue = []; S.queueIndex = -1; stopAudio(); afterQueueChange(); }
function shuffleUpcoming() {
  const cur = currentItem();
  S.queue = S.queue.slice(0, S.queueIndex + 1).concat(shuffleArr(S.queue.slice(S.queueIndex + 1)));
  afterQueueChange(cur ? cur.qid : null);
}

// ---------------------------------------------------------------- library operations
function toggleFav(id) {
  const t = byId.get(id); if (!t) return;
  t.favorite = !t.favorite; saveTrack(t);
  renderMain(); renderMini(); renderNP();
}
async function deleteTrackData(id) {
  setAudioURL(id, null);
  await DB.del('audio', id).catch(() => {});
  if (coverURLs.has(id)) await setCover(id, null).catch(() => {});
  await DB.del('tracks', id).catch(() => {});
}
async function deleteTracks(ids, { confirm = true } = {}) {
  const set = new Set(ids);
  const victims = S.tracks.filter((t) => set.has(t.id));
  if (!victims.length) return;
  if (confirm && !(await confirmSheet(victims.length === 1 ? `Delete "${victims[0].title}"?` : `Delete ${victims.length} songs?`, 'Removes it from this phone, its playlists and the queue. Your computer keeps its copy.', 'Delete'))) return;
  const cur = currentItem();
  const curDeleted = cur && set.has(cur.id);
  S.tracks = S.tracks.filter((t) => !set.has(t.id));
  S.playlists.forEach((pl) => { pl.items = pl.items.filter((id) => !set.has(id)); if (pl.added) pl.added = pl.added.filter((id) => !set.has(id)); });
  S.albums.forEach((al) => { al.items = al.items.filter((id) => !set.has(id)); });
  S.queue = S.queue.filter((q) => !set.has(q.id));
  reindex();
  for (const t of victims) await deleteTrackData(t.id);
  if (curDeleted) { S.queueIndex = -1; stopAudio(); afterQueueChange(); } else afterQueueChange(cur ? cur.qid : null);
  renderMain();
  if (confirm) toast(victims.length === 1 ? 'Song deleted' : `${victims.length} songs deleted`);
}
function addToPlaylist(pid, ids) {
  const pl = S.playlists.find((p) => p.id === pid);
  if (!pl || !ids.length) return;
  if (pl.smart) return toast('Smart playlists fill themselves from their rules');
  plAdd(pl, ids);
  saveState(); renderMain();
  toast(`Added to "${pl.name}"`);
}
async function deletePlaylist(pid) {
  const pl = S.playlists.find((p) => p.id === pid);
  if (!pl || !(await confirmSheet(`Delete "${pl.name}"?`, 'The songs stay in your library.', 'Delete'))) return;
  S.playlists = S.playlists.filter((p) => p.id !== pid);
  if (coverURLs.has('pl:' + pid)) setCover('pl:' + pid, null);
  if (view.pl === pid) closeTop();
  saveState(); renderMain();
}

// ---------------------------------------------------------------- albums
function syncAlbumFields(al) { for (const id of al.items) { const t = byId.get(id); if (t) { t.albumId = al.id; t.album = al.title; saveTrack(t); } } }
function addToAlbum(aid, ids) {
  const al = albumsById.get(aid);
  if (!al) return;
  for (const id of ids) {
    const t = byId.get(id); if (!t) continue;
    if (t.albumId && t.albumId !== aid) { const old = albumsById.get(t.albumId); if (old) old.items = old.items.filter((x) => x !== id); }
    if (!al.items.includes(id)) al.items.push(id);
  }
  syncAlbumFields(al); saveState(); renderMain(); renderMini(); renderNP();
  toast(`Added to "${al.title}"`);
}
function removeFromAlbum(aid, idx) {
  const al = albumsById.get(aid); if (!al) return;
  const [id] = al.items.splice(idx, 1);
  const t = byId.get(id);
  if (t && t.albumId === aid) { delete t.albumId; saveTrack(t); }
  saveState(); renderMain(); renderMini(); renderNP();
}
function deleteAlbumSheet(aid) {
  const al = albumsById.get(aid); if (!al) return;
  actionSheet(`<div class="t-text" style="min-width:0"><div class="t-title">Delete "${esc(al.title)}"?</div><div class="t-artist">${plural(al.items.length, 'song')}</div></div>`, [
    { label: 'Delete album, keep the songs', icon: ic.album, act: () => removeAlbum(aid, false) },
    { label: 'Delete album and its songs', icon: ic.trash, danger: true, act: () => removeAlbum(aid, true) },
  ]);
}
async function removeAlbum(aid, withSongs) {
  const al = albumsById.get(aid); if (!al) return;
  const ids = al.items.slice();
  S.albums = S.albums.filter((a) => a.id !== aid);
  ids.forEach((id) => { const t = byId.get(id); if (t && t.albumId === aid) { delete t.albumId; saveTrack(t); } });
  reindex();
  if (coverURLs.has('al:' + aid)) await setCover('al:' + aid, null);
  if (view.al === aid) view.al = null;
  saveState();
  if (withSongs && ids.length) await deleteTracks(ids, { confirm: false });
  renderAll();
  toast(withSongs ? 'Album and songs deleted' : 'Album deleted · songs kept');
}
const ungroupedTagged = () => S.tracks.filter((t) => !t.albumId && t.album && t.album.trim()).length;
function groupSongsIntoAlbums() {
  const groups = new Map();
  for (const t of S.tracks) { if (t.albumId || !t.album || !t.album.trim()) continue; const k = t.album.trim().toLowerCase(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(t); }
  for (const list of groups.values()) {
    list.sort((a, b) => (a.discNo || 1) - (b.discNo || 1) || (a.trackNo || 9999) - (b.trackNo || 9999) || a.title.localeCompare(b.title));
    const al = { id: uid(), title: list[0].album.trim(), artist: list[0].albumArtist || list[0].artist || '', year: list[0].year || '', genre: list[0].genre || '', description: '', items: list.map((t) => t.id), createdAt: Date.now(), source: 'phone' };
    S.albums.push(al);
  }
  reindex(); S.albums.forEach(syncAlbumFields); saveState(); renderMain();
  toast(groups.size ? `Made ${plural(groups.size, 'album')}` : 'Nothing to group');
}

const SORTS = {
  added: ['Recent', (a, b) => (b.addedAt || 0) - (a.addedAt || 0)],
  title: ['A–Z', (a, b) => a.title.localeCompare(b.title)],
  artist: ['Artist', (a, b) => (a.artist || '~').localeCompare(b.artist || '~') || a.title.localeCompare(b.title)],
  album: ['Album', (a, b) => (a.album || '~').localeCompare(b.album || '~') || a.title.localeCompare(b.title)],
  plays: ['Most played', (a, b) => (b.playCount || 0) - (a.playCount || 0)],
};
function visibleTracks() {
  const q = searchQ.trim().toLowerCase();
  let list = S.tracks;
  if (view.lib === 'favs') list = list.filter((t) => t.favorite);
  else list = list.filter((t) => !isSound(t));
  if (q) list = list.filter((t) => [t.title, t.alias, t.artist, t.album, t.genre, t.description, trackTags(t).map((g) => g.name).join(' ')].some((v) => String(v || '').toLowerCase().includes(q)));
  if (view.lib === 'songs' && S.settings.songFilter) list = filterTracks(list, S.settings.songFilter);
  return list.slice().sort((SORTS[S.settings.sort] || SORTS.added)[1]);
}
const totalDur = (tracks) => tracks.reduce((a, t) => a + (t.duration || 0), 0);

// ---------------------------------------------------------------- layers (sheets / full screens) with back-button support
const layers = [];
let ignorePops = 0;
let reuseHistory = false;
function openLayer(html, { type = 'sheet', onClose, cls = '' } = {}) {
  const el = document.createElement('div');
  el.className = `layer ${type} ${cls}`;
  el.innerHTML = type === 'sheet' ? `<div class="sheet-body"><div class="grabber"></div>${html}</div>` : `<div class="layer-inner">${html}</div>`;
  $('#layers').appendChild(el);
  layers.push({ el, onClose });
  if (reuseHistory) reuseHistory = false; else history.pushState({ layer: layers.length }, '');
  if (type === 'sheet') el.addEventListener('click', (e) => { if (e.target === el) closeTop(); });
  return el;
}
function destroyLayer(entry) { if (entry.el) entry.el.remove(); if (entry.onClose) entry.onClose(); }
function closeTop() {
  const entry = layers.pop();
  if (!entry) return;
  destroyLayer(entry);
  ignorePops++;
  history.back();
}
// close the top layer but hand its history entry to whatever opens next (e.g. action sheet -> edit sheet)
function closeTopForChain() {
  const entry = layers.pop();
  if (!entry) return;
  destroyLayer(entry);
  reuseHistory = true;
  setTimeout(() => { if (reuseHistory) { reuseHistory = false; ignorePops++; history.back(); } }, 0);
}
window.addEventListener('popstate', () => {
  if (ignorePops > 0) { ignorePops--; return; }
  const entry = layers.pop();
  if (entry) destroyLayer(entry);
});
// album / playlist pages take part in the back-button history too
function openDetail(kind, id) {
  view[kind] = id;
  layers.push({ el: null, detail: kind, onClose: () => { if (view[kind] === id) { view[kind] = null; renderMain(); } } });
  history.pushState({ layer: layers.length }, '');
  renderMain(); $('#main').scrollTop = 0;
}
function closeDetail(kind) {
  const top = layers[layers.length - 1];
  if (top && top.detail === kind) closeTop(); else { view[kind] = null; renderMain(); }
}

// ---------------------------------------------------------------- toasts
function toast(msg, ms = 2400) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  const root = $('#toast-root');
  root.appendChild(el);
  const all = root.querySelectorAll('.toast');
  if (all.length > 2) all[0].remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, ms);
}

// ---------------------------------------------------------------- rendering: shell
function renderTabs() {
  const upcoming = Math.max(0, S.queue.length - Math.max(0, S.queueIndex + 1));
  const tab = (id, icon, label, badge) => `<button class="tab ${view.tab === id ? 'on' : ''}" data-tab="${id}">${icon}<span>${label}</span>${badge ? `<span class="badge">${badge > 99 ? '99+' : badge}</span>` : ''}</button>`;
  $('#tabs').innerHTML = tab('home', ic.home, 'Home') + tab('library', ic.library, 'Library') + (S.settings.showSounds === false && view.tab !== 'sounds' ? '' : tab('sounds', ic.rain, 'Sounds')) + tab('queue', ic.queue, 'Queue', upcoming) + tab('more', ic.settings, 'More');
}
function renderMini() {
  const t = currentTrack();
  const mini = $('#mini');
  mini.classList.toggle('hidden', !t);
  if (!t) return;
  mini.innerHTML = `<div class="dotbar small mini-bar"><div class="db-base"></div><div class="db-fill"></div></div>
    ${trackCover(t)}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')}</div></div>
    <button class="icon-btn" data-mini="next" aria-label="Next">${ic.next}</button>
    <button class="mini-play" data-mini="play" aria-label="Play or pause">${audio.paused ? ic.play : ic.pause}</button>`;
  updateProgress();
}
function renderPlayState() {
  const mp = $('#mini [data-mini="play"]'); if (mp) mp.innerHTML = audio.paused ? ic.play : ic.pause;
  const np = document.getElementById('np-play'); if (np) np.innerHTML = audio.paused ? ic.play : ic.pause;
}
const THEMES = [['dark', 'Dark', '#000', '#1b1b1b', '#f2f2f2'], ['oled', 'OLED', '#000', '#0d0d0d', '#f5f5f5'], ['warm', 'Warm', '#161412', '#221f1c', '#f3ede4'], ['light', 'Light', '#e9e9e9', '#fff', '#0e0e0e'], ['cream', 'Cream', '#ece5d8', '#fbf7ef', '#1e1a14'], ['sakura', 'Sakura mist', '#eeeef0', '#fbfafb', '#2f2e33'], ['sakuradusk', 'Sakura dusk', '#1d1c20', '#29282d', '#eeeef0']];
const ACCENTS = [['#d71921', 'Nothing red'], ['#d9bbbd', 'Sakura'], ['#9e1b3c', 'Cherry'], ['#c4577d', 'Dusty rose'], ['#ff7a8a', 'Coral pink'], ['#a58cff', 'Lilac'], ['#7fd4ff', 'Ice blue'], ['#4f7dff', 'Cobalt'], ['#6fe0b0', 'Mint'], ['#c6e05a', 'Lime'], ['#f2a93b', 'Amber'], ['#e8e8e8', 'Graphite white']];
const DOT_STYLES = [['light', 'Light', 500, 100], ['regular', 'Regular', 700, 100], ['bold', 'Bold', 900, 100], ['square', 'Square', 900, 0]];
function hexToHsl(hex) {
  const h = String(hex || '#d71921').replace('#', '');
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let H = 0, S2 = 0;
  if (mx !== mn) { const d = mx - mn; S2 = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; }
  return [Math.round(H), Math.round(S2 * 100), Math.round(l * 100)];
}
function hslToHex(h, s2, l) {
  s2 /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12, a = s2 * Math.min(l, 1 - l);
  const f = (n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))).toString(16).padStart(2, '0');
  return `#${f(0)}${f(8)}${f(4)}`;
}
let coverAccentHex = null;
const coverColourCache = new Map();
async function coverColour(t) {
  const url = trackCoverURL(t);
  if (!url) return null;
  if (coverColourCache.has(url)) return coverColourCache.get(url);
  let out = null;
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const c = document.createElement('canvas'); c.width = c.height = 40;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0, 40, 40);
    const px = g.getImageData(0, 0, 40, 40).data;
    const bins = new Map();
    for (let i = 0; i < px.length; i += 4) {
      const [h, sat, l] = hexToHsl('#' + [px[i], px[i + 1], px[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join(''));
      if (sat < 28 || l < 18 || l > 88) continue;
      const k = Math.round(h / 12), e = bins.get(k) || { n: 0, h: 0, s: 0, l: 0 }, w = sat / 100;
      e.n += w; e.h += h * w; e.s += sat * w; e.l += l * w; bins.set(k, e);
    }
    let best = null;
    for (const e of bins.values()) if (!best || e.n > best.n) best = e;
    if (best && best.n > 18) {
      const dark = !['light', 'cream', 'sakura'].includes(S.settings.theme);
      out = hslToHex(Math.round(best.h / best.n) % 360, Math.min(90, Math.max(55, best.s / best.n)), dark ? Math.min(68, Math.max(52, best.l / best.n)) : Math.min(48, Math.max(36, best.l / best.n)));
    }
  } catch { out = null; }
  coverColourCache.set(url, out);
  return out;
}
async function updateCoverAccent() {
  if (!S.settings.coverAccent) { if (coverAccentHex) { coverAccentHex = null; applyTheme(); } return; }
  const c = await coverColour(currentTrack());
  if (c !== coverAccentHex) { coverAccentHex = c; applyTheme(); }
}
function onTrackChanged() { updateCoverAccent(); renderMini(); renderTabs(); renderMain(); renderNP(); }
function renderAll() { applyTheme(); updateCoverAccent(); renderTabs(); renderMain(); renderMini(); renderNP(); }
function applyTheme() {
  const s = S.settings;
  const theme = THEMES.some(([k]) => k === s.theme) ? s.theme : 'dark';
  document.documentElement.dataset.theme = theme;
  const ds = DOT_STYLES.find(([k]) => k === (s.dotStyle || 'bold')) || DOT_STYLES[2];
  document.documentElement.style.setProperty('--dot-wght', ds[2]);
  document.documentElement.style.setProperty('--dot-rond', ds[3]);
  const accent = (s.coverAccent && coverAccentHex) || s.accent;
  document.documentElement.style.setProperty('--accent', accent);
  const hex = accent.replace('#', '');
  const lum = (0.299 * parseInt(hex.slice(0, 2), 16) + 0.587 * parseInt(hex.slice(2, 4), 16) + 0.114 * parseInt(hex.slice(4, 6), 16)) / 255;
  document.documentElement.style.setProperty('--accent-ink', lum > 0.55 ? '#16110f' : '#ffffff');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = (THEMES.find(([k]) => k === theme) || THEMES[0])[2];
}

// ---------------------------------------------------------------- rendering: views
function head(kicker, title, sub) {
  return `<div class="view-head"><div class="view-kicker"><span class="reddot"></span>${esc(kicker)}</div><h1 class="view-title">${esc(title)}</h1>${sub ? `<div class="view-sub">${sub}</div>` : ''}</div>`;
}
function renderMain() {
  const main = $('#main');
  const scroll = main.scrollTop;
  if (view.tab === 'home') main.innerHTML = homeView();
  else if (view.tab === 'library') main.innerHTML = libraryView();
  else if (view.tab === 'queue') main.innerHTML = queueView();
  else if (view.tab === 'sounds') main.innerHTML = soundsTabView();
  else main.innerHTML = moreView();
  main.scrollTop = scroll;
  const si = $('#search'); if (si) si.value = searchQ;
  if (view.tab === 'more') refreshStorage();
  renderSelectBar();
}

function rowHTML(t, i, { ctx, playing = false, dim = false, handle = false } = {}) {
  const sel = selectMode && ctx !== 'q';
  const on = sel && selected.has(t.id);
  return `<div class="row ${playing ? 'playing' : ''} ${dim ? 'dim' : ''} ${on ? 'selected' : ''}" data-id="${t.id}" data-idx="${i}" data-ctx="${ctx}">
    ${handle && !sel ? `<div class="handle" data-handle="1">${ic.grip}</div>` : ''}
    ${sel ? `<div class="sel-dot ${on ? 'on' : ''}">${ic.check}</div>` : ''}
    ${trackCover(t, 'xs')}
    <div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${tagDots(t)}${esc(t.artist || (isSound(t) ? t.genre || 'Sound' : 'Unknown artist'))}${t.duration ? ` · ${fmt(t.duration)}` : ''}</div></div>
    ${playing && !sel ? EQ : ''}
    ${ctx === 'lib' && !sel ? `<button class="icon-btn ${t.favorite ? 'fav-on' : ''}" data-act="fav" aria-label="Favorite">${t.favorite ? ic.heartFill : ic.heart}</button>` : ''}
    ${sel ? '' : `<button class="icon-btn" data-act="more" aria-label="More">${ic.more}</button>`}</div>`;
}

function emptyLibrary() {
  return `<div class="empty"><div class="e-icon">${dotGlyph(NOTE, '')}</div><h3>No music yet</h3>
    <p>Send your library from M3R4K1 on your computer, or add songs that are already on this phone.</p>
    <div class="btns"><button class="btn primary block" data-act="receive">${ic.receive} Receive from computer</button><button class="btn block" data-act="add-phone">${ic.plus} Add from this phone</button></div></div>`;
}

function libChips() {
  const tabs = [['overview', 'Albums & singles'], ['songs', 'Songs'], ['artists', 'Artists'], ['genres', 'Genres'], ['tags', 'Tags'], ['lists', 'Playlists'], ['favs', 'Favorites']];
  return `<div class="chips">${tabs.map(([k, l]) => `<button class="chip ${view.lib === k ? 'on' : ''}" data-lib="${k}">${l}</button>`).join('')}</div>`;
}
function libraryView() {
  if (view.al) return albumDetail();
  if (view.pl) return playlistDetail();
  if (view.ge) return genreDetail();
  if (view.tg) return tagDetail();
  if (view.ar) return artistDetail();
  const music = S.tracks.filter((t) => !isSound(t));
  const lib = view.lib || 'overview';
  const sub = `${plural(S.albums.length, 'album')} · ${plural(music.length, 'song')}`;
  if (!music.length && lib !== 'lists' && lib !== 'favs' && lib !== 'tags' && lib !== 'artists') return head('Your music', 'Library') + libChips() + emptyLibrary();
  const cur = currentTrack();
  const selectBtn = `<button class="circ-btn" data-act="select" aria-label="Select songs">${ic.check}</button>`;
  if (lib === 'overview') {
    return head('Your music', 'Library', sub) + libChips() + `
      ${sndArranging ? '' : `<div class="toolbar"><button class="btn primary" data-act="album-upload">${ic.album} Album</button><button class="circ-btn" data-act="add-phone" aria-label="Add songs">${ic.plus}</button><button class="btn" data-act="snd-arrange">${ic.grip} Arrange</button><div class="spacer"></div>${selectBtn}</div>
      <div class="search">${ic.search}<input id="search" placeholder="Search" enterkeyhint="search" autocomplete="off" /></div>`}
      <div id="list-host">${overviewBody()}</div>`;
  }
  if (lib === 'genres') return head('Your music', 'Genres', sub) + libChips() + genreGrid(genreIndex());
  if (lib === 'artists') return head('Your music', 'Artists', plural(artistIndex().length, 'artist')) + libChips() + artistGrid();
  if (lib === 'tags') return head('Your music', 'Tags', plural((S.tags || []).length, 'tag')) + libChips() + tagsBody();
  if (lib === 'lists') return head('Your music', 'Playlists', plural(S.playlists.length, 'playlist')) + libChips() + `<div class="pgrid">
    <button class="pcard new" data-act="new-playlist"><div class="plus">${ic.plus}</div><span class="label">New playlist</span></button>
    <button class="pcard new" data-act="new-smart"><div class="plus alt">${ic.spark}</div><span class="label">Smart playlist</span></button>
    ${S.playlists.map((pl) => `<div class="pcard" data-pl="${pl.id}">${coverHTML(playlistCoverURL(pl))}<div class="p-name">${esc(pl.name)}</div><div class="p-sub">${pl.smart ? 'smart · ' : ''}${plural(plTrackIds(pl).length, 'song')}</div></div>`).join('')}
  </div>`;
  const list = visibleTracks();
  const sortOpts = Object.entries(SORTS).map(([k, [l]]) => `<option value="${k}" ${S.settings.sort === k ? 'selected' : ''}>${l}</option>`).join('');
  return head('Your music', lib === 'favs' ? 'Favorites' : 'Songs', plural(list.length, 'song')) + libChips() + `
    <div class="toolbar">
      <button class="round-play" data-act="play-visible" aria-label="Play all">${ic.play}</button>
      <button class="circ-btn" data-act="shuffle-visible" aria-label="Shuffle">${ic.shuffle}</button>
      <button class="circ-btn" data-act="queue-visible" aria-label="Queue all">${ic.queueAdd}</button>
      <div class="spacer"></div>${selectBtn}
    </div>
    ${lib === 'songs' ? `<div class="toolbar sub">${filterSelectHTML(S.settings.songFilter)}${S.settings.songFilter ? `<button class="circ-btn" data-act="clear-filter" aria-label="Clear filter">${ic.x}</button>` : ''}</div>` : ''}
    <div class="toolbar sub"><select class="select" id="sort">${sortOpts}</select><select class="select" id="groupby"><option value="">No groups</option>${Object.entries(GROUP_BY).map(([k, [l]]) => `<option value="${k}" ${S.settings.groupBy === k ? 'selected' : ''}>By ${l.toLowerCase()}</option>`).join('')}</select></div>
    <div class="search">${ic.search}<input id="search" placeholder="Search" enterkeyhint="search" autocomplete="off" /></div>
    <div id="list-host">${groupedSongList(list, cur)}</div>`;
}
function overviewBody() {
  const b = musicBoard();
  const cur = currentTrack();
  if (sndArranging) {
    const rows = b.items.map((x, i) => {
      if (isSec(x)) {
        const s = b.secs[secKey(x)] || { title: 'Section' };
        return `<div class="row sec-row" data-ssec="${esc(x)}" data-idx="${i}"><div class="handle" data-handle="1">${ic.grip}</div><div class="t-text"><div class="sec-title">${esc(s.title)}</div><div class="t-artist">${plural(sectionIds(b, x).length, 'item')}${s.note ? ` · ${esc(s.note)}` : ''}</div></div><button class="icon-btn" data-act="ssec-edit" aria-label="Rename">${ic.edit}</button><button class="icon-btn" data-act="ssec-del" aria-label="Remove section">${ic.trash}</button></div>`;
      }
      const a = albumsById.get(x);
      if (a) return `<div class="row" data-idx="${i}"><div class="handle" data-handle="1">${ic.grip}</div>${coverHTML(albumCoverURL(a), 'xs')}<div class="t-text"><div class="t-title">${esc(a.title)}</div><div class="t-artist">Album · ${esc(a.artist || 'Unknown artist')} · ${a.items.length}</div></div></div>`;
      const t = byId.get(x);
      return t ? rowHTML(t, i, { ctx: 'snd', handle: true }) : '';
    }).join('');
    return `<div class="toolbar"><button class="btn invert" data-act="snd-done">${ic.check} Done</button><button class="btn" data-act="snd-add-section">${ic.plus} Section</button>${(b.undo || []).length ? `<button class="btn ghost" data-act="snd-undo">${ic.undo} Undo</button>` : ''}<div class="spacer"></div><button class="circ-btn" data-act="snd-sort" aria-label="Sort">${ic.sort}</button></div>
      <p class="hint" style="margin:0 8px 10px">Drag ⠿ to move albums and singles. Drag a section's ⠿ to move it with everything in it.</p>
      <div class="list" data-reorder="snd">${rows}</div>`;
  }
  const q = searchQ.trim().toLowerCase();
  const m = (t) => !q || [t.title, t.artist, t.album, t.genre, ...trackTags(t).map((g) => g.name)].some((v) => String(v || '').toLowerCase().includes(q));
  const show = (x) => { const a = albumsById.get(x); return a ? !q || [a.title, a.artist, a.genre].some((v) => String(v || '').toLowerCase().includes(q)) || a.items.some((id) => m(byId.get(id) || {})) : m(byId.get(x) || {}); };
  let html = '', any = false;
  for (const bl of plBlocks(b)) {
    const items = bl.ids.filter(show);
    if (!items.length && (!bl.marker || q)) continue;
    any = any || items.length > 0;
    if (bl.marker) { const s = b.secs[secKey(bl.marker)] || {}; html += `<div class="section-label"><span class="label">${esc(s.title || 'Section')} · ${items.length}</span>${s.note ? `<span class="hint">${esc(s.note)}</span>` : ''}<button class="icon-btn sm-more" data-msec="${esc(bl.marker)}" aria-label="Section options">${ic.more}</button></div>`; }
    html += items.length ? `<div class="pgrid">${items.map((x) => {
      const a = albumsById.get(x);
      if (a) return albumCardHTML(a);
      const t = byId.get(x);
      return `<div class="pcard ${cur && cur.id === t.id ? 'playing' : ''}" data-single="${t.id}">${trackCover(t)}<div class="p-name">${esc(shownTitle(t))}</div><div class="p-sub">${esc(t.artist || 'Single')} <button class="icon-btn sm-more" data-single-more="${t.id}" aria-label="More">${ic.more}</button></div></div>`;
    }).join('')}</div>` : '<p class="hint" style="margin:0 12px 8px">Empty · tap Arrange to move things here</p>';
  }
  if (q && !any) return `<div class="empty"><div class="e-icon dotted">${ic.search}</div><h3>Nothing found</h3><p>Try a different word.</p></div>`;
  return html;
}
// artists
function artistGrid() {
  const ars = artistIndex();
  if (!ars.length) return `<div class="empty"><div class="e-icon dotted">${ic.user}</div><h3>No artists yet</h3><p>Artists come from your songs' Artist field.</p></div>`;
  return `<div class="ggrid">${ars.map((a) => {
    const t = byId.get(a.ids.find((id) => trackCoverURL(byId.get(id))) || a.ids[0]);
    return `<div class="gtile artist-tile" data-ar="${esc(a.key)}"><div class="at-cover">${trackCover(t)}</div><div class="gt-name">${esc(a.name)}</div><div class="label">${plural(a.ids.length, 'song')}</div></div>`;
  }).join('')}</div>`;
}
function artistDetail() {
  const ar = artistIndex().find((x) => x.key === view.ar);
  if (!ar) { view.ar = null; return libraryView(); }
  const cur = currentTrack();
  const albums = artistAlbums(ar);
  const songs = ar.ids.map((id) => byId.get(id)).sort((a, b) => (b.playCount || 0) - (a.playCount || 0) || (a.title || '').localeCompare(b.title || ''));
  const t = songs.find((x) => trackCoverURL(x)) || songs[0];
  return `<div class="back-row"><button class="icon-btn" data-act="ar-back" aria-label="Back">${ic.back}</button><span class="label">Artists</span></div>
    <div class="artist-head"><div class="artist-hero">${trackCover(t)}</div>${head('Artist', ar.name, `${plural(songs.length, 'song')} · ${plural(albums.length, 'album')}`)}</div>
    <div class="toolbar"><button class="round-play" data-act="ar-shuffle" aria-label="Shuffle">${ic.shuffle}</button><button class="circ-btn" data-act="ar-play" aria-label="Play in order">${ic.play}</button><button class="circ-btn" data-act="ar-queue" aria-label="Add to queue">${ic.queueAdd}</button><div class="spacer"></div><button class="circ-btn" data-act="ar-smart" aria-label="Make smart playlist">${ic.spark}</button></div>
    ${albums.length ? `<div class="section-label"><span class="label">Albums</span></div><div class="pgrid">${albums.map(albumCardHTML).join('')}</div>` : ''}
    <div class="section-label"><span class="label">Songs · most played first</span></div><div class="list">${songs.map((x, i) => rowHTML(x, i, { ctx: 'ar', playing: cur && cur.id === x.id })).join('')}</div>`;
}
const albumCardHTML = (a) => `<div class="pcard" data-al="${a.id}">${coverHTML(albumCoverURL(a))}<div class="p-name">${esc(a.title)}</div><div class="p-sub">${esc(a.artist || 'Unknown artist')} · ${a.items.length}</div></div>`;

// genres
function genresOf(t) {
  let g = t.genre;
  if (!g && t.albumId) { const al = albumsById.get(t.albumId); g = al && al.genre; }
  return String(g || '').split(/[,;/]/).map((x) => x.trim()).filter(Boolean);
}
function genreIndex() {
  const m = new Map();
  for (const t of S.tracks) {
    if (isSound(t)) continue;
    for (const g of genresOf(t)) {
      const k = g.toLowerCase();
      if (!m.has(k)) m.set(k, { key: k, names: new Map(), ids: [] });
      const e = m.get(k); e.ids.push(t.id); e.names.set(g, (e.names.get(g) || 0) + 1);
    }
  }
  return [...m.values()].map((e) => ({ key: e.key, name: [...e.names.entries()].sort((a, b) => b[1] - a[1])[0][0], ids: e.ids })).sort((a, b) => b.ids.length - a.ids.length || a.name.localeCompare(b.name));
}
function genreGrid(gs, extra = '') {
  if (!gs.length && !extra) return `<div class="empty"><div class="e-icon dotted">${ic.album}</div><h3>No genres yet</h3><p>Genres come from your songs' tags. Edit a song or album and fill in Genre (Pop, Rock…).</p></div>`;
  return `<div class="ggrid">${extra}${gs.map((g, i) => {
    const t = byId.get(g.ids.find((id) => trackCoverURL(byId.get(id))) || g.ids[0]);
    return `<div class="gtile ${i === 0 && !extra ? 'hot' : ''}" data-ge="${esc(g.key)}"><div class="gt-cover">${trackCover(t)}</div><div class="gt-name">${esc(g.name)}</div><div class="label">${plural(g.ids.length, 'song')}</div></div>`;
  }).join('')}</div>`;
}
function genreDetail() {
  const g = genreIndex().find((x) => x.key === view.ge);
  if (!g) { view.ge = null; return libraryView(); }
  const cur = currentTrack();
  const set = new Set(g.ids);
  const albums = S.albums.filter((a) => a.items.length && a.items.filter((id) => set.has(id)).length >= Math.ceil(a.items.length / 2));
  const inAl = new Set(albums.flatMap((a) => a.items));
  const songs = g.ids.filter((id) => !inAl.has(id)).map((id) => byId.get(id));
  return `<div class="back-row"><button class="icon-btn" data-act="ge-back" aria-label="Back">${ic.back}</button><span class="label">Genres</span></div>
    ${head('Genre', g.name, `${plural(g.ids.length, 'song')} · ${fmtLong(totalDur(g.ids.map((id) => byId.get(id))))}`)}
    <div class="toolbar"><button class="round-play" data-act="ge-shuffle" aria-label="Shuffle">${ic.shuffle}</button><button class="circ-btn" data-act="ge-play" aria-label="Play in order">${ic.play}</button><button class="circ-btn" data-act="ge-queue" aria-label="Add to queue">${ic.queueAdd}</button></div>
    ${albums.length ? `<div class="section-label"><span class="label">Albums</span></div><div class="pgrid">${albums.map(albumCardHTML).join('')}</div>` : ''}
    ${songs.length ? `<div class="section-label"><span class="label">${albums.length ? 'More songs' : 'Songs'}</span></div><div class="list">${songs.map((t, i) => rowHTML(t, i, { ctx: 'ge', playing: cur && cur.id === t.id })).join('')}</div>` : ''}`;
}

// home
function homeView() {
  const music = S.tracks.filter((t) => !isSound(t));
  const h = new Date().getHours();
  const greet = h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  let html = head(greet, 'Home', `${plural(music.length, 'song')} · ${plural(S.albums.length, 'album')}`) + safetyBanner();
  if (!music.length) return html + emptyLibrary();
  const favs = music.filter((t) => t.favorite);
  const everything = `<div class="gtile all" data-act="home-everything"><div class="gt-cover">${dotGlyph(NOTE, 'gt-glyph')}</div><div class="gt-name">Everything</div><div class="label">shuffle all</div></div>`
    + (favs.length ? `<div class="gtile" data-act="home-favs"><div class="gt-cover">${ic.heartFill.replace('<svg', '<svg class="gt-glyph" style="color:var(--accent)"')}</div><div class="gt-name">Favorites</div><div class="label">${plural(favs.length, 'song')}</div></div>` : '');
  const recent = S.albums.filter((a) => a.items.length).slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 4);
  const top = music.filter((t) => t.playCount && !t.goal).sort((a, b) => b.playCount - a.playCount).slice(0, 5);
  const cur = currentTrack();
  html += mixesHTML('home');
  html += `<div class="section-label"><span class="label">Pick a vibe</span></div>${genreGrid(genreIndex().slice(0, 8), everything)}`;
  if ((S.tags || []).length) html += `<div class="section-label"><span class="label">Your tags</span></div><div class="tag-list home-tags">${S.tags.map((g) => `<button class="tag-pick" data-tg="${g.id}" style="--c:${g.color}"><span class="tp-dot"></span>${esc(g.name)}<span class="tp-n">${tagTracks(g.id).length}</span></button>`).join('')}</div>`;
  if (recent.length) html += `<div class="section-label"><span class="label">Recently added</span></div><div class="pgrid">${recent.map(albumCardHTML).join('')}</div>`;
  if (top.length) html += `<div class="section-label"><span class="label">Most played</span></div><div class="list">${top.map((t, i) => rowHTML(t, i, { ctx: 'lib', playing: cur && cur.id === t.id })).join('')}</div>`;
  return html;
}
// ---------------------------------------------------------------- 2.4: goals, last night, made for you, calendar, journal (all on this phone)
const gdots = (n, goal) => `<span class="gdots">${Array.from({ length: Math.min(goal, 12) }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
const clockOf = (ts) => { const d = new Date(ts); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const dayName = (key) => { const [y, m, d] = key.split('-').map(Number); const dt = new Date(y, m - 1, d); const yd = new Date(); yd.setDate(yd.getDate() - 1); return key === ymd(new Date()) ? 'Today' : key === ymd(yd) ? 'Yesterday' : dt.toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' }); };
function goalsCardHTML(inner) {
  const gs = goalTracks();
  if (!gs.length) return '';
  const key = ymd(new Date()), st = streak();
  const done = gs.filter((t) => listensOn(key, t.id) >= t.goal).length;
  return `<div class="${inner ? 'goals-inner' : 'day-card goals-card'}">${inner ? '' : `<div class="dc-head"><span class="label">Today's goals · ${done}/${gs.length}</span><span class="streak"><b class="dot">${st.days}</b><span>day${st.days === 1 ? '' : 's'} in a row</span></span></div>`}
    ${gs.map((t) => { const n = listensOn(key, t.id); return `<div class="goal-row ${n >= t.goal ? 'done' : ''}" data-play-id="${t.id}">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${n >= t.goal ? 'done for today' : `${n} of ${t.goal} today`}</div></div>${gdots(n, t.goal)}</div>`; }).join('')}</div>`;
}
function nightCardHTML(ln) {
  if (!ln) return '';
  return `<div class="day-card night-card" data-act="sound-stats"><div class="dc-head"><span class="label">Last night</span><span class="label">${clockOf(ln.from)} – ${clockOf(ln.to)}</span></div>
    <div class="nc-big"><b class="dot">${hrs(ln.sec)}</b><span>${plural(ln.loops, 'loop')}</span></div>
    <div class="nc-top">${ln.top.map(([id, sec]) => { const t = byId.get(id); return `<span class="jr-chip">${esc(shownTitle(t))} · ${hrs(sec)}</span>`; }).join('')}</div></div>`;
}
function todayRowHTML() {
  const ln = lastNight();
  const fresh = ln && ln.key === ymd(new Date());
  const g = goalsCardHTML();
  if (!g && !fresh) return '<div class="today-row" hidden></div>';
  return `<div class="today-row">${g}${fresh ? nightCardHTML(ln) : ''}</div>`;
}
// Home is music only: no sounds, nothing with a daily goal, no night loops. Those live on the Sounds tab.
const homeSafe = (id) => { const t = byId.get(id); return t && !isSound(t) && !t.goal; };
function mixesFor(which) {
  return smartMixes().filter((m) => (which === 'home' ? m.id !== 'mix-night' : m.id === 'mix-night'))
    .map((m) => { if (which !== 'home') return m; const ids = m.ids.filter(homeSafe); return { ...m, ids, ready: ids.length >= 3 }; });
}
function mixCover(ids) {
  const ts = ids.map((id) => byId.get(id)).filter(Boolean);
  const wc = ts.filter((t) => trackCoverURL(t)).slice(0, 4);
  if (wc.length >= 4) return `<div class="mix-cov">${wc.map((t) => trackCover(t)).join('')}</div>`;
  return `<div class="mix-cov one">${wc[0] ? trackCover(wc[0]) : dotGlyph(NOTE, '')}</div>`;
}
function mixesHTML(which) {
  const mixes = mixesFor(which);
  if (!mixes.some((m) => m.ready)) return '';
  return `<div class="section-label"><span class="label">${which === 'home' ? 'Made for you' : 'From your nights'}</span></div><div class="mix-row">${mixes.filter((m) => m.ready).map((m) => `<button class="mix-card" data-mix="${m.id}">
      ${mixCover(m.ids)}<div class="p-name">${esc(m.name)}</div><div class="p-sub">${plural(m.ids.length, 'track')}</div></button>`).join('')}</div>`;
}
function mixSheet(id) {
  const m = [...mixesFor('home'), ...mixesFor('sounds')].find((x) => x.id === id);
  if (!m) return;
  const ts = m.ids.map((x) => byId.get(x)).filter(Boolean);
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-mx="close" aria-label="Close">${ic.down}</button><span class="label">Made for you</span><span style="width:40px"></span></div>
    <div class="mix-hero">${mixCover(m.ids)}<div><h1 class="view-title">${esc(m.name)}</h1><div class="view-sub">${esc(m.sub)} · ${plural(ts.length, 'track')} · updates as you listen</div></div></div>
    <div class="toolbar"><button class="btn primary" data-mx="play">${ic.play} Play</button><button class="btn" data-mx="shuffle">${ic.shuffle} Shuffle</button><button class="btn" data-mx="save">${ic.plus} Save</button></div>
    <div class="list">${ts.map((t, i) => `<div class="row" data-mx-i="${i}">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || (isSound(t) ? 'Sound' : 'Unknown artist'))}</div></div></div>`).join('')}</div>`, { type: 'full' });
  el.addEventListener('click', (e) => {
    const x = e.target.closest('[data-mx]');
    if (x) {
      const a = x.dataset.mx;
      if (a === 'close') return closeTop();
      if (a === 'play') return playList(m.ids);
      if (a === 'shuffle') return playList(m.ids, 0, true);
      if (a === 'save') { const pl = { id: uid(), name: `${m.name} · ${new Date().toLocaleDateString('en', { day: 'numeric', month: 'short' })}`, description: 'Saved from Made for you', cover: null, items: m.ids.slice(), createdAt: Date.now() }; S.playlists.push(pl); saveState(); return toast(`Saved as "${pl.name}"`); }
    }
    const r = e.target.closest('[data-mx-i]'); if (r) return playList(m.ids, +r.dataset.mxI);
  });
}

// ---- Stats sheet: streak, calendar, nights, journal
let calYM = null, jrTimer = 0;
function calendarHTML() {
  const now = new Date();
  if (!calYM) calYM = [now.getFullYear(), now.getMonth()];
  const [y, m] = calYM;
  const label = new Date(y, m, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' });
  return `<div class="day-card cal-card"><div class="dc-head"><span class="label">${esc(label)}</span><span class="cal-nav"><button class="icon-btn" data-cal="-1" aria-label="Previous month">${ic.back}</button><button class="icon-btn" data-cal="1" aria-label="Next month" ${y === now.getFullYear() && m === now.getMonth() ? 'disabled' : ''}>${ic.fwd}</button></span></div>
    <div class="cal-grid">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="cal-dow">${d}</span>`).join('')}
      ${monthCells(y, m).map((c) => (c ? `<button class="cal-cell ${c.state} ${c.today ? 'today' : ''}" ${c.future ? 'disabled' : `data-day="${c.key}"`}>${c.d}${c.night ? '<i class="cn"></i>' : ''}${c.journal ? '<i class="cj"></i>' : ''}</button>` : '<span></span>')).join('')}</div>
    <div class="cal-key"><span><i class="k full"></i>all goals</span><span><i class="k part"></i>some</span><span><i class="k heard"></i>listened</span><span><i class="k cn"></i>night</span><span><i class="k cj"></i>journal</span></div></div>`;
}
function dailyHTML() {
  const gs = goalTracks(), st = streak();
  const key = ymd(new Date());
  const j = (S.journal || {})[key] || {};
  const ns = recentNights(14), vals = ns.map((n) => (n.r ? n.r.sec : 0)), ln = lastNight();
  const past = Object.entries(S.journal || {}).filter(([k]) => k !== key).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 10);
  return `<div class="day-card"><div class="dc-head"><span class="label">${gs.length ? 'Streak' : 'Daily goals'}</span></div>
      ${gs.length ? `<div class="nc-big"><b class="dot">${st.days}</b><span>day${st.days === 1 ? '' : 's'} in a row${st.today ? ' · today done' : ''} · best ${st.best}</span></div>${goalsCardHTML(true)}`
        : '<p class="hint" style="margin:0">Give a subliminal or a song a daily goal (its ⋯ menu → Daily goal), like 3 listens a day. Then your streak counts here.</p>'}</div>
    ${calendarHTML()}
    <div class="day-card"><div class="dc-head"><span class="label">Last 14 nights</span>${vals.some((v) => v) ? `<span class="label">${hrs(vals.reduce((a, b) => a + b, 0))}</span>` : ''}</div>
      ${vals.some((v) => v) ? pDotBars(vals, ns.map((n, i) => (i % 3 === 1 ? n.key.slice(8) : ''))) + (ln ? `<div class="nc-big small"><b class="dot">${hrs(ln.sec)}</b><span>${ln.key === key ? 'last night' : 'night before ' + dayName(ln.key).toLowerCase()} · ${plural(ln.loops, 'loop')}</span></div>` : '')
        : '<p class="hint" style="margin:0">When something plays between 22:00 and 07:00, the night shows up here.</p>'}</div>
    <div class="section-label"><span class="label">Journal · on your devices only</span></div>
    <div class="day-card"><div class="dc-head"><span class="label">Today · how do you feel?</span></div>
      <div class="moods">${[1, 2, 3, 4, 5].map((n) => `<button class="mood ${j.mood === n ? 'on' : ''}" data-mood="${n}"><b class="dot">${n}</b><span>${MOODS[n]}</span></button>`).join('')}</div>
      <textarea class="jr-note" data-jr="${key}" placeholder="Anything you noticed today: changes, dreams, mood, energy…">${esc(j.note || '')}</textarea></div>
    ${past.map(([k, e]) => `<div class="jr-entry" data-day="${k}"><div class="jr-date"><b>${esc(dayName(k))}</b>${e.mood ? `<span class="jr-mood">${e.mood} · ${MOODS[e.mood]}</span>` : ''}</div>${e.note ? `<p>${esc(e.note.length > 200 ? e.note.slice(0, 200) + '…' : e.note)}</p>` : ''}</div>`).join('')}`;
}
function dayCardEvents(el, redraw) {
  el.addEventListener('click', (e) => {
    const cal = e.target.closest('[data-cal]');
    if (cal) { const now = new Date(); let [y, m] = calYM || [now.getFullYear(), now.getMonth()]; m += +cal.dataset.cal; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } calYM = [y, m]; const c = el.querySelector('.cal-card'); if (c) c.outerHTML = calendarHTML(); return; }
    const dd = e.target.closest('[data-day]'); if (dd) return daySheet(dd.dataset.day, redraw);
    const md = e.target.closest('[data-mood]');
    if (md) { const key = ymd(new Date()), n = +md.dataset.mood; journalSet(key, { mood: ((S.journal || {})[key] || {}).mood === n ? 0 : n }); saveState(); el.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('on', +b.dataset.mood === ((S.journal || {})[key] || {}).mood)); }
  });
  el.addEventListener('input', (e) => {
    if (e.target.dataset && e.target.dataset.jr) { journalSet(e.target.dataset.jr, { note: e.target.value }); clearTimeout(jrTimer); jrTimer = setTimeout(saveState, 400); }
  });
}
function daySheet(key, redraw) {
  const j = (S.journal || {})[key] || {};
  const heard = dayListening(key), night = nightReport(key), g = goalsDay(key);
  const el = openLayer(`<h2 class="sheet-title">${esc(dayName(key))}</h2>
    ${g.goals ? `<p class="hint" style="margin:0 4px 10px">Goals: ${g.met} of ${g.goals} met</p>` : ''}
    ${heard.length ? `<div class="list">${heard.map((h) => `<div class="row" data-play-id="${h.t.id}">${trackCover(h.t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(h.t))}</div><div class="t-artist">${hrs(h.sec)}${h.plays ? ` · ${h.plays}×` : ''}</div></div></div>`).join('')}</div>` : '<p class="hint" style="margin:0 4px">Nothing played that day.</p>'}
    ${night ? `<p style="margin:12px 4px 0;color:var(--text-2)">The night before: ${hrs(night.sec)} · ${plural(night.loops, 'loop')} · ${clockOf(night.from)} – ${clockOf(night.to)}</p>` : ''}
    <div class="moods" style="margin-top:16px">${[1, 2, 3, 4, 5].map((n) => `<button class="mood ${j.mood === n ? 'on' : ''}" data-dmood="${n}"><b class="dot">${n}</b><span>${MOODS[n]}</span></button>`).join('')}</div>
    <textarea class="jr-note" data-dnote placeholder="How was this day?">${esc(j.note || '')}</textarea>
    <div class="foot-btns"><button class="btn primary" data-x="done">Done</button></div>`, { onClose: () => redraw && redraw() });
  el.addEventListener('click', (e) => {
    const md = e.target.closest('[data-dmood]');
    if (md) { const n = +md.dataset.dmood; journalSet(key, { mood: ((S.journal || {})[key] || {}).mood === n ? 0 : n }); saveState(); el.querySelectorAll('[data-dmood]').forEach((b) => b.classList.toggle('on', +b.dataset.dmood === ((S.journal || {})[key] || {}).mood)); }
    const p = e.target.closest('[data-play-id]'); if (p) playNow(p.dataset.playId);
    if (e.target.closest('[data-x="done"]')) closeTop();
  });
  el.querySelector('[data-dnote]').addEventListener('input', (e) => { journalSet(key, { note: e.target.value }); clearTimeout(jrTimer); jrTimer = setTimeout(saveState, 400); });
}
function goalSheet(ids) {
  const t = byId.get(ids[0]), cur = t && t.goal;
  const set = (n) => { for (const id of ids) { const x = byId.get(id); if (!x) continue; if (n) x.goal = n; else delete x.goal; } saveState(); renderMain(); toast(n ? `Daily goal: ${n} listen${n === 1 ? '' : 's'} a day` : 'Daily goal off'); };
  actionSheet('<span class="label">Listens a day</span>', [...[1, 2, 3, 5, 7, 10].map((n) => ({ label: `${cur === n ? '● ' : ''}${n} a day`, icon: ic.target, act: () => set(n) })), ...(cur ? ['-', { label: 'No daily goal', icon: ic.x, act: () => set(0) }] : [])]);
}
// ---- the Sounds tab (its own place, so Home stays music only)
function soundsTabView() {
  const n = S.tracks.filter(isSound).length;
  return head('Ambience', 'Sounds', `${plural(n, 'sound')} · ${S.settings.loopSounds !== false ? 'they loop until you stop them' : 'looping is off'}`)
    + (sndArranging ? '' : `<div class="toolbar"><button class="btn" data-act="sound-stats">${ic.chart} Sounds stats</button></div>`)
    + (sndArranging ? '' : todayRowHTML() + mixesHTML('sounds')) + soundsBody();
}
function onListen() {
  if (view.tab === 'sounds') { const tr = document.querySelector('#main .today-row'); if (tr) tr.outerHTML = todayRowHTML(); }
}

let sndArranging = false; // "Arrange" mode (Sounds page or Library)
function curBoard() { return view.tab === 'library' && (view.lib || 'overview') === 'overview' && !view.al && !view.pl && !view.ar ? musicBoard() : soundBoard(); }
function soundsBody() {
  const list = S.tracks.filter(isSound);
  const cur = currentTrack();
  if (!list.length) return `<div class="toolbar"><button class="btn primary" data-act="sound-add">${ic.plus} Add sounds</button></div><div class="empty"><div class="e-icon">${dotGlyph(RAIN, '')}</div><h3>No sounds yet</h3><p>Add rain, ocean or any ambience files. They stay apart from your music and loop until you stop them. Use the Genre field as a category, like Rain or Nature.</p></div>`;
  const b = soundBoard();
  if (sndArranging) {
    const rows = b.items.map((x, i) => {
      if (isSec(x)) {
        const s = b.secs[secKey(x)] || { title: 'Section' };
        return `<div class="row sec-row" data-ssec="${esc(x)}" data-idx="${i}"><div class="handle" data-handle="1">${ic.grip}</div><div class="t-text"><div class="sec-title">${esc(s.title)}</div><div class="t-artist">${plural(sectionIds(b, x).length, 'sound')}${s.note ? ` · ${esc(s.note)}` : ''}</div></div><button class="icon-btn" data-act="ssec-edit" aria-label="Rename">${ic.edit}</button><button class="icon-btn" data-act="ssec-del" aria-label="Remove section">${ic.trash}</button></div>`;
      }
      const t = byId.get(x);
      return t ? rowHTML(t, i, { ctx: 'snd', handle: true }) : '';
    }).join('');
    return `<div class="toolbar"><button class="btn invert" data-act="snd-done">${ic.check} Done</button><button class="btn" data-act="snd-add-section">${ic.plus} Section</button>${(b.undo || []).length ? `<button class="btn ghost" data-act="snd-undo">${ic.undo} Undo</button>` : ''}<div class="spacer"></div><button class="circ-btn" data-act="snd-sort" aria-label="Sort">${ic.sort}</button></div>
      <p class="hint" style="margin:0 8px 10px">Drag ⠿ to move sounds. Drag a section's ⠿ to move it with all its sounds. Sounds under a section belong to it.</p>
      <div class="list" data-reorder="snd">${rows}</div>`;
  }
  let html = `<div class="toolbar"><button class="btn primary" data-act="sound-add">${ic.plus} Add</button><button class="btn" data-act="snd-arrange">${ic.grip} Arrange</button><div class="spacer"></div><span class="hint">${S.settings.loopSounds !== false ? 'They loop' : ''}</span></div>`;
  for (const bl of plBlocks(b)) {
    const ts = bl.ids.map((id) => byId.get(id)).filter(Boolean);
    if (!bl.marker && !ts.length) continue;
    if (bl.marker) { const s = b.secs[secKey(bl.marker)] || {}; html += `<div class="section-label"><span class="label">${esc(s.title || 'Section')}</span>${s.note ? `<span class="hint">${esc(s.note)}</span>` : ''}</div>`; }
    html += ts.length ? `<div class="pgrid">${ts.map((t) => {
      const on = cur && cur.id === t.id && !audio.paused;
      return `<div class="pcard scard ${cur && cur.id === t.id ? 'playing' : ''}" data-sound="${t.id}">${trackCover(t)}<button class="s-play ${on ? 'on' : ''}" aria-label="${on ? 'Stop' : 'Play'}">${on ? ic.pause : ic.play}</button><div class="p-name">${esc(shownTitle(t))}</div><div class="p-sub">${t.duration ? fmt(t.duration) : 'Sound'} <button class="icon-btn sm-more" data-sound-more="${t.id}" aria-label="More">${ic.more}</button></div></div>`;
    }).join('')}</div>` : '<p class="hint" style="margin:0 12px 8px">Empty · tap Arrange to move sounds here</p>';
  }
  return html;
}
function toggleSound(id) {
  const cur = currentTrack();
  if (cur && cur.id === id) { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); return; }
  playNow(id);
}
function setKind(ids, kind) {
  for (const id of ids) { const t = byId.get(id); if (!t) continue; if (kind === 'sound') t.kind = 'sound'; else delete t.kind; saveTrack(t); }
  const cur = currentTrack(); if (cur) audio.loop = false;
  renderAll();
  toast(`${ids.length === 1 ? 'Moved' : `${ids.length} moved`} to ${kind === 'sound' ? 'Sounds' : 'Music'}`);
}

// select mode (phone)
function renderSelectBar() {
  let bar = document.getElementById('selbar');
  if (!selectMode) { if (bar) bar.remove(); $('#mini').style.visibility = ''; return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'selbar'; $('#app').appendChild(bar); }
  $('#mini').style.visibility = 'hidden';
  const n = selected.size;
  bar.innerHTML = `<span class="sb-count"><b class="dot">${n}</b> selected</span>
    <button class="circ-btn" data-sb="play" ${n ? '' : 'disabled'} aria-label="Play">${ic.play}</button>
    <button class="circ-btn" data-sb="queue" ${n ? '' : 'disabled'} aria-label="Queue">${ic.queueAdd}</button>
    <button class="circ-btn" data-sb="more" ${n ? '' : 'disabled'} aria-label="More">${ic.more}</button>
    <button class="circ-btn light" data-sb="done" aria-label="Done">${ic.x}</button>`;
  bar.onclick = (e) => {
    const b = e.target.closest('[data-sb]'); if (!b) return;
    const ids = selectedList();
    if (b.dataset.sb === 'done') return exitSelect();
    if (!ids.length) return;
    if (b.dataset.sb === 'play') { exitSelect(); return playList(ids); }
    if (b.dataset.sb === 'queue') { exitSelect(); return addToQueue(ids); }
    if (b.dataset.sb === 'more') {
      const allFav = ids.every((id) => (byId.get(id) || {}).favorite), allSound = ids.every((id) => isSound(byId.get(id)));
      actionSheet(`<span class="label">${plural(ids.length, 'song')} selected</span>`, [
        { label: 'Play next', icon: ic.playNext, act: () => { exitSelect(); addToQueue(ids, { playNext: true }); } },
        { label: 'Add to album…', icon: ic.album, act: () => { exitSelect(); albumPicker(ids); } },
        { label: 'Add to playlist…', icon: ic.playlist, act: () => { exitSelect(); playlistPicker(ids); } },
        { label: 'Tags…', icon: ic.tag, act: () => { exitSelect(); tagSheet(ids); } },
        { label: 'Send to…', icon: ic.send, act: () => { exitSelect(); friendsSheet({ trackIds: ids }); } },
        { label: allFav ? 'Remove from favorites' : 'Add to favorites', icon: ic.heart, act: () => { ids.forEach((id) => { const t = byId.get(id); if (t) { t.favorite = !allFav; saveTrack(t); } }); exitSelect(); } },
        { label: allSound ? 'Move to Music' : 'Move to Sounds', icon: allSound ? ic.library : ic.rain, act: () => { exitSelect(); setKind(ids, allSound ? 'music' : 'sound'); } },
        '-', { label: `Delete ${plural(ids.length, 'song')}`, icon: ic.trash, danger: true, act: () => { exitSelect(); deleteTracks(ids); } },
      ]);
    }
  };
}
function selectedList() { return $$('#main .row[data-id]').map((r) => r.dataset.id).filter((id, i, a) => selected.has(id) && a.indexOf(id) === i); }
function enterSelect() { selectMode = true; selected.clear(); renderMain(); }
function exitSelect() { selectMode = false; selected.clear(); renderMain(); }

function songList(list, cur) {
  const favEmpty = view.lib === 'favs' && !searchQ;
  if (!list.length) return `<div class="empty"><div class="e-icon dotted">${favEmpty ? ic.heart : ic.search}</div><h3>${favEmpty ? 'No favorites yet' : 'Nothing found'}</h3><p>${favEmpty ? 'Tap the heart on a song to keep it here.' : 'Try a different word.'}</p></div>`;
  return `<div class="list">${list.map((t, i) => rowHTML(t, i, { ctx: 'lib', playing: cur && cur.id === t.id })).join('')}</div>`;
}

function playlistDetail() {
  const pl = S.playlists.find((p) => p.id === view.pl);
  if (!pl) { view.pl = null; return libraryView(); }
  const tracks = plTrackIds(pl).map((id) => byId.get(id));
  const cur = currentTrack();
  const nSec = pl.smart ? 0 : pl.items.filter(isSec).length;
  const rules = pl.smart ? `<div class="rule-chips">${(pl.smart.rules || []).map((r) => `<span class="rule-chip">${esc(ruleText(r))}</span>`).join(`<span class="rule-join">${pl.smart.match === 'any' ? 'or' : 'and'}</span>`) || '<span class="rule-chip">every song</span>'}</div>` : '';
  return `<div class="back-row"><button class="icon-btn" data-act="pl-back" aria-label="Back">${ic.back}</button><span class="label">Playlists</span></div>
    <div class="hero">${coverHTML(playlistCoverURL(pl))}<div style="min-width:0;flex:1"><div class="view-kicker"><span class="reddot"></span>${pl.smart ? 'Smart playlist' : 'Playlist'}</div><h1 class="view-title">${esc(pl.name)}</h1><div class="view-sub">${plural(tracks.length, 'song')}${nSec ? ` · ${plural(nSec, 'section')}` : ''} · ${fmtLong(totalDur(tracks))}</div></div></div>
    ${pl.description ? `<p class="view-desc" style="padding:0 8px">${esc(pl.description)}</p>` : ''}${rules}
    <div class="toolbar">
      <button class="round-play" data-act="pl-play" aria-label="Play">${ic.play}</button>
      <button class="circ-btn" data-act="pl-shuffle" aria-label="Shuffle">${ic.shuffle}</button>
      <button class="circ-btn" data-act="pl-queue" aria-label="Add to queue">${ic.queueAdd}</button>
      <div class="spacer"></div>
      <button class="circ-btn" data-act="pl-send" aria-label="Send">${ic.send}</button>
      <button class="circ-btn" data-act="pl-edit" aria-label="Edit">${ic.edit}</button>
      <button class="circ-btn" data-act="pl-delete" aria-label="Delete">${ic.trash}</button>
    </div>
    <div class="toolbar sub">${pl.smart
      ? `<button class="btn sm" data-act="pl-smart-edit">${ic.spark} Rules</button>${pl.smart.sort === 'random' ? `<button class="btn sm" data-act="pl-reshuffle">${ic.shuffle} New mix</button>` : ''}<button class="btn sm" data-act="pl-freeze">${ic.check} Freeze</button>`
      : `<button class="btn sm" data-act="pl-organize">${ic.sort} Organize</button><button class="btn sm" data-act="pl-add-section">${ic.section} Section</button>${(pl.undo || []).length ? `<button class="btn sm ghost" data-act="pl-undo">${ic.undo} Undo</button>` : ''}`}</div>
    ${tracks.length || nSec ? `<div class="list" data-reorder="pl">${playlistRows(pl, cur)}</div>${pl.smart ? '' : '<p class="hint" style="margin:10px 8px">Drag ⠿ to rearrange · drag a section header to move the whole section · hold a song to drop it on a tag or another playlist</p>'}`
    : `<div class="empty"><div class="e-icon dotted">${pl.smart ? ic.spark : ic.playlist}</div><h3>${pl.smart ? 'Nothing matches yet' : 'Empty playlist'}</h3><p>${pl.smart ? 'Change the rules, or tag some songs.' : 'Hold a song in your library and drag it onto this playlist, or tap ⋯ → Add to playlist.'}</p></div>`}`;
}

function albumDetail() {
  const al = albumsById.get(view.al);
  if (!al) { view.al = null; return libraryView(); }
  const tracks = al.items.map((id) => byId.get(id)).filter(Boolean);
  const cur = currentTrack();
  const meta = [al.artist, al.year, al.genre].filter(Boolean).map(esc).join(' · ');
  return `<div class="back-row"><button class="icon-btn" data-act="al-back" aria-label="Back">${ic.back}</button><span class="label">Albums</span></div>
    <div class="hero">${coverHTML(albumCoverURL(al))}<div style="min-width:0;flex:1"><div class="view-kicker"><span class="reddot"></span>Album</div><h1 class="view-title">${esc(al.title)}</h1>${meta ? `<div class="view-sub" style="color:var(--text)">${meta}</div>` : ''}<div class="view-sub" style="margin-top:4px">${plural(tracks.length, 'song')} · ${fmtLong(totalDur(tracks))}</div></div></div>
    ${al.description ? `<p class="view-desc" style="padding:0 8px">${esc(al.description)}</p>` : ''}
    <div class="toolbar">
      <button class="round-play" data-act="al-play" aria-label="Play">${ic.play}</button>
      <button class="circ-btn" data-act="al-shuffle" aria-label="Shuffle">${ic.shuffle}</button>
      <button class="circ-btn" data-act="al-queue" aria-label="Add to queue">${ic.queueAdd}</button>
      <div class="spacer"></div>
      <button class="circ-btn" data-act="al-send" aria-label="Send">${ic.send}</button>
      <button class="circ-btn" data-act="al-edit" aria-label="Edit">${ic.edit}</button>
      <button class="circ-btn" data-act="al-delete" aria-label="Delete">${ic.trash}</button>
    </div>
    ${tracks.length ? `<div class="list" data-reorder="al">${al.items.map((id, i) => { const t = byId.get(id); return t ? rowHTML(t, i, { ctx: 'al', playing: cur && cur.id === t.id, handle: true }) : ''; }).join('')}</div>`
    : `<div class="empty"><div class="e-icon dotted">${ic.album}</div><h3>Empty album</h3><p>In Songs, tap ⋯ on a song → Add to album.</p></div>`}`;
}

function queueView() {
  const upcoming = S.queue.length - Math.max(0, S.queueIndex + 1);
  let html = head('Playback', 'Queue', S.queue.length ? `${plural(S.queue.length, 'item')} · ${upcoming} up next` : 'Empty');
  if (!S.queue.length) {
    return html + `<div class="empty"><div class="e-icon dotted">${ic.queue}</div><h3>Queue is empty</h3><p>Tap ⋯ on any song → Add to queue. The same song can go in as many times as you like.</p><div class="btns"><button class="btn block" data-tab-go="library">${ic.library} Go to library</button></div></div>`;
  }
  html += `<div class="toolbar"><button class="btn" data-act="q-shuffle" ${upcoming > 1 ? '' : 'disabled'}>${ic.shuffle} Shuffle</button><button class="btn" data-act="q-clear-up" ${upcoming ? '' : 'disabled'}>Clear next</button><button class="btn ghost danger" data-act="q-clear">${ic.trash}</button></div>`;
  const rows = (from, to) => S.queue.slice(from, to).map((q, k) => {
    const i = from + k, t = byId.get(q.id);
    return t ? rowHTML(t, i, { ctx: 'q', playing: i === S.queueIndex, dim: i < S.queueIndex, handle: i !== S.queueIndex }) : '';
  }).join('');
  const qi = S.queueIndex;
  if (qi >= 0) {
    html += `<div class="section-label"><span class="label">Now playing</span></div><div class="list">${rows(qi, qi + 1)}</div>`;
    html += `<div class="section-label"><span class="label">Up next</span></div>${qi + 1 < S.queue.length ? `<div class="list" data-reorder="q">${rows(qi + 1, S.queue.length)}</div>` : '<p class="hint" style="padding:0 12px">Nothing else queued.</p>'}`;
    if (qi > 0) html += `<div class="section-label"><span class="label">Played</span></div><div class="list" data-reorder="q">${rows(0, qi)}</div>`;
  } else html += `<div class="list" data-reorder="q">${rows(0, S.queue.length)}</div>`;
  return html;
}

let installEvent = null;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function moreView() {
  const s = S.settings;
  const tog = (k) => `<button class="toggle ${s[k] ? 'on' : ''}" data-toggle="${k}" aria-label="${k}"></button>`;
  let install = '';
  if (!isStandalone()) {
    if (installEvent) install = `<button class="big-tile" data-act="install"><div class="bt-icon">${ic.install}</div><div><b>Install M3R4K1</b><span class="label">Home-screen app · works offline</span></div></button>`;
    else if (isIOS) install = `<div class="big-tile"><div class="bt-icon">${ic.install}</div><div><b>Add to Home Screen</b><span class="hint">Tap the Share button in Safari, then “Add to Home Screen”.</span></div></div>`;
  }
  return head('Make it yours', 'More') + `
    <button class="big-tile red" data-act="friends"><div class="bt-icon">${ic.send}</div><div><b>Friends &amp; devices</b><span class="label">${!p2pEnabled() ? 'Off · send privately as a file' : p2pReady ? `Your code ${esc(P2P.codeText())} · ${(() => { const n = P2P.contacts().filter((c) => c.online).length; return n ? `${n} online` : plural(P2P.contacts().length, 'contact'); })()}` : 'Send and get music with a code'}</span></div></button>
    <button class="big-tile" data-act="receive"><div class="bt-icon">${ic.receive}</div><div><b>Receive from computer</b><span class="label">Same Wi-Fi · or library file</span></div></button>
    <button class="big-tile" data-act="add-phone"><div class="bt-icon">${ic.plus}</div><div><b>Add from this phone</b><span class="label">Songs or a whole folder · MP3 · WAV · FLAC · M4A · OGG</span></div></button>
    <button class="big-tile" data-act="stats"><div class="bt-icon">${ic.chart}</div><div><b>Your stats</b><span class="label">${(() => { const [f, t2] = statsRange('month'); const r = statsFor(f, t2); return r.music > 60 ? `${hrs(r.music)} this month` : 'Top songs, artists, hours'; })()}</span></div></button>
    ${install}
    <div class="set-group"><h4>Appearance</h4>
      <div class="set-row" style="flex-direction:column;align-items:stretch"><div class="sl"><b>Theme</b></div>
        <div class="theme-row">${THEMES.map(([k, l, bg, tile, tx]) => `<button class="theme-card ${s.theme === k ? 'on' : ''}" data-theme-set="${k}"><div class="tc-prev" style="background:${bg}"><i style="background:${tile}"></i><i style="background:${tx};opacity:.85"></i><i style="background:var(--accent)"></i></div><span>${l}</span></button>`).join('')}</div></div>
      <div class="set-row" style="flex-direction:column;align-items:stretch"><div class="sl"><b>Accent colour</b></div>
        <div class="accent-grid">${ACCENTS.map(([c, l]) => `<button class="accent-dot ${!s.coverAccent && s.accent.toLowerCase() === c ? 'on' : ''}" data-accent="${c}" title="${l}" aria-label="${l}" style="--c:${c}"></button>`).join('')}</div>
        <div class="sl" style="margin-top:14px"><b>Any colour</b><span>Slide to pick your own shade</span></div>
        <div class="any-colour"><input type="range" id="hue-range" min="0" max="360" step="1" value="${hexToHsl(s.accent)[0]}" aria-label="Hue" /><div class="ac-prev" style="background:${esc(s.accent)}"></div>
          <input type="range" id="light-range" min="25" max="85" step="1" value="${Math.min(85, Math.max(25, hexToHsl(s.accent)[2]))}" aria-label="Brightness" style="background:linear-gradient(90deg, ${hslToHex(hexToHsl(s.accent)[0], 80, 25)}, ${hslToHex(hexToHsl(s.accent)[0], 80, 55)}, ${hslToHex(hexToHsl(s.accent)[0], 80, 85)})" /></div></div>
      <div class="set-row"><div class="sl"><b>Colour from the cover</b><span>The accent follows the cover of the song that's playing</span></div>${tog('coverAccent')}</div>
      <div class="set-row" style="flex-direction:column;align-items:stretch"><div class="sl"><b>Dot font</b><span>How bold the dot-matrix letters are</span></div>
        <div class="dot-styles">${DOT_STYLES.map(([k, l, w, r]) => `<button class="dot-style ${(s.dotStyle || 'bold') === k ? 'on' : ''}" data-dotstyle="${k}"><b style="font-weight:${w};font-variation-settings:'ROND' ${r}">Aa</b><span>${l}</span></button>`).join('')}</div></div>
    </div>
    <div class="set-group"><h4>Playback</h4>
      <div class="set-row"><div class="sl"><b>Tapping a song</b><span>${s.tap === 'playNow' ? 'Plays it now and keeps your queue' : 'Plays the list from that song'}</span></div>
        <div class="seg"><button data-tap="playNow" class="${s.tap === 'playNow' ? 'on' : ''}">Now</button><button data-tap="playAll" class="${s.tap === 'playAll' ? 'on' : ''}">List</button></div></div>
      <div class="set-row"><div class="sl"><b>Loop sounds</b><span>Rain and other sounds repeat until you stop them</span></div>${tog('loopSounds')}</div>
      <div class="set-row"><div class="sl"><b>Resume where you left off</b></div>${tog('resume')}</div>
      <div class="set-row"><div class="sl"><b>Sleep timer</b><span data-sleep-label>${esc(sleepLabel())}</span></div><button class="btn ${sleep ? 'primary' : ''}" data-act="sleep">${ic.moon}</button></div>
      <div class="set-row"><div class="sl"><b>Sound under your music</b><span data-amb-label>${esc(amb.id && byId.get(amb.id) ? shownTitle(byId.get(amb.id)) : 'Rain or any sound, quietly underneath')}</span></div><button class="btn" data-act="amb">${ic.rain}</button></div>
    </div>
    <div class="set-group"><h4>Privacy</h4>
      <div class="set-row" style="flex-direction:column;align-items:stretch"><div class="sl"><b>Discreet mode</b><span>Shows a song's code name instead of its real title, and keeps the title, artist and cover off your lock screen and notifications. Give a song a code name in Edit details.</span></div>
        <div class="seg" style="margin-top:10px"><button data-discreet="off" class="${(s.discreet || 'off') === 'off' ? 'on' : ''}">Off</button><button data-discreet="sounds" class="${s.discreet === 'sounds' ? 'on' : ''}">Sounds</button><button data-discreet="all" class="${s.discreet === 'all' ? 'on' : ''}">Everything</button></div></div>
      <div class="set-row"><div class="sl"><b>Sounds tab</b><span>Turn off to hide Sounds (ambience, subliminals, loops) from the tab bar. Home never shows them either way. ${s.showSounds === false ? 'You can still open them below.' : ''}</span></div>${tog('showSounds')}</div>
      ${s.showSounds === false ? `<div class="set-row"><div class="sl"><b>Open Sounds</b></div><button class="btn" data-tab-go="sounds">${ic.rain}</button></div>` : ''}
<div class="set-row"><div class="sl"><b>Sync with my devices</b><span>Your own devices (added in Friends &amp; devices) swap plays, favourites, playlists and music stats whenever both are on. Phones also sync when they get music over Wi‑Fi. Nothing goes to a server, and friends never get any of it.</span></div>${tog('syncOn')}</div>
      <div class="set-row"><div class="sl"><b>Also sync Sounds stats and the journal</b><span>Sounds and subliminal listening, nights, daily goals, code names and your journal. Off unless you turn it on.</span></div>${tog('syncPrivate')}</div>
      <div class="set-row"><div class="sl"><b>Last synced</b><span>${syncedDevices().length ? syncedDevices().map((d) => `${esc(d.name)} · ${ago(d.at)}`).join(' &nbsp;·&nbsp; ') : 'Not yet. Open M3R4K1 on your other device with Friends &amp; devices on.'}</span></div><button class="btn" data-act="sync-now">${ic.refresh} Sync now</button></div>
      <div class="set-row"><div class="sl"><b>Your journal and listening data</b><span>Stats, nights, streaks and your journal stay on this phone. They're never sent to a server or to friends, only to your own devices if sync is on.</span></div></div>
    </div>
    <div class="set-group"><h4>Storage</h4>
      <div class="set-row" style="flex-direction:column;align-items:stretch"><div class="sl"><b id="storage-title">${plural(S.tracks.length, 'song')} on this phone</b><span id="storage-sub">Checking space…</span></div>
        <div class="dotbar accent storage-bar" id="storage-bar"><div class="db-base"></div><div class="db-fill"></div></div></div>
      <div class="set-row"><div class="sl"><b>See what's using space</b><span>Biggest songs, what's only on this phone, remove some</span></div><button class="btn" data-act="storage">${ic.library}</button></div>
      <div class="set-row"><div class="sl"><b>Back up this phone</b><span>One library file with every song, cover and playlist. Import it on your computer or another phone.</span></div><button class="btn" data-act="backup">${ic.install}</button></div>
      <div class="set-row"><div class="sl"><b>Delete everything</b><span>Remove all songs, playlists and settings from this phone.</span></div><button class="btn danger" data-act="wipe">${ic.trash}</button></div>
    </div>
    <p class="hint" style="text-align:center;padding:6px 0 0">M3R4K1 · meraki blues · ${APP_VERSION}</p>`;
}
async function refreshStorage() {
  if (!navigator.storage || !navigator.storage.estimate) { const s = $('#storage-sub'); if (s) s.textContent = ''; return; }
  try {
    const est = await navigator.storage.estimate();
    const persisted = navigator.storage.persisted ? await navigator.storage.persisted() : false;
    const sub = $('#storage-sub'), bar = $('#storage-bar');
    if (!sub) return;
    sub.textContent = `${fmtBytes(est.usage || 0)} used of ${fmtBytes(est.quota || 0)} available${persisted ? ' · protected from clean-up' : ''}`;
    if (bar) bar.style.setProperty('--fill', `${est.quota ? Math.max(2, (est.usage / est.quota) * 100) : 0}%`);
  } catch { /* ignore */ }
}

// ---------------------------------------------------------------- keeping your data safe
// Android Chrome deletes a website's saved data when the phone runs low on space, unless the site's storage is
// "persistent". So: ask for that, warn while it isn't granted, and never fill the phone so far that Chrome starts cleaning.
let storageSafe = null; // true / false once known
async function protectStorage(ask = true) {
  if (!navigator.storage || !navigator.storage.persisted) { storageSafe = null; return null; }
  try {
    storageSafe = await navigator.storage.persisted();
    if (!storageSafe && ask && navigator.storage.persist) storageSafe = await navigator.storage.persist();
  } catch { /* keep what we know */ }
  return storageSafe;
}
const RESERVE = 300 * 1048576; // always leave this much room
async function roomFor(bytes) {
  try {
    const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
    if (!est || !est.quota) return true;
    const reserve = Math.max(RESERVE, est.quota * 0.05);
    return est.quota - (est.usage || 0) - (bytes || 0) > reserve;
  } catch { return true; }
}
const fullErr = () => Object.assign(new Error('Your phone is almost full. M3R4K1 stopped here so Chrome doesn\'t start deleting saved data. Free some space (Storage page: shrink or remove songs) and try again.'), { kind: 'full' });
function safetyBanner() {
  if (storageSafe !== false) return '';
  const phoneOnly = S.tracks.filter((t) => t.source !== 'computer').length;
  return `<div class="safety-card"><b>Protect your music</b><span>Chrome can delete M3R4K1's saved songs when your phone runs low on space. To stop that, add M3R4K1 to your home screen (Chrome menu → Add to Home screen / Install app), then tap Protect.${phoneOnly ? ` ${plural(phoneOnly, 'song')} ${phoneOnly === 1 ? 'is' : 'are'} only on this phone: get music from your computer over Wi‑Fi once and ${phoneOnly === 1 ? 'it gets' : 'they get'} a copy there.` : ''}</span><button class="btn small" data-act="protect">Protect</button></div>`;
}
// copy songs that exist only on this phone to the computer, so a wiped phone never means lost songs
async function backupToComputer(src, lib) {
  if (!src.backup || S.settings.backupToPc === false) return 0;
  const have = new Set((lib.tracks || []).map((t) => t.id));
  const todo = S.tracks.filter((t) => t.source !== 'computer' && !have.has(t.id));
  let n = 0;
  for (const t of todo) {
    if (rx && rx.cancel) break;
    const blob = await DB.get('audio', t.id);
    if (!blob) continue;
    rxProgress(n, todo.length, `Copying to your computer · ${shownTitle(t)}`);
    try {
      const cover = await DB.get('covers', t.id).catch(() => null);
      const ok = await src.backup(t, blob, cover);
      if (ok) { t.source = 'computer'; t.backedUp = Date.now(); saveTrack(t); n++; }
    } catch (e) { console.warn('backup', e); break; }
  }
  return n;
}

// ---------------------------------------------------------------- sheets
function confirmSheet(title, msg, okLabel = 'OK') {
  return new Promise((resolve) => {
    let result = false;
    const el = openLayer(`<h2 class="sheet-title">${esc(title)}</h2><p style="color:var(--text-2);line-height:1.5;margin:0 4px 18px">${esc(msg)}</p>
      <div class="foot-btns"><button class="btn" data-x="no">Cancel</button><button class="btn primary" data-x="yes">${esc(okLabel)}</button></div>`, { onClose: () => resolve(result) });
    el.querySelector('[data-x="no"]').onclick = () => closeTop();
    el.querySelector('[data-x="yes"]').onclick = () => { result = true; closeTop(); };
  });
}

function actionSheet(headerHTML, items) {
  const el = openLayer(`${headerHTML ? `<div class="act-head">${headerHTML}</div>` : ''}<div class="act-list">${items.map((it, k) => it === '-' ? '<div class="act-sep"></div>' : it.header ? `<div class="act-sub label">${esc(it.header)}</div>`
    : `<button class="act ${it.danger ? 'danger' : ''}" data-k="${k}">${it.icon || ''}<span>${esc(it.label)}</span></button>`).join('')}</div>`);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (!b) return;
    closeTopForChain();
    items[+b.dataset.k].act();
  });
}
function trackHeader(t) {
  return `${trackCover(t, 'xs')}<div class="t-text" style="min-width:0"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')}</div></div>`;
}
function trackMenu(t, ctx, idx) {
  const items = [
    { label: 'Play now', icon: ic.play, act: () => playNow(t.id) },
    ...(isSound(t) ? [{ label: amb.id === t.id ? 'Stop playing under music' : 'Play under your music', icon: ic.rain, act: () => (amb.id === t.id ? amb.stop() : amb.play(t.id)) }] : []),
    { label: 'Play next', icon: ic.playNext, act: () => addToQueue([t.id], { playNext: true }) },
    { label: 'Add to queue', icon: ic.queueAdd, act: () => addToQueue([t.id]) },
    { label: 'Add to queue several times…', icon: ic.copy, act: () => queueTimesSheet(t.id) },
    { label: 'Add to playlist…', icon: ic.playlist, act: () => playlistPicker([t.id]) },
    { label: 'Send to…', icon: ic.send, act: () => friendsSheet({ trackIds: [t.id] }) },
    { label: 'Loop this…', icon: ic.repeat1, act: () => setTimeout(() => loopSheet(t.id), 60) },
    { label: t.goal ? `Daily goal: ${t.goal} a day…` : 'Daily goal…', icon: ic.target, act: () => setTimeout(() => goalSheet([t.id]), 60) },
    { label: t.albumId ? 'Move to another album…' : 'Add to album…', icon: ic.album, act: () => albumPicker([t.id]) },
    { label: trackTags(t).length ? `Tags (${trackTags(t).map((g) => g.name).join(', ')})…` : 'Tags…', icon: ic.tag, act: () => tagSheet([t.id]) },
    ...artistsOf(t).filter((n) => n !== 'Unknown artist').slice(0, 3).map((n) => ({ label: `Go to artist “${n}”`, icon: ic.user, act: () => { if (npOpen) closeTop(); setTimeout(() => { view.tab = 'library'; view.pl = null; view.ge = null; view.al = null; renderTabs(); openDetail('ar', n.toLowerCase()); }, npOpen ? 60 : 0); } })),
    ...(t.albumId && albumsById.get(t.albumId) && ctx !== 'al' ? [{ label: 'Go to album', icon: ic.album, act: () => { const aid = t.albumId; if (npOpen) closeTop(); setTimeout(() => { view.tab = 'library'; view.pl = null; view.ge = null; renderTabs(); openDetail('al', aid); }, npOpen ? 60 : 0); } }] : []),
    '-',
    { label: 'Edit details', icon: ic.edit, act: () => editTrackSheet(t.id) },
    { label: isSound(t) ? 'Move to Music' : 'Move to Sounds', icon: isSound(t) ? ic.library : ic.rain, act: () => setKind([t.id], isSound(t) ? 'music' : 'sound') },
    { label: t.favorite ? 'Remove from favorites' : 'Add to favorites', icon: t.favorite ? ic.heartFill : ic.heart, act: () => toggleFav(t.id) },
  ];
  if (ctx === 'q') {
    items.push('-', { label: 'Duplicate in queue', icon: ic.copy, act: () => duplicateQueueAt(idx) });
    if (idx > 0) items.push({ label: 'Move up', icon: ic.up, act: () => moveQueue(idx, idx - 1) });
    if (idx < S.queue.length - 1) items.push({ label: 'Move down', icon: ic.down, act: () => moveQueue(idx, idx + 2) });
    items.push({ label: 'Remove from queue', icon: ic.x, act: () => removeQueueAt(idx) });
  }
  if (ctx === 'pl') {
    const pl = S.playlists.find((p) => p.id === view.pl);
    if (pl && !pl.smart) {
      const mv = (to) => { plSnapshot(pl); const [x] = pl.items.splice(idx, 1); pl.items.splice(to, 0, x); saveState(); renderMain(); };
      items.push('-');
      if (idx > 0) items.push({ label: 'Move up', icon: ic.up, act: () => mv(idx - 1) });
      if (idx < pl.items.length - 1) items.push({ label: 'Move down', icon: ic.down, act: () => mv(idx + 1) });
      items.push({ label: 'Move to section…', icon: ic.section, act: () => moveToSectionSheet(pl, idx) });
      items.push({ label: 'Start a section here…', icon: ic.plus, act: () => sectionSheet(pl, null, { at: idx }) });
      items.push({ label: 'Remove from playlist', icon: ic.minus, act: () => { plSnapshot(pl); plRemoveAt(pl, idx); saveState(); renderMain(); } });
    } else if (pl) items.push('-', { label: 'Edit the rules…', icon: ic.spark, act: () => smartSheet(pl.id) });
  }
  if (ctx === 'tg') {
    const g = tagsById().get(view.tg);
    if (g) items.push('-', { label: `Remove tag “${g.name}”`, icon: ic.minus, act: () => { setTagOn([t.id], g.id, false); saveTrack(t); saveState(); renderMain(); } });
  }
  if (ctx === 'al') {
    const al = albumsById.get(view.al);
    const mv = (to) => { const [x] = al.items.splice(idx, 1); al.items.splice(to, 0, x); saveState(); renderMain(); };
    items.push('-');
    if (al && idx > 0) items.push({ label: 'Move up', icon: ic.up, act: () => mv(idx - 1) });
    if (al && idx < al.items.length - 1) items.push({ label: 'Move down', icon: ic.down, act: () => mv(idx + 1) });
    items.push({ label: 'Remove from album', icon: ic.minus, act: () => removeFromAlbum(view.al, idx) });
  }
  items.push('-', { label: 'Delete from phone', icon: ic.trash, danger: true, act: () => deleteTracks([t.id]) });
  actionSheet(trackHeader(t), items);
}

function pickFile(input) {
  return new Promise((resolve) => {
    const el = $(input);
    el.value = '';
    let done = false;
    const finish = (v) => { if (done) return; done = true; resolve(v); };
    el.onchange = () => finish(el.files && el.files.length ? Array.from(el.files) : null);
    el.oncancel = () => finish(null);
    el.click();
  });
}

function editTrackSheet(id, { focus } = {}) {
  const t = byId.get(id);
  if (!t) return;
  const draft = { coverBlob: undefined }; // undefined = unchanged, null = removed
  const coverPreview = () => (draft.coverBlob === undefined ? coverURLs.get(t.id) : draft.coverBlob ? draft.url : null);
  const el = openLayer(`<h2 class="sheet-title">Edit song</h2>
    <div class="cover-edit"><div id="ec-slot"></div><div class="col"><button class="btn" data-x="cover">${ic.image} Change cover</button><button class="btn ghost danger" data-x="nocover">Remove cover</button></div></div>
    <div class="field"><label>Title</label><input data-f="title" value="${esc(t.title)}" /></div>
    <div class="field"><label>Code name · shown in Discreet mode</label><input data-f="alias" value="${esc(t.alias || '')}" placeholder="e.g. Focus 3, Rain tape" /></div>
    <div class="field"><label>Artist</label><input data-f="artist" value="${esc(t.artist)}" /></div>
    <div class="field"><label>Album</label><input data-f="album" value="${esc(t.album)}" /></div>
    <div class="field-row"><div class="field"><label>Year</label><input data-f="year" inputmode="numeric" value="${esc(t.year)}" /></div><div class="field"><label>Genre</label><input data-f="genre" value="${esc(t.genre)}" /></div></div>
    <div class="field"><label>Type</label><div class="seg" style="align-self:flex-start"><button type="button" data-kind="music" class="${isSound(t) ? '' : 'on'}">Music</button><button type="button" data-kind="sound" class="${isSound(t) ? 'on' : ''}">Sound (loops)</button></div></div>
    <div class="field"><label>Description</label><textarea data-f="description" placeholder="Notes, memories, where you found it…">${esc(t.description)}</textarea></div>
    <div class="field"><label>Lyrics</label><textarea data-f="lyrics" class="lyrics-edit" placeholder="Paste lyrics. Lines like [00:12.30] make them follow the song.">${esc(t.lyrics || '')}</textarea><button type="button" class="link-btn" data-x="lrc" style="margin:6px 0 0">Load an .lrc file</button></div>
    <label class="check"><input type="checkbox" data-f="favorite" ${t.favorite ? 'checked' : ''}/> Favorite</label>
    <p class="hint" style="margin:0 4px 12px">${esc(t.format || '')} · ${fmt(t.duration)} · played ${plural(t.playCount || 0, 'time')}${t.source === 'computer' ? ' · from your computer (receiving again updates these details)' : ''}</p>
    <div class="foot-btns"><button class="btn" data-x="cancel">Cancel</button><button class="btn primary" data-x="save">Save</button></div>
    <button class="btn ghost danger block" data-x="delete" style="margin-top:8px">${ic.trash} Delete from phone</button>`,
  { onClose: () => { if (draft.url) URL.revokeObjectURL(draft.url); } });
  const draw = () => { el.querySelector('#ec-slot').innerHTML = coverHTML(coverPreview()); };
  draw();
  el.querySelector('[data-x="cover"]').onclick = async () => {
    const img = await pickCoverImage();
    if (!img) return;
    if (draft.url) URL.revokeObjectURL(draft.url);
    draft.coverBlob = img; draft.url = URL.createObjectURL(img); draw();
  };
  el.querySelector('[data-x="nocover"]').onclick = () => { draft.coverBlob = null; draw(); };
  $$('[data-kind]', el).forEach((b) => (b.onclick = () => { $$('[data-kind]', el).forEach((x) => x.classList.toggle('on', x === b)); }));
  el.querySelector('[data-x="cancel"]').onclick = () => closeTop();
  el.querySelector('[data-x="lrc"]').onclick = async () => { const f = await pickFile('#file-lrc'); if (f && f[0] && f[0].size < 400000) el.querySelector('[data-f="lyrics"]').value = await f[0].text(); };
  if (focus === 'lyrics') setTimeout(() => { const ta = el.querySelector('[data-f="lyrics"]'); ta.scrollIntoView({ block: 'center' }); }, 120);
  el.querySelector('[data-x="delete"]').onclick = () => { closeTopForChain(); deleteTracks([t.id]); };
  el.querySelector('[data-x="save"]').onclick = async () => {
    const v = (f) => el.querySelector(`[data-f="${f}"]`).value.trim();
    t.title = v('title') || 'Untitled';
    { const a = v('alias'); if (a) t.alias = a; else delete t.alias; }
    for (const f of ['artist', 'album', 'year', 'genre']) t[f] = v(f);
    t.description = el.querySelector('[data-f="description"]').value.replace(/\s+$/, '');
    const lyv = el.querySelector('[data-f="lyrics"]').value.replace(/\s+$/, ''); if (lyv) t.lyrics = lyv; else delete t.lyrics;
    t.favorite = el.querySelector('[data-f="favorite"]').checked;
    if (el.querySelector('[data-kind="sound"]').classList.contains('on')) t.kind = 'sound'; else delete t.kind;
    if (draft.coverBlob !== undefined) {
      try { await setCover(t.id, draft.coverBlob); t.coverKey = draft.coverBlob ? `phone-${Date.now()}` : null; }
      catch { toast("Couldn't save the cover: the phone may be out of space", 4000); }
    }
    saveTrack(t);
    closeTop();
    updateMediaSession();
    renderAll();
    toast('Saved');
  };
}

function playlistSheet(pid, { addIds = [] } = {}) {
  const pl = pid ? S.playlists.find((p) => p.id === pid) : null;
  const id = pl ? pl.id : uid();
  const draft = { coverBlob: undefined };
  const preview = () => (draft.coverBlob === undefined ? coverURLs.get('pl:' + id) || null : draft.coverBlob ? draft.url : null);
  const el = openLayer(`<h2 class="sheet-title">${pl ? 'Edit playlist' : 'New playlist'}</h2>
    <div class="cover-edit"><div id="pc-slot"></div><div class="col"><button class="btn" data-x="cover">${ic.image} Choose cover</button><button class="btn ghost danger" data-x="nocover">Remove cover</button></div></div>
    <div class="field"><label>Name</label><input data-f="name" value="${esc(pl ? pl.name : '')}" placeholder="My playlist" /></div>
    <div class="field"><label>Description</label><textarea data-f="description" placeholder="What's this playlist for?">${esc(pl ? pl.description : '')}</textarea></div>
    ${addIds.length ? `<p class="hint" style="margin:0 4px 12px">${plural(addIds.length, 'song')} will be added.</p>` : ''}
    <div class="foot-btns"><button class="btn" data-x="cancel">Cancel</button><button class="btn primary" data-x="save">${pl ? 'Save' : 'Create'}</button></div>`,
  { onClose: () => { if (draft.url) URL.revokeObjectURL(draft.url); } });
  const draw = () => { el.querySelector('#pc-slot').innerHTML = coverHTML(preview()); };
  draw();
  el.querySelector('[data-x="cover"]').onclick = async () => {
    const img = await pickCoverImage(); if (!img) return;
    if (draft.url) URL.revokeObjectURL(draft.url);
    draft.coverBlob = img; draft.url = URL.createObjectURL(img); draw();
  };
  el.querySelector('[data-x="nocover"]').onclick = () => { draft.coverBlob = null; draw(); };
  el.querySelector('[data-x="cancel"]').onclick = () => closeTop();
  el.querySelector('[data-x="save"]').onclick = async () => {
    const name = el.querySelector('[data-f="name"]').value.trim() || 'Untitled playlist';
    const description = el.querySelector('[data-f="description"]').value.trim();
    let target = pl;
    if (target) Object.assign(target, { name, description });
    else { target = { id, name, description, items: addIds.slice(), added: addIds.slice(), createdAt: Date.now() }; S.playlists.push(target); }
    if (draft.coverBlob !== undefined) { await setCover('pl:' + id, draft.coverBlob); target.coverKey = draft.coverBlob ? `phone-${Date.now()}` : null; }
    saveState();
    closeTop();
    view.tab = 'library'; view.lib = 'lists';
    renderTabs(); renderMain();
    toast(pl ? 'Saved' : `Created "${name}"`);
  };
}
function playlistPicker(ids) {
  actionSheet('<span class="label">Add to playlist</span>', [
    { label: 'New playlist…', icon: ic.plus, act: () => playlistSheet(null, { addIds: ids }) },
    ...S.playlists.filter((pl) => !pl.smart).map((pl) => ({ label: pl.name, icon: ic.playlist, act: () => addToPlaylist(pl.id, ids) })),
  ]);
}
// "Unify covers": every song in the album drops its own cover and shows the album's. Only when you ask for it.
const ownCovers = (al) => (al.items || []).filter((id) => coverURLs.has(id)).length;
async function unifyCovers(al) {
  if (!coverURLs.has('al:' + al.id)) { // no album cover yet: keep the one the album already shows
    const first = al.items.find((id) => coverURLs.has(id));
    const b = first && (await DB.get('covers', first));
    if (!b) return 0;
    await DB.put('covers', b, 'al:' + al.id);
    coverURLs.set('al:' + al.id, URL.createObjectURL(b));
    al.coverKey = `phone-${Date.now()}`;
  }
  let n = 0;
  for (const id of al.items) { const t = byId.get(id); if (!t || !coverURLs.has(id)) continue; await setCover(id, null); t.coverKey = null; n++; }
  return n;
}
function albumSheet(aid, { draft = null, addIds = [] } = {}) {
  const existing = aid ? albumsById.get(aid) : null;
  const base = existing || draft || { id: uid(), title: '', artist: '', year: '', genre: '', description: '', items: addIds.slice() };
  const id = base.id;
  const c = { blob: draft && draft.coverBlob ? draft.coverBlob : undefined };
  if (c.blob) c.url = URL.createObjectURL(c.blob);
  let saved = false;
  const preview = () => (c.blob === undefined ? coverURLs.get('al:' + id) || null : c.blob ? c.url : null);
  const el = openLayer(`<h2 class="sheet-title">${existing ? 'Edit album' : 'New album'}</h2>
    <div class="cover-edit"><div id="ac-slot"></div><div class="col"><button class="btn" data-x="cover">${ic.image} Choose cover</button><button class="btn ghost danger" data-x="nocover">Remove cover</button></div></div>
    <div class="field"><label>Album title</label><input data-f="title" value="${esc(base.title)}" placeholder="Album name" /></div>
    <div class="field-row"><div class="field"><label>Artist</label><input data-f="artist" value="${esc(base.artist)}" /></div><div class="field"><label>Year</label><input data-f="year" inputmode="numeric" value="${esc(base.year)}" /></div></div>
    <div class="field"><label>Genre</label><input data-f="genre" value="${esc(base.genre)}" /></div>
    <div class="field"><label>Description</label><textarea data-f="description" placeholder="Liner notes, the story behind it…">${esc(base.description)}</textarea></div>
    ${!existing && base.items.length ? `<p class="hint" style="margin:0 4px 12px">${plural(base.items.length, 'song')}${draft ? ', in track order' : ''}</p>` : ''}
    ${ownCovers(base) ? `<label class="unify-check"><input type="checkbox" data-f="unify" /><span><b>Unify covers</b> · every song uses this album cover<br><span class="hint">${plural(ownCovers(base), 'song')} ${ownCovers(base) === 1 ? 'has its' : 'have their'} own now, and ${ownCovers(base) === 1 ? 'it gets' : 'those get'} deleted</span></span></label>` : ''}
    <div class="foot-btns"><button class="btn" data-x="cancel">${draft ? 'Skip' : 'Cancel'}</button><button class="btn primary" data-x="save">${existing ? 'Save' : 'Create album'}</button></div>`,
  { onClose: () => { if (c.url) URL.revokeObjectURL(c.url); if (draft && !saved) toast(`${plural(draft.items.length, 'song')} added without an album`); } });
  const draw = () => { el.querySelector('#ac-slot').innerHTML = coverHTML(preview()); };
  draw();
  el.querySelector('[data-x="cover"]').onclick = async () => { const img = await pickCoverImage(); if (!img) return; if (c.url) URL.revokeObjectURL(c.url); c.blob = img; c.url = URL.createObjectURL(img); draw(); };
  el.querySelector('[data-x="nocover"]').onclick = () => { c.blob = null; draw(); };
  el.querySelector('[data-x="cancel"]').onclick = () => closeTop();
  el.querySelector('[data-x="save"]').onclick = async () => {
    const v = (f) => el.querySelector(`[data-f="${f}"]`).value.trim();
    const fields = { title: v('title') || 'Untitled album', artist: v('artist'), year: v('year'), genre: v('genre'), description: el.querySelector('[data-f="description"]').value.replace(/\s+$/, '') };
    let al = existing;
    if (al) Object.assign(al, fields);
    else {
      al = { id, ...fields, items: [], createdAt: Date.now(), source: 'phone' };
      S.albums.push(al); reindex();
      for (const tid of base.items) {
        const t = byId.get(tid); if (!t) continue;
        if (t.albumId && t.albumId !== id) { const old = albumsById.get(t.albumId); if (old) old.items = old.items.filter((x) => x !== tid); }
        al.items.push(tid);
      }
    }
    if (c.blob !== undefined) { await setCover('al:' + id, c.blob); al.coverKey = c.blob ? `phone-${Date.now()}` : null; }
    const uni = el.querySelector('[data-f="unify"]');
    const unified = uni && uni.checked ? await unifyCovers(al) : 0;
    syncAlbumFields(al);
    saved = true;
    saveState();
    closeTop();
    view.tab = 'library'; view.pl = null; view.ge = null;
    renderTabs();
    if (view.al !== al.id) openDetail('al', al.id); else renderAll();
    toast(unified ? `Saved · ${plural(unified, 'song')} now use the album cover` : existing ? 'Saved' : `Album "${al.title}" created`);
  };
}
function albumPicker(ids) {
  actionSheet('<span class="label">Add to album</span>', [
    { label: 'New album…', icon: ic.plus, act: () => albumSheet(null, { addIds: ids }) },
    ...S.albums.slice().sort((a, b) => a.title.localeCompare(b.title)).map((a) => ({ label: `${a.title}${a.artist ? ' · ' + a.artist : ''}`, icon: ic.album, act: () => addToAlbum(a.id, ids) })),
  ]);
}

function queueTimesSheet(id) {
  const t = byId.get(id);
  const el = openLayer(`<h2 class="sheet-title">Queue several times</h2>
    <div class="field"><label>How many times should “${esc(shownTitle(t))}” be added?</label><input data-f="n" type="number" inputmode="numeric" min="1" max="100" value="2" class="code-input" /></div>
    <div class="foot-btns"><button class="btn" data-x="cancel">Cancel</button><button class="btn primary" data-x="ok">Add to queue</button></div>`);
  el.querySelector('[data-x="cancel"]').onclick = () => closeTop();
  el.querySelector('[data-x="ok"]').onclick = () => {
    const n = clamp(parseInt(el.querySelector('[data-f="n"]').value, 10) || 1, 1, 100);
    closeTop();
    addToQueue(Array(n).fill(id), { silent: true });
    toast(`"${shownTitle(t)}" ×${n} added to queue`);
  };
}

// ---------------------------------------------------------------- organizing (phone): sections, smart playlists, tags
function secRowHTML(pl, marker, i) {
  const s = plSecs(pl)[secKey(marker)] || { title: 'Section' };
  const ids = sectionIds(pl, marker);
  return `<div class="row sec-row ${s.collapsed ? 'collapsed' : ''}" data-sec="${esc(marker)}" data-idx="${i}">
    ${selectMode ? '' : `<div class="handle" data-handle="1">${ic.grip}</div>`}
    <button class="sec-toggle" data-act="sec-toggle" aria-label="Collapse">${ic.chev}</button>
    <div class="t-text"><div class="sec-title">${esc(s.title)}</div><div class="t-artist">${plural(ids.length, 'song')} · ${fmtLong(totalDur(ids.map((id) => byId.get(id))))}${s.note ? ` · ${esc(s.note)}` : ''}</div></div>
    <button class="icon-btn" data-act="sec-play" aria-label="Play section">${ic.play}</button>
    <button class="icon-btn" data-act="sec-more" aria-label="Section options">${ic.more}</button></div>`;
}
function playlistRows(pl, cur) {
  if (pl.smart) return plTrackIds(pl).map((id, i) => rowHTML(byId.get(id), i, { ctx: 'pl', playing: cur && cur.id === id })).join('');
  let out = '', hidden = false;
  pl.items.forEach((x, i) => {
    if (isSec(x)) { hidden = !!(plSecs(pl)[secKey(x)] || {}).collapsed; out += secRowHTML(pl, x, i); return; }
    const t = byId.get(x);
    if (t && !hidden) out += rowHTML(t, i, { ctx: 'pl', playing: cur && cur.id === t.id, handle: true });
  });
  return out;
}
function sectionSheet(pl, marker, { at } = {}) {
  const isNew = !marker;
  const s = isNew ? { title: '', note: '' } : plSecs(pl)[secKey(marker)];
  const el = openLayer(`<h2 class="sheet-title">${isNew ? 'Add section' : 'Edit section'}</h2>
    <div class="field"><label>Section name</label><input data-f="title" value="${esc(s.title)}" placeholder="Warm-up, Side A, Late night…" /></div>
    <div class="field"><label>Note (optional)</label><input data-f="note" value="${esc(s.note || '')}" placeholder="A line about this part" /></div>
    ${isNew ? '<p class="hint" style="margin:0 4px 14px">It goes at the end. Drag its handle, or drag songs under it, to arrange.</p>' : ''}
    <div class="foot-btns"><button class="btn" data-x="cancel">Cancel</button><button class="btn primary" data-x="save">${isNew ? 'Add' : 'Save'}</button></div>`);
  el.querySelector('[data-x="cancel"]').onclick = () => closeTop();
  el.querySelector('[data-x="save"]').onclick = () => {
    const title = el.querySelector('[data-f="title"]').value.trim() || 'Section';
    const note = el.querySelector('[data-f="note"]').value.trim();
    if (isNew) { plSnapshot(pl); plAddSection(pl, title, note, at === undefined ? pl.items.length : at); } else Object.assign(s, { title, note });
    saveState(); closeTop(); renderMain();
  };
}
function organizeSheet(pl) {
  const done = (msg) => { saveState(); renderMain(); if (msg) toast(msg); };
  const dupes = plDupes(pl);
  actionSheet(`<span class="label">Organize “${esc(pl.name)}”</span>`, [
    { header: pl.items.some(isSec) ? 'Sort (inside each section)' : 'Sort' },
    ...Object.entries(SORT_FIELDS).map(([k, [label]]) => ({ label, icon: ic.sort, act: () => { plSort(pl, k); done(`Sorted: ${label}`); } })),
    { label: 'Most played first', icon: ic.sort, act: () => { plSort(pl, 'plays', -1); done('Most played first'); } },
    { label: 'Newest added first', icon: ic.sort, act: () => { plSort(pl, 'added', -1); done('Newest first'); } },
    { label: 'Reverse the order', icon: ic.sort, act: () => { plReverse(pl); done('Reversed'); } },
    { label: 'Shuffle the order (keeps it)', icon: ic.shuffle, act: () => { plShuffleOrder(pl); done('Order shuffled'); } },
    { header: 'Sections' },
    ...Object.entries(GROUP_BY).map(([k, [label]]) => ({ label: `Split by ${label.toLowerCase()}`, icon: ic.section, act: () => { plGroup(pl, k); done(`Sections by ${label.toLowerCase()}`); } })),
    ...(pl.items.some(isSec) ? [{ label: 'Remove all sections (keep songs)', icon: ic.minus, act: () => { plClearSections(pl); done('Sections removed'); } }] : []),
    { header: 'Clean up' },
    ...(dupes ? [{ label: `Remove ${plural(dupes, 'duplicate')}`, icon: ic.copy, act: () => { plDedupe(pl); done(`Removed ${plural(dupes, 'duplicate')}`); } }] : []),
    { label: 'Reset to the order you added them', icon: ic.undo, act: async () => { if (await confirmSheet('Reset this playlist?', 'Songs go back to the order you added them and sections are removed. You can undo this.', 'Reset')) { plReset(pl); done('Reset'); } } },
    ...((pl.undo || []).length ? [{ label: 'Undo last change', icon: ic.undo, act: () => { plUndo(pl); done('Undone'); } }] : []),
  ]);
}
function sectionMenuSheet(pl, marker) {
  const s = plSecs(pl)[secKey(marker)] || {};
  const ids = sectionIds(pl, marker);
  const bl = plBlocks(pl), bi = bl.findIndex((b) => b.marker === marker);
  const swap = (d) => { plSnapshot(pl); const [b] = bl.splice(bi, 1); bl.splice(bi + d, 0, b); plFromBlocks(pl, bl); saveState(); renderMain(); };
  actionSheet(`<span class="label">${esc(s.title || 'Section')}</span>`, [
    { label: 'Play this section', icon: ic.play, act: () => ids.length && playList(ids) },
    { label: 'Shuffle this section', icon: ic.shuffle, act: () => ids.length && playList(ids, 0, true) },
    { label: 'Add section to queue', icon: ic.queueAdd, act: () => addToQueue(ids) },
    { label: 'Rename…', icon: ic.edit, act: () => sectionSheet(pl, marker) },
    ...(bi > 1 ? [{ label: 'Move section up', icon: ic.up, act: () => swap(-1) }] : []),
    ...(bi < bl.length - 1 ? [{ label: 'Move section down', icon: ic.down, act: () => swap(1) }] : []),
    { header: 'Sort this section' },
    ...['title', 'artist', 'album', 'year', 'duration'].map((k) => ({ label: SORT_FIELDS[k][0], icon: ic.sort, act: () => { plSortSection(pl, marker, k); saveState(); renderMain(); } })),
    '-',
    { label: 'Remove section (keep songs)', icon: ic.minus, act: () => { plRemoveSection(pl, marker, false); saveState(); renderMain(); } },
    { label: 'Remove section and its songs', icon: ic.trash, danger: true, act: () => { plRemoveSection(pl, marker, true); saveState(); renderMain(); toast('Removed · Undo is under Organize'); } },
  ]);
}
function moveToSectionSheet(pl, idx) {
  const secs = pl.items.filter(isSec);
  actionSheet('<span class="label">Move to section</span>', [
    { label: 'Top (no section)', icon: ic.up, act: () => { plMoveToSection(pl, idx, null); saveState(); renderMain(); } },
    ...secs.map((m) => ({ label: (plSecs(pl)[secKey(m)] || {}).title || 'Section', icon: ic.section, act: () => { plMoveToSection(pl, idx, m); saveState(); renderMain(); } })),
    { label: 'New section…', icon: ic.plus, act: () => { plSnapshot(pl); const [x] = pl.items.splice(idx, 1); pl.items.push(x); sectionSheet(pl, null, { at: pl.items.length - 1 }); } },
  ]);
}

function smartSheet(pid) {
  const existing = pid ? S.playlists.find((p) => p.id === pid) : null;
  const firstTag = ((S.tags || [])[0] || {}).id;
  const sm = existing ? JSON.parse(JSON.stringify(existing.smart)) : { match: 'all', rules: [firstTag ? { field: 'tag', op: 'has', value: firstTag } : { field: 'genre', op: 'contains', value: '' }], sort: 'random', desc: false, limit: 0, seed: Date.now() };
  const opt = (pairs, sel) => pairs.map(([k, l]) => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(l)}</option>`).join('');
  const el = openLayer(`<h2 class="sheet-title">${existing ? 'Edit smart playlist' : 'Smart playlist'}</h2>
    <p class="hint" style="margin:-6px 4px 14px">Fills itself from rules and updates as your library changes.</p>
    <div class="field"><label>Name</label><input data-f="name" value="${esc(existing ? existing.name : '')}" placeholder="Chill pop, Never played…" /></div>
    <div class="smart-match">Songs that match <select data-f="match">${opt([['all', 'all'], ['any', 'any']], sm.match)}</select> of:</div>
    <div id="rules"></div>
    <button class="btn block" data-x="add-rule">${ic.plus} Add rule</button>
    <div class="smart-opts">
      <div class="field"><label>Order</label><select data-f="sort">${opt([['random', 'Random mix'], ...Object.entries(SORT_FIELDS).map(([k, [l]]) => [k, l])], sm.sort)}</select></div>
      <div class="field"><label>Limit</label><input data-f="limit" inputmode="numeric" value="${sm.limit || 0}" /></div>
    </div>
    <label class="check-row"><input type="checkbox" data-f="desc" ${sm.desc ? 'checked' : ''}/> Reverse the order</label>
    <div class="smart-preview" id="smart-preview"></div>
    <div class="foot-btns"><button class="btn" data-x="cancel">Cancel</button><button class="btn primary" data-x="save">${existing ? 'Save' : 'Create'}</button></div>`);
  const collect = () => {
    sm.match = el.querySelector('[data-f="match"]').value;
    sm.sort = el.querySelector('[data-f="sort"]').value;
    sm.desc = el.querySelector('[data-f="desc"]').checked;
    sm.limit = Math.max(0, parseInt(el.querySelector('[data-f="limit"]').value, 10) || 0);
  };
  const preview = () => { collect(); const n = smartTracks({ smart: sm }).length; el.querySelector('#smart-preview').innerHTML = `<b class="dot">${n}</b> ${n === 1 ? 'song matches' : 'songs match'} right now`; };
  const draw = () => {
    el.querySelector('#rules').innerHTML = sm.rules.map((r, i) => {
      const f = RULE_FIELDS[r.field];
      let val = '';
      if (f.type === 'tag') val = `<select data-r="${i}" data-k="value">${(S.tags || []).map((g) => `<option value="${g.id}" ${g.id === r.value ? 'selected' : ''}>${esc(g.name)}</option>`).join('') || '<option value="">(no tags yet)</option>'}</select>`;
      else if (ruleNeedsValue(r.field)) val = `<input data-r="${i}" data-k="value" value="${esc(r.value || '')}" ${['num', 'days'].includes(f.type) ? 'inputmode="decimal" placeholder="number"' : 'placeholder="text"'} />`;
      return `<div class="rule-card"><div class="rc-top"><select data-r="${i}" data-k="field">${opt(Object.entries(RULE_FIELDS).map(([k, x]) => [k, x.label]), r.field)}</select><button class="icon-btn" data-del="${i}" aria-label="Remove rule">${ic.x}</button></div>
        <div class="rc-bot"><select data-r="${i}" data-k="op">${opt(RULE_OPS[f.type], r.op)}</select>${val}</div></div>`;
    }).join('') || '<p class="hint" style="margin:0 4px 10px">No rules: every song is included.</p>';
    preview();
  };
  draw();
  const onEdit = (e) => {
    const r = e.target.dataset.r;
    if (r !== undefined) {
      const rule = sm.rules[+r], k = e.target.dataset.k;
      rule[k] = e.target.value;
      if (k === 'field') { const f = RULE_FIELDS[rule.field]; rule.op = RULE_OPS[f.type][0][0]; rule.value = f.type === 'tag' ? ((S.tags || [])[0] || {}).id || '' : ''; return draw(); }
    }
    preview();
  };
  el.addEventListener('input', onEdit);
  el.addEventListener('change', onEdit);
  el.addEventListener('click', (e) => {
    const d = e.target.closest('[data-del]');
    if (d) { sm.rules.splice(+d.dataset.del, 1); return draw(); }
    if (e.target.closest('[data-x="add-rule"]')) { const tg = ((S.tags || [])[0] || {}).id; sm.rules.push(tg ? { field: 'tag', op: 'has', value: tg } : { field: 'artist', op: 'contains', value: '' }); return draw(); }
    if (e.target.closest('[data-x="cancel"]')) return closeTop();
    if (e.target.closest('[data-x="save"]')) {
      collect();
      const name = el.querySelector('[data-f="name"]').value.trim() || 'Smart playlist';
      let pl = existing;
      if (pl) Object.assign(pl, { name, smart: sm });
      else { pl = { id: uid(), name, description: '', items: [], smart: sm, createdAt: Date.now() }; S.playlists.push(pl); }
      saveState(); closeTop();
      if (!existing) { view.tab = 'library'; view.lib = 'lists'; renderTabs(); setTimeout(() => openDetail('pl', pl.id), 30); } else renderMain();
      toast(existing ? 'Saved' : `Created “${name}”`);
    }
  });
}

function tagSheet(ids) {
  let color = TAG_COLORS[(S.tags || []).length % TAG_COLORS.length];
  const el = openLayer(`<h2 class="sheet-title">Tags</h2>
    <p class="hint" style="margin:-6px 4px 14px">${!ids.length ? 'Make tags here, then add them to songs.' : ids.length === 1 ? `For “${esc((byId.get(ids[0]) || {}).title || '')}”. Tap to add or remove.` : `For ${plural(ids.length, 'song')}. Tap to add to all (tap again to remove).`}</p>
    <div class="tag-list" id="tag-list"></div>
    <div class="new-tag"><input id="new-tag" placeholder="New tag name" /><button class="btn primary" data-x="create">${ic.plus}</button></div>
    <div class="swatches small">${TAG_COLORS.map((c) => `<div class="swatch ${c === color ? 'on' : ''}" data-color="${c}" style="background:${c}"></div>`).join('')}</div>
    <div class="foot-btns"><button class="btn primary" data-x="done">Done</button></div>`, { onClose: () => renderMain() });
  const draw = () => {
    const tags = S.tags || [];
    el.querySelector('#tag-list').innerHTML = tags.length ? tags.map((g) => {
      const n = ids.filter((id) => ((byId.get(id) || {}).tags || []).includes(g.id)).length;
      const st = !ids.length || !n ? '' : n === ids.length ? 'on' : 'some';
      return `<button class="tag-pick ${st}" data-tag="${g.id}" style="--c:${g.color}"><span class="tp-dot"></span>${esc(g.name)}<span class="tp-n">${tagTracks(g.id).length}</span></button>`;
    }).join('') : '<p class="hint" style="margin:0 4px">No tags yet: chill, gym, rainy day, summer 2024… anything.</p>';
  };
  draw();
  const create = () => {
    const inp = el.querySelector('#new-tag');
    if (!inp.value.trim()) return inp.focus();
    const g = createTag(inp.value, color);
    if (ids.length) { setTagOn(ids, g.id, true); ids.forEach((id) => byId.get(id) && saveTrack(byId.get(id))); }
    inp.value = '';
    color = TAG_COLORS[(S.tags || []).length % TAG_COLORS.length];
    $$('[data-color]', el).forEach((x) => x.classList.toggle('on', x.dataset.color === color));
    saveState(); draw();
  };
  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tag]');
    if (t && ids.length) { setTagOn(ids, t.dataset.tag, !t.classList.contains('on')); ids.forEach((id) => byId.get(id) && saveTrack(byId.get(id))); saveState(); return draw(); }
    const c = e.target.closest('[data-color]');
    if (c) { color = c.dataset.color; $$('[data-color]', el).forEach((x) => x.classList.toggle('on', x === c)); return; }
    if (e.target.closest('[data-x="create"]')) return create();
    if (e.target.closest('[data-x="done"]')) closeTop();
  });
  el.querySelector('#new-tag').addEventListener('keydown', (e) => { if (e.key === 'Enter') create(); });
}
function tagEditSheet(g) {
  let color = g.color;
  const el = openLayer(`<h2 class="sheet-title">Edit tag</h2>
    <div class="field"><label>Name</label><input data-f="name" value="${esc(g.name)}" /></div>
    <div class="swatches small">${TAG_COLORS.map((c) => `<div class="swatch ${c === color ? 'on' : ''}" data-color="${c}" style="background:${c}"></div>`).join('')}</div>
    <div class="foot-btns"><button class="btn" data-x="cancel">Cancel</button><button class="btn primary" data-x="save">Save</button></div>`);
  el.addEventListener('click', (e) => {
    const c = e.target.closest('[data-color]');
    if (c) { color = c.dataset.color; $$('[data-color]', el).forEach((x) => x.classList.toggle('on', x === c)); }
    if (e.target.closest('[data-x="cancel"]')) closeTop();
    if (e.target.closest('[data-x="save"]')) { g.name = el.querySelector('[data-f="name"]').value.trim() || g.name; g.color = color; tagsChanged(); saveState(); closeTop(); renderMain(); }
  });
}
function smartFromTag(g) {
  const pl = { id: uid(), name: g.name, description: '', items: [], smart: { match: 'all', rules: [{ field: 'tag', op: 'has', value: g.id }], sort: 'random', seed: Date.now(), limit: 0 }, createdAt: Date.now() };
  S.playlists.push(pl); saveState();
  view.tab = 'library'; view.lib = 'lists'; view.tg = null; renderTabs();
  setTimeout(() => openDetail('pl', pl.id), 30);
  toast('Smart playlist made · new songs with this tag join it automatically', 3200);
}
function tagMenuSheet(g) {
  const ids = () => tagTracks(g.id).map((t) => t.id);
  actionSheet(`<span class="label">${esc(g.name)}</span>`, [
    { label: 'Shuffle', icon: ic.shuffle, act: () => ids().length && playList(ids(), 0, true) },
    { label: 'Make a smart playlist from it', icon: ic.spark, act: () => smartFromTag(g) },
    { label: 'Rename / colour…', icon: ic.edit, act: () => tagEditSheet(g) },
    '-',
    { label: 'Delete tag', icon: ic.trash, danger: true, act: async () => { if (await confirmSheet(`Delete “${g.name}”?`, 'The songs stay; they just lose this tag.', 'Delete')) { const had = ids(); deleteTag(g.id); had.forEach((id) => byId.get(id) && saveTrack(byId.get(id))); saveState(); if (view.tg === g.id) closeDetail('tg'); else renderMain(); } } },
  ]);
}
function tagsBody() {
  const tags = (S.tags || []).slice().sort((a, b) => tagTracks(b.id).length - tagTracks(a.id).length || a.name.localeCompare(b.name));
  return `<div class="ggrid">${tags.map((g) => `<div class="gtile tag-tile" data-tg="${g.id}" style="--c:${g.color}"><div class="tt-dot"></div><div class="gt-name">${esc(g.name)}</div><div class="label">${plural(tagTracks(g.id).length, 'song')}</div></div>`).join('')}
    <div class="gtile new-tile" data-act="tag-new"><div class="gt-name">+ New tag</div><div class="label">chill · gym · rainy day</div></div></div>
    ${tags.length ? '<p class="hint" style="margin:12px 8px">Hold a tag to rename it, change its colour or make a smart playlist. Hold a song and drag it onto a tag to tag it.</p>' : '<p class="hint" style="margin:12px 8px">Tag songs from their ⋯ menu, in select mode, or hold a song and drag it onto a tag. A song can have as many tags as you like.</p>'}`;
}
function tagDetail() {
  const g = tagsById().get(view.tg);
  if (!g) { view.tg = null; return libraryView(); }
  const ts = tagTracks(g.id);
  const cur = currentTrack();
  return `<div class="back-row"><button class="icon-btn" data-act="tg-back" aria-label="Back">${ic.back}</button><span class="label">Tags</span></div>
    <div class="view-head"><div class="view-kicker"><span class="reddot" style="background:${g.color}"></span>Tag</div><h1 class="view-title">${esc(g.name)}</h1><div class="view-sub">${plural(ts.length, 'song')} · ${fmtLong(totalDur(ts))}</div></div>
    <div class="toolbar"><button class="round-play" data-act="tg-shuffle" aria-label="Shuffle">${ic.shuffle}</button><button class="circ-btn" data-act="tg-play" aria-label="Play in order">${ic.play}</button><button class="circ-btn" data-act="tg-queue" aria-label="Add to queue">${ic.queueAdd}</button><div class="spacer"></div><button class="circ-btn" data-act="tg-smart" aria-label="Make smart playlist">${ic.spark}</button><button class="circ-btn" data-act="tg-more" aria-label="Tag options">${ic.more}</button></div>
    ${ts.length ? `<div class="list">${ts.map((t, i) => rowHTML(t, i, { ctx: 'tg', playing: cur && cur.id === t.id })).join('')}</div>` : `<div class="empty"><div class="e-icon dotted">${ic.tag}</div><h3>No songs yet</h3><p>Tap ⋯ on a song → Tags…, or hold a song and drag it onto this tag.</p></div>`}`;
}
function groupedSongList(list, cur) {
  const by = S.settings.groupBy;
  if (!by || !GROUP_BY[by] || !list.length) return songList(list, cur);
  let i = 0;
  return groupTracks(list, by).map(([name, ts], gi) => `<div class="group-head"><span class="gh-name">${esc(name)}</span><span class="label">${ts.length}</span><button class="icon-btn" data-act="grp-play" data-grp="${gi}" aria-label="Play group">${ic.play}</button></div>
    <div class="list">${ts.map((t) => rowHTML(t, i++, { ctx: 'lib', playing: cur && cur.id === t.id })).join('')}</div>`).join('');
}

// ---------------------------------------------------------------- hold a song and drag it onto the dock
let lp = null; // long-press drag state
let suppressClick = false;
function dockHTML(ids) {
  const icon = (d) => (d.kind === 'tag' ? (d.add ? ic.plus : `<span class="dk-dot" style="background:${d.color}"></span>`) : d.kind === 'pl' ? (d.add ? ic.plus : ic.playlist) : d.k === 'queue' ? ic.queueAdd : d.k === 'next' ? ic.playNext : ic.heart);
  const group = (kind, label) => `<div class="dk-label">${label}</div><div class="dk-row">${dockTargets().filter((d) => d.kind === kind).map((d) => `<div class="dk ${d.add ? 'add' : ''}" data-dock="${esc(d.k)}" ${d.color ? `style="--c:${d.color}"` : ''}>${icon(d)}<span>${esc(d.label)}</span></div>`).join('')}</div>`;
  return `<div class="dk-head"><span class="reddot"></span>Drop ${ids.length === 1 ? 'it' : `${ids.length} songs`} on…</div>${group('act', 'Play')}${group('tag', 'Tag')}${group('pl', 'Playlist')}<div class="dk-cancel">Let go anywhere else to cancel</div>`;
}
function dockDrop(k, ids) {
  ids = ids.filter((id) => byId.has(id));
  if (!ids.length) return;
  const n = ids.length === 1 ? 'Song' : `${ids.length} songs`;
  if (k === 'queue') return addToQueue(ids);
  if (k === 'next') return addToQueue(ids, { playNext: true });
  if (k === 'fav') { ids.forEach((id) => { const t = byId.get(id); t.favorite = true; saveTrack(t); }); renderMain(); return toast(`${n} added to favorites`); }
  if (k === 'newtag') return tagSheet(ids);
  if (k === 'newpl') return playlistSheet(null, { addIds: ids });
  if (k.startsWith('tag:')) { const g = tagsById().get(k.slice(4)); if (!g) return; setTagOn(ids, g.id, true); ids.forEach((id) => saveTrack(byId.get(id))); renderMain(); return toast(`${n} tagged “${g.name}”`); }
  if (k.startsWith('pl:')) return addToPlaylist(k.slice(3), ids);
}
function lpArm() {
  if (!lp) return;
  lp.armed = true;
  const ids = selectMode && selected.has(lp.id) ? selectedList() : [lp.id];
  lp.ids = ids;
  try { navigator.vibrate && navigator.vibrate(18); } catch { /* ignore */ }
  lp.row.classList.add('lifted');
  const ghost = document.createElement('div');
  ghost.className = 'lp-ghost';
  const t = byId.get(lp.id);
  ghost.innerHTML = ids.length > 1 ? `<b class="dot">${ids.length}</b> songs` : `${trackCover(t, 'xs')}<span>${esc(shownTitle(t))}</span>`;
  document.body.appendChild(ghost);
  const dock = document.createElement('div');
  dock.id = 'dock';
  dock.innerHTML = dockHTML(ids);
  document.body.appendChild(dock);
  requestAnimationFrame(() => dock.classList.add('show'));
  lp.ghost = ghost; lp.dock = dock;
  lpMove(lp.x, lp.y);
}
function lpMove(x, y) {
  if (!lp || !lp.armed) return;
  lp.ghost.style.transform = `translate(${x - 30}px, ${y - 64}px)`;
  const under = document.elementFromPoint(x, y);
  const d = under && under.closest('[data-dock]');
  $$('#dock .dk.over').forEach((el) => el !== d && el.classList.remove('over'));
  if (d && !d.classList.contains('over')) { d.classList.add('over'); try { navigator.vibrate && navigator.vibrate(8); } catch { /* ignore */ } }
  lp.over = d ? d.dataset.dock : null;
}
function lpEnd(cancelled) {
  const s = lp; lp = null;
  if (!s) return;
  clearTimeout(s.timer);
  if (!s.armed) return;
  suppressClick = true; setTimeout(() => { suppressClick = false; }, 450);
  s.row.classList.remove('lifted');
  s.ghost.remove();
  s.dock.classList.remove('show');
  setTimeout(() => s.dock.remove(), 200);
  if (!cancelled && s.over) return dockDrop(s.over, s.ids);
  if (!s.moved) { const t = byId.get(s.id); if (t && !selectMode) trackMenu(t, s.row.dataset.ctx, +s.row.dataset.idx); }
}
const curPl = () => S.playlists.find((p) => p.id === view.pl);
function tagDots(t) { const g = trackTags(t); return g.length ? `<span class="tdots">${g.slice(0, 5).map((x) => `<i style="background:${x.color}"></i>`).join('')}</span>` : ''; }

// ---------------------------------------------------------------- sleep timer
let sleep = null; // { end: ms timestamp | 'track', timer }
const SLEEP_FADE = 20000;
function setSleep(what) {
  clearSleep(false);
  if (what === 'track') sleep = { end: 'track' };
  else sleep = { end: Date.now() + what * 60000, timer: setInterval(sleepTick, 1000) };
  toast(what === 'track' ? 'Stopping after this song' : `Sleep timer: ${what} min`, 1600);
  renderSleepBits();
}
function clearSleep(announce = true) {
  if (sleep && sleep.timer) clearInterval(sleep.timer);
  const had = !!sleep;
  sleep = null;
  audio.volume = 1; amb.applyVol();
  if (had && announce) toast('Sleep timer off', 1200);
  renderSleepBits();
}
function sleepLeft() { return sleep && sleep.end !== 'track' ? Math.max(0, sleep.end - Date.now()) : 0; }
function sleepTick() {
  if (!sleep || sleep.end === 'track') return;
  const left = sleepLeft();
  if (left <= 0) return sleepStop();
  const f = left < SLEEP_FADE ? left / SLEEP_FADE : 1; // gentle fade in the last 20 seconds
  audio.volume = f; amb.applyVol(f);
  renderSleepBits();
}
function sleepStop() {
  audio.pause(); amb.pause(true);
  clearSleep(false);
  toast('Sleep timer · goodnight', 2500);
}
function sleepLabel() {
  if (!sleep) return 'Sleep timer';
  if (sleep.end === 'track') return 'Stops after this song';
  const s = Math.ceil(sleepLeft() / 1000);
  return `Sleep in ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function renderSleepBits() {
  $$('[data-sleep-label]').forEach((el) => { el.textContent = sleepLabel(); });
  $$('[data-np="sleep"], [data-act="sleep"]').forEach((el) => el.classList.toggle('on', !!sleep));
}
function sleepSheet() {
  actionSheet(`<span class="label">${sleep ? esc(sleepLabel()) : 'Stop playing in…'}</span>`, [
    ...[15, 30, 45, 60, 90].map((m) => ({ label: `${m} minutes`, icon: ic.moon, act: () => setSleep(m) })),
    { label: 'At the end of this song', icon: ic.moon, act: () => setSleep('track') },
    ...(sleep ? ['-', { label: 'Turn the timer off', icon: ic.x, act: () => clearSleep() }] : []),
  ]);
}

// ---------------------------------------------------------------- a sound under your music (seamless loop)
const amb = {
  els: [new Audio(), new Audio()], cur: 0, id: null, tick: null, fading: false,
  base() { return S.settings.ambVol == null ? 0.45 : S.settings.ambVol; },
  applyVol(f = sleep && sleep.end !== 'track' ? Math.min(1, sleepLeft() / SLEEP_FADE) : 1) {
    if (this.fading) return;
    this.els.forEach((el, k) => { el.volume = k === this.cur ? Math.max(0, Math.min(1, this.base() * f)) : 0; });
  },
  play(id) {
    const url = audioURLs.get(id);
    if (!url) return toast("This sound's audio is missing.");
    this.stop(true);
    this.id = id;
    this.els.forEach((el) => { el.src = url; el.loop = false; el.preload = 'auto'; el.onended = () => this.restart(el); });
    this.cur = 0; this.fading = false;
    this.applyVol();
    this.els[0].play().catch(() => {});
    this.tick = setInterval(() => this.watch(), 120);
    renderAmbBits();
  },
  // start the other copy just before this one ends and cross-fade, so there's no gap
  watch() {
    if (!byId.has(this.id)) return this.stop();
    const a = this.els[this.cur], b = this.els[1 - this.cur];
    if (a.paused || !a.duration || this.fading) return;
    const xf = Math.min(1.5, a.duration * 0.2);
    if (a.currentTime < a.duration - xf) return;
    this.fading = true;
    b.currentTime = 0; b.volume = 0;
    b.play().catch(() => {});
    const t0 = performance.now(), v = this.base() * (sleep && sleep.end !== 'track' ? Math.min(1, sleepLeft() / SLEEP_FADE) : 1);
    const step = () => {
      const p = Math.min(1, (performance.now() - t0) / (xf * 1000));
      b.volume = v * p; a.volume = v * (1 - p);
      if (p < 1 && this.id) return setTimeout(step, 40);
      a.pause(); this.cur = 1 - this.cur; this.fading = false;
    };
    step();
  },
  restart(el) { if (!this.id || this.fading) return; el.currentTime = 0; el.play().catch(() => {}); }, // fallback if the timer was late
  pause(hard) { this.els.forEach((el) => el.pause()); this.fading = false; if (hard) renderAmbBits(); },
  resume() { if (this.id) this.els[this.cur].play().catch(() => {}); },
  stop(quiet) {
    clearInterval(this.tick); this.tick = null;
    this.els.forEach((el) => { el.pause(); el.onended = null; el.removeAttribute('src'); el.load(); });
    this.id = null; this.fading = false;
    if (!quiet) renderAmbBits();
  },
};
audio.addEventListener('play', () => amb.resume());
// a song change pauses for a moment: only follow a real pause
audio.addEventListener('pause', () => { if (!amb.id) return; setTimeout(() => { if (audio.paused && amb.id && !amb.fading) amb.pause(); }, 500); });
function renderAmbBits() {
  const t = amb.id ? byId.get(amb.id) : null;
  $$('[data-amb-label]').forEach((el) => { el.textContent = t ? shownTitle(t) : 'Sound underneath'; });
  $$('[data-np="amb"]').forEach((el) => el.classList.toggle('on', !!t));
  const box = $('#np-amb');
  if (box) box.outerHTML = ambBoxHTML();
}
function ambBoxHTML() {
  const t = amb.id ? byId.get(amb.id) : null;
  if (!t) return '<div id="np-amb"></div>';
  return `<div id="np-amb" class="np-amb">${trackCover(t, 'xs')}<div class="amb-text"><div class="t-title">${esc(shownTitle(t))}</div><span class="label">under your music</span></div>
    <input type="range" id="amb-vol" min="0" max="100" value="${Math.round(amb.base() * 100)}" aria-label="Sound volume" />
    <button class="icon-btn" data-np="amb-stop" aria-label="Stop the sound">${ic.x}</button></div>`;
}
function ambSheet() {
  const sounds = S.tracks.filter(isSound).sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  if (!sounds.length) return toast('Add some sounds first (Home → Sounds)', 2500);
  actionSheet('<span class="label">Play a sound under your music</span>', [
    ...sounds.map((t) => ({ label: (amb.id === t.id ? '● ' : '') + shownTitle(t), icon: ic.rain, act: () => { amb.play(t.id); toast(`${shownTitle(t)} under your music`, 1500); } })),
    ...(amb.id ? ['-', { label: 'Stop the sound', icon: ic.x, act: () => amb.stop() }] : []),
  ]);
}

// ---------------------------------------------------------------- stats
let pStatsPeriod = 'year';
function pDotBars(vals, labels, rows = 7) {
  const mx = Math.max(1, ...vals);
  return `<div class="dot-chart" style="grid-template-columns:repeat(${vals.length},1fr)">${vals.map((v, i) => {
    const lit = v > 0 ? Math.max(1, Math.round((v / mx) * rows)) : 0;
    return `<div class="dc-col">${Array.from({ length: rows }, (_, k) => `<i class="${rows - k <= lit ? (rows - k === lit ? 'top' : 'on') : ''}"></i>`).join('')}<span>${esc(labels[i])}</span></div>`;
  }).join('')}</div>`;
}
function statsSheet() {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-ps="close" aria-label="Close">${ic.down}</button><span class="label">Your listening</span><span style="width:40px"></span></div><div id="ps-body"></div>`, { type: 'full' });
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-ps="close"]')) return closeTop();
    const c = e.target.closest('[data-psp]'); if (c) { pStatsPeriod = c.dataset.psp; return drawStats(el); }
    const p = e.target.closest('[data-play-id]'); if (p) return playNow(p.dataset.playId);
  });
  drawStats(el);
}
// Sounds stats: goals, streaks, nights, the journal and time with sounds and subliminals. Opened from the Sounds tab only.
function soundStatsSheet() {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-ps="close" aria-label="Close">${ic.down}</button><span class="label">Sounds stats</span><span style="width:40px"></span></div><div id="ps-daily" class="daily"></div><div id="ps-sub"></div>`, { type: 'full' });
  const drawDaily = () => { el.querySelector('#ps-daily').innerHTML = dailyHTML(); };
  const drawSub = () => {
    const y = String(new Date().getFullYear());
    const years = [...new Set(Object.keys(hist().days).map((k) => k.slice(0, 4)))].filter((x) => x !== y).sort().reverse();
    const chips = [['month', 'This month'], ['lastmonth', 'Last month'], ['year', y], ...years.map((x) => [x, x]), ['all', 'All time']];
    const [from, to, label] = statsRange(pStatsPeriod);
    const r = statsFor(from, to, 'sub');
    const chipRow = `<div class="section-label"><span class="label">Time with sounds</span></div><div class="chips st-chips">${chips.map(([k, l]) => `<button class="chip ${pStatsPeriod === k ? 'on' : ''}" data-psp="${k}">${l}</button>`).join('')}</div>`;
    el.querySelector('#ps-sub').innerHTML = chipRow + (r.music < 60 ? `<p class="hint" style="padding:0 8px 30px">Nothing from sounds or subliminals ${label.toLowerCase() === 'all time' ? 'yet' : 'in ' + esc(label.toLowerCase())}.</p>` : `
      <div class="wr-hero"><span class="label">${esc(label)}</span><div class="wr-big">${hrs(r.music)}</div><span class="wr-sub">with sounds and subliminals · ${plural(r.tracks.size, 'track')} · ${plural(r.activeDays, 'day')}</span></div>
      <div class="section-label"><span class="label">By hour</span></div><div class="wr-panel">${pDotBars(r.hours, r.hours.map((_, h) => (h % 6 === 0 ? String(h) : '')))}</div>
      <div class="section-label"><span class="label">Most played</span></div><div class="list" style="padding-bottom:30px">${r.topTracks.map(([id, sec], i) => { const t = byId.get(id); return `<div class="row" data-play-id="${id}"><span class="wr-n">${i + 1}</span>${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${t.goal ? `goal ${t.goal} a day` : esc(t.genre || 'Sound')}</div></div><span class="wr-t">${hrs(sec)}</span></div>`; }).join('')}</div>`);
  };
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-ps="close"]')) return closeTop();
    const c = e.target.closest('[data-psp]'); if (c) { pStatsPeriod = c.dataset.psp; return drawSub(); }
    const p = e.target.closest('[data-play-id]'); if (p) return playNow(p.dataset.playId);
  });
  dayCardEvents(el, drawDaily);
  drawDaily(); drawSub();
}
function drawStats(el) {
  const y = String(new Date().getFullYear());
  const years = [...new Set(Object.keys(hist().days).map((k) => k.slice(0, 4)))].filter((x) => x !== y).sort().reverse();
  const chips = [['month', 'This month'], ['lastmonth', 'Last month'], ['year', y], ...years.map((x) => [x, x]), ['all', 'All time']];
  const [from, to, label] = statsRange(pStatsPeriod);
  const r = statsFor(from, to);
  const chipRow = `<div class="chips st-chips">${chips.map(([k, l]) => `<button class="chip ${pStatsPeriod === k ? 'on' : ''}" data-psp="${k}">${l}</button>`).join('')}</div>`;
  if (r.music + r.sound < 60) { el.querySelector('#ps-body').innerHTML = chipRow + `<div class="empty"><div class="e-icon dotted">${ic.chart}</div><h3>Nothing yet</h3><p>M3R4K1 counts what you listen to on this phone from now on. Play some music and come back.</p></div>`; return; }
  const top = r.topTracks[0] && byId.get(r.topTracks[0][0]);
  const months = [];
  if (pStatsPeriod === 'year' || /^\d{4}$/.test(pStatsPeriod)) { const yy = /^\d{4}$/.test(pStatsPeriod) ? +pStatsPeriod : +y; for (let m = 0; m < 12; m++) months.push([r.months.get(`${yy}-${String(m + 1).padStart(2, '0')}`) || 0, 'JFMAMJJASOND'[m]]); }
  el.querySelector('#ps-body').innerHTML = chipRow + `
    <div class="wr-hero"><span class="label">${esc(label)}</span><div class="wr-big">${hrs(r.music)}</div><span class="wr-sub">of music · ${plural(r.tracks.size, 'song')} · ${plural(r.activeDays, 'day')}</span></div>
    <div class="wr-two">
      ${top ? `<div class="wr-card" data-play-id="${top.id}">${trackCover(top)}<span class="label">Top song</span><b>${esc(top.title)}</b><span>${hrs(r.topTracks[0][1])}</span></div>` : ''}
      ${r.topArtists[0] ? `<div class="wr-card"><span class="label">Top artist</span><b class="dot">${esc(r.topArtists[0][0])}</b><span>${hrs(r.topArtists[0][1])}</span><span class="label" style="margin-top:10px">Busiest hour</span><b class="dot">${String(r.peakHour).padStart(2, '0')}:00</b></div>` : ''}
    </div>
    ${months.length ? `<div class="section-label"><span class="label">By month</span></div><div class="wr-panel">${pDotBars(months.map((m) => m[0]), months.map((m) => m[1]))}</div>` : ''}
    <div class="section-label"><span class="label">Top songs</span></div><div class="list">${r.topTracks.map(([id, sec], i) => { const t = byId.get(id); return `<div class="row" data-play-id="${id}"><span class="wr-n">${i + 1}</span>${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')}</div></div><span class="wr-t">${hrs(sec)}</span></div>`; }).join('')}</div>
    <div class="section-label"><span class="label">Top artists</span></div><div class="list">${r.topArtists.map(([n, sec], i) => `<div class="row"><span class="wr-n">${i + 1}</span><div class="t-text"><div class="t-title">${esc(n)}</div></div><span class="wr-t">${hrs(sec)}</span></div>`).join('')}</div>
    ${r.topGenres.length ? `<div class="section-label"><span class="label">Genres</span></div><div class="tag-list" style="padding:0 6px 30px">${r.topGenres.map(([g, sec]) => `<span class="tag-pick">${esc(g)}<span class="tp-n">${hrs(sec)}</span></span>`).join('')}</div>` : ''}`;
}

// ---------------------------------------------------------------- storage
// ---------------------------------------------------------------- phone-size copies
// Re-encodes a song as Opus (the format phones and Chrome play natively) right here on this device:
// decode → WebCodecs AudioEncoder → a small Ogg file. Nothing leaves the device.
const Shrink = (() => {
  const RATE = 48000;
  const CRC = new Uint32Array(256);
  for (let i = 0; i < 256; i++) { let r = i << 24; for (let j = 0; j < 8; j++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1; CRC[i] = r >>> 0; }
  const crc32 = (b) => { let c = 0; for (let i = 0; i < b.length; i++) c = ((c << 8) ^ CRC[((c >>> 24) ^ b[i]) & 0xff]) >>> 0; return c >>> 0; };
  function oggPage(packets, granule, serial, seq, flags) {
    const lace = [];
    for (const p of packets) { let n = p.length; while (n >= 255) { lace.push(255); n -= 255; } lace.push(n); }
    const bodyLen = packets.reduce((a, p) => a + p.length, 0);
    const out = new Uint8Array(27 + lace.length + bodyLen);
    const dv = new DataView(out.buffer);
    out.set([0x4f, 0x67, 0x67, 0x53], 0); out[4] = 0; out[5] = flags;
    dv.setUint32(6, granule % 0x100000000, true); dv.setUint32(10, Math.floor(granule / 0x100000000), true);
    dv.setUint32(14, serial, true); dv.setUint32(18, seq, true); out[26] = lace.length;
    out.set(lace, 27);
    let o = 27 + lace.length;
    for (const p of packets) { out.set(p, o); o += p.length; }
    dv.setUint32(22, crc32(out), true);
    return out;
  }
  const ascii = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
  function opusHead(ch, preskip, inRate) {
    const b = new Uint8Array(19), dv = new DataView(b.buffer);
    b.set(ascii('OpusHead')); b[8] = 1; b[9] = ch; dv.setUint16(10, preskip, true); dv.setUint32(12, inRate, true); dv.setInt16(16, 0, true); b[18] = 0;
    return b;
  }
  function opusTags() {
    const v = ascii('M3R4K1');
    const b = new Uint8Array(8 + 4 + v.length + 4), dv = new DataView(b.buffer);
    b.set(ascii('OpusTags')); dv.setUint32(8, v.length, true); b.set(v, 12); dv.setUint32(12 + v.length, 0, true);
    return b;
  }
  let support = null;
  async function supported(kbps = 128) {
    if (support !== null) return support;
    try {
      support = typeof AudioEncoder !== 'undefined' && typeof AudioData !== 'undefined' && typeof OfflineAudioContext !== 'undefined'
        && !!(await AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: RATE, numberOfChannels: 2, bitrate: kbps * 1000 })).supported;
    } catch { support = false; }
    return support;
  }
  // blob → { blob, seconds } (Ogg Opus). onProgress(0..1). signal: { stop: true } to cancel.
  async function toOpus(blob, { kbps = 128, onProgress, signal } = {}) {
    const ctx = new OfflineAudioContext(2, 1, RATE);
    const ab = await ctx.decodeAudioData(await blob.arrayBuffer()); // resampled to 48 kHz
    const ch = Math.min(2, ab.numberOfChannels), len = ab.length;
    const packets = [];
    let preskip = 312, failure = null;
    const enc = new AudioEncoder({
      output: (chunk, meta) => {
        const d = new Uint8Array(chunk.byteLength); chunk.copyTo(d);
        packets.push({ d, n: chunk.duration ? Math.round((chunk.duration * RATE) / 1e6) : 960 });
        const desc = meta && meta.decoderConfig && meta.decoderConfig.description;
        if (desc) { const u = new Uint8Array(desc.buffer ? desc.buffer.slice(desc.byteOffset || 0, (desc.byteOffset || 0) + desc.byteLength) : desc); if (u.length >= 12 && String.fromCharCode(...u.slice(0, 8)) === 'OpusHead') preskip = u[10] | (u[11] << 8); }
      },
      error: (e) => { failure = e; },
    });
    enc.configure({ codec: 'opus', sampleRate: RATE, numberOfChannels: ch, bitrate: kbps * 1000 });
    const chans = Array.from({ length: ch }, (_, c) => ab.getChannelData(c));
    const BLOCK = RATE; // one second at a time
    for (let off = 0; off < len; off += BLOCK) {
      if (failure) throw failure;
      if (signal && signal.stop) { enc.close(); throw Object.assign(new Error('stopped'), { stopped: true }); }
      const n = Math.min(BLOCK, len - off);
      const data = new Float32Array(n * ch);
      for (let c = 0; c < ch; c++) data.set(chans[c].subarray(off, off + n), c * n);
      enc.encode(new AudioData({ format: 'f32-planar', sampleRate: RATE, numberOfFrames: n, numberOfChannels: ch, timestamp: Math.round((off / RATE) * 1e6), data }));
      while (enc.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 4));
      if (onProgress && (off / BLOCK) % 10 === 0) { onProgress(off / len); await new Promise((r) => setTimeout(r, 0)); }
    }
    await enc.flush();
    enc.close();
    if (failure) throw failure;
    // Ogg pages: the header, the tags, then about a second of audio per page
    const serial = (Math.random() * 0xffffffff) >>> 0;
    const pages = [oggPage([opusHead(ch, preskip, ab.sampleRate)], 0, serial, 0, 0x02), oggPage([opusTags()], 0, serial, 1, 0)];
    let seq = 2, gran = preskip, group = [], laces = 0;
    const end = preskip + len;
    for (let i = 0; i < packets.length; i++) {
      const p = packets[i];
      const need = Math.floor(p.d.length / 255) + 1;
      if (group.length && laces + need > 250) { pages.push(oggPage(group, Math.min(gran, end), serial, seq++, 0)); group = []; laces = 0; }
      group.push(p.d); laces += need; gran += p.n;
    }
    pages.push(oggPage(group.length ? group : [new Uint8Array(0)], end, serial, seq, 0x04));
    if (onProgress) onProgress(1);
    return { blob: new Blob(pages, { type: 'audio/ogg; codecs=opus' }), seconds: len / RATE };
  }
  // what a song would be at this quality, roughly
  const estimate = (seconds, kbps) => Math.round(((seconds || 0) * kbps * 1000) / 8 * 1.02 + 4000);
  return { supported, toOpus, estimate };
})();

const SHRINK_KBPS = [[96, 'Small', 'about 0.7 MB a minute'], [128, 'Phone size', 'about 1 MB a minute'], [160, 'Rich', 'about 1.2 MB a minute']];
const shrinkKbps = () => S.settings.shrinkKbps || 128;
// worth shrinking: not already Opus, not already small for its length, and saves at least a fifth
function shrinkSaving(t, size, kbps = shrinkKbps()) {
  if (!t || t.shrunk || t.noShrink || !size || !t.duration) return 0;
  if (/^(opus|ogg|oga)$/i.test(t.format || '')) return 0;
  const est = Shrink.estimate(t.duration, kbps);
  return size - est > size * 0.2 ? size - est : 0;
}
let shrinkJob = null; // { stop, done, total, saved, title }
async function shrinkTracks(ids, { quiet = false, onTick } = {}) {
  if (shrinkJob) { if (!quiet) toast('Already shrinking, give it a moment'); return null; }
  if (!(await Shrink.supported())) { if (!quiet) toast("This browser can't make phone-size copies", 3200); return null; }
  const kbps = shrinkKbps();
  const job = shrinkJob = { stop: false, done: 0, total: ids.length, saved: 0, skipped: 0, title: '' };
  if (navigator.wakeLock && !quiet) { try { job.lock = await navigator.wakeLock.request('screen'); } catch { /* fine */ } }
  try {
    for (const id of ids) {
      if (job.stop) break;
      const t = byId.get(id);
      job.title = t ? shownTitle(t) : '';
      if (onTick) onTick(job);
      if (!t || (currentTrack() && currentTrack().id === id && !audio.paused)) { job.skipped++; job.done++; continue; } // never swap the song that's playing
      try {
        const orig = await DB.get('audio', id);
        if (!orig || !shrinkSaving(t, orig.size, kbps)) { job.done++; continue; }
        if (!(await roomFor(Shrink.estimate(t.duration, kbps) * 2))) { if (!quiet) toast(fullErr().message, 6000); break; }
        const { blob } = await Shrink.toOpus(orig, { kbps, signal: job, onProgress: (f) => { job.part = f; if (onTick) onTick(job); } });
        if (blob.size >= orig.size * 0.85) { t.noShrink = true; saveTrack(t); job.done++; continue; }
        await DB.put('audio', blob, id);
        setAudioURL(id, blob);
        t.shrunk = { kbps, from: t.format || '', size: orig.size, at: Date.now() };
        t.format = 'OPUS';
        saveTrack(t);
        job.saved += orig.size - blob.size;
      } catch (err) {
        if (err && err.stopped) break;
        const tt = byId.get(id); if (tt) { tt.noShrink = true; saveTrack(tt); } // couldn't decode it: leave it as it is
        job.skipped++;
      }
      job.done++; job.part = 0;
      if (onTick) onTick(job);
    }
  } finally {
    if (job.lock) job.lock.release().catch(() => {});
    shrinkJob = null;
  }
  if (job.done && (job.saved || !quiet)) toast(job.saved ? `Phone-size copies made · ${fmtBytes(job.saved)} freed` : 'Nothing needed shrinking', 3200);
  return job;
}
// "Shrink new songs automatically": quietly shrink anything that isn't phone size yet
async function autoShrink() {
  if (!S.settings.shrinkNew || shrinkJob) return;
  const sizes = new Map();
  try { for (const [k, v] of await DB.entries('audio')) sizes.set(k, (v && v.size) || 0); } catch { return; }
  const ids = S.tracks.filter((t) => shrinkSaving(t, sizes.get(t.id))).map((t) => t.id);
  if (ids.length) shrinkTracks(ids, { quiet: true });
}

async function storageSheet() {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-st="close" aria-label="Close">${ic.down}</button><span class="label">Storage</span><span style="width:40px"></span></div><div id="st-body"><p class="hint" style="padding:20px">Measuring…</p></div>`, { type: 'full', onClose: () => { if (shrinkJob && shrinkJob.ui) shrinkJob.ui = null; } });
  const tick = (job) => {
    const box = el.querySelector('#st-prog'); if (!box) return;
    box.hidden = false;
    const f = job.total ? (job.done + (job.part || 0)) / job.total : 0;
    box.querySelector('.db-fill').parentElement.style.setProperty('--fill', `${Math.max(2, f * 100)}%`);
    box.querySelector('[data-st-ptxt]').textContent = `${Math.min(job.done + 1, job.total)} of ${job.total} · ${job.title}${job.saved ? ` · ${fmtBytes(job.saved)} freed` : ''}`;
  };
  const run = async (ids) => {
    el.querySelectorAll('[data-st="shrink-all"],[data-st-sh],[data-st-alsh]').forEach((b) => (b.disabled = true));
    await shrinkTracks(ids, { onTick: tick });
    drawStorage(el);
  };
  el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-st="close"]')) return closeTop();
    const rm = e.target.closest('[data-st-rm]');
    if (rm) { await deleteTracks([rm.dataset.stRm]); return drawStorage(el); }
    const arm = e.target.closest('[data-st-alrm]');
    if (arm) { const al = albumsById.get(arm.dataset.stAlrm); if (al) { await deleteTracks(al.items.slice()); } return drawStorage(el); }
    const flt = e.target.closest('[data-st-f]');
    if (flt) { el.dataset.f = flt.dataset.stF; return drawStorage(el); }
    const q = e.target.closest('[data-st-q]');
    if (q) { S.settings.shrinkKbps = +q.dataset.stQ; saveState(); return drawStorage(el); }
    if (e.target.closest('[data-st="auto"]')) { S.settings.shrinkNew = !S.settings.shrinkNew; saveState(); drawStorage(el); if (S.settings.shrinkNew) toast('New songs will be shrunk to phone size as they arrive', 2600); return; }
    if (e.target.closest('[data-st="stop"]')) { if (shrinkJob) shrinkJob.stop = true; return; }
    if (e.target.closest('[data-st="shrink-all"]')) return run(JSON.parse(el.dataset.shrinkable || '[]'));
    const sh = e.target.closest('[data-st-sh]'); if (sh) return run([sh.dataset.stSh]);
    const ash = e.target.closest('[data-st-alsh]'); if (ash) { const al = albumsById.get(ash.dataset.stAlsh); if (al) return run(al.items.slice()); }
  });
  drawStorage(el);
}
async function drawStorage(el) {
  const body = el.querySelector('#st-body');
  const sizes = new Map();
  let audioTotal = 0, coverTotal = 0;
  try {
    for (const [k, v] of await DB.entries('audio')) { const n = (v && v.size) || 0; sizes.set(k, n); audioTotal += n; }
    for (const [, v] of await DB.entries('covers')) coverTotal += (v && v.size) || 0;
  } catch { /* ignore */ }
  let est = {};
  try { est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : {}; } catch { /* ignore */ }
  const can = await Shrink.supported();
  const kbps = shrinkKbps();
  const f = el.dataset.f || 'all';
  const old = Date.now() - 90 * 864e5;
  const lastDay = new Map();
  for (const k of Object.keys(hist().days).sort()) for (const id of Object.keys(hist().days[k].s || {})) lastDay.set(id, k);
  const oldKey = ymd(new Date(old));
  const notRecent = (t) => (lastDay.get(t.id) || '') < oldKey && (t.addedAt || 0) < old;
  const cands = S.tracks.map((t) => ({ t, n: sizes.get(t.id) || 0, save: shrinkSaving(t, sizes.get(t.id) || 0, kbps) })).filter((x) => x.save > 0);
  const saveAll = cands.reduce((a, x) => a + x.save, 0);
  const onlyHere = cands.filter((x) => x.t.source !== 'computer').length;
  el.dataset.shrinkable = JSON.stringify(cands.sort((a, b) => b.save - a.save).map((x) => x.t.id));
  const pct = est.quota ? Math.max(2, (est.usage / est.quota) * 100) : 0;
  const chip = (k, l) => `<button class="chip ${f === k ? 'on' : ''}" data-st-f="${k}">${l}</button>`;
  const status = (t) => (t.source === 'computer' ? 'on computer' : '<span class="only-here">only here</span>');
  const songRow = ({ t, n }) => { const sv = can ? shrinkSaving(t, n, kbps) : 0;
    return `<div class="row">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${fmtBytes(n)}${t.shrunk ? ' · phone size' : ''} · ${status(t)}${t.playCount ? ` · ${plural(t.playCount, 'play')}` : ''}</div></div>${sv ? `<button class="icon-btn" data-st-sh="${t.id}" aria-label="Shrink to phone size" title="Save about ${fmtBytes(sv)}">${ic.shrink}</button>` : ''}<button class="icon-btn" data-st-rm="${t.id}" aria-label="Remove from phone">${ic.trash}</button></div>`; };
  let listHTML = '', more = '';
  if (f === 'albums') {
    const rows = S.albums.map((al) => { const n = al.items.reduce((a, id) => a + (sizes.get(id) || 0), 0); const sv = can ? al.items.reduce((a, id) => a + shrinkSaving(byId.get(id), sizes.get(id) || 0, kbps), 0) : 0; return { al, n, sv }; }).filter((x) => x.n).sort((a, b) => b.n - a.n);
    listHTML = rows.slice(0, 60).map(({ al, n, sv }) => `<div class="row">${coverHTML(albumCoverURL(al), 'xs')}<div class="t-text"><div class="t-title">${esc(al.title)}</div><div class="t-artist">${fmtBytes(n)} · ${plural(al.items.length, 'song')}${sv ? ` · could save ${fmtBytes(sv)}` : ''}</div></div>${sv ? `<button class="icon-btn" data-st-alsh="${al.id}" aria-label="Shrink album to phone size">${ic.shrink}</button>` : ''}<button class="icon-btn" data-st-alrm="${al.id}" aria-label="Remove album songs from phone">${ic.trash}</button></div>`).join('');
  } else {
    const list = S.tracks.filter((t) => (f === 'phone' ? t.source !== 'computer' : f === 'pc' ? t.source === 'computer' : f === 'never' ? !(t.playCount > 0) : f === 'old' ? notRecent(t) : true))
      .map((t) => ({ t, n: sizes.get(t.id) || 0 })).sort((a, b) => b.n - a.n);
    listHTML = list.slice(0, 60).map(songRow).join('');
    if (list.length > 60) more = `<p class="hint" style="margin:10px 8px">Showing the 60 biggest of ${list.length}.</p>`;
  }
  const busy = !!shrinkJob;
  body.innerHTML = `<div class="st-top"><div class="st-big dot">${fmtBytes(est.usage || audioTotal + coverTotal)}</div><span class="label">used${est.quota ? ` of ${fmtBytes(est.quota)} free for M3R4K1` : ''}</span>
      <div class="dotbar accent storage-bar" style="--fill:${pct}%"><div class="db-base"></div><div class="db-fill"></div></div>
      <div class="st-split"><div><b>${fmtBytes(audioTotal)}</b><span class="label">songs & sounds</span></div><div><b>${fmtBytes(coverTotal)}</b><span class="label">covers</span></div><div><b>${S.tracks.length}</b><span class="label">files</span></div></div></div>
    <div class="st-shrink">
      <div class="dc-head"><span class="label">Phone-size copies</span>${S.tracks.some((t) => t.shrunk) ? `<span class="label">${S.tracks.filter((t) => t.shrunk).length} shrunk</span>` : ''}</div>
      ${!can ? '<p class="hint" style="margin:0">This browser can\'t make phone-size copies. Chrome, Brave and Vanadium on Android can.</p>' : `
      <div class="st-save"><b class="dot">${saveAll ? fmtBytes(saveAll) : '0 MB'}</b><span>${saveAll ? `could be freed by shrinking ${plural(cands.length, 'song')}` : 'everything is already phone size'}</span></div>
      <div class="seg st-q">${SHRINK_KBPS.map(([k, l]) => `<button data-st-q="${k}" class="${kbps === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <p class="hint" style="margin:6px 2px 12px">${esc(SHRINK_KBPS.find((x) => x[0] === kbps)[1])}: ${kbps} kbps Opus, ${esc(SHRINK_KBPS.find((x) => x[0] === kbps)[2])}. Hard to tell apart on earbuds.</p>
      <div id="st-prog" class="st-prog" ${busy ? '' : 'hidden'}><div class="dotbar accent storage-bar"><div class="db-base"></div><div class="db-fill"></div></div><div class="st-prow"><span class="label" data-st-ptxt>Shrinking…</span><button class="btn small" data-st="stop">Stop</button></div></div>
      ${saveAll && !busy ? `<button class="btn primary block" data-st="shrink-all">${ic.shrink} Shrink ${plural(cands.length, 'song')}</button>` : ''}
      <div class="set-row" style="padding:12px 2px 0"><div class="sl"><b>Shrink new songs automatically</b><span>Songs you add or receive get a phone-size copy right after they arrive.</span></div><button class="toggle ${S.settings.shrinkNew ? 'on' : ''}" data-st="auto" aria-label="Shrink new songs automatically"></button></div>
      <p class="hint" style="margin:10px 2px 0">Songs <b>on computer</b> keep their full-quality original there. ${onlyHere ? `<b>${plural(onlyHere, 'song')}</b> ${onlyHere === 1 ? 'is' : 'are'} only on this phone: shrinking ${onlyHere === 1 ? 'it replaces its' : 'those replaces their'} only copy.` : ''} The song that's playing is skipped.</p>`}
    </div>
    <div class="chips st-chips">${chip('all', 'Biggest')}${chip('albums', 'Albums')}${chip('pc', 'On computer')}${chip('phone', 'Only here')}${chip('old', 'Not played in 3 months')}${chip('never', 'Never played')}</div>
    <div class="list">${listHTML || '<p class="hint" style="margin:10px">Nothing here.</p>'}</div>${more}`;
  if (shrinkJob) { shrinkJob.ui = el; }
}

// ---------------------------------------------------------------- backup: the whole phone library as one .m3r4k1 file
async function exportPhoneLibrary(how) {
  const FIELDS = ['id', 'title', 'artist', 'album', 'year', 'genre', 'description', 'format', 'duration', 'favorite', 'playCount', 'addedAt', 'albumId', 'albumArtist', 'trackNo', 'discNo', 'fp', 'kind', 'tags', 'lyrics'];
  toast('Packing your library…', 1500);
  const parts = [], files = [];
  let offset = 0;
  const add = (name, blob) => { files.push({ name, offset, size: blob.size, type: blob.type || 'application/octet-stream' }); parts.push(blob); offset += blob.size; };
  const tracks = [];
  for (const t of S.tracks) {
    const a = await DB.get('audio', t.id);
    if (!a) continue;
    const o = {};
    for (const k of FIELDS) if (t[k] !== undefined) o[k] = t[k];
    o.audioSize = a.size;
    add(`audio/${t.id}`, a);
    const c = await DB.get('covers', t.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`cover/${t.id}`, c); }
    tracks.push(o);
  }
  const ids = new Set(tracks.map((t) => t.id));
  const playlists = [];
  for (const p of S.playlists) {
    const o = { id: p.id, name: p.name, description: p.description || '', createdAt: p.createdAt, items: (p.items || []).filter((x) => isSec(x) || ids.has(x)), secs: p.secs || {}, added: (p.added || []).filter((x) => ids.has(x)) };
    if (p.smart) o.smart = p.smart;
    const c = await DB.get('covers', 'pl:' + p.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`plcover/${p.id}`, c); }
    playlists.push(o);
  }
  const albums = [];
  for (const a of S.albums) {
    const o = { id: a.id, title: a.title, artist: a.artist || '', year: a.year || '', genre: a.genre || '', description: a.description || '', createdAt: a.createdAt, items: (a.items || []).filter((x) => ids.has(x)) };
    const c = await DB.get('covers', 'al:' + a.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`alcover/${a.id}`, c); }
    albums.push(o);
  }
  const index = { format: 'm3r4k1-library', version: 1, app: APP_VERSION, exportedAt: new Date().toISOString(), computer: 'Phone', tracks, playlists, albums, tags: S.tags || [], soundBoard: S.soundBoard, musicBoard: S.musicBoard, files };
  const json = new TextEncoder().encode(JSON.stringify(index));
  const head = new Uint8Array(16);
  head.set([...'M3R4K1LB'].map((c) => c.charCodeAt(0)), 0);
  const dv = new DataView(head.buffer);
  dv.setUint32(8, 1, true); dv.setUint32(12, json.length, true);
  const blob = new Blob([head, json, ...parts], { type: 'application/octet-stream' });
  const name = `M3R4K1-phone-backup-${new Date().toISOString().slice(0, 10)}.m3r4k1`;
  if (how === 'share') {
    try {
      const file = new File([blob], name, { type: 'application/octet-stream' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'M3R4K1 backup' }); return; }
    } catch (err) { if (err && err.name === 'AbortError') return; }
    toast("Sharing a file this big isn't supported here, so it's saved to Downloads instead", 3200);
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 120000);
  toast(`Saved ${name} (${fmtBytes(blob.size)}) to Downloads`, 3500);
}
function backupSheet() {
  const only = S.tracks.filter((t) => t.source !== 'computer').length;
  actionSheet(`<span class="label">Back up this phone${only ? ` · ${plural(only, 'song')} only here` : ''}</span>`, [
    { label: 'Save to Downloads', icon: ic.install, act: () => exportPhoneLibrary('save') },
    { label: 'Share… (Drive, Telegram, email)', icon: ic.receive, act: () => exportPhoneLibrary('share') },
  ]);
}

// ---------------------------------------------------------------- sound: equalizer (only wired in once you turn it on) + a listening tap for Glyph mode
const EQ_FREQS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQ_PRESETS = {
  flat: ['Flat', [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  bass: ['Bass boost', [7, 6, 5, 3, 1, 0, 0, 0, 0, 0]],
  deep: ['Deep bass', [9, 8, 6, 3, 0, -1, -1, 0, 0, 0]],
  treble: ['Treble', [0, 0, 0, 0, 0, 1, 2, 4, 5, 6]],
  vocal: ['Vocal', [-2, -2, -1, 1, 3, 4, 4, 2, 0, -1]],
  pop: ['Pop', [-1, 0, 2, 3, 4, 3, 1, 0, 0, -1]],
  rock: ['Rock', [5, 4, 2, 0, -1, 0, 2, 3, 4, 4]],
  electronic: ['Electronic', [6, 5, 2, 0, -2, 1, 0, 2, 4, 5]],
  acoustic: ['Acoustic', [3, 3, 2, 1, 1, 1, 2, 3, 3, 2]],
  loudness: ['Loudness', [5, 3, 0, 0, -1, 0, 0, 0, 3, 5]],
  night: ['Night (soft)', [-2, -1, 0, 0, 0, 0, -1, -2, -3, -4]],
};
function eqSettings() {
  const d = { on: false, preset: 'flat', gains: EQ_PRESETS.flat[1].slice(), bass: 0 };
  const e = S.settings.eq || {};
  return { ...d, ...e, gains: Array.isArray(e.gains) && e.gains.length === 10 ? e.gains : d.gains };
}
const snd = {
  ctx: null, src: null, pre: null, bands: [], bassNode: null, an: null, freq: null, tap: null, tapStream: null, routed: false, ok: true,
  context() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    this.an = this.ctx.createAnalyser();
    this.an.fftSize = 2048; this.an.smoothingTimeConstant = 0.72; this.an.minDecibels = -88; this.an.maxDecibels = -12;
    this.freq = new Uint8Array(this.an.frequencyBinCount);
    return this.ctx;
  },
  // the equalizer: the music now goes through Web Audio (only from the moment you turn it on)
  route() {
    if (this.routed || !this.ok) return;
    try {
      const ctx = this.context();
      if (this.tap) { try { this.tap.disconnect(); } catch { /* gone */ } this.tap = null; }
      this.src = ctx.createMediaElementSource(audio);
      this.pre = ctx.createGain();
      this.bands = EQ_FREQS.map((f, i) => {
        const b = ctx.createBiquadFilter();
        b.type = i === 0 ? 'lowshelf' : i === EQ_FREQS.length - 1 ? 'highshelf' : 'peaking';
        b.frequency.value = f; b.Q.value = 1.1; b.gain.value = 0;
        return b;
      });
      this.bassNode = ctx.createBiquadFilter();
      this.bassNode.type = 'lowshelf'; this.bassNode.frequency.value = 90; this.bassNode.gain.value = 0;
      let n = this.src;
      for (const node of [this.pre, ...this.bands, this.bassNode, this.an]) { n.connect(node); n = node; }
      n.connect(ctx.destination);
      this.routed = true;
      this.apply();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch (err) { this.ok = false; console.warn('Web Audio unavailable', err); }
  },
  // Glyph mode only listens: a copy of the sound, the music itself plays exactly as before
  listen() {
    if (this.routed) return true;
    try {
      const ctx = this.context();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const cap = audio.captureStream ? audio.captureStream() : null;
      if (!cap || !cap.getAudioTracks().length) return false;
      if (this.tapStream !== cap || !this.tap) {
        if (this.tap) { try { this.tap.disconnect(); } catch { /* gone */ } }
        this.tap = ctx.createMediaStreamSource(cap); this.tapStream = cap;
        this.tap.connect(this.an);
      }
      return true;
    } catch { return false; }
  },
  apply() {
    if (!this.routed) return;
    const e = eqSettings();
    const gains = e.on ? e.gains : EQ_PRESETS.flat[1];
    const bass = e.on ? e.bass : 0;
    const t = this.ctx.currentTime;
    this.bands.forEach((b, i) => b.gain.setTargetAtTime(gains[i], t, 0.03));
    this.bassNode.gain.setTargetAtTime(bass, t, 0.03);
    const peak = Math.max(0, ...gains) + bass * 0.7;
    this.pre.gain.setTargetAtTime(Math.pow(10, -(peak * 0.55) / 20), t, 0.03);
  },
};
// keep the sound going: wake the audio engine whenever music plays or the app comes back
audio.addEventListener('play', () => {
  if (eqSettings().on) snd.route();
  if (snd.ctx && snd.ctx.state !== 'running') snd.ctx.resume().catch(() => {});
  if (glyph) { snd.listen(); glyphTick(); }
});
document.addEventListener('visibilitychange', () => { if (snd.ctx && snd.ctx.state !== 'running' && !audio.paused) snd.ctx.resume().catch(() => {}); });
function setEq(patch) { S.settings.eq = { ...eqSettings(), ...patch }; if (S.settings.eq.on) snd.route(); snd.apply(); saveState(); }
function eqSheet() {
  const el = openLayer(`<h2 class="sheet-title">Sound</h2><div id="eq-body"></div>
    <div class="foot-btns"><button class="btn" data-x="reset">Reset</button><button class="btn primary" data-x="done">Done</button></div>`);
  const draw = () => {
    const e = eqSettings();
    el.querySelector('#eq-body').innerHTML = `
      <div class="set-row" style="border:none;padding-top:0"><div class="sl"><b>Equalizer</b><span>Shapes everything that plays, songs and sounds</span></div><button class="toggle ${e.on ? 'on' : ''}" data-eq="toggle" aria-label="Equalizer"></button></div>
      <div class="eq-presets">${Object.entries(EQ_PRESETS).map(([k, [l]]) => `<button class="chip ${e.on && e.preset === k ? 'on' : ''}" data-eqp="${k}">${l}</button>`).join('')}${e.preset === 'custom' && e.on ? '<button class="chip on">Custom</button>' : ''}</div>
      <div class="eq-bands ${e.on ? '' : 'off'}">${EQ_FREQS.map((f, i) => `<div class="eq-band"><span class="eq-db">${e.gains[i] > 0 ? '+' : ''}${e.gains[i]}</span><input type="range" class="eq-v" min="-12" max="12" step="1" value="${e.gains[i]}" data-band="${i}" aria-label="${f} Hz" /><span class="label">${f >= 1000 ? f / 1000 + 'k' : f}</span></div>`).join('')}</div>
      <div class="eq-bass ${e.on ? '' : 'off'}"><div class="sl"><b>Bass boost</b><span class="hint">Extra low end on top</span></div><input type="range" min="0" max="12" step="1" value="${e.bass}" data-bass="1" aria-label="Bass boost" /><span class="eq-bass-n">+${e.bass}</span></div>
      ${snd.ok ? '' : '<p class="err-box">This browser doesn\'t allow the equalizer.</p>'}`;
  };
  draw();
  el.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-eq="toggle"]')) { setEq({ on: !eqSettings().on }); return draw(); }
    const p = ev.target.closest('[data-eqp]');
    if (p) { setEq({ on: true, preset: p.dataset.eqp, gains: EQ_PRESETS[p.dataset.eqp][1].slice() }); return draw(); }
    if (ev.target.closest('[data-x="reset"]')) { setEq({ preset: 'flat', gains: EQ_PRESETS.flat[1].slice(), bass: 0 }); return draw(); }
    if (ev.target.closest('[data-x="done"]')) { closeTop(); renderNP(); }
  });
  el.addEventListener('input', (ev) => {
    const b = ev.target.closest('[data-band]');
    if (b) {
      const g = eqSettings().gains.slice(); g[+b.dataset.band] = +b.value;
      setEq({ on: true, preset: 'custom', gains: g });
      b.parentElement.querySelector('.eq-db').textContent = (+b.value > 0 ? '+' : '') + b.value;
      $$('.eq-presets .chip', el).forEach((c) => c.classList.remove('on'));
      el.querySelector('.eq-bands').classList.remove('off');
      return;
    }
    if (ev.target.closest('[data-bass]')) { setEq({ on: true, bass: +ev.target.value }); el.querySelector('.eq-bass-n').textContent = '+' + ev.target.value; el.querySelector('.eq-bass').classList.remove('off'); }
  });
  el.addEventListener('change', () => draw());
}

// ---------------------------------------------------------------- Glyph mode: the whole screen dances (dots, like the computer)
const GLYPH_STYLES = [['bars', 'Bars'], ['ring', 'Ring'], ['wave', 'Wave']];
let glyph = null; // { el, raf, wake, idle }
const gv = { bands: new Float32Array(32), peaks: new Float32Array(32), hist: new Float32Array(48), last: 0, live: false };
function glyphSample() {
  const N = gv.bands.length;
  let ok = false;
  if (snd.an && !audio.paused) {
    snd.an.getByteFrequencyData(snd.freq);
    let any = 0;
    const nyq = snd.ctx.sampleRate / 2, bins = snd.freq.length;
    for (let i = 0; i < N; i++) {
      const f0 = 40 * Math.pow(16000 / 40, i / N), f1 = 40 * Math.pow(16000 / 40, (i + 1) / N);
      const a = Math.floor((f0 / nyq) * bins), b = Math.max(a + 1, Math.floor((f1 / nyq) * bins));
      let m = 0;
      for (let k = a; k < b && k < bins; k++) m = Math.max(m, snd.freq[k]);
      any += m;
      const v = Math.min(1, Math.pow(m / 255, 1.4) * (1 + (i / N) * 0.6));
      gv.bands[i] += (v - gv.bands[i]) * (v > gv.bands[i] ? 0.55 : 0.18);
    }
    ok = any > 0;
  }
  if (!ok) {
    // no sound data (paused, or this browser won't share it): a calm breathing pattern
    const t = performance.now() / 1000, playing = !audio.paused;
    for (let i = 0; i < N; i++) {
      const v = playing ? 0.18 + 0.16 * Math.sin(t * 2.2 + i * 0.45) * Math.sin(t * 0.9 + i * 0.13) + 0.08 * Math.sin(t * 5 + i) : 0.02;
      gv.bands[i] += (Math.max(0, v) - gv.bands[i]) * 0.2;
    }
  }
  for (let i = 0; i < N; i++) gv.peaks[i] = Math.max(gv.peaks[i] - 0.01, gv.bands[i]);
  let e = 0; for (let i = 0; i < N; i++) e += gv.bands[i]; e /= N;
  gv.hist.copyWithin(0, 1); gv.hist[gv.hist.length - 1] = Math.min(1, e * 1.6);
}
function glyphColors() { const cs = getComputedStyle(document.documentElement); return { acc: cs.getPropertyValue('--accent').trim() || '#d71921' }; }
async function glyphWake() { try { if ('wakeLock' in navigator && glyph && !glyph.wake && document.visibilityState === 'visible') glyph.wake = await navigator.wakeLock.request('screen'); } catch { /* not allowed */ } }
function openGlyphMode() {
  if (glyph) return;
  const el = openLayer(`<div class="gly"><canvas id="gly-cv"></canvas><div class="gly-cover" id="gly-cover"></div>
      <div class="gly-clock" id="gly-clock"></div>
      <div class="gly-info"><div class="gly-title" id="gly-title"></div><div class="gly-sub" id="gly-sub"></div></div>
      <div class="gly-bar"><div class="gly-styles">${GLYPH_STYLES.map(([k, l]) => `<button data-gs="${k}">${l}</button>`).join('')}</div>
        <div class="gly-ctl"><button class="circ-btn" data-gx="prev" aria-label="Previous">${ic.prev}</button><button class="play-btn" data-gx="play" id="gly-play" aria-label="Play or pause"></button><button class="circ-btn" data-gx="next" aria-label="Next">${ic.next}</button><button class="circ-btn" data-gx="close" aria-label="Close">${ic.x}</button></div></div></div>`,
  { type: 'full', cls: 'glyph-layer', onClose: () => { if (glyph) { cancelAnimationFrame(glyph.raf); if (glyph.wake) glyph.wake.release().catch(() => {}); } glyph = null; } });
  glyph = { el, raf: 0, wake: null };
  snd.listen();
  el.addEventListener('click', (e) => {
    const s = e.target.closest('[data-gs]');
    if (s) { S.settings.glyphStyle = s.dataset.gs; saveState(); return glyphInfo(); }
    const b = e.target.closest('[data-gx]');
    if (b) {
      if (b.dataset.gx === 'close') return closeTop();
      if (b.dataset.gx === 'play') { togglePlay(); return setTimeout(glyphInfo, 50); }
      if (b.dataset.gx === 'next') return next();
      if (b.dataset.gx === 'prev') return prev();
    }
    // tap anywhere: show or hide the buttons
    el.querySelector('.gly').classList.toggle('idle');
  });
  glyphInfo();
  glyphWake();
  setTimeout(() => glyph && glyph.el.querySelector('.gly').classList.add('idle'), 3500);
  glyphTick();
}
document.addEventListener('visibilitychange', () => { if (glyph && document.visibilityState === 'visible') { glyph.wake = null; glyphWake(); } });
function glyphInfo() {
  if (!glyph) return;
  const t = currentTrack(), st = S.settings.glyphStyle || 'bars';
  glyph.el.querySelectorAll('[data-gs]').forEach((b) => b.classList.toggle('on', b.dataset.gs === st));
  glyph.el.querySelector('.gly').dataset.style = st;
  $('#gly-title').textContent = t ? shownTitle(t) : 'Nothing playing';
  $('#gly-sub').textContent = t ? `${t.artist || 'Unknown artist'}${t.album ? ' · ' + t.album : ''}` : '';
  $('#gly-play').innerHTML = audio.paused ? ic.play : ic.pause;
  $('#gly-cover').innerHTML = st === 'ring' && t ? trackCover(t) : '';
}
audio.addEventListener('play', () => glyphInfo());
audio.addEventListener('pause', () => glyphInfo());
function glyphTick() {
  if (!glyph) return;
  cancelAnimationFrame(glyph.raf);
  const frame = () => {
    if (!glyph) return;
    glyphSample();
    glyphDraw();
    glyph.raf = requestAnimationFrame(frame);
  };
  glyph.raf = requestAnimationFrame(frame);
}
function glyphDraw() {
  const cv = document.getElementById('gly-cv');
  if (!cv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
  if (!W || !H) return;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'), c = glyphColors();
  g.clearRect(0, 0, W, H);
  const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); };
  const d = new Date(); const ck = $('#gly-clock'); if (ck) ck.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  const st = S.settings.glyphStyle || 'bars', N = gv.bands.length, OFF = '#1c1c1c', ON = '#f2f2f2';
  if (st === 'bars') {
    const cols = 16, rows = Math.max(10, Math.floor((H * 0.5) / (W / 18)));
    const gx = W / (cols + 2), gy = (H * 0.5) / rows, r = Math.min(gx, gy) * 0.32, base = H * 0.62;
    for (let i = 0; i < cols; i++) {
      const j = Math.min(N - 1, Math.floor((i / cols) * N)), lit = Math.round(gv.bands[j] * rows), pk = Math.round(gv.peaks[j] * rows);
      for (let k = 0; k < rows; k++) dot(gx * (i + 1.5), base - gy * k, r, k < lit ? (k >= rows * 0.75 ? c.acc : ON) : k === pk && pk > 0 ? c.acc : OFF);
    }
  } else if (st === 'wave') {
    const cols = 20, rows = 15, gx = W / cols, gy = (H * 0.46) / rows, r = Math.min(gx, gy) * 0.34, mid = (rows - 1) / 2, top = H * 0.14;
    for (let i = 0; i < cols; i++) {
      const v = gv.hist[Math.floor((i / cols) * gv.hist.length)], h = Math.round(v * mid * 1.2);
      for (let k = 0; k < rows; k++) { const dd = Math.abs(k - mid); dot(gx * (i + 0.5), top + gy * (k + 0.5), r, dd <= h ? (dd === h && h >= 2 ? c.acc : ON) : OFF); }
    }
  } else {
    const cx = W / 2, cy = H * 0.38, R0 = W * 0.2, step = W * 0.032, spokes = 64, r = step * 0.3;
    for (let s = 0; s < spokes; s++) {
      const i = Math.floor(((s < spokes / 2 ? s : spokes - 1 - s) / (spokes / 2)) * N * 0.85), n = Math.round(gv.bands[i] * 8), a = (s / spokes) * Math.PI * 2 - Math.PI / 2;
      for (let k = 0; k < 8; k++) { const rr = R0 + k * step; dot(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r, k < n ? (k === n - 1 && n >= 5 ? c.acc : ON) : OFF); }
    }
  }
}

// ---------------------------------------------------------------- now playing (full screen)
let npOpen = false;
function openNowPlaying() {
  if (!currentTrack() || npOpen) return;
  npOpen = true;
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-np="close" aria-label="Close">${ic.down}</button><span class="label">Now playing</span><button class="icon-btn" data-np="more" aria-label="More">${ic.more}</button></div><div id="np-body"></div>`,
    { type: 'full', onClose: () => { npOpen = false; } });
  el.addEventListener('click', npClick);
  el.addEventListener('input', (e) => {
    if (e.target.id === 'amb-vol') { S.settings.ambVol = e.target.value / 100; amb.applyVol(); return; }
    if (e.target.id !== 'np-seekbar') return;
    seeking = true;
    const d = audio.duration || 0;
    e.target.parentElement.style.setProperty('--fill', `${e.target.value / 10}%`);
    $('#np-cur').textContent = fmt((e.target.value / 1000) * d);
  });
  el.addEventListener('change', (e) => {
    if (e.target.id === 'amb-vol') return saveState();
    if (e.target.id !== 'np-seekbar') return;
    const d = audio.duration || 0;
    if (d && loadedQid) audio.currentTime = (e.target.value / 1000) * d;
    seeking = false; updateProgress();
  });
  renderNP();
}
function renderNP() {
  const body = document.getElementById('np-body');
  if (!body) return;
  const t = currentTrack();
  if (!t) { closeTop(); return; }
  const rp = S.settings.repeat;
  const upNext = S.queue.slice(S.queueIndex + 1, S.queueIndex + 5);
  const ly = t.lyrics ? parseLrc(t.lyrics) : null;
  body.innerHTML = `${trackCover(t, 'np-cover')}
    <div class="np-titlerow"><div style="flex:1;min-width:0"><div class="np-title">${esc(shownTitle(t))}</div><div class="np-artist">${esc(t.artist || 'Unknown artist')}${t.album ? ' · ' + esc(t.album) : ''}</div></div>
      <button class="icon-btn ${t.favorite ? 'fav-on' : ''}" data-np="fav" aria-label="Favorite">${t.favorite ? ic.heartFill : ic.heart}</button></div>
    <div class="np-seek"><div class="dotbar"><div class="db-base"></div><div class="db-fill"></div><input type="range" id="np-seekbar" min="0" max="1000" value="0" aria-label="Seek" /></div>
      <div class="np-times"><span class="time" id="np-cur">0:00</span><span class="time dur" id="np-dur">0:00</span></div></div>
    <div class="np-controls">
      <button class="icon-btn ${S.settings.shuffle ? 'on' : ''}" data-np="shuffle" aria-label="Shuffle">${ic.shuffle}</button>
      <button class="circ-btn" data-np="prev" aria-label="Previous">${ic.prev}</button>
      <button class="play-btn" data-np="play" id="np-play" aria-label="Play or pause">${audio.paused ? ic.play : ic.pause}</button>
      <button class="circ-btn" data-np="next" aria-label="Next">${ic.next}</button>
      <button class="icon-btn ${rp !== 'off' ? 'on' : ''}" data-np="repeat" aria-label="Repeat">${rp === 'one' ? ic.repeat1 : ic.repeat}</button>
    </div>
    <div class="np-extras">
      <button class="pill-btn ${sleep ? 'on' : ''}" data-np="sleep">${ic.moon}<span data-sleep-label>${esc(sleepLabel())}</span></button>
      <button class="pill-btn ${amb.id ? 'on' : ''}" data-np="amb">${ic.rain}<span data-amb-label>${esc(amb.id && byId.get(amb.id) ? byId.get(amb.id).title : 'Sound underneath')}</span></button>
      <button class="pill-btn ${eqSettings().on ? 'on' : ''}" data-np="eq">${ic.eq}<span>${eqSettings().on ? (EQ_PRESETS[eqSettings().preset] || ['Custom'])[0] : 'Equalizer'}</span></button>
      <button class="pill-btn" data-np="glyph">${ic.glyph}<span>Glyph</span></button>
      <button class="pill-btn ${looper.wants() ? 'on' : ''}" data-np="loop">${ic.repeat1}<span data-loop-label>${esc(loopLabel())}</span></button>
    </div>
    ${ambBoxHTML()}
    ${lyricsCardHTML(t, ly)}
    <div class="np-widgets">
      <div class="w-circle">${ringSVG('np-ring')}<div class="inner"><span class="w-big" id="np-elapsed">0:00</span><span class="label">of ${fmt(t.duration)}</span></div></div>
      <div class="w-circle red"><div class="inner"><span class="w-big">${String(t.playCount || 0).padStart(2, '0')}</span><span class="label">Plays</span></div></div>
    </div>
    <div class="fact"><div class="fact-foot"><span class="label">About this track</span><button class="icon-btn" data-np="edit" aria-label="Edit">${ic.edit}</button></div>
      ${t.description ? `<p>${esc(t.description)}</p>` : '<p class="muted">No description yet. Tap the pencil to write one.</p>'}
      <div class="rule"></div><div class="fact-foot"><span class="t">${esc(t.format || '')} · ${fmt(t.duration)}</span>${t.genre ? `<span class="label">${esc(t.genre)}</span>` : ''}</div></div>
    <div class="fact"><div class="fact-foot"><span class="label">Up next</span><button class="icon-btn" data-np="queue" aria-label="Open queue">${ic.queue}</button></div>
      <div style="margin-top:8px">${upNext.length ? upNext.map((q, k) => { const u = byId.get(q.id); return u ? `<div class="row" data-qjump="${S.queueIndex + 1 + k}">${trackCover(u, 'xs')}<div class="t-text"><div class="t-title">${esc(u.title)}</div><div class="t-artist">${esc(u.artist || 'Unknown artist')}</div></div></div>` : ''; }).join('') : '<p class="hint">Nothing queued after this.</p>'}</div></div>`;
  updateProgress();
  npLyShown = -2;
  setTimeout(() => npLyricsTick(true), 0);
}
// lyrics under the cover, like Spotify: a card that follows the song; tap the arrows for full screen
const lyLines = (ly) => ly.lines.map((l, i) => `<p class="ly-line" data-li="${i}"${l.t != null ? ` data-t="${l.t}"` : ''}>${l.text ? esc(l.text) : '· · ·'}</p>`).join('');
function lyricsCardHTML(t, ly) {
  if (!ly || !ly.lines.length) return `<div class="ly-card empty"><div class="ly-card-head"><span class="label">Lyrics</span></div><p>No lyrics for this song yet.</p><button class="btn sm" data-np="ly-add">${ic.lyrics} Add lyrics</button></div>`;
  return `<div class="ly-card"><div class="ly-card-head"><span class="label">Lyrics${ly.synced ? '' : ' · not timed'}</span><button class="icon-btn" data-np="ly-full" aria-label="Full screen">${ic.expand}</button></div>
    <div class="np-lyrics ${ly.synced ? 'synced' : 'plain'}" data-lybox="card">${lyLines(ly)}</div></div>`;
}
let npLyShown = -2, lyFull = null;
function npLyricsTick(force) {
  const t = currentTrack();
  const boxes = $$('[data-lybox]');
  if (!boxes.length || !t || !t.lyrics) return;
  const ly = parseLrc(t.lyrics);
  if (!ly.synced) return;
  const i = lyricIndex(ly, audio.currentTime || 0);
  if (i === npLyShown && !force) return;
  npLyShown = i;
  for (const box of boxes) {
    box.querySelectorAll('.ly-line').forEach((el) => { const k = +el.dataset.li; el.classList.toggle('on', k === i); el.classList.toggle('past', k < i); });
    const el = box.querySelector(`.ly-line[data-li="${i}"]`);
    if (el && !box.dataset.touched) box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: force ? 'auto' : 'smooth' });
  }
}
// when you scroll the lyrics yourself they stop following for a few seconds
document.addEventListener('touchstart', (e) => { const b = e.target.closest && e.target.closest('[data-lybox]'); if (b) { b.dataset.touched = '1'; clearTimeout(b._t); } }, { passive: true });
document.addEventListener('touchend', (e) => { const b = e.target.closest && e.target.closest('[data-lybox]'); if (b) { clearTimeout(b._t); b._t = setTimeout(() => { delete b.dataset.touched; npLyricsTick(true); }, 3500); } }, { passive: true });
function openLyricsFull() {
  const t = currentTrack();
  if (!t || !t.lyrics) return;
  const ly = parseLrc(t.lyrics);
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-lf="close" aria-label="Close">${ic.down}</button><div class="lf-head"><b>${esc(shownTitle(t))}</b><span class="label">${esc(t.artist || '')}</span></div><button class="icon-btn" data-lf="play" aria-label="Play or pause" id="lf-play">${audio.paused ? ic.play : ic.pause}</button></div>
    <div class="np-lyrics full ${ly.synced ? 'synced' : 'plain'}" data-lybox="full">${lyLines(ly)}</div>`, { type: 'full', cls: 'ly-layer', onClose: () => { lyFull = null; } });
  lyFull = el;
  el.addEventListener('click', (e) => {
    const l = e.target.closest('.ly-line[data-t]');
    if (l) { audio.currentTime = +l.dataset.t; if (audio.paused) audio.play().catch(() => {}); return npLyricsTick(true); }
    const b = e.target.closest('[data-lf]');
    if (!b) return;
    if (b.dataset.lf === 'close') return closeTop();
    if (b.dataset.lf === 'play') { togglePlay(); setTimeout(() => { const p = $('#lf-play'); if (p) p.innerHTML = audio.paused ? ic.play : ic.pause; }, 60); }
  });
  npLyShown = -2;
  setTimeout(() => npLyricsTick(true), 30);
}
function npClick(e) {
  const j = e.target.closest('[data-qjump]');
  if (j) return loadIndex(+j.dataset.qjump);
  const b = e.target.closest('[data-np]');
  const lyl = e.target.closest('[data-lybox] .ly-line[data-t]');
  if (lyl) { audio.currentTime = +lyl.dataset.t; if (audio.paused) audio.play().catch(() => {}); return npLyricsTick(true); }
  if (!b) { if (e.target.closest('.np-cover')) { const t = currentTrack(); if (t) editTrackSheet(t.id); } return; }
  const t = currentTrack();
  switch (b.dataset.np) {
    case 'ly-add': return t && editTrackSheet(t.id, { focus: 'lyrics' });
    case 'ly-full': return openLyricsFull();
    case 'eq': return eqSheet();
    case 'glyph': return openGlyphMode();
    case 'close': return closeTop();
    case 'play': return togglePlay();
    case 'next': return next();
    case 'prev': return prev();
    case 'fav': return t && toggleFav(t.id);
    case 'edit': return t && editTrackSheet(t.id);
    case 'more': return t && trackMenu(t, 'np', S.queueIndex);
    case 'shuffle': S.settings.shuffle = !S.settings.shuffle; shuffleHistory = []; saveState(); renderNP(); return toast(S.settings.shuffle ? 'Shuffle on' : 'Shuffle off', 1200);
    case 'repeat': S.settings.repeat = { off: 'all', all: 'one', one: 'off' }[S.settings.repeat]; saveState(); renderNP(); return toast({ off: 'Repeat off', all: 'Repeat queue', one: 'Repeat this song' }[S.settings.repeat], 1200);
    case 'queue': closeTop(); view.tab = 'queue'; renderTabs(); return renderMain();
    case 'loop': return loopSheet();
    case 'sleep': return sleepSheet();
    case 'amb': return ambSheet();
    case 'amb-stop': return amb.stop();
  }
}

// ---------------------------------------------------------------- pick exactly what to get or send (albums, playlists, songs, sounds)
// idx: { tracks, playlists, albums, files? }, have(id) → already in this library, sizeOf(id) → bytes
// returns a controller; onDone(selection) gets { trackIds, playlistIds, albumIds }
function musicPicker(host, idx, { mode = 'get', have = () => false, sizeOf = () => 0, onDone, onCount } = {}) {
  const tracks = idx.tracks || [];
  const byIdP = new Map(tracks.map((t) => [t.id, t]));
  const isSnd = (t) => t && t.kind === 'sound';
  const pick = new Set(), pickPl = new Set(), pickAl = new Set();
  const open = { songs: false, sounds: false };
  let q = '';
  const LIMIT = 150;
  const avail = (id) => byIdP.has(id) && !(mode === 'get' && have(id));
  const songIds = (items) => (items || []).filter((id) => typeof id === 'string' && id[0] !== '§' && byIdP.has(id));
  const fmtSize = (n) => (n ? fmtBytes(n) : '');
  const total = () => { let b = 0, n = 0; for (const id of pick) if (avail(id)) { n++; b += sizeOf(id); } return { n, b }; };
  const match = (...xs) => !q || xs.some((x) => String(x || '').toLowerCase().includes(q));
  const groupState = (ids) => { const a = ids.filter(avail); if (!a.length) return 'none'; const k = a.filter((id) => pick.has(id)).length; return k === 0 ? 'off' : k === a.length ? 'on' : 'some'; };
  const box = (st) => `<span class="pk-box ${st}">${st === 'on' ? '✓' : st === 'some' ? '–' : ''}</span>`;
  function groupRow(kind, o, name, sub, ids) {
    const fresh = ids.filter(avail);
    const st = kind === 'pl' ? (pickPl.has(o.id) ? 'on' : groupState(ids)) : kind === 'al' ? (pickAl.has(o.id) ? 'on' : groupState(ids)) : groupState(ids);
    const note = mode === 'get' ? (fresh.length ? `${plural(fresh.length, ids.length === fresh.length ? 'song' : 'new song')} · ${fmtSize(fresh.reduce((s, id) => s + sizeOf(id), 0))}` : 'you have all of it')
      : `${plural(ids.length, 'song')} · ${fmtSize(ids.reduce((s, id) => s + sizeOf(id), 0))}`;
    return `<div class="pk-row ${fresh.length || kind !== 'al' ? '' : 'dim'}" data-pk="${kind}" data-id="${esc(o.id)}">${box(st)}<span class="pk-name">${esc(name)}${sub ? `<i>${esc(sub)}</i>` : ''}</span><span class="pk-sub">${note}</span></div>`;
  }
  function songRow(t) {
    const had = mode === 'get' && have(t.id);
    return `<div class="pk-row ${had ? 'dim' : ''}" data-pk="t" data-id="${esc(t.id)}">${box(had ? 'none' : pick.has(t.id) ? 'on' : 'off')}<span class="pk-name">${esc(t.title || 'Untitled')}<i>${esc(t.artist || '')}</i></span><span class="pk-sub">${had ? 'have it' : fmtSize(sizeOf(t.id))}</span></div>`;
  }
  function render() {
    const scroll = host.scrollTop;
    const music = tracks.filter((t) => !isSnd(t) && match(t.title, t.artist, t.album));
    const sounds = tracks.filter((t) => isSnd(t) && match(t.title, t.artist, t.genre));
    const als = (idx.albums || []).filter((a) => match(a.title, a.artist));
    const pls = (idx.playlists || []).filter((p) => match(p.name));
    const allIds = tracks.map((t) => t.id);
    const musicIds = tracks.filter((t) => !isSnd(t)).map((t) => t.id), soundIds = tracks.filter(isSnd).map((t) => t.id);
    const sec = (title, n, body) => n ? `<div class="pk-sec"><span class="label">${title}</span><span class="label">${n}</span></div>${body}` : '';
    const list = (key, arr) => {
      const shown = open[key] || q ? arr : arr.slice(0, LIMIT);
      return shown.map(songRow).join('') + (shown.length < arr.length ? `<button class="link-btn" data-pkmore="${key}">Show all ${arr.length}</button>` : '');
    };
    host.innerHTML = `<input class="pk-search" type="search" placeholder="Search songs, artists, albums…" value="${esc(q)}" />
      ${q ? '' : `<div class="pk-quick">${groupRow('all', { id: 'all' }, mode === 'get' ? 'Everything new' : 'Everything', '', allIds)}
        ${soundIds.length && musicIds.length ? groupRow('allmusic', { id: 'm' }, 'All music', '', musicIds) + groupRow('allsounds', { id: 's' }, 'All sounds', '', soundIds) : ''}</div>`}
      ${sec('Albums', als.length, als.map((a) => groupRow('al', a, a.title, a.artist, songIds(a.items))).join(''))}
      ${sec('Playlists', pls.length, pls.map((p) => groupRow('pl', p, p.name, '', songIds(p.items))).join(''))}
      ${sec('Songs', music.length, list('songs', music))}
      ${sec('Sounds', sounds.length, list('sounds', sounds))}
      ${!music.length && !sounds.length && !als.length && !pls.length ? '<p class="hint" style="text-align:center;margin:24px 0">Nothing matches</p>' : ''}`;
    host.scrollTop = scroll;
    const inp = host.querySelector('.pk-search');
    inp.addEventListener('input', () => { q = inp.value.trim().toLowerCase(); const pos = inp.selectionStart; render(); const i2 = host.querySelector('.pk-search'); i2.focus(); try { i2.setSelectionRange(pos, pos); } catch { /* type=search */ } });
    count();
  }
  function count() { const t = total(); if (onCount) onCount(t.n, t.b, pickPl.size, pickAl.size); }
  const toggleIds = (ids, on) => { for (const id of ids.filter(avail)) on ? pick.add(id) : pick.delete(id); };
  host.addEventListener('click', (e) => {
    const more = e.target.closest('[data-pkmore]');
    if (more) { open[more.dataset.pkmore] = true; return render(); }
    const r = e.target.closest('[data-pk]');
    if (!r) return;
    const k = r.dataset.pk, id = r.dataset.id;
    if (k === 't') { if (!avail(id)) return; pick.has(id) ? pick.delete(id) : pick.add(id); }
    else {
      let ids;
      if (k === 'all') ids = tracks.map((t) => t.id);
      else if (k === 'allmusic') ids = tracks.filter((t) => !isSnd(t)).map((t) => t.id);
      else if (k === 'allsounds') ids = tracks.filter(isSnd).map((t) => t.id);
      else if (k === 'al') ids = songIds(((idx.albums || []).find((a) => a.id === id) || {}).items);
      else ids = songIds(((idx.playlists || []).find((p) => p.id === id) || {}).items);
      const st = k === 'pl' && pickPl.has(id) ? 'on' : k === 'al' && pickAl.has(id) ? 'on' : groupState(ids);
      const on = st !== 'on';
      toggleIds(ids, on);
      if (k === 'pl') on ? pickPl.add(id) : pickPl.delete(id);
      if (k === 'al') on ? pickAl.add(id) : pickAl.delete(id);
      if (k === 'all' || k === 'allmusic' || k === 'allsounds') { if (!on) { pickPl.clear(); pickAl.clear(); } }
    }
    render();
  });
  render();
  return {
    selection: () => ({ trackIds: [...pick].filter(avail), playlistIds: [...pickPl], albumIds: [...pickAl] }),
    total, render,
    done: () => onDone && onDone({ trackIds: [...pick].filter(avail), playlistIds: [...pickPl], albumIds: [...pickAl] }),
  };
}
// the part of an index that a selection asks for (albums come along when all their songs are there)
function pickedIndex(idx, sel, have = () => false) {
  const want = new Set(sel.trackIds);
  const got = (id) => want.has(id) || have(id);
  return {
    ...idx,
    tracks: idx.tracks.filter((t) => want.has(t.id)),
    playlists: (idx.playlists || []).filter((p) => sel.playlistIds.includes(p.id)),
    albums: (idx.albums || []).filter((a) => sel.albumIds.includes(a.id) || ((a.items || []).length && a.items.every(got) && a.items.some((id) => want.has(id)))),
    soundBoard: undefined, musicBoard: undefined,
  };
}

// read the relay (TURN) settings someone pastes: the ICE servers list from Metered/Open Relay, Cloudflare or any other
function parseTurn(text) {
  let v;
  try { v = JSON.parse(String(text).trim().replace(/^[^[{]*/, '').replace(/[^\]}]*$/, '')); } catch { return null; }
  if (v && !Array.isArray(v)) v = v.iceServers || [v];
  if (!Array.isArray(v)) return null;
  const out = v.filter((x) => x && x.urls && x.username && x.credential && [].concat(x.urls).some((u) => /^turns?:/i.test(u)))
    .map((x) => ({ urls: [].concat(x.urls).filter((u) => /^turns?:/i.test(u)), username: String(x.username), credential: String(x.credential) }));
  return out.length ? out : null;
}

// ---------------------------------------------------------------- friends & devices: send music straight to someone's M3R4K1
let p2pReady = false, p2pFail = '';
const phoneName = () => (S.settings.deviceName || '').trim() || 'Phone';
const firstName = (n) => String(n || '').split(/[\s·]/)[0] || n;
const p2pSending = new Map(); // code -> { text, abort }
let fr = null; // the open Friends screen: { el, sel, adding }

function phoneSelection(sel) {
  if (!sel || sel.all) return { tracks: S.tracks.slice(), playlists: S.playlists, albums: S.albums, tags: S.tags || [], title: 'Your whole library', all: true };
  const ids = new Set(sel.trackIds || []);
  const pls = S.playlists.filter((p) => (sel.playlistIds || []).includes(p.id));
  pls.forEach((p) => plTrackIds(p).forEach((id) => ids.add(id)));
  const pickedAl = S.albums.filter((a) => (sel.albumIds || []).includes(a.id));
  pickedAl.forEach((a) => a.items.forEach((id) => ids.add(id)));
  const tracks = [...ids].map((id) => byId.get(id)).filter(Boolean);
  const have = new Set(tracks.map((t) => t.id));
  const albums = S.albums.filter((a) => pickedAl.includes(a) || (a.items.length && a.items.every((id) => have.has(id))));
  const playlists = pls.map((p) => (p.smart ? { ...p, smart: undefined, items: plTrackIds(p), secs: {} } : p));
  const used = new Set(tracks.flatMap((t) => t.tags || []));
  const title = pls.length === 1 && !pickedAl.length && !(sel.trackIds || []).length ? `Playlist “${pls[0].name}”`
    : pickedAl.length === 1 && !pls.length && !(sel.trackIds || []).length ? `Album “${pickedAl[0].title}”`
    : tracks.length === 1 ? `“${tracks[0].title}”` : plural(tracks.length, 'song');
  return { tracks, playlists, albums, tags: (S.tags || []).filter((g) => used.has(g.id)), title };
}
const P2P_FIELDS = ['id', 'title', 'artist', 'album', 'year', 'genre', 'description', 'format', 'duration', 'favorite', 'playCount', 'addedAt', 'albumId', 'albumArtist', 'trackNo', 'discNo', 'fp', 'kind', 'tags', 'lyrics'];
// key in a transfer → where the blob lives on this phone
const blobKey = (key) => { const [kind, id] = key.split('/'); return kind === 'audio' ? ['audio', id] : kind === 'cover' ? ['covers', id] : kind === 'plcover' ? ['covers', 'pl:' + id] : kind === 'alcover' ? ['covers', 'al:' + id] : null; };
const chunkCache = new Map();
async function blobFor(key) {
  if (chunkCache.has(key)) return chunkCache.get(key);
  const bk = blobKey(key);
  const b = bk ? await DB.get(bk[0], bk[1]) : null;
  if (!b) throw new Error('missing');
  chunkCache.set(key, b);
  if (chunkCache.size > 6) chunkCache.delete(chunkCache.keys().next().value);
  return b;
}
async function phoneIndex(sel) {
  const pick = phoneSelection(sel);
  const files = [], keys = new Map();
  const add = (name, b) => { files.push({ name, size: b.size, type: b.type || 'application/octet-stream' }); keys.set(name, b.size); };
  const tracks = [];
  for (const t of pick.tracks) {
    const a = await DB.get('audio', t.id);
    if (!a) continue;
    const o = {};
    for (const k of P2P_FIELDS) if (t[k] !== undefined) o[k] = t[k];
    o.audioSize = a.size;
    add(`audio/${t.id}`, a);
    const c = await DB.get('covers', t.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`cover/${t.id}`, c); }
    tracks.push(o);
  }
  const ids = new Set(tracks.map((t) => t.id));
  const playlists = [];
  for (const p of pick.playlists) {
    const o = { id: p.id, name: p.name, description: p.description || '', createdAt: p.createdAt, items: (p.items || []).filter((x) => isSec(x) || ids.has(x)), secs: p.secs || {}, added: (p.added || []).filter((x) => ids.has(x)) };
    if (p.smart) o.smart = p.smart;
    const c = await DB.get('covers', 'pl:' + p.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`plcover/${p.id}`, c); }
    playlists.push(o);
  }
  const albums = [];
  for (const a of pick.albums) {
    const o = { id: a.id, title: a.title, artist: a.artist || '', year: a.year || '', genre: a.genre || '', description: a.description || '', createdAt: a.createdAt, items: (a.items || []).filter((x) => ids.has(x)) };
    const c = await DB.get('covers', 'al:' + a.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`alcover/${a.id}`, c); }
    albums.push(o);
  }
  const index = { tracks, playlists, albums, tags: pick.tags, computer: phoneName(), files };
  if (pick.all) { index.soundBoard = S.soundBoard; index.musicBoard = S.musicBoard; }
  const bytes = files.reduce((s, f) => s + f.size, 0);
  return { index, keys, summary: { title: pick.title, songs: tracks.length, playlists: playlists.length, albums: albums.length, bytes } };
}

const p2pHost = {
  load: () => S.p2p || {},
  save: (d) => { S.p2p = d; saveState(); },
  deviceName: phoneName,
  syncPacket: () => (S.settings.syncOn === false ? null : syncPacket()),
  applySync: (m) => (S.settings.syncOn === false ? null : afterSync(applySync(m))),
  relayUrls: () => (S.settings.p2pRelays && S.settings.p2pRelays.length ? S.settings.p2pRelays : null),
  turn: () => (Array.isArray(S.settings.turn) && S.settings.turn.length ? S.settings.turn : null),
  setTurn: (t) => { S.settings.turn = t; saveState(); },
  emit: (type, d) => {
    if (type === 'contacts' || type === 'paired') { renderFriends(); if (view.tab === 'more') renderMain(); }
    if (type === 'paired') toast(`${d.contact.name} added`, 2500);
    if (type === 'pair-waiting') { if (fr && fr.adding === d.code) setAddStatus('Found · waiting for them to tap Accept…', true); }
    if (type === 'pair-request') pairRequestSheet(d);
    if (type === 'incoming') incomingSheet(d);
    if (type === 'removed-by') toast(`${d.contact.name} removed you`, 3000);
  },
  makeIndex: phoneIndex,
  async readChunk(key, off, len) { const b = await blobFor(key); return b.slice(off, off + len).arrayBuffer(); },
  receive: (o) => p2pReceive(o),
};
// Friends & devices is opt-in: while it's off, M3R4K1 connects to nothing at all
const p2pEnabled = () => (S.settings.p2pOn === undefined ? !!(S.p2p && S.p2p.identity) : !!S.settings.p2pOn);
const P2P_EXPLAIN = 'When it\'s on, M3R4K1 connects to public meeting points (Nostr relays) so your contacts can find you. They never see your music, names or files, but like any server they see your IP address, when you\'re online, and could tell which devices look for each other.';
function setP2P(on) {
  S.settings.p2pOn = !!on;
  saveStateNow().then(() => { if (on) { p2pFail = ''; startP2P(); toast('Friends & devices on'); } else location.reload(); });
}
async function startP2P() {
  if (!p2pEnabled()) { p2pReady = false; renderFriends(); return; }
  if (p2pReady) return;
  try {
    if (typeof Trystero === 'undefined' || typeof P2P === 'undefined') throw new Error('missing library');
    await P2P.init(p2pHost);
    p2pReady = true;
  } catch (e) { p2pFail = String(e && e.message || e); console.error('p2p', e); }
  renderFriends();
}

// pull what a contact sends straight into the phone library (same import as Wi-Fi and files)
async function p2pReceive({ contact, index, pull, report }) {
  const files = new Map((index.files || []).map((f) => [f.name, f]));
  const friend = !contact.mine;
  let bytes = 0;
  const totalBytes = index.tracks.filter((t) => !byId.has(t.id)).reduce((s, t) => s + ((files.get(`audio/${t.id}`) || {}).size || 0) + ((files.get(`cover/${t.id}`) || {}).size || 0), 0);
  const get = async (key) => {
    const f = files.get(key);
    if (!f) throw new Error('missing ' + key);
    const parts = [];
    await pull(key, f.size, async (b) => {
      if (rx && rx.cancel) { const e = new Error('cancel'); e.kind = 'cancel'; throw e; }
      parts.push(b); bytes += b.length;
    });
    return new Blob(parts, { type: f.type || '' });
  };
  const tracks = index.tracks.map((t) => (friend ? { ...t, favorite: false, playCount: 0, tags: [] } : t));
  const src = {
    label: `${contact.mine ? 'Your device' : 'From'} · ${contact.name}`,
    library: { tracks, playlists: index.playlists || [], albums: index.albums || [], tags: friend ? [] : index.tags || [], soundBoard: index.soundBoard, musicBoard: index.musicBoard, computer: contact.name },
    async init() {},
    audio: (id) => get(`audio/${id}`),
    cover: (id) => get(`cover/${id}`),
    plcover: (id) => get(`plcover/${id}`),
    alcover: (id) => get(`alcover/${id}`),
    report: (o) => { if (o.state === 'syncing') report({ state: 'sending', done: o.done, total: o.total, title: o.title, bytes, totalBytes }); },
  };
  openReceive();
  stopScanner();
  try {
    return await runImport(src, { partial: true, source: contact.mine ? 'device' : 'friend', friend });
  } catch (err) {
    if (err && err.kind !== 'cancel') showRxError(err);
    throw err;
  }
}

// ---- requests that arrive (someone adds me / sends me music)
function pairRequestSheet(req) {
  let done = false;
  const el = openLayer(`<h2 class="sheet-title">${esc(req.name)} wants to connect</h2>
    <p class="hint" style="margin:0 4px 14px">Code <b class="mono">${esc(req.codeText)}</b>. Only accept if you know who this is.</p>
    <div class="set-row" style="border:none;padding:6px 4px 14px"><div class="sl"><b>This is my own device</b><span>It can see and copy my music</span></div><button class="toggle ${req.mine ? 'on' : ''}" data-x="mine" aria-label="My own device"></button></div>
    <div class="foot-btns"><button class="btn" data-x="no">Decline</button><button class="btn primary" data-x="yes">${ic.check} Accept</button></div>`, { onClose: () => { if (!done) req.decline(); } });
  el.querySelector('[data-x="mine"]').onclick = (e) => e.currentTarget.classList.toggle('on');
  el.querySelector('[data-x="no"]').onclick = () => closeTop();
  el.querySelector('[data-x="yes"]').onclick = () => { done = true; const mine = el.querySelector('[data-x="mine"]').classList.contains('on'); closeTop(); req.accept(mine); };
}
function offerText(s) {
  const bits = [];
  if (s.title && !/song/.test(s.title)) bits.push(s.title);
  bits.push(plural(s.songs || 0, 'song'));
  if (s.bytes) bits.push(fmtBytes(s.bytes));
  return bits.join(' · ');
}
function incomingSheet(offer) {
  const go = () => offer.accept().catch(() => {});
  if (offer.auto) return go(); // my own device: no questions
  let done = false;
  const el = openLayer(`<h2 class="sheet-title">${esc(offer.contact.name)} wants to send you music</h2>
    <p style="color:var(--text-2);margin:0 4px 18px;line-height:1.5">${esc(offerText(offer.summary))}</p>
    <div class="foot-btns"><button class="btn" data-x="no">Decline</button><button class="btn primary" data-x="yes">${ic.check} Accept</button></div>`, { onClose: () => { if (!done) offer.decline(); } });
  el.querySelector('[data-x="no"]').onclick = () => closeTop();
  el.querySelector('[data-x="yes"]').onclick = () => { done = true; closeTop(); setTimeout(go, 80); };
}

// ---- the Friends & devices screen
function friendsSheet(sel = null, { addCode = '' } = {}) {
  if (fr) closeTop();
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-fr="close" aria-label="Close">${ic.down}</button><span class="label">Friends &amp; devices</span><span style="width:40px"></span></div><div id="fr-body"></div>`,
    { type: 'full', onClose: () => { stopScanner(); fr = null; } });
  fr = { el, sel, stage: addCode ? 'add' : 'list', addCode };
  el.addEventListener('click', frClick);
  el.addEventListener('change', (e) => { if (e.target.id === 'dev-name') { S.settings.deviceName = e.target.value.trim(); saveState(); if (p2pReady) P2P.rename(phoneName()); toast('Name saved'); } });
  renderFriends();
  if (addCode) setTimeout(() => doAdd(addCode), 50);
}
function ago(ts) {
  if (!ts) return '';
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 2) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60); if (h < 24) return `${h} h ago`;
  return plural(Math.round(h / 24), 'day') + ' ago';
}
function renderFriends() {
  if (!fr) return;
  const body = fr.el.querySelector('#fr-body');
  if (fr.stage === 'scan') {
    body.innerHTML = `<div class="scanner"><video id="rx-video" playsinline muted></video><div class="frame"></div><div class="scan-label"><span class="label">Point at their M3R4K1 code</span></div></div>
      <button class="btn ghost block" data-fr="add">Type the code instead</button>`;
    startScanner((text) => {
      const m = String(text).match(/add=([2-9A-Z-]{8,9})/i) || String(text).match(/^M3R4K1:([2-9A-Z-]{8,9})$/i);
      if (!m) return false;
      fr.stage = 'add'; renderFriends(); doAdd(m[1]); return true;
    });
    return;
  }
  if (fr.stage === 'add') {
    body.innerHTML = `<h2 class="sheet-title">Add someone</h2>
      <p class="hint" style="margin:0 4px 16px">Type their code, or scan the code on their screen. They tap Accept, and you only do this once. M3R4K1 has to be open on both.</p>
      <div class="field"><label>Their code</label><input id="fr-code" class="code-input" maxlength="9" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(fr.addCode ? P2P.fmt(P2P.norm(fr.addCode)) : '')}" /></div>
      <div class="set-row" style="border:none;padding:4px 4px 14px"><div class="sl"><b>This is my own device</b><span>My computer or my other phone</span></div><button class="toggle ${fr.mine ? 'on' : ''}" data-fr="mine" aria-label="My own device"></button></div>
      <div class="add-status" id="fr-status"></div>
      <button class="btn primary block" data-fr="go">${ic.plus} Add</button>
      <button class="btn block" data-fr="scan" style="margin-top:10px">${ic.scan} Scan their code</button>
      <button class="btn ghost block" data-fr="list" style="margin-top:10px">Back</button>`;
    const inp = body.querySelector('#fr-code');
    inp.addEventListener('input', () => { const v = P2P.norm(inp.value); inp.value = v.length > 4 ? v.slice(0, 4) + '-' + v.slice(4) : v; });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') doAdd(inp.value); });
    return;
  }
  if (fr.stage === 'relay') {
    const cur = Array.isArray(S.settings.turn) ? S.settings.turn : null;
    body.innerHTML = `<h2 class="sheet-title">Relay</h2>
      <p style="margin:0 4px 12px;line-height:1.55;color:var(--text-2)">Phones on different networks (mobile data, another Wi-Fi) often can't connect straight to each other. A relay passes the music along, still encrypted. Status: <b>${cur ? `on · ${plural(cur.length, 'server')}` : 'off'}</b></p>
      <ol class="relay-steps"><li>Make a free account at <b>metered.ca</b> → <b>Open Relay</b> (20 GB a month free).</li><li>Copy the <b>ICE servers</b> list from its dashboard.</li><li>Paste it here. Your own devices get it automatically.</li></ol>
      <div class="field"><textarea id="turn-in" rows="6" placeholder='[{"urls":"turn:…","username":"…","credential":"…"}]' style="font-family:var(--mono);font-size:12px"></textarea></div>
      <button class="btn primary block" data-fr="relay-save">${ic.check} Save</button>
      ${cur ? '<button class="btn block" data-fr="relay-off" style="margin-top:10px">Turn off</button>' : ''}
      <button class="btn ghost block" data-fr="check" style="margin-top:10px">Back</button>`;
    return;
  }
  if (fr.stage === 'check') {
    const st = p2pReady ? P2P.status() : { relays: [], contacts: [], log: [], code: '' };
    const open = st.relays.filter((r) => r.open).length;
    body.innerHTML = `<h2 class="sheet-title">Connection check</h2>
      <div class="cc-top"><div><span class="label">Meeting points</span><b class="code-big">${open}/${st.relays.length}</b></div><div><span class="label">Your code</span><b class="code-big">${esc(st.code)}</b></div></div>
      <p class="hint" style="margin:8px 4px 12px">${!st.relays.length ? 'Not started yet.' : open ? 'This phone can be found. If someone still shows offline, M3R4K1 is probably closed or asleep on their side.' : "Can't reach any meeting point. Check your internet, or whether a VPN or ad blocker is blocking it."}</p>
      <div class="cc-list">${st.contacts.map((c) => `<div><span class="reddot" style="background:${c.online ? '#3ddc84' : 'var(--dot-off)'}"></span>${esc(c.name)} <span class="hint">${c.online ? 'online' : 'not found right now'}</span></div>`).join('')}</div>
      <pre class="cc-log">${esc(st.log.slice(-30).join('\n'))}</pre>
      <button class="btn primary block" data-fr="retry">${ic.wifi} Look again</button>
      <button class="btn block" data-fr="relay" style="margin-top:10px">Relay for far-away devices · ${st.turn ? 'on' : 'off'}</button>
      <button class="btn block" data-fr="copylog" style="margin-top:10px">${ic.copy} Copy the log</button>
      <button class="btn ghost block" data-fr="list" style="margin-top:10px">Back</button>`;
    clearTimeout(fr.ccTimer); fr.ccTimer = setTimeout(() => { if (fr && fr.stage === 'check') renderFriends(); }, 2000);
    return;
  }
  if (fr.stage === 'me') {
    const base = location.href.replace(/[?#].*$/, '');
    let qr = '';
    try { if (window.QRMake && p2pReady) qr = qrDots(window.QRMake(`${base}#add=${P2P.code()}`)); } catch { /* no qr */ }
    body.innerHTML = `<div class="fr-me-big"><span class="label">Your code</span><b class="code-huge">${p2pReady ? esc(P2P.codeText()) : '····-····'}</b>
      ${qr ? `<div class="qr-tile fr-qr">${qr}</div>` : ''}
      <p class="hint" style="text-align:center">Let them scan this in M3R4K1 (Friends → Add → Scan), or with their phone's camera.</p></div>
      <button class="btn ghost block" data-fr="list">Back</button>`;
    return;
  }
  if (!p2pEnabled()) {
    const what = fr.sel ? phoneSelection(fr.sel) : null;
    body.innerHTML = `${what ? `<div class="send-what">${ic.library}<div><span class="label">Sending</span><b>${esc(what.title)}</b></div></div>` : ''}
      <h2 class="sheet-title">Send privately</h2>
      <p style="margin:0 4px 14px;line-height:1.55;color:var(--text-2)">Nothing leaves this phone except the file you send. Share it over <b>Bluetooth</b>, <b>Quick Share</b>, a cable or Signal. No internet, no servers. The other phone opens it with M3R4K1 (Receive → Import library file, or Share → M3R4K1).</p>
      <button class="btn primary block" data-fr="private-send">${ic.send} ${what ? 'Send this as a file' : 'Choose what to send'}</button>
      <button class="btn block" data-fr="private-get" style="margin-top:10px">${ic.receive} Open a file someone sent me</button>
      <div class="set-group" style="margin-top:22px"><h4>Friends &amp; devices · off</h4>
        <p class="hint" style="margin:6px 4px 12px">Send with a code while both apps are open. ${P2P_EXPLAIN}</p>
        <button class="btn block" data-fr="p2p-on">${ic.wifi} Turn on</button></div>`;
    return;
  }
  const list = p2pReady ? P2P.contacts().sort((a, b) => (b.online - a.online) || (b.mine - a.mine) || String(a.name).localeCompare(b.name)) : [];
  const what = fr.sel ? phoneSelection(fr.sel) : null;
  body.innerHTML = `
    ${what ? `<div class="send-what">${ic.library}<div><span class="label">Sending</span><b>${esc(what.title)}</b></div></div>` : ''}
    <div class="fr-me" data-fr="me"><div><span class="label">Your code · tap for QR</span><b class="code-big">${p2pReady ? esc(P2P.codeText()) : '····-····'}</b></div>${ic.scan}</div>
    ${!p2pReady ? `<div class="send-empty">${p2pFail ? `Not available: ${esc(p2pFail)}` : 'Starting…'}</div>`
      : list.length ? `<div class="c-list">${list.map(contactRow).join('')}</div>`
      : `<div class="send-empty"><b>Nobody here yet.</b><br>Add your computer, your other phone or a friend who uses M3R4K1. You swap codes once, then sending is one tap.</div>`}
    <button class="btn block" data-fr="add" style="margin-top:12px">${ic.plus} Add someone</button>
    <button class="btn ghost block" data-fr="check" style="margin-top:8px">${ic.wifi} Connection check</button>
    <div class="field" style="margin-top:18px"><label>Others see you as</label><input id="dev-name" value="${esc(phoneName())}" maxlength="40" /></div>
    <p class="hint" style="margin:10px 4px">Music goes straight from device to device, encrypted. M3R4K1 has to be open on both, and both need internet. ${P2P_EXPLAIN}</p>
    <button class="btn block" data-fr="private-send" style="margin-top:6px">${ic.file} Send privately as a file (no internet)</button>
    <button class="btn ghost block" data-fr="p2p-off" style="margin-top:8px">Turn off Friends &amp; devices</button>`;
}
function contactRow(c) {
  const s = p2pSending.get(c.code);
  const status = s ? `<span class="c-prog">${esc(s.text)}</span>` : c.online ? '<span class="c-on">online</span>' : `<span>offline${c.seen ? ` · ${ago(c.seen)}` : ''}</span>`;
  return `<div class="c-row ${c.online ? 'on' : ''}" data-code="${c.code}">
    <div class="c-av">${esc((c.name || '?').trim()[0] || '?').toUpperCase()}${c.online ? '<i></i>' : ''}</div>
    <div class="c-txt"><b>${esc(c.name)}</b><span>${c.mine ? 'Your device' : 'Friend'} · ${status}</span></div>
    ${s ? `<button class="circ-btn" data-fr="stop" data-code="${c.code}" aria-label="Stop">${ic.x}</button>`
      : `<button class="circ-btn ${c.online ? 'red' : ''}" data-fr="send" data-code="${c.code}" aria-label="Send">${ic.send}</button>`}
    <button class="circ-btn" data-fr="more" data-code="${c.code}" aria-label="More">${ic.more}</button></div>`;
}
function qrDots(qr) {
  const n = qr.size, q = 2;
  const finderAt = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  let dots = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.data[y * n + x] && !finderAt(x, y)) dots += `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.45"/>`;
  const finder = (x, y) => `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.7" fill="none" stroke="#000" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.9"/>`;
  return `<svg viewBox="${-q} ${-q} ${n + 2 * q} ${n + 2 * q}" fill="#000">${dots}${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
}
function setAddStatus(text, busy) {
  const st = fr && fr.el.querySelector('#fr-status');
  if (st) st.innerHTML = text ? `${busy ? '<span class="reddot pulse"></span>' : ''}<span>${text}</span>` : '';
}
let addAbort = null;
async function doAdd(raw) {
  if (!p2pEnabled()) return toast('Turn on Friends & devices first', 3000);
  for (let i = 0; i < 40 && !p2pReady && !p2pFail; i++) await new Promise((r) => setTimeout(r, 250));
  if (!p2pReady) return toast(p2pFail ? `Not available: ${p2pFail}` : 'Starting… try again in a moment');
  const v = P2P.norm(raw);
  if (fr) { fr.addCode = v; if (fr.stage !== 'add') { fr.stage = 'add'; renderFriends(); } }
  if (v.length !== 8) return setAddStatus('A code has 8 letters and numbers, like K7QX-4PDZ.');
  if (addAbort) addAbort.abort();
  addAbort = new AbortController();
  fr.adding = v;
  setAddStatus(`Looking for ${esc(P2P.fmt(v))}…`, true);
  try {
    const r = await P2P.add(v, { mine: !!(fr && fr.mine), signal: addAbort.signal });
    setAddStatus(`${esc(r.contact.name)} ${r.existed ? 'is already in your list' : 'added'} ✓`);
    if (navigator.vibrate) navigator.vibrate(30);
    setTimeout(() => { if (fr) { fr.stage = 'list'; fr.addCode = ''; renderFriends(); } }, 900);
  } catch (e) {
    const k = e && e.kind;
    setAddStatus(k === 'offline' ? `Couldn't find ${esc(P2P.fmt(v))}. Check the code, and that M3R4K1 is open on that device.`
      : k === 'declined' ? 'They declined.' : k === 'noanswer' ? 'No answer. Try again when they\'re there.'
      : k === 'self' ? "That's this phone's own code." : k === 'cancel' ? '' : esc(e.message || String(e)));
  } finally { if (fr) fr.adding = null; }
}
function frClick(e) {
  const b = e.target.closest('[data-fr]');
  if (!b) return;
  const code = b.dataset.code;
  const c = code && p2pReady ? P2P.contacts().find((x) => x.code === code) : null;
  switch (b.dataset.fr) {
    case 'close': return closeTop();
    case 'list': stopScanner(); if (addAbort) addAbort.abort(); fr.stage = 'list'; return renderFriends();
    case 'add': stopScanner(); fr.stage = 'add'; return renderFriends();
    case 'scan': fr.stage = 'scan'; return renderFriends();
    case 'me': fr.stage = 'me'; return renderFriends();
    case 'check': fr.stage = 'check'; return renderFriends();
    case 'p2p-on': return setP2P(true);
    case 'p2p-off': return confirmSheet('Turn off Friends & devices?', 'M3R4K1 stops connecting to the meeting points. Your contacts stay saved, and you can turn it back on anytime.', 'Turn off').then((ok) => ok && setP2P(false));
    case 'private-get': closeTop(); return setTimeout(() => importFromFile(), 80);
    case 'private-send': {
      if (fr.sel) return sendFile(fr.sel);
      const idx = { tracks: S.tracks, playlists: S.playlists, albums: S.albums };
      const sizeOf = (id) => { const t = byId.get(id); return t ? t.audioSize || 0 : 0; };
      return pickerLayer('Send privately', idx, { mode: 'send', sizeOf, verb: 'Make the file', icon: ic.file }, (sel) => sendFile(sel));
    }
    case 'relay': fr.stage = 'relay'; return renderFriends();
    case 'relay-save': { const t = parseTurn(fr.el.querySelector('#turn-in').value); if (!t) return toast("That doesn't look like a TURN server list. Copy the whole ICE servers list.", 4000); S.settings.turn = t; saveState(); P2P.restart(); toast(`Relay on · ${plural(t.length, 'server')}`); fr.stage = 'check'; return renderFriends(); }
    case 'relay-off': S.settings.turn = null; saveState(); P2P.restart(); toast('Relay off'); fr.stage = 'check'; return renderFriends();
    case 'retry': P2P.wake(true); return toast('Looking again…');
    case 'copylog': { const st = P2P.status(); navigator.clipboard.writeText([`M3R4K1 phone ${APP_VERSION} · ${st.code}`, ...st.relays.map((r) => `${r.open ? 'open ' : 'closed'} ${r.url}`), ...st.log].join('\n')).then(() => toast('Log copied')).catch(() => toast("Couldn't copy")); return; }
    case 'mine': fr.mine = !fr.mine; b.classList.toggle('on', fr.mine); return;
    case 'go': return doAdd(fr.el.querySelector('#fr-code').value);
    case 'stop': { const s = p2pSending.get(code); if (s) s.abort.abort(); return; }
    case 'send': if (!c) return; return fr.sel ? sendTo(c, fr.sel) : chooseWhat(c);
    case 'more': if (!c) return; return actionSheet(`<span class="label">${esc(c.name)}</span>`, [
      ...(c.mine ? [{ label: c.online ? `Get music from ${c.name}…` : `Get music (when it's online)`, icon: ic.receive, act: () => getFrom(c) }] : []),
      { label: 'Send as a file instead', icon: ic.file, act: () => sendFile(fr ? fr.sel : null) },
      { label: 'Rename…', icon: ic.edit, act: () => renameContact(c) },
      { label: c.mine ? 'Mark as a friend (not mine)' : 'Mark as my own device', icon: c.mine ? ic.user : ic.phone, act: () => P2P.update(c.code, { mine: !c.mine }) },
      '-', { label: 'Remove', icon: ic.trash, danger: true, act: async () => { if (await confirmSheet(`Remove ${c.name}?`, 'You can add each other again later with your codes.', 'Remove')) P2P.remove(c.code); } },
    ]);
  }
}
function renameContact(c) {
  const el = openLayer(`<h2 class="sheet-title">Rename</h2><div class="field"><label>Name</label><input data-f="v" value="${esc(c.name)}" maxlength="60"/></div>
    <div class="foot-btns"><button class="btn" data-x="no">Cancel</button><button class="btn primary" data-x="yes">Save</button></div>`);
  el.querySelector('[data-x="no"]').onclick = () => closeTop();
  el.querySelector('[data-x="yes"]').onclick = () => { const v = el.querySelector('[data-f="v"]').value.trim(); closeTop(); if (v) P2P.update(c.code, { name: v }); };
}
function chooseWhat(c) {
  const idx = { tracks: S.tracks, playlists: S.playlists, albums: S.albums };
  const sizeOf = (id) => { const t = byId.get(id); return t ? t.audioSize || 0 : 0; };
  pickerLayer(`Send to ${c.name}`, idx, { mode: 'send', sizeOf, verb: 'Send', icon: ic.send }, (sel) => sendTo(c, sel));
}
async function sendTo(c, sel) {
  if (!c || p2pSending.has(c.code)) return;
  const ac = new AbortController();
  const st = { text: 'Connecting…', abort: ac };
  p2pSending.set(c.code, st);
  const set = (t) => { st.text = t; renderFriends(); };
  renderFriends();
  try {
    const r = await P2P.send(c.code, sel, {
      signal: ac.signal,
      onState: (s) => {
        if (s.state === 'looking') set(`looking for ${firstName(c.name)}…`);
        if (s.state === 'offered') set(`waiting for ${firstName(c.name)} to accept…`);
        if (s.state === 'accepted') set('starting…');
        if (s.state === 'sending') set(`${s.done}/${s.total} · ${s.totalBytes ? Math.round((s.bytes / s.totalBytes) * 100) : 0}%`);
      },
    });
    toast(r.added ? `Sent ${plural(r.added, 'song')} to ${c.name}` : `${c.name} already had all of it`, 3500);
  } catch (e) {
    const k = e && e.kind;
    if (k === 'offline') {
      p2pSending.delete(c.code); renderFriends();
      if (await confirmSheet(`Couldn't reach ${c.name}`, 'M3R4K1 has to be open on their side, with internet. You can send it as a file instead (Telegram, Quick Share…), and they open it with M3R4K1.', 'Send as a file')) sendFile(sel);
      return;
    }
    toast(k === 'offline' ? `${c.name} isn't online` : k === 'declined' ? `${c.name} said no thanks` : k === 'noanswer' ? `${c.name} didn't answer`
      : k === 'cancel' ? 'Stopped' : k === 'theycancelled' ? `${c.name} stopped it` : `Couldn't finish: ${(e && e.message) || e}`, 4000);
  } finally { p2pSending.delete(c.code); renderFriends(); }
}
async function sendFile(sel) {
  if (!sel || sel.all) return exportPhoneLibrary('share');
  const { index, summary } = await phoneIndex(sel);
  const parts = [];
  let offset = 0;
  const files = [];
  for (const f of index.files) { const b = await blobFor(f.name); files.push({ ...f, offset }); parts.push(b); offset += b.size; }
  const full = { format: 'm3r4k1-library', version: 1, app: APP_VERSION, exportedAt: new Date().toISOString(), computer: phoneName(), ...index, files };
  const json = new TextEncoder().encode(JSON.stringify(full));
  const head = new Uint8Array(16);
  head.set([...'M3R4K1LB'].map((ch) => ch.charCodeAt(0)), 0);
  const dv = new DataView(head.buffer); dv.setUint32(8, 1, true); dv.setUint32(12, json.length, true);
  const blob = new Blob([head, json, ...parts], { type: 'application/octet-stream' });
  const name = `${summary.title.replace(/[“”"\\/:*?<>|]/g, '').trim() || 'M3R4K1 music'}.m3r4k1`;
  try {
    const file = new File([blob], name, { type: 'application/octet-stream' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'M3R4K1 music' }); return; }
  } catch (err) { if (err && err.name === 'AbortError') return; }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 120000);
  toast(`Saved ${name} to Downloads`, 3000);
}
// my own device: see what it has, take exactly what I want
async function getFrom(c) {
  toast(`Asking ${c.name}…`, 1500);
  let r;
  try { r = await P2P.browse(c.code); } catch (e) { return toast(e && e.kind === 'offline' ? `Couldn't reach ${c.name}. M3R4K1 has to be open there.` : `Couldn't ask ${c.name}: ${(e && e.message) || e}`, 3500); }
  const idx = r.index;
  const files = new Map(idx.files.map((f) => [f.name, f.size]));
  const sizeOf = (id) => (files.get(`audio/${id}`) || 0) + (files.get(`cover/${id}`) || 0);
  const have = (id) => byId.has(id);
  pickerLayer(`Get from ${c.name}`, idx, { mode: 'get', have, sizeOf, verb: 'Get', icon: ic.receive }, (sel) => {
    setTimeout(() => P2P.receive(c, r.oid, pickedIndex(idx, sel, have)).catch(() => {}), 80);
  });
}
// a full-screen picker with a sticky button at the bottom
function pickerLayer(title, idx, opts, onGo) {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-g="close" aria-label="Close">${ic.down}</button><span class="label">${esc(title)}</span><span style="width:40px"></span></div>
    <div class="pk-body"></div>
    <div class="pk-foot"><span class="hint" id="pk-sum">Tick what you want</span><button class="btn primary" data-g="go" disabled>${opts.icon || ic.check} ${esc(opts.verb || 'OK')}</button></div>`, { type: 'full' });
  const sum = el.querySelector('#pk-sum'), btn = el.querySelector('[data-g="go"]');
  el.querySelector('[data-g="close"]').onclick = () => closeTop();
  const pk = musicPicker(el.querySelector('.pk-body'), idx, {
    ...opts,
    onCount: (n, b, np, na) => { sum.textContent = n ? `${plural(n, 'song')} · ${fmtBytes(b)}` : np || na ? 'Nothing new in that' : 'Tick what you want'; btn.disabled = !n && !np && !na; },
  });
  btn.onclick = () => { const sel = pk.selection(); closeTop(); onGo(sel); };
}

// ---------------------------------------------------------------- receive (Wi-Fi / file)
let rx = null; // { el, stage, ... }
function openReceive() {
  if (rx) return rx;
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-rx="close" aria-label="Close">${ic.down}</button><span class="label">Receive</span><span style="width:40px"></span></div><div id="rx-body"></div>`,
    { type: 'full', onClose: () => { stopScanner(); if (rx && rx.stage === 'syncing') rx.cancel = true; rx = null; } });
  rx = { el, stage: 'intro' };
  el.addEventListener('click', rxClick);
  renderRx();
  return rx;
}
function renderRx() {
  if (!rx) return;
  const body = rx.el.querySelector('#rx-body');
  const mirror = `<div class="set-group" style="margin-top:14px"><div class="set-row" style="border:none"><div class="sl"><b>Mirror the computer</b><span>Also remove songs from this phone that you deleted on the computer</span></div><button class="toggle ${S.settings.mirror ? 'on' : ''}" data-rx="mirror" aria-label="Mirror"></button></div></div>`;
  if (rx.stage === 'intro') {
    body.innerHTML = `<div class="rx-hero"><div class="big-circle">${dotGlyph(NOTE, 'glyph')}</div><h2 class="sheet-title" style="text-align:center;margin-bottom:0">Get music</h2></div>
      <button class="btn primary block" data-rx="friends">${ic.send} Friends &amp; devices</button>
      <p class="hint" style="text-align:center;margin:8px 4px 18px">Easiest: add your computer once with its code, then send or get music anytime.</p>
      <div class="label" style="margin:0 6px 8px">Or the old way, on the same Wi-Fi</div>
      <div class="rx-steps">
        <div class="rx-step"><b>01</b><span>On your computer, open M3R4K1 and click <strong>Send</strong>, then <strong>Old way: phone on the same Wi-Fi</strong>.</span></div>
        <div class="rx-step"><b>02</b><span>Scan the code with your phone's <strong>camera app</strong> (or Google Lens) and open the link.</span></div>
        <div class="rx-step"><b>03</b><span>Tap <strong>Receive on this phone</strong>. Songs, albums, covers and playlists copy over Wi-Fi.</span></div>
      </div>
      <button class="btn block" data-rx="scan">${ic.scan} Scan inside the app instead</button>
      <button class="btn ghost block" data-rx="manual" style="margin-top:10px">Type the code</button>
      <button class="btn ghost block" data-rx="file" style="margin-top:10px">${ic.file} Import library file</button>
      <button class="link-btn" data-rx="file-any">Can't see the file? Show all files</button>
      ${mirror}
      <p class="hint" style="margin:6px 4px">Most reliable: scan the code with your camera and tap <b>Download my library</b>. Or on the computer choose <b>Export library file</b> and get it here (cable, Telegram, Quick Share…). Then tap <b>Import library file</b>, or open the file and <b>Share → M3R4K1</b>.</p>`;
  } else if (rx.stage === 'scan') {
    body.innerHTML = `<div class="scanner"><video id="rx-video" playsinline muted></video><div class="frame"></div><div class="scan-label"><span class="label">Point at the code on your computer</span></div></div>
      <button class="btn block" data-rx="manual">Type the code instead</button>
      <button class="btn ghost block" data-rx="back" style="margin-top:10px">Cancel</button>`;
  } else if (rx.stage === 'manual') {
    body.innerHTML = `<h2 class="sheet-title">Type the code</h2>
      <p class="hint" style="margin:0 4px 16px">Both are shown in the Send to phone window on your computer.</p>
      <div class="field"><label>Code</label><input id="rx-code" class="code-input" inputmode="numeric" maxlength="6" placeholder="000000" value="${esc(rx.lastCode || '')}" /></div>
      <div class="field"><label>Computer address</label><input id="rx-addr" inputmode="decimal" placeholder="192.168.1.20:47123" value="${esc(rx.lastAddr || '')}" autocomplete="off" /></div>
      <button class="btn primary block" data-rx="connect">${ic.wifi} Connect</button>
      <button class="btn ghost block" data-rx="back" style="margin-top:10px">Back</button>`;
  } else if (rx.stage === 'syncing') {
    body.innerHTML = `<div class="rx-hero"><div class="big-circle">${ringSVG('rx-ring', 48, 45, 1.9)}<div class="big-num" id="rx-count">0/0</div></div>
      <h2 class="sheet-title" style="text-align:center;margin:0 0 6px" id="rx-title">Connecting…</h2>
      <p class="hint" id="rx-sub" style="text-align:center;margin:0 0 20px">${esc(rx.sourceLabel || '')}</p></div>
      <div class="dotbar accent" id="rx-bar" style="margin:0 8px 22px"><div class="db-base"></div><div class="db-fill"></div></div>
      <p class="hint" style="text-align:center">Keep this screen open until it's done.</p>
      <button class="btn ghost block" data-rx="cancel" style="margin-top:12px">Cancel</button>`;
  } else if (rx.stage === 'done') {
    body.innerHTML = `<div class="rx-hero"><div class="big-circle" style="background:var(--tile)">${ic.check.replace('<svg', '<svg class="glyph" style="color:var(--accent);width:72px;height:72px"')}</div>
      <h2 class="sheet-title" style="text-align:center;margin:0 0 6px">${esc(rx.headline || 'All done')}</h2>
      <p class="hint" style="text-align:center;margin:0 0 24px">${esc(rx.summary || '')}</p></div>
      <button class="btn primary block" data-rx="close">${ic.play} Start listening</button>`;
  } else if (rx.stage === 'error') {
    body.innerHTML = `<h2 class="sheet-title">Couldn't receive</h2><div class="err-box">${rx.errorHTML}</div>
      ${rx.retryPair ? `<button class="btn primary block" data-rx="open-page">Open the transfer page</button>` : ''}
      <button class="btn ${rx.retryPair ? '' : 'primary'} block" data-rx="back" style="margin-top:10px">Try again</button>
      <button class="btn ghost block" data-rx="file" style="margin-top:10px">${ic.file} Import library file instead</button>
      <button class="link-btn" data-rx="file-any">Can't see the file? Show all files</button>`;
  }
  if (rx.stage === 'scan') startScanner();
}
function rxClick(e) {
  const b = e.target.closest('[data-rx]');
  if (!b) return;
  switch (b.dataset.rx) {
    case 'close': return closeTop();
    case 'scan': rx.stage = 'scan'; return renderRx();
    case 'friends': closeTop(); return setTimeout(() => friendsSheet(), 60);
    case 'manual': stopScanner(); rx.stage = 'manual'; return renderRx();
    case 'back': stopScanner(); rx.stage = 'intro'; return renderRx();
    case 'mirror': S.settings.mirror = !S.settings.mirror; saveState(); return renderRx();
    case 'cancel': rx.cancel = true; return;
    case 'open-page': if (rx.retryPair) window.open(`http://${rx.retryPair.host}/?k=${rx.retryPair.token}`, '_blank'); return;
    case 'file': return importFromFile();
    case 'file-any': return importFromFile(true);
    case 'connect': {
      const code = ($('#rx-code').value || '').replace(/\D/g, '');
      const rawAddr = ($('#rx-addr').value || '').trim();
      const fromLink = parsePair(rawAddr);
      if (fromLink) { rx.lastAddr = rawAddr; return startWifi(fromLink); }
      const addr = rawAddr.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      rx.lastCode = code; rx.lastAddr = addr;
      if (code.length !== 6) return toast('The code has 6 digits');
      if (!/^[\w.-]+:\d{2,5}$/.test(addr)) return toast('Address looks like 192.168.1.20:47123');
      return startWifi({ host: addr, token: code });
    }
  }
}

// --- QR scanner
let scan = null;
async function startScanner(onText) {
  stopScanner();
  const video = document.getElementById('rx-video');
  if (!video) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('Camera not available. Type the code instead.'); if (onText) { fr.stage = 'add'; return renderFriends(); } rx.stage = 'manual'; return renderRx(); }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    if (onText ? !fr || fr.stage !== 'scan' : !rx || rx.stage !== 'scan') { stream.getTracks().forEach((t) => t.stop()); return; }
    video.srcObject = stream;
    await video.play().catch(() => {});
    const detector = 'BarcodeDetector' in window ? await (async () => { try { const f = await BarcodeDetector.getSupportedFormats(); return f.includes('qr_code') ? new BarcodeDetector({ formats: ['qr_code'] }) : null; } catch { return null; } })() : null;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    scan = { stream, alive: true };
    const tick = async () => {
      if (!scan || !scan.alive) return;
      let text = null;
      try {
        if (video.readyState >= 2) {
          if (detector) { const codes = await detector.detect(video); if (codes.length) text = codes[0].rawValue; }
          else if (window.jsQR) {
            const w = 480, h = Math.round((video.videoHeight / video.videoWidth) * w) || 480;
            canvas.width = w; canvas.height = h;
            ctx.drawImage(video, 0, 0, w, h);
            const img = ctx.getImageData(0, 0, w, h);
            const r = window.jsQR(img.data, w, h, { inversionAttempts: 'attemptBoth' });
            if (r) text = r.data;
          }
        }
      } catch { /* keep trying */ }
      if (text && onText) {
        if (onText(text)) { stopScanner(); if (navigator.vibrate) navigator.vibrate(30); return; }
      } else if (text) {
        const pair = parsePair(text);
        if (pair) { stopScanner(); if (navigator.vibrate) navigator.vibrate(30); return startWifi(pair); }
      }
      setTimeout(tick, 160);
    };
    tick();
  } catch (err) {
    toast(err && err.name === 'NotAllowedError' ? 'Camera permission was denied. Type the code instead.' : 'Couldn\'t open the camera. Type the code instead.', 3500);
    if (onText) { if (fr) { fr.stage = 'add'; renderFriends(); } }
    else if (rx) { rx.stage = 'manual'; renderRx(); }
  }
}
function stopScanner() {
  if (scan) { scan.alive = false; scan.stream.getTracks().forEach((t) => t.stop()); scan = null; }
}
function parsePair(text) {
  const t = String(text);
  const m = t.match(/([\w.-]+:\d{2,5})\/?\?k=(\d{6})/) || t.match(/([\w.-]+:\d{2,5})\/(\d{6})/);
  return m ? { host: m[1], token: m[2] } : null;
}
// fetch with a time limit, so nothing can hang forever
async function fetchT(url, opts, ms) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ac.signal }); }
  catch (err) { if (err && err.name === 'AbortError') { const e = new Error('timeout'); e.kind = 'timeout'; throw e; } throw err; }
  finally { clearTimeout(timer); }
}

// --- sources
function wifiSource(pair) {
  const base = `http://${pair.host}`;
  const url = (p) => `${base}${p}${p.includes('?') ? '&' : '?'}k=${encodeURIComponent(pair.token)}`;
  // 'local' tells Chrome this goes to the home network (exempt from mixed-content blocking once allowed).
  // Some networks use unusual addresses, so fall back to a plain request if that is refused.
  let opts = { targetAddressSpace: 'local', cache: 'no-store', mode: 'cors' };
  const plain = { cache: 'no-store', mode: 'cors' };
  const get = async (p, ms = 120000) => {
    let r;
    try { r = await fetchT(url(p), opts, ms); } catch (err) {
      if (opts === plain) throw err;
      r = await fetchT(url(p), plain, ms);
      opts = plain;
    }
    if (r.status === 403) { const e = new Error('code'); e.kind = 'code'; throw e; }
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r;
  };
  return {
    label: `Wi-Fi · ${pair.host.replace(/:\d+$/, '')}`,
    async init() { this.library = await (await get('/api/library', 8000)).json(); this.label = `Wi-Fi · ${this.library.computer || pair.host}`; },
    audio: async (id) => (await get(`/api/audio/${id}`)).blob(),
    cover: async (id) => (await get(`/api/cover/${id}`)).blob(),
    plcover: async (id) => (await get(`/api/plcover/${id}`)).blob(),
    alcover: async (id) => (await get(`/api/alcover/${id}`)).blob(),
    report: (o) => { fetch(url(`/api/status?${new URLSearchParams(o)}`), opts).catch(() => {}); },
    async backup(t, blob, cover) {
      const meta = {}; for (const k of ['title', 'artist', 'album', 'albumArtist', 'year', 'genre', 'duration', 'format', 'kind', 'favorite', 'tags', 'addedAt', 'fp', 'description', 'trackNo']) if (t[k] !== undefined && t[k] !== null) meta[k] = t[k];
      const q = new URLSearchParams({ id: t.id, m: JSON.stringify(meta) });
      const send = (o, body, path) => fetchT(url(`${path}?${q}`), { ...o, method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body }, 600000);
      let r;
      try { r = await send(opts, blob, '/api/backup'); } catch { r = await send(plain, blob, '/api/backup'); }
      if (!r.ok) return false;
      const j = await r.json().catch(() => ({}));
      if (!j.ok) return !!j.exists;
      if (cover) { try { await send(opts, cover, '/api/backup-cover'); } catch { /* the song matters more */ } }
      return true;
    },
    async sync(packet) {
      const post = (o) => fetchT(url('/api/sync'), { ...o, method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(packet) }, 60000);
      let r;
      try { r = await post(opts); } catch { r = await post(plain); }
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.v ? j : null;
    },
  };
}
// The page your computer serves (opened by the phone's camera) passes files to this tab with postMessage.
function bridgeSource(bridgeOrigin) {
  const opener = window.opener;
  if (!opener) { const e = new Error('noopener'); e.kind = 'noopener'; throw e; }
  let rid = 0;
  const pending = new Map();
  const onMsg = (e) => {
    if (e.origin !== bridgeOrigin || !e.data) return;
    const m = e.data;
    if (m.type === 'm3-hello-ok' && pending.has('hello')) { pending.get('hello').resolve(m); pending.delete('hello'); }
    if (m.type === 'm3-res' && pending.has(m.rid)) {
      const p = pending.get(m.rid); pending.delete(m.rid);
      if (m.ok) p.resolve(m.data); else { const er = new Error(m.error || 'failed'); if (m.status === 403) er.kind = 'code'; p.reject(er); }
    }
  };
  window.addEventListener('message', onMsg);
  const call = (path, as = 'blob', ms = 180000) => new Promise((resolve, reject) => {
    const id = ++rid;
    pending.set(id, { resolve, reject });
    try { opener.postMessage({ type: 'm3-get', rid: id, path, as }, bridgeOrigin); } catch (err) { pending.delete(id); return reject(err); }
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); const e = new Error('timeout'); e.kind = 'timeout'; reject(e); } }, ms);
  });
  const post = (path, body, ms = 60000) => new Promise((resolve, reject) => {
    const id = ++rid;
    pending.set(id, { resolve, reject });
    try { opener.postMessage({ type: 'm3-post', rid: id, path, body, as: 'json' }, bridgeOrigin); } catch (err) { pending.delete(id); return reject(err); }
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); const e = new Error('timeout'); e.kind = 'timeout'; reject(e); } }, ms);
  });
  return {
    label: 'Wi-Fi',
    async init() {
      const hello = await new Promise((resolve, reject) => {
        pending.set('hello', { resolve, reject });
        opener.postMessage({ type: 'm3-hello' }, bridgeOrigin);
        setTimeout(() => { if (pending.has('hello')) { pending.delete('hello'); const e = new Error('timeout'); e.kind = 'bridge-timeout'; reject(e); } }, 6000);
      });
      this.library = await call('/api/library', 'json', 20000);
      this.label = `Wi-Fi · ${hello.computer || this.library.computer || ''}`;
    },
    audio: (id) => call(`/api/audio/${id}`),
    cover: (id) => call(`/api/cover/${id}`),
    plcover: (id) => call(`/api/plcover/${id}`),
    alcover: (id) => call(`/api/alcover/${id}`),
    report: (o) => { call(`/api/status?${new URLSearchParams(o)}`, 'json', 10000).catch(() => {}); },
    async sync(packet) { const j = await post('/api/sync', JSON.stringify(packet), 60000); return j && j.v ? j : null; },
    async backup(t, blob, cover) {
      const meta = {}; for (const k of ['title', 'artist', 'album', 'albumArtist', 'year', 'genre', 'duration', 'format', 'kind', 'favorite', 'tags', 'addedAt', 'fp', 'description', 'trackNo']) if (t[k] !== undefined && t[k] !== null) meta[k] = t[k];
      const q = new URLSearchParams({ id: t.id, m: JSON.stringify(meta) });
      const r = await post(`/api/backup?${q}`, blob, 600000);
      if (!r || !r.ok) return !!(r && r.exists);
      if (cover) { try { await post(`/api/backup-cover?${q}`, cover, 60000); } catch { /* the song matters more */ } }
      return true;
    },
    close: () => window.removeEventListener('message', onMsg),
  };
}
async function startBridge(bridgeOrigin) {
  openReceive();
  let src;
  try {
    src = bridgeSource(bridgeOrigin);
    rx.stage = 'syncing'; rx.cancel = false; rx.sourceLabel = 'Wi-Fi'; renderRx();
    await src.init();
    await runImport(src);
  } catch (err) {
    if (src) src.report({ state: 'error', message: String((err && err.message) || err) });
    showRxError(err, null, bridgeOrigin);
  } finally { if (src && src.close) src.close(); }
}

async function fileSource(file) {
  const headBuf = await file.slice(0, 16).arrayBuffer();
  const magic = new TextDecoder().decode(new Uint8Array(headBuf, 0, 8));
  if (magic !== 'M3R4K1LB') { const e = new Error('notbundle'); e.kind = 'notbundle'; throw e; }
  const jsonLen = new DataView(headBuf).getUint32(12, true);
  const index = JSON.parse(await file.slice(16, 16 + jsonLen).text());
  const start = 16 + jsonLen;
  const files = new Map(index.files.map((f) => [f.name, f]));
  const part = (name) => {
    const f = files.get(name);
    if (!f) throw new Error(`missing ${name}`);
    return file.slice(start + f.offset, start + f.offset + f.size, f.type);
  };
  return {
    label: `File · ${file.name}`,
    library: { tracks: index.tracks, playlists: index.playlists, albums: index.albums || [], computer: index.computer },
    async init() {},
    audio: async (id) => part(`audio/${id}`),
    cover: async (id) => part(`cover/${id}`),
    plcover: async (id) => part(`plcover/${id}`),
    alcover: async (id) => part(`alcover/${id}`),
    report() {},
  };
}

async function importFromFile(any) {
  const f = await pickFile(any ? '#file-any' : '#file-bundle');
  if (!f) return;
  openReceive();
  stopScanner();
  try {
    const src = await fileSource(f[0]);
    await runImport(src);
  } catch (err) { showRxError(err); }
}
async function startWifi(pair) {
  openReceive();
  const src = wifiSource(pair);
  rx.stage = 'syncing'; rx.cancel = false; rx.sourceLabel = src.label; renderRx();
  try {
    await src.init();
    await runImport(src);
  } catch (err) {
    src.report({ state: 'error', message: String(err && err.message || err) });
    showRxError(err, pair);
  }
}
function showRxError(err, pair, bridgeOrigin) {
  if (!rx) return;
  let html;
  rx.retryPair = pair || null;
  if (err && err.kind === 'code') html = '<b>The code didn\'t match.</b> Check the 6 digits in the Send to phone window, or close and reopen that window for a fresh code.';
  else if (err && err.kind === 'notbundle') html = '<b>That isn\'t an M3R4K1 library file.</b> On your computer, use Send to phone → Export library file. It makes a file ending in <b>.m3r4k1</b>.';
  else if (err && err.kind === 'cancel') html = '<b>Cancelled.</b> Everything received so far was kept.';
  else if (err && err.kind === 'noopener') html = '<b>This tab lost its link to the transfer page.</b> Go back to the M3R4K1 page your camera opened and tap <b>Receive on this phone</b> again.';
  else if (err && err.kind === 'bridge-timeout') html = '<b>The transfer page didn\'t answer.</b> Keep the page your camera opened open in the other tab, then tap <b>Receive on this phone</b> again.';
  else if (err && err.kind === 'timeout') html = `<b>Your computer stopped answering.</b><br>• Keep the Send to phone window open on the computer.<br>• If it's Windows: click <b>Fix firewall</b> in that window once.<br>• Phone and computer must be on the same Wi-Fi (not a guest network).${pair ? '<br>• Or try the camera way: scan the code with your phone\'s camera app.' : ''}`;
  else if (pair) html = `<b>Couldn't reach your computer at ${esc(pair.host)}.</b><br>• Most reliable: scan the code with your phone's <b>camera app</b> and tap <b>Download my library</b>, then import that file here.<br>• Phone and computer must be on the same Wi-Fi.<br>• Keep the Send to phone window open on the computer.<br>• If Windows asked about the firewall, allow M3R4K1 on private networks.<br>• If your browser asked to “connect to devices on your local network”, allow it.<br>• On iPhone, Wi-Fi transfer isn't supported: use <b>Import library file</b> instead.`;
  else html = `<b>Something went wrong.</b> ${esc(String(err && err.message || err))}`;
  rx.stage = 'error'; rx.errorHTML = html; renderRx();
}

function rxProgress(done, total, title) {
  if (!rx) return;
  const c = document.getElementById('rx-count'); if (c) c.textContent = `${done}/${total}`;
  const t = document.getElementById('rx-title'); if (t) t.textContent = title || 'Receiving…';
  const bar = document.getElementById('rx-bar'); if (bar) bar.style.setProperty('--fill', `${total ? (done / total) * 100 : 100}%`);
  setRing('rx-ring', total ? done / total : 1);
}

const META_FIELDS = ['title', 'artist', 'album', 'year', 'genre', 'description', 'format', 'duration', 'favorite', 'addedAt', 'albumId', 'albumArtist', 'trackNo', 'discNo', 'fp', 'kind', 'tags', 'lyrics'];
function upsertTrack(src, extra = {}) {
  let t = byId.get(src.id);
  const isNew = !t;
  if (isNew) { t = { id: src.id, playCount: 0, source: 'computer' }; S.tracks.push(t); byId.set(t.id, t); }
  const keepMine = !isNew && (t.syncAt || 0) > (src.syncAt || 0); // favourite changed here more recently
  const fav = t.favorite;
  for (const k of META_FIELDS) if (src[k] !== undefined) t[k] = src[k];
  if (keepMine) t.favorite = fav; else { if (src.syncAt) t.syncAt = src.syncAt; syncSeen(t); }
  if (src.kind === undefined && t.source === 'computer') delete t.kind;
  t.playCount = Math.max(t.playCount || 0, src.playCount || 0);
  Object.assign(t, extra);
  if (t.shrunk) t.format = 'OPUS'; // this phone keeps a phone-size copy; the computer still has the original
  saveTrack(t);
  return isNew;
}

async function runImport(src, opts = {}) {
  syncStamp(); // note changes made here first, so the computer's copy doesn't overwrite them
  if (!rx) openReceive();
  rx.stage = 'syncing'; rx.cancel = false; rx.sourceLabel = src.label; renderRx();
  const lib = src.library;
  if (!lib || !Array.isArray(lib.tracks)) throw new Error('The library looks empty or damaged.');
  const jobs = [];
  let metaUpdated = 0;
  for (const t of lib.tracks) {
    const local = byId.get(t.id);
    const needAudio = !local || local.audioSize !== t.audioSize || !audioURLs.has(t.id);
    const wantCover = t.coverKey || null;
    const needCover = wantCover !== (local ? local.coverKey || null : null) || (wantCover && !coverURLs.has(t.id));
    if (needAudio || needCover) jobs.push({ t, needAudio, needCover, isNew: !local });
    else {
      const before = JSON.stringify(META_FIELDS.map((k) => local[k]));
      upsertTrack(t);
      if (JSON.stringify(META_FIELDS.map((k) => local[k])) !== before) metaUpdated++;
    }
  }
  const total = jobs.length;
  let done = 0, added = 0, updated = 0, failed = 0;
  rxProgress(0, total, total ? 'Receiving…' : 'Checking…');
  protectStorage(true);

  const worker = async () => {
    while (jobs.length) {
      if (!rx || rx.cancel) return;
      const j = jobs.shift();
      try {
        const extra = {};
        if (j.needAudio) {
          if (!(await roomFor(j.t.audioSize || 0))) throw fullErr();
          const blob = await src.audio(j.t.id);
          await DB.put('audio', blob, j.t.id);
          setAudioURL(j.t.id, blob);
          extra.audioSize = j.t.audioSize;
          extra.shrunk = null; extra.noShrink = false; // a fresh original arrived
        }
        if (j.needCover) {
          if (j.t.coverKey) await setCover(j.t.id, await src.cover(j.t.id));
          else await setCover(j.t.id, null);
          extra.coverKey = j.t.coverKey || null;
        }
        if (j.isNew && opts.source) extra.source = opts.source;
        if (upsertTrack(j.t, extra)) added++; else updated++;
      } catch (err) {
        if (err && (err.kind === 'code' || err.kind === 'gone' || err.kind === 'cancel' || err.kind === 'full')) throw err;
        failed++;
      }
      done++;
      rxProgress(done, total, j.t.title);
      src.report({ state: 'syncing', done, total, title: j.t.title });
    }
  };
  await Promise.all([worker(), worker()]);
  const cancelled = !rx || rx.cancel;

  // tags: the computer's names and colours win; a phone tag with the same name merges into the computer's
  for (const g of lib.tags || []) {
    const same = (S.tags || []).find((x) => x.id !== g.id && x.name.toLowerCase() === String(g.name).toLowerCase());
    if (same) {
      for (const t of S.tracks) if (t.tags && t.tags.includes(same.id)) { t.tags = [...new Set(t.tags.map((x) => (x === same.id ? g.id : x)))]; saveTrack(t); }
      for (const p of S.playlists) if (p.smart) (p.smart.rules || []).forEach((r) => { if (r.field === 'tag' && r.value === same.id) r.value = g.id; });
      S.tags = S.tags.filter((x) => x !== same);
    }
    const ex = (S.tags || []).find((x) => x.id === g.id);
    if (ex) Object.assign(ex, { name: g.name, color: g.color }); else S.tags = (S.tags || []).concat({ id: g.id, name: g.name, color: g.color });
  }
  tagsChanged();
  // the Sounds page layout: the computer's arrangement wins (sounds only on the phone get placed by category)
  if (!opts.partial && lib.soundBoard && Array.isArray(lib.soundBoard.items)) S.soundBoard = { items: lib.soundBoard.items.filter((x) => isSec(x) || byId.has(x)), secs: lib.soundBoard.secs || {} };
  // playlists: the computer's version wins; playlists made on the phone stay
  for (const p of lib.playlists || []) {
    let local = S.playlists.find((x) => x.id === p.id);
    // keep every song in the list, also ones not on this phone, so syncing never drops them on the computer
    const items = (p.items || []).slice();
    const more = { secs: p.secs || {}, added: (p.added || []).filter((id) => byId.has(id)), updatedAt: p.updatedAt || 0 };
    const mineNewer = local && S.settings.syncOn !== false && (local.updatedAt || 0) > (p.updatedAt || 0); // changed here since: sync sends it over
    if (!local) { local = { id: p.id, name: p.name, description: p.description || '', items, ...more, createdAt: p.createdAt || Date.now(), source: opts.source || 'computer' }; S.playlists.push(local); }
    else if (!mineNewer) Object.assign(local, { name: p.name, description: p.description || '', items, ...more });
    if (!mineNewer) { if (p.smart) local.smart = p.smart; else delete local.smart; delete local.undo; syncSeen(local); }
    const want = p.coverKey || null;
    if (want !== (local.coverKey || null)) {
      try { if (want) await setCover('pl:' + p.id, await src.plcover(p.id)); else await setCover('pl:' + p.id, null); local.coverKey = want; } catch { /* keep old cover */ }
    }
  }
  // albums: same rule as playlists
  for (const a of lib.albums || []) {
    let local = albumsById.get(a.id);
    const items = (a.items || []).filter((id) => byId.has(id));
    const fields = { title: a.title, artist: a.artist || '', year: a.year || '', genre: a.genre || '', description: a.description || '', items };
    if (!local) { local = { id: a.id, ...fields, createdAt: a.createdAt || Date.now(), source: opts.source || 'computer' }; S.albums.push(local); reindex(); }
    else Object.assign(local, fields);
    const want = a.coverKey || null;
    if (want !== (local.coverKey || null) || (want && !coverURLs.has('al:' + a.id))) {
      try { if (want) await setCover('al:' + a.id, await src.alcover(a.id)); else await setCover('al:' + a.id, null); local.coverKey = want; } catch { /* keep old cover */ }
    }
  }
  if (!opts.partial && S.settings.mirror && !cancelled && Array.isArray(lib.albums)) {
    const keepA = new Set(lib.albums.map((a) => a.id));
    S.albums = S.albums.filter((a) => a.source !== 'computer' || keepA.has(a.id));
    reindex();
  }
  // the Library layout: the computer's arrangement wins (things only on the phone go to the top)
  if (!opts.partial && lib.musicBoard && Array.isArray(lib.musicBoard.items)) S.musicBoard = { items: lib.musicBoard.items.filter((x) => isSec(x) || byId.has(x) || albumsById.has(x)), secs: lib.musicBoard.secs || {} };
  // safety copies of phone-only songs go to the computer before anything else, and before anything could be removed
  let backedUp = 0;
  if (!(rx && rx.cancel)) { try { backedUp = await backupToComputer(src, lib); } catch (e) { console.warn('backup', e); } }
  let removed = 0;
  if (!opts.partial && S.settings.mirror && !cancelled) {
    const keep = new Set(lib.tracks.map((t) => t.id));
    const gone = S.tracks.filter((t) => t.source === 'computer' && !keep.has(t.id)).map((t) => t.id);
    if (gone.length) { removed = gone.length; await deleteTracks(gone, { confirm: false }); }
  }
  saveState();
  renderAll();

  const parts = [];
  if (added) parts.push(`${added} new`);
  if (updated + metaUpdated) parts.push(`${updated + metaUpdated} updated`);
  if (removed) parts.push(`${removed} removed`);
  if (backedUp) parts.push(`${plural(backedUp, 'phone-only song')} copied to the computer`);
  if (failed) parts.push(`${failed} failed`);
  const summary = parts.length ? parts.join(' · ') : 'already up to date';
  let paired = false, back = null;
  if (!(rx && rx.cancel) && src.sync && S.settings.syncOn !== false) {
    try {
      const packet = syncPacket();
      if (p2pReady && P2P.me()) { const me = P2P.me(); packet.pair = { userId: me.userId, name: me.name }; }
      back = await src.sync(packet);
      if (back) afterSync(applySync(back));
      // the computer added this phone as its device: add it back, so they sync on their own from now on
      if (back && back.pair && back.pair.secret && p2pReady) { const known = P2P.contacts().find((c) => c.userId === back.pair.userId && c.mine && c.secret === back.pair.secret); if (!known) { await P2P.pairDirect(back.pair); paired = true; } }
    } catch (e) { console.warn('sync', e); }
  }
  if (paired) toast('Your phone and computer are now paired: they sync on their own whenever both are on', 4800);
  else if (back && p2pReady && !back.pair) toast('Synced. To sync without scanning a code, turn on Friends & devices on the computer too', 4800);
  else if (src.sync && S.settings.syncOn !== false && !p2pReady) toast('Synced. To sync without scanning a code, turn on Friends & devices here and on the computer', 4800);
  src.report({ state: 'done', summary });
  if (!rx) { toast(`Library received · ${summary}`); return { added, updated, failed }; }
  if (cancelled) { const e = new Error('cancel'); e.kind = 'cancel'; throw e; }
  rx.stage = 'done';
  setTimeout(autoShrink, 1500);
  rx.headline = `${plural(S.tracks.length, 'song')} on your phone`;
  rx.summary = summary;
  renderRx();
  return { added, updated, failed };
}

// ---------------------------------------------------------------- add songs from this phone
function decodeText(bytes) {
  if (!bytes.length) return '';
  const enc = bytes[0];
  let body = bytes.subarray(1);
  let s;
  if (enc === 1 || enc === 2) {
    let le = enc === 1;
    if (enc === 1 && body.length >= 2) {
      if (body[0] === 0xff && body[1] === 0xfe) { le = true; body = body.subarray(2); } else if (body[0] === 0xfe && body[1] === 0xff) { le = false; body = body.subarray(2); }
    }
    s = new TextDecoder(le ? 'utf-16le' : 'utf-16be').decode(body);
  } else s = new TextDecoder(enc === 3 ? 'utf-8' : 'latin1').decode(body);
  return s.replace(/\u0000+$/g, '').split('\u0000')[0].trim();
}
function readTagsLib(file) {
  return new Promise((resolve) => {
    if (!window.jsmediatags) return resolve(null);
    let done = false;
    const fin = (v) => { if (!done) { done = true; resolve(v); } };
    setTimeout(() => fin(null), 10000);
    try {
      window.jsmediatags.read(file, {
        onSuccess: ({ tags }) => {
          const g = (k) => (tags[k] && (tags[k].data !== undefined ? tags[k].data : tags[k])) || '';
          const out = {};
          if (tags.title) out.title = String(tags.title).trim();
          if (tags.artist) out.artist = String(tags.artist).trim();
          if (tags.album) out.album = String(tags.album).trim();
          if (tags.year) out.year = String(tags.year).slice(0, 4);
          if (tags.genre) out.genre = String(tags.genre).replace(/^\(\d+\)/, '').trim();
          const c = tags.comment; if (c) out.description = typeof c === 'string' ? c : (c.text || '');
          const aa = g('TPE2') || g('aART') || g('TP2'); if (aa && typeof aa === 'string') out.albumArtist = aa.trim();
          const tr = tags.track || g('TRCK') || g('trkn'); if (tr) out.trackNo = parseInt(String(tr), 10) || undefined;
          const ds = g('TPOS') || g('disk'); if (ds) out.discNo = parseInt(String(ds), 10) || undefined;
          const pic = tags.picture;
          if (pic && pic.data && pic.data.length) out.picture = new Blob([new Uint8Array(pic.data)], { type: /png/i.test(pic.format || '') ? 'image/png' : 'image/jpeg' });
          fin(out);
        },
        onError: () => fin(null),
      });
    } catch { fin(null); }
  });
}
async function readTagsAny(file) {
  const lib = await readTagsLib(file);
  if (lib && (lib.title || lib.picture)) return lib;
  const own = /\.mp3$/i.test(file.name) || /mpeg|mp3/.test(file.type) ? await readID3(file) : {};
  return { ...(lib || {}), ...own };
}
async function readID3(file) {
  const out = {};
  try {
    const h = new Uint8Array(await file.slice(0, 10).arrayBuffer());
    if (h[0] !== 0x49 || h[1] !== 0x44 || h[2] !== 0x33) return out;
    const ver = h[3];
    if (ver < 3) return out;
    const size = ((h[6] & 0x7f) << 21) | ((h[7] & 0x7f) << 14) | ((h[8] & 0x7f) << 7) | (h[9] & 0x7f);
    const buf = new Uint8Array(await file.slice(10, 10 + size).arrayBuffer());
    let pos = 0;
    if (h[5] & 0x40) pos = ver === 4 ? (((buf[0] & 0x7f) << 21) | ((buf[1] & 0x7f) << 14) | ((buf[2] & 0x7f) << 7) | (buf[3] & 0x7f)) : (((buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]) + 4);
    while (pos + 10 <= buf.length) {
      const id = String.fromCharCode(buf[pos], buf[pos + 1], buf[pos + 2], buf[pos + 3]);
      if (!/^[A-Z0-9]{4}$/.test(id)) break;
      const fs = ver === 4 ? (((buf[pos + 4] & 0x7f) << 21) | ((buf[pos + 5] & 0x7f) << 14) | ((buf[pos + 6] & 0x7f) << 7) | (buf[pos + 7] & 0x7f))
        : ((buf[pos + 4] << 24) | (buf[pos + 5] << 16) | (buf[pos + 6] << 8) | buf[pos + 7]) >>> 0;
      const data = buf.subarray(pos + 10, pos + 10 + fs);
      pos += 10 + fs;
      if (!fs) continue;
      if (id === 'TIT2') out.title = decodeText(data);
      else if (id === 'TPE1') out.artist = decodeText(data);
      else if (id === 'TALB') out.album = decodeText(data);
      else if (id === 'TYER' || id === 'TDRC') out.year = decodeText(data).slice(0, 4);
      else if (id === 'TCON') out.genre = decodeText(data).replace(/^\(\d+\)/, '').trim();
      else if (id === 'TPE2') out.albumArtist = decodeText(data);
      else if (id === 'TRCK') out.trackNo = parseInt(decodeText(data), 10) || undefined;
      else if (id === 'TPOS') out.discNo = parseInt(decodeText(data), 10) || undefined;
      else if (id === 'COMM' && !out.description && data.length > 4) {
        const enc = data[0];
        const rest = data.subarray(4);
        let i = 0;
        if (enc === 1 || enc === 2) { while (i + 1 < rest.length && !(rest[i] === 0 && rest[i + 1] === 0)) i += 2; i += 2; } else { while (i < rest.length && rest[i] !== 0) i++; i += 1; }
        const t = new Uint8Array(rest.length - i + 1); t[0] = enc; t.set(rest.subarray(i), 1);
        out.description = decodeText(t);
      } else if (id === 'APIC' && !out.picture) {
        const enc = data[0];
        let i = 1;
        let mime = '';
        while (i < data.length && data[i] !== 0) mime += String.fromCharCode(data[i++]);
        i += 2; // null + picture type
        if (enc === 1 || enc === 2) { while (i + 1 < data.length && !(data[i] === 0 && data[i + 1] === 0)) i += 2; i += 2; } else { while (i < data.length && data[i] !== 0) i++; i += 1; }
        if (i < data.length) out.picture = new Blob([data.slice(i)], { type: /png/i.test(mime) ? 'image/png' : 'image/jpeg' });
      }
    }
  } catch { /* unreadable tags */ }
  return out;
}
function probeDuration(blob) {
  return new Promise((resolve) => {
    const a = new Audio();
    const u = URL.createObjectURL(blob);
    let done = false;
    const fin = (v) => { if (done) return; done = true; URL.revokeObjectURL(u); resolve(v); };
    a.preload = 'metadata';
    a.onloadedmetadata = () => fin(isFinite(a.duration) ? a.duration : 0);
    a.onerror = () => fin(0);
    setTimeout(() => fin(0), 8000);
    a.src = u;
  });
}
async function fingerprintFile(f) {
  try {
    const head = await f.slice(0, 262144).arrayBuffer();
    const d = await crypto.subtle.digest('SHA-1', head);
    return `${f.size}-${[...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16)}`;
  } catch { return null; }
}
async function importPhoneFiles(files) {
  const out = [];
  protectStorage(true);
  const lrcs = new Map();
  for (const f of files) if (/\.lrc$/i.test(f.name) && f.size < 400000) lrcs.set(f.name.replace(/\.lrc$/i, '').toLowerCase(), f);
  for (const f of files) {
    const ext = (f.name.match(/\.([a-z0-9]+)$/i) || [])[1] || '';
    if (!/^(mp3|wav|flac|m4a|aac|ogg|oga|opus)$/i.test(ext) && !/^audio\//.test(f.type)) continue;
    if (!(await roomFor(f.size))) { toast(fullErr().message, 7000); break; }
    toast(`Adding ${out.length + 1} of ${files.length}…`, 1200);
    const fp = await fingerprintFile(f);
    const dupOf = fp && S.tracks.find((x) => x.fp === fp);
    if (dupOf) { out.dups = (out.dups || []).concat(dupOf); continue; }
    const id = uid();
    const tags = await readTagsAny(f);
    const base = f.name.replace(/\.[^.]+$/, '');
    const m = base.match(/^(.+?)\s+[-–]\s+(.+)$/);
    const t = {
      id, title: tags.title || (m ? m[2].trim() : base), artist: tags.artist || (m ? m[1].trim() : ''), album: tags.album || '', year: tags.year || '', genre: tags.genre || '',
      description: tags.description || '', format: (ext || 'mp3').toUpperCase(), duration: await probeDuration(f), favorite: false, playCount: 0, addedAt: Date.now(),
      audioSize: f.size, coverKey: null, source: 'phone', fp, albumArtist: tags.albumArtist || '', trackNo: tags.trackNo, discNo: tags.discNo, fileName: f.name,
    };
    const lrc = lrcs.get(base.toLowerCase());
    if (lrc) { try { t.lyrics = await lrc.text(); } catch { /* unreadable */ } }
    try {
      const types = { wav: 'audio/wav', flac: 'audio/flac', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/ogg', mp3: 'audio/mpeg' };
      const copy = new Blob([await f.arrayBuffer()], { type: f.type || types[ext.toLowerCase()] || 'audio/mpeg' });
      await DB.put('audio', copy, id);
      setAudioURL(id, copy);
      if (tags.picture) { try { await setCover(id, tags.picture); t.coverKey = `phone-${Date.now()}`; t._picture = tags.picture; } catch { /* unreadable embedded art */ } }
      S.tracks.push(t); byId.set(id, t);
      out.push(t);
    } catch { toast(`Couldn't store ${f.name}: the phone may be out of space`, 3500); break; }
  }
  for (const t of out) { const pic = t._picture; delete t._picture; t._pic = pic; await saveTrack({ ...t, _pic: undefined }); }
  if (out.length) setTimeout(autoShrink, 1500);
  return out;
}
async function addFromPhone(files, { asSound = false } = {}) {
  if (!files) files = await pickFile('#file-audio');
  if (!files || !files.length) return;
  const added = await importPhoneFiles(files);
  added.forEach((t) => { delete t._pic; if (asSound) { t.kind = 'sound'; saveTrack(t); } });
  renderAll();
  const dups = (added.dups || []).length;
  if (!added.length) return toast(dups ? `${dups === 1 ? 'That song is' : `All ${dups} are`} already on your phone` : 'No audio files picked');
  toast(`Added ${plural(added.length, asSound ? 'sound' : 'song')}${dups ? ` · ${dups} already here (skipped)` : ''}`, 3200);
}
async function uploadAlbumFromPhone(files) {
  if (!files) files = await pickFile('#file-audio');
  if (!files || !files.length) return;
  const fresh = await importPhoneFiles(files);
  const tracks = fresh.concat(fresh.dups || []);
  if (!tracks.length) { renderAll(); return toast('No audio files picked'); }
  tracks.sort((a, b) => (a.discNo || 1) - (b.discNo || 1) || (a.trackNo || 9999) - (b.trackNo || 9999) || String(a.fileName).localeCompare(String(b.fileName), undefined, { numeric: true }));
  const common = (k) => { const m = new Map(); tracks.forEach((t) => t[k] && m.set(t[k], (m.get(t[k]) || 0) + 1)); return [...m.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || ''; };
  const withPic = tracks.find((t) => t._pic);
  const draft = { id: uid(), title: common('album') || 'Untitled album', artist: common('albumArtist') || common('artist'), year: common('year'), genre: common('genre'), description: '', items: tracks.map((t) => t.id), coverBlob: withPic ? withPic._pic : undefined };
  fresh.forEach((t) => delete t._pic);
  if ((fresh.dups || []).length) toast(`${plural(fresh.dups.length, 'song')} you already had joined the album`, 3000);
  renderAll();
  albumSheet(null, { draft });
}

// ---------------------------------------------------------------- folders: add a whole folder (and its subfolders)
const AUDIO_RE = /\.(mp3|wav|flac|m4a|aac|ogg|oga|opus)$/i;
const canPickFolder = () => !!window.showDirectoryPicker || 'webkitdirectory' in document.createElement('input');
async function filesIn(dir, depth = 0, out = []) {
  for await (const [name, h] of dir.entries()) {
    if (name.startsWith('.')) continue;
    if (h.kind === 'file') { if (AUDIO_RE.test(name) || /\.lrc$/i.test(name)) { try { out.push(await h.getFile()); } catch { /* unreadable */ } } }
    else if (depth < 8) await filesIn(h, depth + 1, out);
  }
  return out;
}
// opens the folder picker; returns { files, name, handle } or null
async function pickFolder() {
  if (window.showDirectoryPicker) {
    try {
      const handle = await window.showDirectoryPicker({ id: 'm3r4k1-music', mode: 'read', startIn: 'music' });
      toast('Reading the folder…', 1500);
      return { files: await filesIn(handle), name: handle.name, handle };
    } catch (e) { if (e && e.name === 'AbortError') return null; /* not allowed here: use the classic picker */ }
  }
  const files = await pickFile('#file-folder');
  if (!files) return null;
  const rel = files[0] && files[0].webkitRelativePath;
  return { files: files.filter((f) => AUDIO_RE.test(f.name) || /\.lrc$/i.test(f.name) || /^audio\//.test(f.type)), name: rel ? rel.split('/')[0] : 'Folder', handle: null };
}
// folders you added are remembered, so you can check them for new songs later
async function savedFolders() { try { return (await DB.get('kv', 'folders')) || []; } catch { return []; } }
async function rememberFolder(handle) {
  if (!handle) return;
  const list = await savedFolders();
  for (const f of list) { try { if (await f.handle.isSameEntry(handle)) return; } catch { /* stale */ } }
  list.push({ id: uid(), name: handle.name, handle, added: Date.now() });
  try { await DB.put('kv', list, 'folders'); } catch { /* this browser can't keep folder access */ }
}
const notYetAdded = (files) => {
  const have = new Set(S.tracks.map((t) => `${String(t.fileName || '').toLowerCase()}|${t.audioSize}`));
  const fresh = files.filter((f) => !AUDIO_RE.test(f.name) || !have.has(`${f.name.toLowerCase()}|${f.size}`));
  return fresh.some((f) => AUDIO_RE.test(f.name)) ? fresh : [];
};
async function addFolder({ asAlbum = false } = {}) {
  const got = await pickFolder();
  if (!got) return;
  const audio = got.files.filter((f) => AUDIO_RE.test(f.name) || /^audio\//.test(f.type));
  if (!audio.length) return toast(`No songs in “${got.name}”`, 3000);
  if (got.handle) rememberFolder(got.handle);
  if (asAlbum) return uploadAlbumFromPhone(got.files);
  const files = notYetAdded(got.files);
  if (!files.length) return toast(`Everything in “${got.name}” is already on your phone`, 3000);
  await addFromPhone(files);
}
async function checkFolders() {
  const list = await savedFolders();
  if (!list.length) return toast('No folders yet. Add one first.');
  let found = [], denied = 0, gone = 0;
  for (const f of list) {
    try {
      let perm = await f.handle.queryPermission({ mode: 'read' });
      if (perm !== 'granted') perm = await f.handle.requestPermission({ mode: 'read' });
      if (perm !== 'granted') { denied++; continue; }
      found = found.concat(await filesIn(f.handle));
    } catch { gone++; }
  }
  const files = notYetAdded(found);
  if (!files.length) return toast(denied ? 'Allow access to the folder to check it' : gone ? 'A folder was moved or deleted · nothing new in the rest' : 'No new songs in your folders', 3000);
  await addFromPhone(files);
}
async function foldersSheet() {
  const list = await savedFolders();
  const el = openLayer(`<h2 class="sheet-title">Your folders</h2>
    ${list.length ? `<div class="act-list">${list.map((f) => `<div class="act folder-row"><span>${ic.library}</span><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">${esc(f.name)}</span><button class="icon-btn" data-forget="${f.id}" aria-label="Forget">${ic.x}</button></div>`).join('')}</div>`
      : '<p class="hint" style="margin:0 4px 14px">Folders you add are remembered here, so you can check them for new songs.</p>'}
    <div class="foot-btns"><button class="btn" data-x="add">${ic.plus} Add a folder</button>${list.length ? `<button class="btn primary" data-x="check">${ic.search} Check for new</button>` : ''}</div>`);
  el.addEventListener('click', async (e) => {
    const fg = e.target.closest('[data-forget]');
    if (fg) { const left = (await savedFolders()).filter((f) => f.id !== fg.dataset.forget); await DB.put('kv', left, 'folders').catch(() => {}); closeTop(); return setTimeout(foldersSheet, 80); }
    const x = e.target.closest('[data-x]');
    if (!x) return;
    closeTop();
    if (x.dataset.x === 'add') addFolder(); else checkFolders();
  });
}
async function addMusicSheet() {
  const folders = (await savedFolders()).length;
  actionSheet('<span class="label">Add music from this phone</span>', [
    { label: 'Pick songs', icon: ic.file, act: () => addFromPhone() },
    ...(canPickFolder() ? [
      { label: 'Add a whole folder (with its subfolders)', icon: ic.library, act: () => addFolder() },
      { label: 'Add a folder as an album', icon: ic.album, act: () => addFolder({ asAlbum: true }) },
      ...(window.showDirectoryPicker ? [{ label: folders ? `Your folders (${folders}) · check for new songs` : 'Your folders', icon: ic.search, act: () => foldersSheet() }] : []),
    ] : []),
  ]);
}
async function albumUploadSheet() {
  if (!canPickFolder()) return uploadAlbumFromPhone();
  actionSheet('<span class="label">Upload an album</span>', [
    { label: "Pick the album's folder", icon: ic.library, act: () => addFolder({ asAlbum: true }) },
    { label: 'Pick the songs', icon: ic.file, act: () => uploadAlbumFromPhone() },
  ]);
}

// ---------------------------------------------------------------- drag to reorder (queue, playlists)
function startDrag(e, handle) {
  const row = handle.closest('.row');
  const list = row.parentElement;
  const rows = Array.from(list.querySelectorAll('.row'));
  const from = rows.indexOf(row);
  const h = row.getBoundingClientRect().height;
  const startY = e.clientY;
  const main = $('#main');
  const startScroll = main.scrollTop;
  let to = from, lastY = e.clientY, raf = null;
  row.classList.add('dragging');
  try { handle.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  const layout = () => {
    const dy = lastY - startY + (main.scrollTop - startScroll);
    row.style.transform = `translateY(${dy}px)`;
    to = clamp(from + Math.round(dy / h), 0, rows.length - 1);
    rows.forEach((r, i) => {
      if (r === row) return;
      r.classList.add('shift');
      let s = 0;
      if (from < to && i > from && i <= to) s = -h;
      if (from > to && i >= to && i < from) s = h;
      r.style.transform = s ? `translateY(${s}px)` : '';
    });
  };
  const autoscroll = () => {
    const r = main.getBoundingClientRect();
    if (lastY < r.top + 70) main.scrollTop -= 8; else if (lastY > r.bottom - 190) main.scrollTop += 8;
    layout();
    raf = requestAnimationFrame(autoscroll);
  };
  raf = requestAnimationFrame(autoscroll);
  const move = (ev) => { lastY = ev.clientY; ev.preventDefault(); };
  const up = () => {
    cancelAnimationFrame(raf);
    handle.removeEventListener('pointermove', move);
    handle.removeEventListener('pointerup', up);
    handle.removeEventListener('pointercancel', up);
    rows.forEach((r) => { r.style.transform = ''; r.classList.remove('shift', 'dragging'); });
    if (to === from) return;
    const gFrom = +row.dataset.idx, gTo = +rows[to].dataset.idx;
    if (list.dataset.reorder === 'q') moveQueue(gFrom, to > from ? gTo + 1 : gTo);
    else if (list.dataset.reorder === 'al') {
      const al = albumsById.get(view.al);
      if (!al) return;
      const [x] = al.items.splice(gFrom, 1);
      al.items.splice(gTo, 0, x);
      saveState(); renderMain();
    } else if (list.dataset.reorder === 'snd') {
      const b = curBoard();
      if (row.dataset.ssec) { if (plMoveBlock(b, row.dataset.ssec, gTo, to > from)) saveState(); renderMain(); return; }
      if (boardMove(b, gFrom, to > from ? gTo + 1 : gTo)) saveState();
      renderMain();
    } else {
      const pl = S.playlists.find((p) => p.id === view.pl);
      if (!pl || pl.smart) return;
      if (row.dataset.sec) { if (plMoveBlock(pl, row.dataset.sec, gTo, to > from)) saveState(); renderMain(); return; }
      plSnapshot(pl);
      const [x] = pl.items.splice(gFrom, 1);
      pl.items.splice(gTo, 0, x);
      saveState(); renderMain();
    }
  };
  handle.addEventListener('pointermove', move);
  handle.addEventListener('pointerup', up);
  handle.addEventListener('pointercancel', up);
}

// ---------------------------------------------------------------- events
function rowInfo(el) {
  const row = el.closest('.row[data-id]');
  return row ? { row, t: byId.get(row.dataset.id), idx: +row.dataset.idx, ctx: row.dataset.ctx } : null;
}
function activateRow(info) {
  if (info.ctx === 'q') return loadIndex(info.idx);
  if (info.ctx === 'snd') return;
  if (info.ctx === 'pl') { const pl = S.playlists.find((p) => p.id === view.pl); if (!pl) return; const pos = plItems(pl).slice(0, info.idx).filter((x) => !isSec(x) && byId.has(x)).length; return playList(plTrackIds(pl), pos); }
  if (info.ctx === 'ar') { const ar = artistIndex().find((x) => x.key === view.ar); return ar && playList(ar.ids, ar.ids.indexOf(info.t.id)); }
  if (info.ctx === 'tg') { const ids = tagTracks(view.tg).map((t) => t.id); return playList(ids, info.idx); }
  if (info.ctx === 'al') { const al = albumsById.get(view.al); return al && playList(al.items, info.idx); }
  if (info.ctx === 'ge') { const g = genreIndex().find((x) => x.key === view.ge); return g && playList(g.ids, g.ids.indexOf(info.t.id)); }
  if (S.settings.tap === 'playAll') { const ids = visibleTracks().map((t) => t.id); return playList(ids, ids.indexOf(info.t.id)); }
  playNow(info.t.id);
}
function setTab(tab) {
  // tapping Library while inside an album/playlist/genre goes back to the library itself
  if (tab !== 'library' || view.tab === 'library') { view.pl = null; view.al = null; view.ge = null; view.tg = null; view.ar = null; }
  selectMode = false; selected.clear(); sndArranging = false;
  view.tab = tab;
  searchQ = '';
  renderTabs(); renderMain(); $('#main').scrollTop = 0;
}

$('#main').addEventListener('pointerdown', (e) => {
  const h = e.target.closest('[data-handle]');
  if (h) { e.preventDefault(); startDrag(e, h); return; }
  // mouse: press and hold a song, then drag it onto the dock (touch is handled below)
  if (e.pointerType !== 'mouse' || e.button > 0 || lp) return;
  const row = e.target.closest('.row[data-id]');
  if (!row || row.dataset.ctx === 'q' || e.target.closest('button, input, select')) return;
  lp = { id: row.dataset.id, row, x: e.clientX, y: e.clientY, pid: e.pointerId, armed: false, moved: false };
  lp.timer = setTimeout(lpArm, 420);
});
window.addEventListener('pointermove', (e) => {
  if (!lp || lp.touch || e.pointerId !== lp.pid) return;
  if (!lp.armed) { if (Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 10) { clearTimeout(lp.timer); lp = null; } return; }
  if (Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 12) lp.moved = true;
  lpMove(e.clientX, e.clientY);
});
window.addEventListener('pointerup', (e) => { if (lp && !lp.touch && e.pointerId === lp.pid) lpEnd(false); });
// touch: hold a song ~0.4s, then drag it onto the dock that pops up
$('#main').addEventListener('touchstart', (e) => {
  if (e.touches.length > 1) { if (lp) lpEnd(true); return; }
  if (lp || e.target.closest('[data-handle], button, input, select')) return;
  const row = e.target.closest('.row[data-id], .pcard[data-single]');
  if (!row || row.dataset.ctx === 'q') return;
  const t = e.changedTouches[0];
  lp = { id: row.dataset.id || row.dataset.single, row, x: t.clientX, y: t.clientY, touch: true, armed: false, moved: false };
  lp.timer = setTimeout(lpArm, 420);
}, { passive: true });
$('#main').addEventListener('touchmove', (e) => {
  if (!lp || !lp.touch) return;
  const t = e.changedTouches[0];
  if (!lp.armed) { if (Math.hypot(t.clientX - lp.x, t.clientY - lp.y) > 10) { clearTimeout(lp.timer); lp = null; } return; }
  if (e.cancelable) e.preventDefault();
  if (Math.hypot(t.clientX - lp.x, t.clientY - lp.y) > 12) lp.moved = true;
  lpMove(t.clientX, t.clientY);
}, { passive: false });
$('#main').addEventListener('touchend', () => { if (lp && lp.touch) lpEnd(false); });
$('#main').addEventListener('touchcancel', () => { if (lp && lp.touch) lpEnd(lp.moved); });
$('#main').addEventListener('click', (e) => { if (suppressClick) { suppressClick = false; e.stopPropagation(); e.preventDefault(); } }, true);
$('#main').addEventListener('click', async (e) => {
  if (e.target.closest('[data-handle]')) return;
  const tg = e.target.closest('[data-tab-go]'); if (tg) return setTab(tg.dataset.tabGo);
  const lb = e.target.closest('[data-lib]'); if (lb) { view.lib = lb.dataset.lib; searchQ = ''; sndArranging = false; selectMode = false; selected.clear(); renderMain(); $('#main').scrollTop = 0; return; }
  const mx = e.target.closest('[data-mix]'); if (mx) return mixSheet(mx.dataset.mix);
  const gpl = e.target.closest('.goal-row[data-play-id]'); if (gpl) return playNow(gpl.dataset.playId);
  const arr = e.target.closest('[data-ar]'); if (arr) { view.tab = 'library'; renderTabs(); return openDetail('ar', arr.dataset.ar); }
  const msc = e.target.closest('[data-msec]'); if (msc) {
    const b = musicBoard(), mk = msc.dataset.msec, s = b.secs[secKey(mk)] || {}, ids = () => boardTrackIds(sectionIds(b, mk));
    return actionSheet(`<span class="label">${esc(s.title || 'Section')}</span>`, [
      { label: 'Play this section', icon: ic.play, act: () => ids().length && playList(ids()) },
      { label: 'Shuffle this section', icon: ic.shuffle, act: () => ids().length && playList(ids(), 0, true) },
      { label: 'Add section to queue', icon: ic.queueAdd, act: () => addToQueue(ids()) },
      { label: 'Rename…', icon: ic.edit, act: () => sectionSheet(b, mk) },
      { label: 'Arrange the library…', icon: ic.grip, act: () => { sndArranging = true; renderMain(); } },
    ]);
  }
  const sgm = e.target.closest('[data-single-more]'); if (sgm) { const t = byId.get(sgm.dataset.singleMore); return t && trackMenu(t, 'lib', 0); }
  const sg = e.target.closest('[data-single]'); if (sg) { const ids = boardTrackIds(musicBoard().items.filter((x) => !isSec(x) && byId.has(x))); return playList(ids, Math.max(0, ids.indexOf(sg.dataset.single))); }
  const smr = e.target.closest('[data-sound-more]'); if (smr) { const t = byId.get(smr.dataset.soundMore); return t && trackMenu(t, 'lib', 0); }
  const snd = e.target.closest('[data-sound]'); if (snd) return toggleSound(snd.dataset.sound);
  if (selectMode) {
    const r = e.target.closest('.row[data-id]');
    if (r && r.dataset.ctx !== 'q') { const id = r.dataset.id; if (selected.has(id)) selected.delete(id); else selected.add(id); r.classList.toggle('selected'); const d = r.querySelector('.sel-dot'); if (d) d.classList.toggle('on'); renderSelectBar(); return; }
  }
  const tgo = e.target.closest('[data-tg]'); if (tgo) { view.tab = 'library'; renderTabs(); return openDetail('tg', tgo.dataset.tg); }
  const gt = e.target.closest('[data-ge]'); if (gt) { view.tab = 'library'; renderTabs(); return openDetail('ge', gt.dataset.ge); }
  const th = e.target.closest('[data-theme-set]'); if (th) { S.settings.theme = th.dataset.themeSet; if (/^sakura/.test(S.settings.theme) && /^#(d71921|b06f79)$/i.test(S.settings.accent || '#d71921')) { S.settings.accent = '#d9bbbd'; S.settings.coverAccent = false; } coverColourCache.clear(); saveState(); applyTheme(); updateCoverAccent(); return renderMain(); }
  const dst = e.target.closest('[data-dotstyle]'); if (dst) { S.settings.dotStyle = dst.dataset.dotstyle; saveState(); applyTheme(); return renderMain(); }
  const ac = e.target.closest('[data-accent]'); if (ac) { S.settings.accent = ac.dataset.accent; S.settings.coverAccent = false; coverAccentHex = null; saveState(); applyTheme(); return renderMain(); }
  const tp = e.target.closest('[data-tap]'); if (tp) { S.settings.tap = tp.dataset.tap; saveState(); return renderMain(); }
  const dsc = e.target.closest('[data-discreet]'); if (dsc) { S.settings.discreet = dsc.dataset.discreet; saveState(); updateMediaSession(); renderMini(); return renderMain(); }
  const to = e.target.closest('[data-toggle]'); if (to) { S.settings[to.dataset.toggle] = !S.settings[to.dataset.toggle]; if (to.dataset.toggle === 'coverAccent') updateCoverAccent(); saveState(); if (to.dataset.toggle === 'showSounds') renderTabs(); return renderMain(); }
  const ac2 = e.target.closest('[data-al]');
  if (ac2) return openDetail('al', ac2.dataset.al);
  const pc = e.target.closest('[data-pl]');
  if (pc) return openDetail('pl', pc.dataset.pl);
  const btn = e.target.closest('[data-act]');
  const info = rowInfo(e.target);
  if (!btn) { if (info && info.t) return activateRow(info); const sr = e.target.closest('.sec-row'); if (sr && !selectMode) { const pl = curPl(); const sc = pl && plSecs(pl)[secKey(sr.dataset.sec)]; if (sc) { sc.collapsed = !sc.collapsed; saveState(); renderMain(); } } return; }
  switch (btn.dataset.act) {
    case 'fav': return info && toggleFav(info.t.id);
    case 'more': return info && trackMenu(info.t, info.ctx, info.idx);
    case 'receive': return openReceive();
    case 'friends': return friendsSheet();
    case 'add-phone': return addMusicSheet();
    case 'play-visible': return playList(visibleTracks().map((t) => t.id));
    case 'shuffle-visible': return playList(visibleTracks().map((t) => t.id), 0, true);
    case 'queue-visible': return addToQueue(visibleTracks().map((t) => t.id));
    case 'new-playlist': return playlistSheet(null);
    case 'album-upload': return albumUploadSheet();
    case 'album-group': return groupSongsIntoAlbums();
    case 'select': return enterSelect();
    case 'sound-add': return addFromPhone(null, { asSound: true });
    case 'ge-back': return closeDetail('ge');
    case 'ge-shuffle': { const g = genreIndex().find((x) => x.key === view.ge); return g && playList(g.ids, 0, true); }
    case 'ge-play': { const g = genreIndex().find((x) => x.key === view.ge); return g && playList(g.ids); }
    case 'ge-queue': { const g = genreIndex().find((x) => x.key === view.ge); return g && addToQueue(g.ids); }
    case 'home-everything': return playList(S.tracks.filter((t) => !isSound(t)).map((t) => t.id), 0, true);
    case 'home-favs': return playList(S.tracks.filter((t) => t.favorite && !isSound(t)).map((t) => t.id), 0, true);
    case 'al-back': return closeDetail('al');
    case 'al-play': { const al = albumsById.get(view.al); return al && al.items.length ? playList(al.items) : toast('Album is empty'); }
    case 'al-shuffle': { const al = albumsById.get(view.al); return al && al.items.length && playList(al.items, 0, true); }
    case 'al-queue': { const al = albumsById.get(view.al); return al && addToQueue(al.items); }
    case 'al-edit': return albumSheet(view.al);
    case 'al-send': return friendsSheet({ albumIds: [view.al] });
    case 'al-delete': return deleteAlbumSheet(view.al);
    case 'pl-back': return closeDetail('pl');
    case 'pl-play': { const pl = curPl(); return pl && plTrackIds(pl).length ? playList(plTrackIds(pl)) : toast('Playlist is empty'); }
    case 'pl-shuffle': { const pl = curPl(); return pl && plTrackIds(pl).length && playList(plTrackIds(pl), 0, true); }
    case 'pl-queue': { const pl = curPl(); return pl && addToQueue(plTrackIds(pl)); }
    case 'pl-edit': return playlistSheet(view.pl);
    case 'pl-send': return friendsSheet({ playlistIds: [view.pl] });
    case 'pl-delete': { const id = view.pl; if (await confirmSheet('Delete this playlist?', 'The songs stay in your library.', 'Delete')) { S.playlists = S.playlists.filter((p) => p.id !== id); if (coverURLs.has('pl:' + id)) setCover('pl:' + id, null); view.pl = null; saveState(); renderMain(); } return; }
    case 'pl-organize': { const pl = curPl(); return pl && organizeSheet(pl); }
    case 'pl-add-section': { const pl = curPl(); return pl && sectionSheet(pl, null); }
    case 'pl-undo': { const pl = curPl(); if (pl && plUndo(pl)) { saveState(); renderMain(); toast('Undone'); } return; }
    case 'pl-smart-edit': return smartSheet(view.pl);
    case 'pl-reshuffle': { const pl = curPl(); if (pl && pl.smart) { pl.smart.seed = Date.now(); saveState(); renderMain(); toast('New mix'); } return; }
    case 'pl-freeze': { const pl = curPl(); if (pl && pl.smart && await confirmSheet('Freeze this playlist?', 'It keeps the songs it has now and stops following the rules, so you can rearrange it and add sections.', 'Freeze')) { pl.items = plTrackIds(pl); pl.added = pl.items.slice(); delete pl.smart; saveState(); renderMain(); toast('Frozen · it is a normal playlist now'); } return; }
    case 'sec-toggle': case 'sec-play': case 'sec-more': {
      const pl = curPl(); const sr = btn.closest('.sec-row'); if (!pl || !sr) return;
      const m = sr.dataset.sec;
      if (btn.dataset.act === 'sec-play') { const ids = sectionIds(pl, m); return ids.length ? playList(ids) : toast('Section is empty'); }
      if (btn.dataset.act === 'sec-more') return sectionMenuSheet(pl, m);
      const sc = plSecs(pl)[secKey(m)]; if (sc) { sc.collapsed = !sc.collapsed; saveState(); renderMain(); }
      return;
    }
    case 'new-smart': return smartSheet(null);
    case 'tag-new': return tagSheet([]);
    case 'tg-back': return closeDetail('tg');
    case 'clear-filter': S.settings.songFilter = ''; saveState(); return renderMain();
    case 'ar-back': return closeDetail('ar');
    case 'ar-shuffle': case 'ar-play': case 'ar-queue': case 'ar-smart': {
      const ar = artistIndex().find((x) => x.key === view.ar); if (!ar) return;
      if (btn.dataset.act === 'ar-queue') return addToQueue(ar.ids);
      if (btn.dataset.act === 'ar-smart') {
        const pl = { id: uid(), name: ar.name, description: '', items: [], smart: { match: 'all', rules: [{ field: 'artist', op: 'contains', value: ar.name }], sort: 'random', seed: Date.now(), limit: 0 }, createdAt: Date.now() };
        S.playlists.push(pl); saveState(); view.ar = null; view.lib = 'lists'; layers.length && closeTop();
        setTimeout(() => openDetail('pl', pl.id), 60); return toast('Smart playlist made · new songs by them join automatically', 3000);
      }
      return playList(ar.ids, 0, btn.dataset.act === 'ar-shuffle');
    }
    case 'tg-shuffle': case 'tg-play': case 'tg-queue': {
      const ids = tagTracks(view.tg).map((t) => t.id); if (!ids.length) return;
      if (btn.dataset.act === 'tg-queue') return addToQueue(ids);
      return playList(ids, 0, btn.dataset.act === 'tg-shuffle');
    }
    case 'tg-smart': { const g = tagsById().get(view.tg); return g && smartFromTag(g); }
    case 'tg-more': { const g = tagsById().get(view.tg); return g && tagMenuSheet(g); }
    case 'grp-play': { const g = groupTracks(visibleTracks(), S.settings.groupBy)[+btn.dataset.grp]; return g && playList(g[1].map((t) => t.id)); }
    case 'snd-arrange': sndArranging = true; return renderMain();
    case 'snd-done': sndArranging = false; return renderMain();
    case 'snd-add-section': return sectionSheet(curBoard(), null);
    case 'snd-undo': { if (plUndo(curBoard())) { saveState(); renderMain(); } return; }
    case 'snd-sort': {
      const b = curBoard(); const music = b === S.musicBoard;
      const go = (fn) => () => { fn(); saveState(); renderMain(); };
      return actionSheet('<span class="label">Sort inside every section</span>', [
        { label: 'A–Z', icon: ic.sort, act: go(() => plSort(b, 'title')) },
        ...(music ? [{ label: 'Artist', icon: ic.sort, act: go(() => plSort(b, 'artist')) }, { label: 'Year (oldest first)', icon: ic.sort, act: go(() => plSort(b, 'year')) }]
          : [{ label: 'Length (shortest first)', icon: ic.sort, act: go(() => plSort(b, 'duration')) }]),
        { label: 'Most played first', icon: ic.sort, act: go(() => plSort(b, 'plays', -1)) },
        ...(music ? [{ header: 'Make sections automatically' }, ...['artist', 'genre', 'decade', 'year'].map((k) => ({ label: `By ${GROUP_BY[k][0].toLowerCase()}`, icon: ic.section, act: go(() => plGroup(b, k)) }))] : []),
        '-', { label: music ? 'Back to Albums / Singles' : 'Back to sections by category', icon: ic.undo, act: go(() => boardResetToCategories(b)) },
      ]);
    }
    case 'ssec-edit': case 'ssec-del': {
      const sec = btn.closest('[data-ssec]'); if (!sec) return;
      const b = curBoard();
      if (btn.dataset.act === 'ssec-edit') return sectionSheet(b, sec.dataset.ssec);
      plRemoveSection(b, sec.dataset.ssec, false); saveState(); return renderMain();
    }
    case 'sleep': return sleepSheet();
    case 'amb': return ambSheet();
    case 'storage': return storageSheet();
    case 'protect': return protectStorage(true).then((ok) => { toast(ok ? 'Protected: Chrome won\'t delete your music to free space' : 'Chrome said no. Add M3R4K1 to your home screen first, then tap Protect again', 4200); renderMain(); });
    case 'sync-now': return syncNowUI();
    case 'stats': return statsSheet();
    case 'sound-stats': return soundStatsSheet();
    case 'backup': return backupSheet();
    case 'q-shuffle': return shuffleUpcoming();
    case 'q-clear-up': return clearUpcoming();
    case 'q-clear': if (await confirmSheet('Clear the queue?', 'Stops playback and empties the queue. Your songs stay.', 'Clear')) clearQueue(); return;
    case 'install': if (installEvent) { installEvent.prompt(); const r = await installEvent.userChoice.catch(() => null); if (r && r.outcome === 'accepted') installEvent = null; renderMain(); } return;
    case 'wipe': {
      if (!(await confirmSheet('Delete everything?', 'All songs, covers, playlists and settings on this phone will be removed.', 'Delete all'))) return;
      wipeOnPurpose = true;
      stopAudio();
      for (const st of ['tracks', 'audio', 'covers', 'kv']) await DB.clear(st);
      audioURLs.forEach((u) => URL.revokeObjectURL(u)); audioURLs.clear();
      coverURLs.forEach((u) => URL.revokeObjectURL(u)); coverURLs.clear();
      Object.assign(S, { tracks: [], playlists: [], albums: [], tags: [], soundBoard: null, musicBoard: null, queue: [], queueIndex: -1, settings: { ...DEFAULT_SETTINGS } });
      reindex(); view = { tab: 'home', lib: 'overview', pl: null, al: null, ge: null, tg: null, ar: null }; renderAll();
      return toast('Everything deleted');
    }
  }
});
$('#main').addEventListener('contextmenu', (e) => {
  if (lp) { e.preventDefault(); if (!lp.armed) { clearTimeout(lp.timer); lpArm(); } return; }
  if (suppressClick) { e.preventDefault(); return; }
  if (selectMode) { e.preventDefault(); return; }
  const sr = e.target.closest('.sec-row'); if (sr) { e.preventDefault(); const pl = curPl(); return pl && !pl.smart && sectionMenuSheet(pl, sr.dataset.sec); }
  const tt = e.target.closest('[data-tg]'); if (tt) { e.preventDefault(); const g = tagsById().get(tt.dataset.tg); return g && tagMenuSheet(g); }
  const info = rowInfo(e.target);
  if (!info || !info.t) return;
  e.preventDefault();
  trackMenu(info.t, info.ctx, info.idx);
});
$('#main').addEventListener('input', (e) => {
  if (e.target.id === 'hue-range' || e.target.id === 'light-range') {
    const h = +$('#hue-range').value, l = +$('#light-range').value;
    S.settings.accent = hslToHex(h, 80, l); S.settings.coverAccent = false; coverAccentHex = null; applyTheme();
    const pv = $('.any-colour .ac-prev'); if (pv) pv.style.background = S.settings.accent;
    $('#light-range').style.background = `linear-gradient(90deg, ${hslToHex(h, 80, 25)}, ${hslToHex(h, 80, 55)}, ${hslToHex(h, 80, 85)})`;
    $$('.accent-dot.on').forEach((x) => x.classList.remove('on'));
    return;
  }
  if (e.target.id === 'search') { searchQ = e.target.value; const host = $('#list-host'); if (host) host.innerHTML = view.lib === 'overview' ? overviewBody() : groupedSongList(visibleTracks(), currentTrack()); }
});
$('#main').addEventListener('change', (e) => {
  if (e.target.id === 'sort') { S.settings.sort = e.target.value; saveState(); renderMain(); }
  if (e.target.id === 'groupby') { S.settings.groupBy = e.target.value; saveState(); renderMain(); }
  if (e.target.id === 'songfilter') { S.settings.songFilter = e.target.value; saveState(); renderMain(); }
  if (e.target.id === 'hue-range' || e.target.id === 'light-range') saveState();
});
$('#tabs').addEventListener('click', (e) => { const t = e.target.closest('[data-tab]'); if (t) setTab(t.dataset.tab); });
$('#mini').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mini]');
  if (b) { if (b.dataset.mini === 'play') togglePlay(); else next(); return; }
  openNowPlaying();
});
$('#btn-receive').innerHTML = ic.receive;
$('#btn-receive').addEventListener('click', () => openReceive());
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; if (view.tab === 'more') renderMain(); });
window.addEventListener('appinstalled', () => { installEvent = null; toast('M3R4K1 installed'); });
document.addEventListener('visibilitychange', () => { if (document.hidden) saveStateNow(); });
window.addEventListener('pagehide', () => saveStateNow());

// a library file shared to M3R4K1 from Telegram, Files, Downloads…
async function takeSharedFile() {
  if (!/[?&]shared=1/.test(location.search)) return;
  history.replaceState(null, '', location.pathname + location.hash);
  try {
    const c = await caches.open('m3-share');
    const r = await c.match('shared-file');
    if (!r) return toast("Nothing arrived. Try Receive → Import library file instead.", 3500);
    const name = decodeURIComponent(r.headers.get('X-Name') || 'library.m3r4k1');
    const file = new File([await r.blob()], name);
    await c.delete('shared-file');
    openReceive(); stopScanner();
    const src = await fileSource(file);
    await runImport(src);
  } catch (err) { openReceive(); showRxError(err); }
}
function handleHash() {
  const ad = location.hash.match(/add=([2-9A-Za-z-]{8,9})/);
  if (ad) { history.replaceState(null, '', location.pathname + location.search); friendsSheet(null, { addCode: ad[1] }); return; }
  const b = location.hash.match(/bridge=([^&]+)/);
  if (b) {
    const origin = decodeURIComponent(b[1]);
    history.replaceState(null, '', location.pathname + location.search);
    if (/^https?:\/\/[\w.-]+(:\d+)?$/.test(origin)) startBridge(origin);
    return;
  }
  const m = location.hash.match(/pair=([^&]+)/);
  if (!m) return;
  const pair = parsePair(decodeURIComponent(m[1]));
  history.replaceState(null, '', location.pathname + location.search);
  if (pair) startWifi(pair);
}
window.addEventListener('hashchange', handleHash);

// ---------------------------------------------------------------- boot
(async function boot() {
  document.body.classList.add('is-paused');
  try { await DB.open(); } catch {
    $('#main').innerHTML = '<div class="empty"><h3>Storage unavailable</h3><p>This browser is blocking storage (private mode?). Open M3R4K1 in a normal window.</p></div>';
    return;
  }
  // Read the library carefully. A read that fails is NOT an empty library: retry, and if it still fails, open
  // read-only and change nothing (before this, a failed read showed an empty app and the next save wiped the real data).
  const tryRead = async (fn, tries = 4) => { for (let i = 0; i < tries; i++) { try { return { ok: true, v: await fn() }; } catch (e) { if (i === tries - 1) return { ok: false, e }; await new Promise((r) => setTimeout(r, 500 * (i + 1))); try { DB.db && DB.db.close(); await DB.open(); } catch { /* next try */ } } } return { ok: false }; };
  const rTracks = await tryRead(() => DB.all('tracks'));
  const rState = await tryRead(() => DB.get('kv', 'state'));
  const rAudio = await tryRead(() => DB.entries('audio'));
  const rCovers = await tryRead(() => DB.entries('covers'), 2);
  const tracks = rTracks.ok ? rTracks.v : [], state = rState.ok ? rState.v : null;
  const audioEntries = rAudio.ok ? rAudio.v : [], coverEntries = rCovers.ok ? rCovers.v : [];
  if (!rTracks.ok || !rState.ok || !rAudio.ok) {
    DB.locked = true;
    console.error('library read failed', rTracks.e || rState.e || rAudio.e);
  } else if (!state && tracks.length) {
    // songs but no library info: try the safety copy instead of starting blank
    const prev = await DB.get('kv', 'state-prev').catch(() => null);
    if (prev && prev.state) { await DB.put('kv', prev.state, 'state').catch(() => {}); location.reload(); return; }
  }
  S.tracks = tracks || [];
  bootTracks = S.tracks.length;
  if (state) {
    S.playlists = state.playlists || [];
    S.albums = state.albums || [];
    S.tags = state.tags || [];
    S.soundBoard = state.soundBoard || null;
    S.musicBoard = state.musicBoard || null;
    S.history = state.history && state.history.days ? state.history : { days: {} };
    S.journal = state.journal && typeof state.journal === 'object' ? state.journal : {};
    S.remote = state.remote && typeof state.remote === 'object' ? state.remote : {};
    S.syncDel = state.syncDel && typeof state.syncDel === 'object' ? state.syncDel : {};
    S.queue = state.queue || [];
    S.queueIndex = Number.isInteger(state.queueIndex) ? state.queueIndex : -1;
    S.settings = { ...DEFAULT_SETTINGS, ...(state.settings || {}) };
    S.resume = state.resume || { time: 0 };
    S.p2p = state.p2p && typeof state.p2p === 'object' ? state.p2p : null;
  }
  reindex();
  for (const [k, b] of audioEntries) audioURLs.set(k, URL.createObjectURL(b));
  for (const [k, b] of coverEntries) coverURLs.set(k, URL.createObjectURL(b));
  const cur = S.queue[S.queueIndex];
  S.queue = S.queue.filter((q) => byId.has(q.id));
  S.queueIndex = cur ? S.queue.indexOf(cur) : -1;
  // playlists keep songs this phone doesn't have (yet): never trim them here
  S.albums.forEach((al) => { al.items = (al.items || []).filter((id) => byId.has(id)); });
  renderAll();
  if (DB.locked) {
    $('#main').innerHTML = `<div class="empty"><h3>Couldn't open your library</h3><p>Chrome didn't hand over M3R4K1's saved songs this time. <b>Nothing was changed or deleted.</b> Close M3R4K1 completely (swipe it away from recent apps) and open it again.</p><button class="btn primary" onclick="location.reload()">Try again</button></div>`;
    return;
  }
  const t = currentTrack();
  if (t && audioURLs.has(t.id)) {
    loadedQid = S.queue[S.queueIndex].qid;
    audio.src = audioURLs.get(t.id);
    audio.loop = false;
    if (S.settings.resume && S.resume.time > 1) audio.addEventListener('loadedmetadata', () => { audio.currentTime = Math.min(S.resume.time, (audio.duration || 1) - 1); }, { once: true });
    updateMediaSession();
  }
  startP2P();
  protectStorage(true).then(() => { if (storageSafe === false && view.tab === 'home') renderMain(); });
  syncStamp(true);
  setInterval(() => { if (p2pEnabled() && S.settings.syncOn !== false) P2P.syncAll().catch(() => {}); }, 10 * 60000);
  setTimeout(autoShrink, 15000);
  handleHash();
  takeSharedFile();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then((reg) => reg.update().catch(() => {})).catch(() => {});
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded) return;
      if (audio.paused && !layers.length) { reloaded = true; saveStateNow().then(() => location.reload()); }
      else toast('M3R4K1 was updated · the new version loads next time you open it', 3500);
    });
  }
})();
