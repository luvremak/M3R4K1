/* M3R4K1 — renderer */
'use strict';
// `api` is the global exposed by preload.js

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
  folder: sv('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'),
  upload: sv('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>'),
  library: sv('<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>'),
  settings: sv('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
  search: sv('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  x: sv('<path d="M18 6 6 18M6 6l12 12"/>'),
  grip: sv('<circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/>', { fill: true }),
  copy: sv('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
  vol: sv('<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.4 18.4a9 9 0 0 0 0-12.7"/>'),
  volLow: sv('<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/>'),
  volMute: sv('<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="m22 9-6 6M16 9l6 6"/>'),
  panel: sv('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),
  note: (cls = 'ph') => sv('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', { cls }),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  list: sv('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  grid: sv('<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'),
  paste: sv('<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>'),
  fileAudio: sv('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><circle cx="10" cy="16" r="2"/><path d="M12 16v-5l3 1"/>'),
  playlist: sv('<path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  minus: sv('<path d="M5 12h14"/>'),
  phone: sv('<rect width="12" height="20" x="6" y="2" rx="3"/><path d="M11 18h2"/>'),
  back: sv('<path d="m15 18-6-6 6-6"/>'),
  fwd: sv('<path d="m9 18 6-6-6-6"/>'),
  send: sv('<path d="M21.5 2.5 10.6 13.4"/><path d="m21.5 2.5-6.9 19-4-8.1-8.1-4z"/>'),
  home: sv('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
  rain: sv('<path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  tag: sv('<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
  user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  link: sv('<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>'),
  chart: sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  lyrics: sv('<path d="M4 6h12M4 11h9M4 16h6"/><circle cx="17.5" cy="17" r="2.5"/><path d="M20 17V8l2 1"/>'),
  eq: sv('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'),
  wave: sv('<path d="M2 12h2M6 8v8M10 4v16M14 7v10M18 10v4M22 12h0"/>'),
  spark: sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'),
  sort: sv('<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/>'),
  section: sv('<path d="M3 5h18"/><path d="M3 12h18" stroke-dasharray="2 3"/><path d="M3 19h18"/>'),
  undo: sv('<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>'),
  chev: sv('<path d="m6 9 6 6 6-6"/>'),
  album: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>'),
  folderPlus: sv('<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'),
  download: sv('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>'),
  wifi: sv('<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/>'),
  target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
  mini: sv('<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><rect x="11.5" y="11.5" width="7.5" height="6" rx="1.2"/>'),
  eyeOff: sv('<path d="M9.9 4.24A10.8 10.8 0 0 1 12 4c7 0 10 8 10 8a17 17 0 0 1-2.2 3.3"/><path d="M6.6 6.6A16.6 16.6 0 0 0 2 12s3 8 10 8a10 10 0 0 0 5.4-1.6"/><path d="M14.1 14.1a3 3 0 0 1-4.2-4.2"/><path d="m2 2 20 20"/>'),
  refresh: sv('<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>'),
};

// ---------------------------------------------------------------- helpers
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function fmt(sec) {
  if (!isFinite(sec) || sec < 0) sec = 0;
  sec = Math.floor(sec);
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
}
function fmtLong(sec) {
  sec = Math.round(sec || 0);
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  return h ? `${h} hr ${m} min` : `${m} min`;
}
function hashHue(s) { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 360; }
function shuffleArr(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// dot-matrix glyphs ('#' = dot, 'r' = accent dot)
const RAIN = ['#...#...#', '#...#...#', '..#...#..', '..#...#..', '#...#...#', '#...#...#', '..#...#..', '..#...#..'];
const NOTE = ['...######', '...######', '...#....#', '...#....#', '...#....#', '.###..###', '####.####', '.##...##.'];
function dotGlyph(rows, cls = 'ph') {
  const h = rows.length, w = Math.max(...rows.map((r) => r.length)), n = Math.max(w, h);
  let c = '';
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch !== '.') c += `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.41"${ch === 'r' ? ' fill="var(--accent)"' : ''}/>`;
  }));
  return `<svg class="${cls}" viewBox="${(w - n) / 2} ${(h - n) / 2} ${n} ${n}" fill="currentColor">${c}</svg>`;
}
// Speed: every icon and placeholder glyph is drawn once in a hidden sprite; long lists reuse it with <use> instead of repeating the drawing in each row
function buildSprite() {
  let out = '';
  for (const [k, v] of Object.entries(ic)) {
    const m = /^<svg class="[^"]*" ([^>]*)>([\s\S]*)<\/svg>$/.exec(v);
    if (m) out += `<symbol id="i-${k}" ${m[1]}>${m[2]}</symbol>`;
  }
  for (const [k, g] of [['note', NOTE], ['rain', RAIN]]) {
    const m = /^<svg class="[^"]*" (viewBox="[^"]*") fill="currentColor">([\s\S]*)<\/svg>$/.exec(dotGlyph(g));
    if (m) out += `<symbol id="g-${k}" ${m[1]} fill="currentColor">${m[2]}</symbol>`;
  }
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">${out}</svg>`);
}
const iu = new Proxy({}, { get: (_, k) => `<svg viewBox="0 0 24 24"><use href="#i-${String(k)}"/></svg>` });
const glyphUse = (g, cls = 'ph') => (g === NOTE ? `<svg class="${cls}"><use href="#g-note"/></svg>` : g === RAIN ? `<svg class="${cls}"><use href="#g-rain"/></svg>` : dotGlyph(g, cls));
function coverHTML(src, seed, cls = '', extra = '', glyph = NOTE) {
  const img = src ? `<img src="${esc(api.fileUrl(src))}" draggable="false" alt="" loading="lazy" decoding="async">` : '';
  return `<div class="cover ${cls}">${glyphUse(glyph)}${img}${extra}</div>`;
}
function trackCoverSrc(t) {
  if (!t) return null;
  if (t.cover) return t.cover;
  const al = t.albumId && albumsById.get(t.albumId);
  return al ? al.cover : null;
}
const trackCover = (t, cls, extra) => coverHTML(trackCoverSrc(t), t ? t.id : 'none', cls, extra, t && t.kind === 'sound' ? RAIN : NOTE);
function albumCoverSrc(al) {
  if (al.cover) return al.cover;
  for (const id of al.items) { const t = byId.get(id); if (t && t.cover) return t.cover; }
  return null;
}
function playlistCoverSrc(pl) {
  if (pl.cover) return pl.cover;
  for (const id of plTrackIds(pl)) { const t = byId.get(id); if (t && t.cover) return t.cover; }
  return null;
}
const playlistCover = (pl, cls) => coverHTML(playlistCoverSrc(pl), pl.id, cls);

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
const syncName = () => deviceName();
const syncDirty = () => {};
function afterSync(r) {
  if (!r) return;
  save(); renderSidebar(); renderMain();
  if (r.favs || r.pls) toast(`Synced with ${r.name}${r.pls ? ` · ${plural(r.pls, 'playlist')} updated` : ''}`, 2600);
}
// a song that was only on a phone arrives as a safety copy (same id as on the phone, so playlists match)
api.onShareBackup((rid, o) => {
  let out = null;
  try {
    const t = byId.get(o.id);
    if (o.phase === 'check') out = { want: o.cover ? !!t && !t.cover : !t };
    else if (o.phase === 'add') {
      if (o.cover) { if (t && !t.cover) { t.cover = o.path; save(); renderAll(); out = { ok: true }; } else out = { ok: false }; }
      else if (t) out = { ok: false };
      else {
        const m = o.meta || {}, fmt = String(m.format || 'MP3').toUpperCase();
        const n = { id: o.id, title: String(m.title || 'Untitled'), artist: m.artist || '', album: m.album || '', year: m.year || '', genre: m.genre || '', description: m.description || '',
          duration: +m.duration || 0, format: fmt, file: o.path, copied: true, originalName: `${m.title || o.id}.${fmt.toLowerCase()}`, favorite: !!m.favorite,
          playCount: +m.playCount || 0, addedAt: +m.addedAt || Date.now(), cover: null, fromPhone: Date.now() };
        if (m.albumArtist) n.albumArtist = m.albumArtist;
        if (m.trackNo) n.trackNo = m.trackNo;
        if (m.fp) n.fp = m.fp;
        if (m.kind === 'sound') n.kind = 'sound';
        if (Array.isArray(m.tags)) n.tags = m.tags.filter((x) => tagsById().has(x));
        S.tracks.push(n); reindex(); save(); renderAll();
        out = { ok: true };
      }
    }
  } catch (e) { console.error('backup', e); out = { ok: false }; }
  api.shareSyncReply(rid, out);
});
api.onShareSync(async (id, m) => {
  let back = null;
  if (S.settings.syncOn !== false) {
    try {
      afterSync(applySync(m));
      back = syncPacket();
      // the phone and this computer already trust each other here: make them each other's devices, no codes needed
      if (m && m.pair && p2pReady && P2P.me()) {
        const c = await P2P.pairDirect({ userId: m.pair.userId, name: m.pair.name });
        if (c) { const me = P2P.me(); back.pair = { userId: me.userId, name: me.name, secret: c.secret }; }
      }
    } catch (e) { console.error('sync', e); }
  }
  api.shareSyncReply(id, back);
});
async function syncNowUI() {
  if (!p2pEnabled()) return toast('Turn on Friends & devices first, then add your other device', 3200);
  if (!P2P.contacts().some((c) => c.mine)) return toast('Add your other device in Friends & devices first', 3200);
  toast('Syncing…', 1200);
  const n = await P2P.syncAll().catch(() => 0);
  if (!n) toast("Your other devices aren't online right now. Open M3R4K1 on them", 3600); else { toast(`Synced with ${plural(n, 'device')}`); renderMain(); }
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

// ---------------------------------------------------------------- state
const DEFAULT_SETTINGS = {
  volume: 0.8, muted: false, theme: 'dark', accent: '#d71921', coverAccent: false, dotStyle: 'bold', repeat: 'off', shuffle: false,
  copyFiles: true, phoneUrl: '', groupBy: 'none', homeMode: 'music', showSounds: true, updateOnStart: false, syncOn: true, syncPrivate: false, libTab: 'overview', loopSounds: true, sort: 'added', libView: 'list', dblClick: 'playNow', resume: true, showNP: true,
};
const S = { tracks: [], playlists: [], albums: [], tags: [], queue: [], queueIndex: -1, settings: { ...DEFAULT_SETTINGS }, resume: { time: 0 } };
let byId = new Map();
let view = { type: 'home' };
let selected = new Set();
let lastSel = null;
let searchQ = '';
const missing = new Set();
let shuffleHistory = [];
let appInfo = { version: '', dataDir: '' };

let albumsById = new Map();
function reindex() { byId = new Map(S.tracks.map((t) => [t.id, t])); albumsById = new Map(S.albums.map((a) => [a.id, a])); tagsChanged(); }

let saveTimer = null;
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 350); }
let restoring = false;
function saveNow() {
  clearTimeout(saveTimer);
  if (restoring) return;
  syncStamp();
  const data = {
    version: 1, tracks: S.tracks, playlists: S.playlists, albums: S.albums, tags: S.tags, soundBoard: S.soundBoard, musicBoard: S.musicBoard, history: S.history, journal: S.journal || {}, remote: S.remote || {}, syncDel: S.syncDel || {}, queue: S.queue, queueIndex: S.queueIndex,
    settings: S.settings, resume: { time: audio.currentTime || 0 }, p2p: S.p2p || null,
  };
  return api.saveState(JSON.stringify(data));
}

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
  audio.src = api.fileUrl(t.file);
  audio.loop = false;
  if (startAt > 0) {
    audio.addEventListener('loadedmetadata', () => { audio.currentTime = Math.min(startAt, Math.max(0, (audio.duration || startAt) - 1)); }, { once: true });
  }
  if (autoplay) {
    audio.play().catch(() => {});
    t.playCount = (t.playCount || 0) + 1;
  }
  updateMediaSession();
  onTrackChanged();
  save();
}

function stopAudio() {
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  loadedQid = null;
  onTrackChanged();
}

function togglePlay() {
  const it = currentItem();
  if (!it) {
    if (S.queue.length) return loadIndex(0);
    const ids = visibleTracks().map((t) => t.id);
    if (ids.length) return playList(ids, 0);
    return toast('Add some music first');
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
  save();
  renderLoopState();
  const what = rule.kind === 'times' ? `${rule.n} times` : rule.kind === 'time' ? (rule.ms >= 3600000 ? `${rule.ms / 3600000} h` : `${rule.ms / 60000} min`) : 'forever';
  toast(`Looping ${what}${rule.kind !== 'forever' ? ', then it stops' : ''}`, 2500);
}
const LOOP_CHOICES = [
  ['Forever', { kind: 'forever' }], ['3 times', { kind: 'times', n: 3 }], ['5 times', { kind: 'times', n: 5 }], ['10 times', { kind: 'times', n: 10 }], ['21 times', { kind: 'times', n: 21 }],
  ['30 minutes', { kind: 'time', ms: 1800000 }], ['1 hour', { kind: 'time', ms: 3600000 }], ['3 hours', { kind: 'time', ms: 10800000 }], ['8 hours (all night)', { kind: 'time', ms: 28800000 }],
];
const loopRuleIs = (r) => JSON.stringify(looper.rule()) === JSON.stringify(r);
function renderLoopState() {
  const el = document.getElementById('p-loop');
  if (!el) return;
  const st = looper.wants() ? looper.status() : '';
  el.textContent = st;
  el.hidden = !st;
  el.title = looper.rule().kind === 'forever' ? 'Loops so far' : 'Loop rule: right-click the repeat button to change';
}
var onLoopCount = () => renderLoopState();
function loopMenuItems(trackId) {
  return [{ header: 'Loop, then stop' }, ...LOOP_CHOICES.map(([label, r]) => ({ label: `${loopRuleIs(r) && looper.wants() ? '● ' : ''}${label}`, icon: r.kind === 'time' ? ic.clock || ic.moon : ic.repeat1, act: () => { if (trackId) playList([trackId], 0); setLoopRule(r); } })),
    ...(S.settings.repeat === 'one' ? ['-', { label: 'Stop looping', icon: ic.x, act: () => { S.settings.repeat = 'off'; S.settings.loopRule = { kind: 'forever' }; looper.reset(); save(); renderPlayer(); renderLoopState(); } }] : [])];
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
    else {
      if (auto) { audio.pause(); audio.currentTime = 0; renderPlayer(); }
      else toast('End of the queue');
      return;
    }
  }
  loadIndex(i);
}

function prev() {
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  if (S.settings.shuffle && shuffleHistory.length) {
    const i = shuffleHistory.pop();
    if (i < S.queue.length) return loadIndex(i);
  }
  if (S.queueIndex > 0) loadIndex(S.queueIndex - 1);
  else if (S.queue.length && S.settings.repeat === 'all') loadIndex(S.queue.length - 1);
  else audio.currentTime = 0;
}

audio.addEventListener('ended', () => { if (looper.handing && looper.takeOver()) return; onEnded(); });
audio.addEventListener('play', () => { document.body.classList.remove('is-paused'); renderPlayButton(); if (view.type === 'sounds') refreshList(); });
audio.addEventListener('pause', () => { document.body.classList.add('is-paused'); renderPlayButton(); save(); if (view.type === 'sounds') refreshList(); });
audio.addEventListener('loadedmetadata', () => {
  const t = currentTrack();
  if (t && audio.duration && isFinite(audio.duration) && Math.abs((t.duration || 0) - audio.duration) > 1) { t.duration = audio.duration; save(); }
  updateProgress();
});
audio.addEventListener('timeupdate', updateProgress);
let histLast = null;
audio.addEventListener('timeupdate', () => {
  const t = currentTrack(), now = audio.currentTime;
  if (t && !audio.paused && histLast && histLast.id === t.id) { const d = now - histLast.at; if (d > 0 && d < 2) histAdd(t.id, d * (audio.playbackRate || 1)); }
  histLast = t ? { id: t.id, at: now } : null;
  if (view.type === 'lyrics') lyricsTick();
});
setInterval(() => { if (!audio.paused) save(); }, 60000);
// ---------------------------------------------------------------- sound: equalizer + analyser (one Web Audio chain)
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
  ctx: null, src: null, pre: null, bands: [], bassNode: null, an: null, freq: null, ok: true,
  init() {
    if (this.ctx || !this.ok) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.src = this.ctx.createMediaElementSource(audio);
      this.pre = this.ctx.createGain();
      this.bands = EQ_FREQS.map((f, i) => {
        const b = this.ctx.createBiquadFilter();
        b.type = i === 0 ? 'lowshelf' : i === EQ_FREQS.length - 1 ? 'highshelf' : 'peaking';
        b.frequency.value = f; b.Q.value = 1.1; b.gain.value = 0;
        return b;
      });
      this.bassNode = this.ctx.createBiquadFilter();
      this.bassNode.type = 'lowshelf'; this.bassNode.frequency.value = 90; this.bassNode.gain.value = 0;
      this.an = this.ctx.createAnalyser();
      this.an.fftSize = 2048; this.an.smoothingTimeConstant = 0.72; this.an.minDecibels = -88; this.an.maxDecibels = -12;
      this.freq = new Uint8Array(this.an.frequencyBinCount);
      let n = this.src;
      for (const node of [this.pre, ...this.bands, this.bassNode, this.an]) { n.connect(node); n = node; }
      n.connect(this.ctx.destination);
      this.apply();
    } catch (err) { this.ok = false; console.warn('Web Audio unavailable', err); }
  },
  apply() {
    if (!this.ctx) return;
    const e = eqSettings();
    const gains = e.on ? e.gains : EQ_PRESETS.flat[1];
    const bass = e.on ? e.bass : 0;
    const t = this.ctx.currentTime;
    this.bands.forEach((b, i) => b.gain.setTargetAtTime(gains[i], t, 0.03));
    this.bassNode.gain.setTargetAtTime(bass, t, 0.03);
    const peak = Math.max(0, ...gains) + bass * 0.7; // headroom so boosts don't crackle
    this.pre.gain.setTargetAtTime(Math.pow(10, -(peak * 0.55) / 20), t, 0.03);
  },
};
audio.addEventListener('play', () => { snd.init(); if (snd.ctx && snd.ctx.state === 'suspended') snd.ctx.resume().catch(() => {}); viz.start(); });
function setEq(patch) { S.settings.eq = { ...eqSettings(), ...patch }; snd.apply(); save(); }
function openEqualizer() {
  const m = openModal(`<div class="modal-head"><h3>Sound</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body" id="eq-body"></div>
    <div class="modal-foot"><button class="btn ghost" data-x="reset">Reset</button><div class="spacer"></div><button class="btn invert" data-x="close">Done</button></div>`);
  const draw = () => {
    const e = eqSettings();
    m.querySelector('#eq-body').innerHTML = `
      <div class="eq-top"><div><b>Equalizer</b><span class="hint">Shapes everything that plays, songs and sounds</span></div><button class="toggle ${e.on ? 'on' : ''}" data-eq="toggle"></button></div>
      <div class="eq-presets">${Object.entries(EQ_PRESETS).map(([k, [l]]) => `<button class="chip ${e.on && e.preset === k ? 'on' : ''}" data-eqp="${k}">${l}</button>`).join('')}${e.preset === 'custom' && e.on ? '<button class="chip on">Custom</button>' : ''}</div>
      <div class="eq-bands ${e.on ? '' : 'off'}">${EQ_FREQS.map((f, i) => `<div class="eq-band"><span class="eq-db dot">${e.gains[i] > 0 ? '+' : ''}${e.gains[i]}</span><input type="range" class="eq-v" min="-12" max="12" step="1" value="${e.gains[i]}" data-band="${i}" aria-label="${f} Hz" /><span class="label">${f >= 1000 ? f / 1000 + 'k' : f}</span></div>`).join('')}</div>
      <div class="eq-bass ${e.on ? '' : 'off'}"><div><b>Bass boost</b><span class="hint">Extra low end on top of the equalizer</span></div><input type="range" min="0" max="12" step="1" value="${e.bass}" data-bass="1" aria-label="Bass boost" /><span class="dot eq-bass-n">+${e.bass}</span></div>`;
  };
  draw();
  m.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-eq="toggle"]')) { setEq({ on: !eqSettings().on }); return draw(); }
    const p = ev.target.closest('[data-eqp]');
    if (p) { setEq({ on: true, preset: p.dataset.eqp, gains: EQ_PRESETS[p.dataset.eqp][1].slice() }); return draw(); }
    if (ev.target.closest('[data-x="reset"]')) { setEq({ preset: 'flat', gains: EQ_PRESETS.flat[1].slice(), bass: 0 }); return draw(); }
    if (ev.target.closest('[data-x="close"]')) closeModal();
  });
  m.addEventListener('input', (ev) => {
    const b = ev.target.closest('[data-band]');
    if (b) {
      const g = eqSettings().gains.slice(); g[+b.dataset.band] = +b.value;
      setEq({ on: true, preset: 'custom', gains: g });
      b.parentElement.querySelector('.eq-db').textContent = (+b.value > 0 ? '+' : '') + b.value;
      $$('.eq-presets .chip', m).forEach((c) => c.classList.toggle('on', false));
      m.querySelector('.eq-bands').classList.remove('off');
      return;
    }
    if (ev.target.closest('[data-bass]')) { setEq({ on: true, bass: +ev.target.value }); m.querySelector('.eq-bass-n').textContent = '+' + ev.target.value; m.querySelector('.eq-bass').classList.remove('off'); }
  });
  m.addEventListener('change', () => draw());
}

// ---------------------------------------------------------------- dot visualizers: small ones around the app + the full-screen Glyph mode
const VIZ_SPOTS = [
  ['mini', 'Pulsing cover in the player', 'The little cover in the player bar turns into dots that pulse with the beat'],
  ['date', 'Date tile', 'The date tile in the sidebar shows dancing bars while music plays, and the date again when you pause'],
  ['row', 'Song that is playing', "In lists, the playing song's number turns into tiny bars"],
  ['playlist', 'Playlist you are playing', 'Tiny bars next to the playlist the music comes from'],
  ['edges', 'Glyph light strips', 'Lines of dots along the panel edges light up with the music'],
  ['lyrics', 'Behind the lyrics', 'A soft field of dots breathes behind the lyrics'],
  ['taskbar', 'Taskbar icon', 'The taskbar icon shows tiny bars while music plays, handy when the window is minimised'],
];
const GLYPH_STYLES = [['bars', 'Bars'], ['ring', 'Ring'], ['wave', 'Wave']];
function vizOn(k) { const v = S.settings.vizSpots; return v && typeof v === 'object' && k in v ? !!v[k] : true; }
let playingFrom = null; // the playlist the music was started from (for the sidebar mark)
let glyphOpen = false;
const viz = {
  raf: 0, bands: new Float32Array(48), peaks: new Float32Array(48), hist: new Float32Array(64), colors: null, colorsAt: 0, lastSample: 0, t: 0,
  sample() {
    const now = performance.now();
    if (now - this.lastSample < 12) return this.live;
    this.lastSample = now; this.t += 1 / 60;
    const N = this.bands.length;
    let live = false;
    if (snd.an && !audio.paused) {
      snd.an.getByteFrequencyData(snd.freq);
      const nyq = snd.ctx.sampleRate / 2, bins = snd.freq.length;
      for (let i = 0; i < N; i++) {
        const f0 = 40 * Math.pow(16000 / 40, i / N), f1 = 40 * Math.pow(16000 / 40, (i + 1) / N);
        const a = Math.floor((f0 / nyq) * bins), b = Math.max(a + 1, Math.floor((f1 / nyq) * bins));
        let m = 0;
        for (let k = a; k < b && k < bins; k++) m = Math.max(m, snd.freq[k]);
        const v = Math.min(1, Math.pow(m / 255, 1.4) * (1 + (i / N) * 0.6));
        this.bands[i] += (v - this.bands[i]) * (v > this.bands[i] ? 0.55 : 0.18);
      }
      live = true;
    } else for (let i = 0; i < N; i++) this.bands[i] *= 0.88;
    for (let i = 0; i < N; i++) this.peaks[i] = Math.max(this.peaks[i] - 0.01, this.bands[i]);
    let e = 0; for (let i = 0; i < N; i++) e += this.bands[i]; e /= N;
    this.hist.copyWithin(0, 1); this.hist[this.hist.length - 1] = Math.min(1, e * 1.6);
    this.live = live || e > 0.004;
    return this.live;
  },
  pal() {
    const now = performance.now();
    if (!this.colors || now - this.colorsAt > 700) {
      const cs = getComputedStyle(document.documentElement);
      this.colors = { acc: cs.getPropertyValue('--accent').trim() || '#d71921', on: cs.getPropertyValue('--text').trim() || '#fff', off: cs.getPropertyValue('--dot-off').trim() || '#333', tile: cs.getPropertyValue('--tile').trim() || '#1b1b1b' };
      this.colorsAt = now;
    }
    return this.colors;
  },
  anyOn() { return glyphOpen || VIZ_SPOTS.some(([k]) => vizOn(k)); },
  start() { if (!this.raf && this.anyOn()) this.raf = requestAnimationFrame(() => this.frame()); syncTaskbarTimer(); },
  frame() {
    this.raf = 0;
    const busy = this.sample();
    const c = this.pal();
    const playing = !audio.paused && !!currentTrack();
    if (vizOn('mini')) drawMini(c, playing);
    if (vizOn('date') && playing) drawDate(c);
    if (vizOn('row')) $$('canvas.viz-row').forEach((cv) => drawBars(cv, c, 4, 4, 0));
    if (vizOn('playlist')) $$('canvas.viz-pl').forEach((cv) => drawBars(cv, c, 3, 4, 8));
    if (vizOn('edges')) drawEdges(c, playing);
    if (vizOn('lyrics')) drawLyricsBg(c);
    if (glyphOpen) drawGlyph(c);
    if (this.anyOn() && (busy || playing || glyphOpen)) this.raf = requestAnimationFrame(() => this.frame());
    else { drawMini(c, false); drawEdges(c, false); }
  },
};
function fitCanvas(cv) {
  const dpr = window.devicePixelRatio || 1, W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
  if (W && H && (cv.width !== W || cv.height !== H)) { cv.width = W; cv.height = H; }
  return [cv.width, cv.height, cv.getContext('2d')];
}
const vdot = (g, x, y, r, col, a = 1) => { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); g.globalAlpha = 1; };
// small bar meters (playing row, playlist mark, date tile, taskbar)
function drawBars(cv, c, cols, rows, from, accentTop = true) {
  const [W, H, g] = fitCanvas(cv);
  if (!W) return;
  g.clearRect(0, 0, W, H);
  const gx = W / cols, gy = H / rows, r = Math.min(gx, gy) * 0.34;
  for (let i = 0; i < cols; i++) {
    const v = viz.bands[Math.min(viz.bands.length - 1, from + Math.floor((i / cols) * 30))];
    const lit = Math.max(1, Math.round(v * rows));
    for (let k = 0; k < rows; k++) vdot(g, gx * (i + 0.5), H - gy * (k + 0.5), r, k < lit ? (accentTop && k === lit - 1 && lit >= rows - 1 ? c.acc : c.on) : c.off);
  }
}
function drawMini(c, playing) {
  const cv = document.getElementById('viz-mini');
  if (!cv) return;
  const show = playing && vizOn('mini');
  document.querySelector('.p-left').classList.toggle('viz-live', show);
  if (!show) return;
  const [W, H, g] = fitCanvas(cv);
  g.clearRect(0, 0, W, H);
  g.fillStyle = c.tile; g.fillRect(0, 0, W, H);
  const n = 6, s = W / n, r = s * 0.33;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const dx = i - (n - 1) / 2, dy = j - (n - 1) / 2, d = Math.sqrt(dx * dx + dy * dy);
    const v = viz.bands[Math.min(47, Math.floor((d / 3.6) * 18))];
    vdot(g, s * (i + 0.5), s * (j + 0.5), r, d < v * 4.2 ? (d < 1.3 ? c.acc : c.on) : c.off);
  }
}
function drawDate(c) {
  const cv = document.getElementById('viz-date');
  if (cv) drawBars(cv, c, 18, 6, 0);
}
let edgeRects = null, edgeRectsAt = 0;
function drawEdges(c, playing) {
  let cv = document.getElementById('viz-edges');
  if (!cv) { cv = document.createElement('canvas'); cv.id = 'viz-edges'; document.body.appendChild(cv); }
  const [W, H, g] = fitCanvas(cv);
  g.clearRect(0, 0, W, H);
  if (!playing || !vizOn('edges')) return;
  const dpr = window.devicePixelRatio || 1, now = performance.now();
  if (!edgeRects || now - edgeRectsAt > 600) { edgeRects = ['#main', '#nowplaying:not(.hidden)'].map((s) => $(s)).filter(Boolean).map((el) => el.getBoundingClientRect()); edgeRectsAt = now; }
  const step = 11 * dpr, r = 2.2 * dpr, N = viz.bands.length;
  for (const rc of edgeRects) {
    const x0 = (rc.left + 28) * dpr, x1 = (rc.right - 28) * dpr, n = Math.max(2, Math.floor((x1 - x0) / step));
    for (const y of [rc.top * dpr + 2 * dpr, rc.bottom * dpr - 2 * dpr]) for (let i = 0; i <= n; i++) {
      const v = viz.bands[Math.min(N - 1, Math.floor((i / n) * N * 0.9))];
      if (v > 0.42) vdot(g, x0 + i * ((x1 - x0) / n), y, r, v > 0.74 ? c.acc : c.on, Math.min(1, (v - 0.35) * 2));
    }
    const y0 = (rc.top + 30) * dpr, y1 = (rc.bottom - 30) * dpr, m = Math.max(2, Math.floor((y1 - y0) / step));
    for (const x of [rc.left * dpr + 2 * dpr, rc.right * dpr - 2 * dpr]) for (let i = 0; i <= m; i++) {
      const v = viz.bands[Math.min(N - 1, Math.floor(((m - i) / m) * N * 0.5))];
      if (v > 0.5) vdot(g, x, y0 + i * ((y1 - y0) / m), r, c.on, Math.min(1, (v - 0.45) * 2));
    }
  }
}
function drawLyricsBg(c) {
  const cv = document.getElementById('viz-lyrics');
  if (!cv) return;
  const main = $('#main').getBoundingClientRect();
  Object.assign(cv.style, { left: main.left + 'px', top: main.top + 'px', width: main.width + 'px', height: main.height + 'px' });
  const [W, H, g] = fitCanvas(cv);
  g.clearRect(0, 0, W, H);
  const dpr = window.devicePixelRatio || 1, s = 20 * dpr, t = viz.t, N = viz.bands.length;
  for (let x = s / 2; x < W; x += s) for (let y = s / 2; y < H; y += s) {
    const i = Math.floor(x / s), j = Math.floor(y / s);
    const d = Math.sin(i * 0.3 + t * 1.1) + Math.cos(j * 0.35 - t * 0.9) + viz.bands[(i + j) % N] * 2.2;
    vdot(g, x, y, 2 * dpr, c.on, Math.max(0.025, Math.min(0.15, d * 0.05)));
  }
}
// the taskbar icon keeps going while the window is minimised, so it runs on its own timer
let taskbarTimer = null, taskbarShown = false;
function syncTaskbarTimer() {
  const want = vizOn('taskbar') && !audio.paused && !!currentTrack();
  if (want && !taskbarTimer) taskbarTimer = setInterval(drawTaskbar, 160);
  if (!want && taskbarTimer) { clearInterval(taskbarTimer); taskbarTimer = null; }
  if (!want && taskbarShown) { taskbarShown = false; api.setVizIcon(null); }
}
function drawTaskbar() {
  viz.sample();
  const c = viz.pal();
  const size = appInfo.platform === 'win32' ? 32 : 64;
  const cv = drawTaskbar.cv || (drawTaskbar.cv = document.createElement('canvas'));
  cv.width = cv.height = size;
  const g = cv.getContext('2d');
  g.clearRect(0, 0, size, size);
  g.fillStyle = '#000'; g.beginPath(); g.roundRect(0, 0, size, size, size * 0.22); g.fill();
  const cols = 5, rows = 5, pad = size * 0.14, gx = (size - pad * 2) / cols, gy = (size - pad * 2) / rows, r = gx * 0.33;
  for (let i = 0; i < cols; i++) {
    const v = viz.bands[Math.floor((i / cols) * 30)], lit = Math.max(1, Math.round(v * rows));
    for (let k = 0; k < rows; k++) vdot(g, pad + gx * (i + 0.5), size - pad - gy * (k + 0.5), r, k < lit ? (k === lit - 1 && lit >= rows - 1 ? c.acc : '#f2f2f2') : '#3a3a3a');
  }
  taskbarShown = true;
  api.setVizIcon(cv.toDataURL('image/png'));
}
audio.addEventListener('pause', () => { syncTaskbarTimer(); renderDateWidget(); glyphText(); });
audio.addEventListener('play', () => { renderDateWidget(); glyphText(); });

// ---------------------------------------------------------------- Glyph mode: the whole screen dances
function openGlyph() {
  if (glyphOpen) return;
  glyphOpen = true;
  const el = document.createElement('div');
  el.id = 'glyph';
  el.innerHTML = `<canvas id="glyph-cv"></canvas><div class="gl-cover" id="gl-cover"></div>
    <div class="gl-clock dot" id="gl-clock"></div>
    <div class="gl-info"><div class="gl-title" id="gl-title"></div><div class="gl-sub" id="gl-sub"></div></div>
    <div class="gl-bar">${GLYPH_STYLES.map(([k, l]) => `<button data-gl-style="${k}">${l}</button>`).join('')}<span class="gl-sep"></span><button data-gl="play" id="gl-play"></button><button data-gl="full">Full screen</button><button data-gl="close">${ic.x} Esc</button></div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => {
    const st = e.target.closest('[data-gl-style]');
    if (st) { S.settings.glyphStyle = st.dataset.glStyle; save(); return glyphText(); }
    const b = e.target.closest('[data-gl]');
    if (!b) return;
    if (b.dataset.gl === 'close') return closeGlyph();
    if (b.dataset.gl === 'full') return api.toggleFullScreen();
    if (b.dataset.gl === 'play') return togglePlay();
  });
  let idle = null;
  el.addEventListener('mousemove', () => { el.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => el.classList.add('idle'), 2500); });
  glyphText();
  viz.start();
}
function closeGlyph() {
  glyphOpen = false;
  const el = document.getElementById('glyph');
  if (el) el.remove();
  api.leaveFullScreen();
}
function glyphText() {
  if (!glyphOpen) return;
  const t = currentTrack();
  const st = S.settings.glyphStyle || 'bars';
  $$('#glyph [data-gl-style]').forEach((b) => b.classList.toggle('on', b.dataset.glStyle === st));
  $('#gl-title').textContent = t ? shownTitle(t) : 'Nothing playing';
  $('#gl-sub').textContent = t ? `${t.artist || 'Unknown artist'}${t.album ? ' · ' + t.album : ''}` : '';
  $('#gl-play').innerHTML = audio.paused ? `${ic.play} Play` : `${ic.pause} Pause`;
  $('#glyph').dataset.style = st;
  $('#gl-cover').innerHTML = st === 'ring' && t ? trackCover(t) : '';
}
function drawGlyph(c) {
  const cv = document.getElementById('glyph-cv');
  if (!cv) return;
  const [W, H, g] = fitCanvas(cv);
  g.clearRect(0, 0, W, H);
  const d = new Date();
  const ck = $('#gl-clock'); if (ck) ck.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  const st = S.settings.glyphStyle || 'bars', N = viz.bands.length;
  if (st === 'bars') {
    const cols = Math.max(16, Math.min(64, Math.floor(W / 30))), rows = Math.max(8, Math.floor((H * 0.55) / 30));
    const gx = W / (cols + 2), gy = (H * 0.58) / rows, r = Math.min(gx, gy) * 0.3, base = H * 0.68;
    for (let i = 0; i < cols; i++) {
      const v = viz.bands[Math.min(N - 1, Math.floor((i / cols) * N))], lit = Math.round(v * rows), pk = Math.round(viz.peaks[Math.min(N - 1, Math.floor((i / cols) * N))] * rows);
      for (let k = 0; k < rows; k++) vdot(g, gx * (i + 1.5), base - gy * k, r, k < lit ? (k >= rows * 0.75 ? c.acc : '#f2f2f2') : k === pk && pk > 0 ? c.acc : '#1c1c1c');
    }
  } else if (st === 'wave') {
    const cols = Math.max(24, Math.floor(W / 26)), rows = Math.max(11, Math.floor((H * 0.5) / 26) | 1), gx = W / cols, gy = (H * 0.56) / rows, r = Math.min(gx, gy) * 0.32, mid = (rows - 1) / 2, top = H * 0.08;
    for (let i = 0; i < cols; i++) {
      const v = viz.hist[Math.floor((i / cols) * viz.hist.length)], h = Math.round(v * mid * 1.2);
      for (let k = 0; k < rows; k++) { const dd = Math.abs(k - mid); vdot(g, gx * (i + 0.5), top + gy * (k + 0.5), r, dd <= h ? (dd === h && h >= 2 ? c.acc : '#f2f2f2') : '#1c1c1c'); }
    }
  } else {
    const cx = W / 2, cy = H * 0.4, R0 = Math.min(W, H) * 0.17, step = Math.min(W, H) * 0.022, spokes = 96, r = step * 0.3;
    for (let s = 0; s < spokes; s++) {
      const i = Math.floor(((s < spokes / 2 ? s : spokes - 1 - s) / (spokes / 2)) * N * 0.85), v = viz.bands[i], n = Math.round(v * 9), a = (s / spokes) * Math.PI * 2 - Math.PI / 2;
      for (let k = 0; k < 9; k++) { const rr = R0 + k * step; vdot(g, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r, k < n ? (k === n - 1 && n >= 6 ? c.acc : '#f2f2f2') : '#1c1c1c'); }
    }
  }
}
audio.addEventListener('error', () => {
  if (!audio.getAttribute('src')) return;
  const t = currentTrack();
  if (t) { missing.add(t.id); toast(`Can't play "${shownTitle(t)}" — the file may be missing`); }
  refreshList();
  if (S.queue.length > 1 && S.queueIndex < S.queue.length - 1) setTimeout(() => next(true), 600);
});
let lastResumeSave = 0;
function updateProgress() {
  renderLoopState();
  const d = audio.duration || (currentTrack() && currentTrack().duration) || 0;
  const c = audio.currentTime || 0;
  if (!seeking) {
    const bar = $('#p-seekbar');
    bar.value = d ? Math.round((c / d) * 1000) : 0;
    bar.parentElement.style.setProperty('--fill', `${d ? (c / d) * 100 : 0}%`);
    $('#p-cur').textContent = fmt(c);
  }
  $('#p-dur').textContent = fmt(d);
  updateRing(d ? c / d : 0);
  sendMini();
  if (!audio.paused && Date.now() - lastResumeSave > 10000) { lastResumeSave = Date.now(); save(); }
}

function updateMediaSession() {
  if (!('mediaSession' in navigator)) return;
  const t = currentTrack();
  if (!t) { navigator.mediaSession.metadata = null; return; }
  if (discreetOn(t)) { navigator.mediaSession.metadata = new MediaMetadata({ title: (t.alias || '').trim() || 'M3R4K1', artist: '', album: '' }); return; }
  navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist || '', album: t.album || '' });
  const src = trackCoverSrc(t);
  if (src) api.coverDataUrl(src).then((url) => {
    if (url && currentTrack() === t) navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist || '', album: t.album || '', artwork: [{ src: url, sizes: '512x512' }] });
  }).catch(() => {});
}
if ('mediaSession' in navigator) {
  const ms = navigator.mediaSession;
  ms.setActionHandler('play', () => togglePlay());
  ms.setActionHandler('pause', () => audio.pause());
  ms.setActionHandler('previoustrack', () => prev());
  ms.setActionHandler('nexttrack', () => next());
  try { ms.setActionHandler('seekto', (d) => { audio.currentTime = d.seekTime; }); } catch { /* unsupported */ }
}

// ---------------------------------------------------------------- queue operations
const mkItem = (id) => ({ qid: uid(), id });
function afterQueueChange(curQid) {
  if (curQid !== undefined) {
    S.queueIndex = curQid ? S.queue.findIndex((q) => q.qid === curQid) : -1;
  }
  if (S.queueIndex >= S.queue.length) S.queueIndex = S.queue.length - 1;
  shuffleHistory = [];
  save();
  renderSidebar();
  refreshList();
  renderNP();
  renderPlayer();
}

function addToQueue(ids, { playNext = false, silent = false } = {}) {
  if (!ids.length) return;
  const items = ids.map(mkItem);
  const cur = currentItem();
  if (playNext && S.queueIndex >= 0) S.queue.splice(S.queueIndex + 1, 0, ...items);
  else S.queue.push(...items);
  if (!cur) S.queueIndex = S.queue.indexOf(items[0]);
  afterQueueChange(cur ? cur.qid : S.queue[S.queueIndex].qid);
  if (!silent) {
    const what = ids.length === 1 ? `"${shownTitle(byId.get(ids[0])) || 'Track'}"` : plural(ids.length, 'track');
    toast(playNext ? `${what} will play next` : `Added ${what} to the queue`);
  }
}

function playNow(id) {
  const pos = S.queueIndex >= 0 ? S.queueIndex + 1 : S.queue.length;
  S.queue.splice(pos, 0, mkItem(id));
  shuffleHistory = [];
  loadIndex(pos);
  renderSidebar();
}

function playList(ids, start = 0, shuffled = false) {
  if (!ids.length) return;
  playingFrom = view.type === 'playlist' ? view.id : null;
  let list = ids.slice();
  if (shuffled) { shuffleArr(list); start = 0; }
  S.queue = list.map(mkItem);
  shuffleHistory = [];
  loadIndex(start);
  renderSidebar();
}

function removeQueueAt(i) {
  const cur = currentItem();
  const wasCurrent = i === S.queueIndex;
  const playing = !audio.paused;
  S.queue.splice(i, 1);
  if (wasCurrent) {
    if (!S.queue.length) { S.queueIndex = -1; stopAudio(); afterQueueChange(); return; }
    const ni = Math.min(i, S.queue.length - 1);
    shuffleHistory = [];
    loadIndex(ni, { autoplay: playing });
    afterQueueChange();
    if (!playing) { /* keep paused on the next item */ }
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
  const id = S.queue[i].id;
  const items = Array.from({ length: times }, () => mkItem(id));
  S.queue.splice(i + 1, 0, ...items);
  afterQueueChange(cur ? cur.qid : null);
}

function clearUpcoming() {
  const cur = currentItem();
  S.queue = S.queueIndex >= 0 ? S.queue.slice(0, S.queueIndex + 1) : [];
  afterQueueChange(cur ? cur.qid : null);
}
function clearQueue() {
  S.queue = []; S.queueIndex = -1; stopAudio(); afterQueueChange();
}
function shuffleUpcoming() {
  const cur = currentItem();
  const head = S.queue.slice(0, S.queueIndex + 1);
  const tail = shuffleArr(S.queue.slice(S.queueIndex + 1));
  S.queue = head.concat(tail);
  afterQueueChange(cur ? cur.qid : null);
}

// ---------------------------------------------------------------- library operations
function knownFps() {
  const o = {};
  for (const t of S.tracks) if (t.fp) o[t.fp] = t.id;
  return o;
}
async function doImport(kind, paths, { asSound = false } = {}) {
  const copy = S.settings.copyFiles;
  const pt = progressToast(asSound ? 'Adding sounds…' : 'Adding music…');
  let res;
  try {
    if (kind === 'files') res = await api.importDialog(copy, knownFps());
    else if (kind === 'folder') res = await api.importFolderDialog(copy, knownFps());
    else res = await api.importPaths(paths, copy, knownFps());
  } finally { pt.close(); }
  const tracks = (res && res.tracks) || [];
  const skipped = (res && res.skipped) || 0;
  if (res && res.failed) toast(`${plural(res.failed, 'file')} couldn't be added`);
  if (!tracks.length) {
    if (skipped) toast(`${skipped === 1 ? 'That song is' : `All ${skipped} songs are`} already in your library`);
    else if (kind === 'paths' && !(res && res.failed)) toast('No audio files found');
    return [];
  }
  if (asSound) tracks.forEach((t) => { t.kind = 'sound'; });
  S.tracks.push(...tracks);
  reindex();
  save();
  renderAll();
  toast(`Added ${plural(tracks.length, asSound ? 'sound' : 'song')}${skipped ? ` · ${skipped} already here (skipped)` : ''}`, 3200);
  return tracks;
}
function setKind(ids, kind) {
  for (const id of ids) { const t = byId.get(id); if (t) { if (kind === 'sound') t.kind = 'sound'; else delete t.kind; } }
  const cur = currentTrack();
  if (cur) audio.loop = false;
  save(); renderAll();
  toast(`${ids.length === 1 ? 'Moved' : `${ids.length} moved`} to ${kind === 'sound' ? 'Sounds' : 'Music'}`);
}
const isSound = (t) => t && t.kind === 'sound';
api.onImportProgress((p) => { if (activeProgress) activeProgress.set(`Adding music… ${p.done} / ${p.total}`); });

function toggleFav(id) {
  const t = byId.get(id);
  if (!t) return;
  t.favorite = !t.favorite;
  save();
  renderSidebar(); refreshList(); renderPlayer(); renderNP();
}

async function deleteTracks(ids) {
  const set = new Set(ids);
  const victims = S.tracks.filter((t) => set.has(t.id));
  if (!victims.length) return;
  const ok = await confirmDialog(
    victims.length === 1 ? `Delete "${shownTitle(victims[0])}"?` : `Delete ${victims.length} tracks?`,
    'This removes it from your library, all playlists and the queue. Files you imported with "copy into library" turned on are deleted from M3R4K1\'s folder; your original files are never touched.',
    'Delete', true);
  if (!ok) return;
  const cur = currentItem();
  const curDeleted = cur && set.has(cur.id);
  S.tracks = S.tracks.filter((t) => !set.has(t.id));
  S.playlists.forEach((pl) => { pl.items = pl.items.filter((id) => !set.has(id)); if (pl.added) pl.added = pl.added.filter((id) => !set.has(id)); });
  S.albums.forEach((al) => { al.items = al.items.filter((id) => !set.has(id)); });
  S.queue = S.queue.filter((q) => !set.has(q.id));
  reindex();
  const files = [];
  victims.forEach((t) => { if (t.copied) files.push(t.file); if (t.cover && !coverInUse(t.cover)) files.push(t.cover); });
  api.deleteFiles(files);
  if (curDeleted) { S.queueIndex = -1; stopAudio(); afterQueueChange(); } else afterQueueChange(cur ? cur.qid : null);
  renderMain();
  toast(victims.length === 1 ? 'Track deleted' : `${victims.length} tracks deleted`);
}

// ---------------------------------------------------------------- import from a link (Internet Archive, direct audio links)
function openLinkImport(prefill = '') {
  let found = null, busy = false;
  const m = openModal(`<div class="modal-head"><h3>From a link</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body">
      <p class="hint" style="margin:0 0 12px">Paste an <b>Internet Archive</b> link (archive.org/details/…) to add a whole album or recording, or a direct link to an audio file (…/song.mp3).</p>
      <div class="link-row"><div class="field" style="flex:1"><input id="link-url" placeholder="https://archive.org/details/…" value="${esc(prefill)}" spellcheck="false" /></div>
        <select class="select" id="link-q" title="Quality"><option value="mp3">Smaller files (MP3)</option><option value="lossless">Best quality (FLAC)</option></select>
        <button class="btn primary" data-x="look">${ic.search} Look up</button></div>
      <div id="link-zone"></div>
    </div>
    <div class="modal-foot"><span class="hint" id="link-sum"></span><div class="spacer"></div><button class="btn" data-x="close">Cancel</button><button class="btn primary" data-x="go" disabled>${ic.download} Add</button></div>`, { onClose: () => { if (busy) api.linkCancel(); } });
  const zone = m.querySelector('#link-zone');
  const goBtn = m.querySelector('[data-x="go"]');
  const summary = () => {
    if (!found) return;
    const pick = $$('input[data-lf]:checked', m).length;
    const size = found.files.filter((f, i) => m.querySelector(`input[data-lf="${i}"]`) && m.querySelector(`input[data-lf="${i}"]`).checked).reduce((n, f) => n + (f.size || 0), 0);
    m.querySelector('#link-sum').textContent = `${plural(pick, 'file')}${size ? ` · ${fmtBytes(size)}` : ''}`;
    goBtn.disabled = !pick;
  };
  const look = async () => {
    const url = m.querySelector('#link-url').value.trim();
    if (!url) return m.querySelector('#link-url').focus();
    zone.innerHTML = '<p class="hint" style="margin:16px 0"><span class="reddot pulse"></span> Looking it up…</p>';
    goBtn.disabled = true; found = null;
    const r = await api.linkInspect(url, m.querySelector('#link-q').value);
    if (!r || r.error) {
      const why = !r ? 'Something went wrong.' : r.error === 'badurl' ? "That doesn't look like a link." : r.error === 'unsupported' ? "That link isn't an Internet Archive item or an audio file. Downloading from streaming sites like YouTube or Spotify isn't supported." : r.error === 'notfound' ? 'No audio files in that item.' : r.error === 'network' ? `Couldn't reach it: ${r.message}. Check your internet connection.` : `The site answered ${r.status || 'with an error'}.`;
      zone.innerHTML = `<p class="hint" style="margin:16px 0;color:var(--accent)">${esc(why)}</p>`;
      return;
    }
    found = r;
    const multi = r.files.length > 1;
    zone.innerHTML = `<div class="link-found"><div><span class="label">${r.kind === 'ia' ? 'Internet Archive' : 'Audio file'}</span><b>${esc(r.title)}</b><span>${[r.creator, r.year].filter(Boolean).map(esc).join(' · ')}</span>${r.license ? `<span class="hint">License: ${esc(r.license)}</span>` : ''}</div></div>
      ${multi ? `<div class="link-mode"><label class="check"><input type="radio" name="lm" value="album" checked /> Add as one album</label><label class="check"><input type="radio" name="lm" value="songs" /> Add as separate songs</label><button class="btn small ghost" data-x="all">All / none</button></div>` : ''}
      <div class="link-files">${r.files.map((f, i) => `<label class="link-file"><input type="checkbox" data-lf="${i}" checked /><span class="lf-n">${i + 1}</span><span class="lf-t">${esc(f.title || f.name)}</span><span class="lf-m">${[f.format, f.length ? fmt(f.length) : '', f.size ? fmtBytes(f.size) : ''].filter(Boolean).join(' · ')}</span></label>`).join('')}</div>`;
    summary();
  };
  m.querySelector('[data-x="look"]').onclick = look;
  m.querySelector('#link-url').addEventListener('keydown', (e) => { if (e.key === 'Enter') look(); });
  m.querySelector('#link-q').addEventListener('change', () => { if (found) look(); });
  m.addEventListener('change', (e) => { if (e.target.matches('input[data-lf]')) summary(); });
  m.addEventListener('click', (e) => { if (e.target.closest('[data-x="all"]')) { const boxes = $$('input[data-lf]', m); const on = !boxes.every((b) => b.checked); boxes.forEach((b) => (b.checked = on)); summary(); } });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  goBtn.onclick = async () => {
    if (!found) return;
    const files = found.files.filter((f, i) => m.querySelector(`input[data-lf="${i}"]`).checked);
    const asAlbum = found.kind === 'ia' && files.length > 1 && (m.querySelector('input[name="lm"]:checked') || {}).value !== 'songs';
    busy = true; goBtn.disabled = true;
    zone.innerHTML = `<div class="dotbar accent" id="lk-bar" style="margin:18px 0 8px"><div class="db-base"></div><div class="db-fill"></div></div><div class="hint" id="lk-txt">Starting…</div>`;
    api.onLinkProgress((d) => { const b = m.querySelector('#lk-bar'); if (b) b.style.setProperty('--fill', `${d.total ? (d.done / d.total) * 100 : ((d.i + 1) / d.n) * 100}%`); const t2 = m.querySelector('#lk-txt'); if (t2) t2.textContent = `Downloading ${d.i + 1} of ${d.n} · ${d.name}${d.total ? ` · ${fmtBytes(d.done)} of ${fmtBytes(d.total)}` : ''}`; });
    const res = await api.linkDownload({ kind: found.kind, id: found.id, url: found.url, title: found.title, albumTitle: found.title, files, asAlbum, known: knownFps() });
    busy = false;
    if (!res || res.error) {
      if (res && res.error === 'cancelled') return;
      zone.innerHTML = `<p class="hint" style="color:var(--accent)">Download stopped: ${esc((res && res.message) || 'unknown error')}. Nothing was added.</p>`;
      goBtn.disabled = false;
      return;
    }
    closeModal();
    // fill gaps from the Internet Archive's own track list (title, artist, track number)
    // files were saved as "NN name.mp3" in the order shown, so NN is each song's place
    const pad = String(files.length).length;
    const meta = new Map(files.map((f, i) => [(files.length > 1 ? `${String(i + 1).padStart(pad, '0')} ` : '') + String(f.name).split('/').pop().toLowerCase(), { f, i }]));
    const lower = (x) => String(x || '').toLowerCase();
    const findMeta = (t) => meta.get(lower(t.originalName)) || [...meta.entries()].find(([k]) => k.replace(/^\d+ /, '') === lower(t.originalName).replace(/^\d+ /, ''))?.[1];
    const patch = (t) => {
      const hit = findMeta(t);
      if (!hit) return;
      const f = hit.f;
      const base = String(t.originalName || '').replace(/\.[^.]+$/, '');
      if (!t.title || t.title === base) t.title = f.title || base.replace(/^\d+ /, '');
      if (asAlbum) { t.trackNo = hit.i + 1; delete t.discNo; }
      if (!t.artist && (f.artist || found.creator)) t.artist = f.artist || found.creator;
      if (!t.album && (f.album || (asAlbum && found.title))) t.album = f.album || found.title;
      if (!t.trackNo && f.track) t.trackNo = f.track;
      if (!t.year && found.year) t.year = found.year;
      if (found.kind === 'ia' && !t.description) t.description = `From the Internet Archive: archive.org/details/${found.id}`;
    };
    if (asAlbum) {
      const albums = res.albums || [];
      if (!albums.length) return toast('Nothing new was added');
      for (const a of albums) { a.tracks.forEach(patch); S.tracks.push(...a.tracks); }
      reindex();
      const a = albums[0];
      const place = (id) => { const t = byId.get(id); const h = t && findMeta(t); return h ? h.i : 1e6; };
      a.items.sort((x, y) => place(x) - place(y));
      a.title = found.title || a.title;
      a.artist = found.creator || a.artist || '';
      a.year = found.year || a.year || '';
      a.description = a.description || [found.description, `archive.org/details/${found.id}`].filter(Boolean).join('\n\n');
      save(); renderAll();
      openAlbumEditor(null, { draft: a });
    } else {
      const tracks = res.tracks || [];
      tracks.forEach(patch);
      if (!tracks.length) return toast(res.skipped ? 'Already in your library' : 'Nothing was added');
      S.tracks.push(...tracks); reindex(); save(); renderAll();
      toast(`Added ${plural(tracks.length, 'song')}${res.skipped ? ` · ${res.skipped} already here` : ''}`, 3200);
    }
  };
  if (prefill) look(); else setTimeout(() => m.querySelector('#link-url').focus(), 50);
}
// paste an archive.org or audio link anywhere (outside a text box) to open the window with it filled in
document.addEventListener('paste', (e) => {
  if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
  const txt = (e.clipboardData && e.clipboardData.getData('text')) || '';
  if (/^https?:\/\/(\S*archive\.org\/(details|download)\/\S+|\S+\.(mp3|flac|wav|m4a|ogg|opus|aac)(\?\S*)?)$/i.test(txt.trim())) { e.preventDefault(); openLinkImport(txt.trim()); }
});

// ---------------------------------------------------------------- storage folder
async function changeStorageFolder() {
  const info = await api.storageInfo();
  const m = openModal(`<div class="modal-head"><h3>Storage</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><p class="hint" style="margin:0 0 6px">Your songs and covers are here now:</p><div class="path-box">${esc(info.dir)}</div>
      <p class="hint" style="margin:6px 0 16px">${fmtBytes(info.size)} in ${info.files} files${info.free != null ? ` · ${fmtBytes(info.free)} free on this drive` : ''}</p>
      <p class="hint" style="margin:0 0 14px">Pick a new folder (for example on drive D). M3R4K1 copies everything there, checks every file, switches over, and only then removes the old copies. Songs you play from their own folders (with "Copy files into M3R4K1" off) stay where they are.</p>
      <div id="move-zone"></div></div>
    <div class="modal-foot">${info.isDefault ? '' : `<button class="btn ghost" data-x="default">Move back to the default folder</button>`}<div class="spacer"></div><button class="btn" data-x="close">Cancel</button><button class="btn primary" data-x="pick">${ic.folder} Choose folder…</button></div>`, { narrow: true });
  let busy = false;
  const close = () => { if (!busy) closeModal(); };
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = close));
  const go = async (target, label) => {
    busy = true;
    $$('.modal-foot button', m).forEach((b) => (b.disabled = true));
    const zone = m.querySelector('#move-zone');
    zone.innerHTML = `<div class="path-box">${esc(label)}</div><div class="dotbar accent" id="mv-bar" style="margin:14px 0 8px"><div class="db-base"></div><div class="db-fill"></div></div><div class="hint" id="mv-txt">Copying…</div>`;
    api.onStorageProgress((d) => { const b = m.querySelector('#mv-bar'); if (b) b.style.setProperty('--fill', `${(d.done / Math.max(1, d.total)) * 100}%`); const t2 = m.querySelector('#mv-txt'); if (t2) t2.textContent = `${fmtBytes(d.done)} of ${fmtBytes(d.total)} · ${d.file}`; });
    const r = await api.storageMove(target);
    if (!r || !r.ok) {
      busy = false;
      $$('.modal-foot button', m).forEach((b) => (b.disabled = false));
      const why = !r ? 'Something went wrong.' : r.error === 'space' ? `Not enough space there: needs ${fmtBytes(r.need)}, ${fmtBytes(r.free)} free.` : r.error === 'same' ? "That's already where your music is." : r.error === 'inside' ? "Pick a folder that's not inside the current one." : `Couldn't copy: ${r.message || r.error}. Nothing was changed, your music is still in the old folder.`;
      zone.innerHTML = `<div class="hint" style="color:var(--accent)">${esc(why)}</div>`;
      return;
    }
    // point every song and cover at the new copies, save, then remove the old ones
    const fix = (p2) => (typeof p2 === 'string' && (p2.startsWith(r.from + '\\') || p2.startsWith(r.from + '/')) ? r.to + p2.slice(r.from.length) : p2);
    S.tracks.forEach((t) => { t.file = fix(t.file); t.cover = fix(t.cover); });
    S.playlists.forEach((pl) => { pl.cover = fix(pl.cover); });
    S.albums.forEach((al) => { al.cover = fix(al.cover); });
    await saveNow();
    await api.storageCleanup(r.from);
    appInfo = await api.appInfo();
    coverColourCache.clear();
    busy = false;
    closeModal();
    reloadCurrentAudioPath();
    renderAll();
    toast(`Moved ${fmtBytes(r.total)} to ${r.to}`, 3500);
  };
  m.querySelector('[data-x="pick"]').onclick = async () => {
    const p2 = await api.storagePick();
    if (!p2) return;
    if (p2.free != null && p2.free < info.size + 50e6) return (m.querySelector('#move-zone').innerHTML = `<div class="hint" style="color:var(--accent)">Not enough space on that drive: needs ${fmtBytes(info.size)}, ${fmtBytes(p2.free)} free.</div>`);
    go(p2.target, p2.target);
  };
  const def = m.querySelector('[data-x="default"]');
  if (def) def.onclick = () => go('default', info.defaultDir);
}
// after a move, the song that's loaded must point at its new file (keeps the position)
function reloadCurrentAudioPath() {
  const t = currentTrack();
  if (!t || !audio.src) return;
  const want = api.fileUrl(t.file);
  if (audio.src === want) return;
  const pos = audio.currentTime, playing = !audio.paused;
  audio.src = want;
  audio.addEventListener('loadedmetadata', () => { audio.currentTime = pos; if (playing) audio.play().catch(() => {}); }, { once: true });
}

// ---------------------------------------------------------------- duplicates
function findDuplicates() {
  const norm = (v) => String(v || '').toLowerCase().replace(/\s*[([].*?[)\]]\s*/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const groups = [], used = new Set();
  const byFp = new Map();
  for (const t of S.tracks) if (t.fp) { if (!byFp.has(t.fp)) byFp.set(t.fp, []); byFp.get(t.fp).push(t); }
  for (const ts of byFp.values()) if (ts.length > 1) { groups.push({ kind: 'same file', ts }); ts.forEach((t) => used.add(t.id)); }
  const byName = new Map();
  for (const t of S.tracks) {
    if (used.has(t.id) || !norm(t.title)) continue;
    const k = `${norm(t.title)}|${norm(t.artist)}|${t.kind === 'sound' ? 's' : 'm'}`;
    if (!byName.has(k)) byName.set(k, []);
    byName.get(k).push(t);
  }
  for (const ts of byName.values()) if (ts.length > 1) {
    const d = ts.map((t) => t.duration || 0);
    if (Math.max(...d) - Math.min(...d) <= 4 || d.some((x) => !x)) groups.push({ kind: 'same title and artist', ts });
  }
  return groups;
}
function dupeScore(t) { const size = parseInt(String(t.fp || '').split('-')[0], 10) || 0; return (/^(flac|wav)$/i.test(t.format || '') ? 1e12 : 0) + size + (t.playCount || 0) * 1e3; }
function mergeTracks(keepId, ids) {
  const keep = byId.get(keepId);
  const gone = ids.filter((id) => id !== keepId && byId.has(id));
  for (const id of gone) {
    const t = byId.get(id);
    keep.playCount = (keep.playCount || 0) + (t.playCount || 0);
    keep.favorite = keep.favorite || t.favorite;
    keep.tags = [...new Set([...(keep.tags || []), ...(t.tags || [])])];
    if (!keep.cover && t.cover) { keep.cover = t.cover; t.cover = null; }
    if (!keep.description && t.description) keep.description = t.description;
    if (!keep.lyrics && t.lyrics) keep.lyrics = t.lyrics;
    if (!keep.albumId && t.albumId) { keep.albumId = t.albumId; keep.trackNo = t.trackNo; }
    S.playlists.forEach((pl) => { pl.items = pl.items.map((x) => (x === id ? keepId : x)); if (pl.added) pl.added = pl.added.map((x) => (x === id ? keepId : x)); });
    S.albums.forEach((al) => { al.items = [...new Set(al.items.map((x) => (x === id ? keepId : x)))]; });
    S.queue.forEach((q) => { if (q.id === id) q.id = keepId; });
  }
  return gone;
}
function openDuplicates() {
  const groups = findDuplicates();
  const keepSel = new Map(groups.map((g, i) => [i, [...g.ts].sort((a, b) => dupeScore(b) - dupeScore(a))[0].id]));
  const m = openModal(`<div class="modal-head"><h3>Duplicates</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body" id="dupe-body"></div>
    <div class="modal-foot"><span class="hint" id="dupe-sum"></span><div class="spacer"></div><button class="btn" data-x="close">Close</button>${groups.length ? `<button class="btn primary" data-x="merge">Keep the picked ones, remove the rest</button>` : ''}</div>`);
  const draw = () => {
    const body = m.querySelector('#dupe-body');
    if (!groups.length) { body.innerHTML = `<div class="empty" style="padding:30px 0"><div class="e-icon dotted">${ic.check}</div><h3>No duplicates</h3><p>Every song in your library is there once.</p></div>`; return; }
    body.innerHTML = groups.map((g, gi) => `<div class="dupe-group"><div class="label">${g.kind} · ${g.ts.length} copies</div>${g.ts.map((t) => {
      const size = parseInt(String(t.fp || '').split('-')[0], 10);
      const on = keepSel.get(gi) === t.id;
      return `<label class="dupe-row ${on ? 'on' : ''}"><input type="radio" name="dg${gi}" value="${t.id}" ${on ? 'checked' : ''} data-g="${gi}" />${trackCover(t)}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')} · ${esc((t.format || '').toUpperCase())}${size ? ` · ${fmtBytes(size)}` : ''}${t.duration ? ` · ${fmt(t.duration)}` : ''} · ${plural(t.playCount || 0, 'play')}${t.albumId && albumsById.get(t.albumId) ? ` · ${esc(albumsById.get(t.albumId).title)}` : ''}</div></div><span class="dupe-keep">${on ? 'keep' : 'remove'}</span></label>`;
    }).join('')}</div>`).join('');
    const n = groups.reduce((a, g) => a + g.ts.length - 1, 0);
    m.querySelector('#dupe-sum').textContent = `${plural(groups.length, 'group')} · ${n} ${n === 1 ? 'copy' : 'copies'} to remove`;
  };
  draw();
  m.addEventListener('change', (e) => { const r = e.target.closest('input[type=radio]'); if (r) { keepSel.set(+r.dataset.g, r.value); draw(); } });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const mg = m.querySelector('[data-x="merge"]');
  if (mg) mg.onclick = async () => {
    let removed = [];
    groups.forEach((g, gi) => { removed = removed.concat(mergeTracks(keepSel.get(gi), g.ts.map((t) => t.id))); });
    closeModal();
    await deleteTracksNow(removed);
    save(); renderAll();
    toast(`Removed ${plural(removed.length, 'duplicate')} · plays, tags and playlists kept`, 3500);
  };
}

// "Unify covers": every song in the album drops its own cover and shows the album's. Only when you ask for it.
const ownCovers = (al) => (al.items || []).filter((id) => { const t = byId.get(id); return t && t.cover; }).length;
function unifyCovers(al) {
  if (!al.cover) al.cover = albumCoverSrc(al); // no album cover yet: keep the one the album already shows
  if (!al.cover) return 0;
  const old = []; let n = 0;
  for (const id of al.items) { const t = byId.get(id); if (!t || !t.cover) continue; if (t.cover !== al.cover) old.push(t.cover); t.cover = null; n++; }
  const gone = [...new Set(old)].filter((p) => !coverInUse(p));
  if (gone.length) api.deleteFiles(gone);
  return n;
}
function confirmUnify(al) {
  const n = ownCovers(al);
  if (!n) return toast('Every song already uses the album cover');
  const m = openModal(`<div class="modal-head"><h3>Unify covers</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="unify-prev">${coverHTML(albumCoverSrc(al), al.id)}<p style="margin:0">${plural(n, 'song')} in "${esc(al.title)}" ${n === 1 ? 'has its' : 'have their'} own cover. Unify covers replaces ${n === 1 ? 'it' : 'them'} with this album cover. The songs' own covers are deleted.</p></div></div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="ok">Unify covers</button></div>`, { narrow: true });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="ok"]').onclick = () => { const k = unifyCovers(al); closeModal(); save(); renderAll(); updateMediaSession(); if (S.settings.coverAccent) updateCoverAccent(); toast(`${plural(k, 'song')} now ${k === 1 ? 'uses' : 'use'} the album cover`); };
}
function coverInUse(p) {
  return S.tracks.some((t) => t.cover === p) || S.playlists.some((pl) => pl.cover === p) || S.albums.some((al) => al.cover === p);
}

// ---------------------------------------------------------------- playlists
function addToPlaylist(pid, ids) {
  const pl = S.playlists.find((p) => p.id === pid);
  if (!pl || !ids.length) return;
  if (pl.smart) return toast('Smart playlists fill themselves from their rules');
  plAdd(pl, ids);
  save(); renderSidebar(); if (view.type === 'playlist' && view.id === pid) renderMain();
  toast(`Added ${ids.length === 1 ? 'to' : plural(ids.length, 'track') + ' to'} "${pl.name}"`);
}
async function deletePlaylist(pid) {
  const pl = S.playlists.find((p) => p.id === pid);
  if (!pl) return;
  if (!(await confirmDialog(`Delete playlist "${pl.name}"?`, 'The tracks stay in your library.', 'Delete', true))) return;
  S.playlists = S.playlists.filter((p) => p.id !== pid);
  if (pl.cover && !coverInUse(pl.cover)) api.deleteFiles([pl.cover]);
  if (view.type === 'playlist' && view.id === pid) view = { type: 'library' };
  save(); renderAll();
}

// ---------------------------------------------------------------- albums
function syncAlbumFields(al) {
  for (const id of al.items) { const t = byId.get(id); if (t) { t.albumId = al.id; t.album = al.title; } }
}
function addToAlbum(aid, ids) {
  const al = albumsById.get(aid);
  if (!al || !ids.length) return;
  for (const id of ids) {
    const t = byId.get(id);
    if (!t) continue;
    if (t.albumId && t.albumId !== aid) { const old = albumsById.get(t.albumId); if (old) old.items = old.items.filter((x) => x !== id); }
    if (!al.items.includes(id)) al.items.push(id);
  }
  syncAlbumFields(al);
  save(); renderSidebar(); renderMain(); renderNP(); renderPlayer();
  toast(`Added ${ids.length === 1 ? 'to' : plural(ids.length, 'song') + ' to'} "${al.title}"`);
}
function removeFromAlbum(aid, idx) {
  const al = albumsById.get(aid);
  if (!al) return;
  const [id] = al.items.splice(idx, 1);
  const t = byId.get(id);
  if (t && t.albumId === aid) delete t.albumId;
  save(); renderSidebar(); renderMain(); renderNP(); renderPlayer();
}
async function deleteAlbum(aid) {
  const al = albumsById.get(aid);
  if (!al) return;
  const choice = await new Promise((resolve) => {
    let result = null;
    const m = openModal(`<div class="modal-head"><h3>Delete "${esc(al.title)}"?</h3></div>
      <div class="modal-body"><p style="margin:0;color:var(--text-2);line-height:1.5">Keep the ${plural(al.items.length, 'song')} in your library, or delete them too?</p></div>
      <div class="modal-foot"><button class="btn ghost" data-x="cancel">Cancel</button><button class="btn" data-x="keep">Delete album, keep songs</button><button class="btn danger" data-x="all">Delete album and songs</button></div>`,
    { narrow: true, onClose: () => resolve(result) });
    m.querySelector('[data-x="cancel"]').onclick = () => closeModal();
    m.querySelector('[data-x="keep"]').onclick = () => { result = 'keep'; closeModal(); };
    m.querySelector('[data-x="all"]').onclick = () => { result = 'all'; closeModal(); };
  });
  if (!choice) return;
  const ids = al.items.slice();
  S.albums = S.albums.filter((a) => a.id !== aid);
  ids.forEach((id) => { const t = byId.get(id); if (t && t.albumId === aid) delete t.albumId; });
  reindex();
  if (al.cover && !coverInUse(al.cover)) api.deleteFiles([al.cover]);
  if (view.type === 'album' && view.id === aid) view = { type: 'library' };
  save(); renderAll();
  if (choice === 'all' && ids.length) {
    await deleteTracksNow(ids);
    toast(`Album and ${plural(ids.length, 'song')} deleted`);
  } else toast('Album deleted · songs kept');
}
// delete without asking (used after the album dialog already asked)
async function deleteTracksNow(ids) {
  const set = new Set(ids);
  const victims = S.tracks.filter((t) => set.has(t.id));
  const cur = currentItem();
  const curDeleted = cur && set.has(cur.id);
  S.tracks = S.tracks.filter((t) => !set.has(t.id));
  S.playlists.forEach((pl) => { pl.items = pl.items.filter((id) => !set.has(id)); if (pl.added) pl.added = pl.added.filter((id) => !set.has(id)); });
  S.albums.forEach((al) => { al.items = al.items.filter((id) => !set.has(id)); });
  S.queue = S.queue.filter((q) => !set.has(q.id));
  reindex();
  const files = [];
  victims.forEach((t) => { if (t.copied) files.push(t.file); if (t.cover && !coverInUse(t.cover)) files.push(t.cover); });
  api.deleteFiles(files);
  if (curDeleted) { S.queueIndex = -1; stopAudio(); afterQueueChange(); } else afterQueueChange(cur ? cur.qid : null);
  renderAll();
}

// upload: mode 'folder' | 'files' | 'paths' (dropped folders)
async function uploadAlbum(mode, paths) {
  const pt = progressToast('Adding album…');
  let res;
  try { res = await api.importAlbums(mode, paths || null, S.settings.copyFiles, knownFps()); } finally { pt.close(); }
  if (!res) return;
  if (res.failed) toast(`${plural(res.failed, 'file')} couldn't be added`);
  if (res.skipped) toast(`${plural(res.skipped, 'song')} you already had joined the album instead of being copied again`, 4000);
  if (!res.albums.length) return toast('No audio files found there');
  for (const a of res.albums) S.tracks.push(...a.tracks);
  reindex();
  if (res.albums.length === 1) {
    const a = res.albums[0];
    save(); renderAll();
    openAlbumEditor(null, { draft: a });
    return;
  }
  for (const a of res.albums) {
    const { tracks, existing, ...al } = a;
    for (const id of al.items) { const t = byId.get(id); if (t && t.albumId && t.albumId !== al.id) { const old = albumsById.get(t.albumId); if (old) old.items = old.items.filter((x) => x !== id); } }
    S.albums.push(al);
  }
  reindex();
  S.albums.forEach(syncAlbumFields);
  save();
  S.settings.libTab = 'overview';
  setView({ type: 'library' });
  toast(`Added ${plural(res.albums.length, 'album')} · ${plural(res.albums.reduce((n, a) => n + a.items.length, 0), 'song')}`, 3500);
}

// make albums out of songs that have an Album tag but no album yet
function groupSongsIntoAlbums() {
  const groups = new Map();
  for (const t of S.tracks) {
    if (t.albumId || !t.album || !t.album.trim()) continue;
    const key = t.album.trim().toLowerCase();
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(t);
  }
  let made = 0;
  for (const list of groups.values()) {
    list.sort((a, b) => (a.discNo || 1) - (b.discNo || 1) || (a.trackNo || 9999) - (b.trackNo || 9999) || a.title.localeCompare(b.title));
    const count = (k) => { const m = new Map(); list.forEach((t) => t[k] && m.set(t[k], (m.get(t[k]) || 0) + 1)); return [...m.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || ''; };
    const al = { id: uid(), title: list[0].album.trim(), artist: count('albumArtist') || count('artist'), year: count('year'), genre: count('genre'), description: '', cover: null, items: list.map((t) => t.id), createdAt: Date.now() };
    S.albums.push(al);
    made++;
  }
  reindex();
  S.albums.forEach(syncAlbumFields);
  save(); renderAll();
  toast(made ? `Made ${plural(made, 'album')} from your songs' tags` : 'No songs with an Album tag left to group');
}
const ungroupedTagged = () => S.tracks.filter((t) => !t.albumId && t.album && t.album.trim()).length;

// ---------------------------------------------------------------- views
const SORTS = {
  added: ['Recently added', (a, b) => (b.addedAt || 0) - (a.addedAt || 0)],
  title: ['Title (A–Z)', (a, b) => a.title.localeCompare(b.title)],
  artist: ['Artist', (a, b) => (a.artist || '~').localeCompare(b.artist || '~') || (a.album || '').localeCompare(b.album || '') || a.title.localeCompare(b.title)],
  album: ['Album', (a, b) => (a.album || '~').localeCompare(b.album || '~') || a.title.localeCompare(b.title)],
  duration: ['Length', (a, b) => (b.duration || 0) - (a.duration || 0)],
  plays: ['Most played', (a, b) => (b.playCount || 0) - (a.playCount || 0)],
};
function matches(t, q) {
  if (!q) return true;
  return [t.title, t.alias, t.artist, t.album, t.genre, t.description, t.year, ...trackTags(t).map((g) => g.name)].some((v) => String(v || '').toLowerCase().includes(q));
}
function visibleTracks() {
  const q = searchQ.trim().toLowerCase();
  let list = S.tracks;
  if (view.type === 'favorites') list = list.filter((t) => t.favorite);
  else list = list.filter((t) => !isSound(t));
  list = list.filter((t) => matches(t, q));
  if (view.type === 'library' && S.settings.libTab === 'songs' && S.settings.songFilter) list = filterTracks(list, S.settings.songFilter);
  const s = SORTS[S.settings.sort] || SORTS.added;
  return list.slice().sort(s[1]);
}
function totalDur(tracks) { return tracks.reduce((a, t) => a + (t.duration || 0), 0); }

function setView(v) {
  if (!navLock && JSON.stringify(v) !== JSON.stringify(view)) navPush();
  arranging = false;
  if (v.type === 'albums') { S.settings.libTab = 'overview'; v = { type: 'library' }; }
  selected.clear(); lastSel = null; renderBulkBar();
  const songViews = ['library', 'favorites'];
  if (v.type !== view.type && !(songViews.includes(v.type) && songViews.includes(view.type))) searchQ = '';
  view = v;
  renderSidebar();
  renderMain(true);
}

// ---------------------------------------------------------------- render: sidebar
function renderSidebar() {
  const favs = S.tracks.filter((t) => t.favorite).length;
  const upcoming = Math.max(0, S.queue.length - Math.max(0, S.queueIndex));
  const item = (type, icon, label, count) =>
    `<div class="nav-item ${view.type === type || (type === 'library' && ['album', 'genre', 'tag'].includes(view.type)) || (type === 'sounds' && view.type === 'soundstats') ? 'active' : ''}" data-nav="${type}">${icon}<span>${label}</span>${count !== undefined ? `<span class="count">${count}</span>` : ''}</div>`;
  $('#nav').innerHTML =
    item('home', ic.home, 'Home') +
    item('library', ic.library, 'Library', S.tracks.filter((t) => !isSound(t)).length) +
    (S.settings.showSounds === false && !['sounds', 'soundstats'].includes(view.type) ? '' : item('sounds', ic.rain, 'Sounds', S.tracks.filter(isSound).length)) +
    item('favorites', ic.heart, 'Favorites', favs) +
    item('queue', ic.queue, 'Queue', S.queue.length ? upcoming : '') +
    item('stats', ic.chart, 'Stats') +
    item('phone', ic.send, 'Send', p2pReady ? (P2P.contacts().filter((c) => c.online).length || '') : '') +
    item('settings', ic.settings, 'Settings');
  $('#btn-new-playlist').innerHTML = ic.plus;
  $('#playlist-nav').innerHTML = S.playlists.length
    ? S.playlists.map((pl) => `<div class="pl-item ${view.type === 'playlist' && view.id === pl.id ? 'active' : ''}" data-pl="${pl.id}" draggable="true">
        ${playlistCover(pl)}<div style="min-width:0;flex:1"><div class="pl-name">${pl.smart ? `<span class="smart-ic">${ic.spark}</span>` : ''}${esc(pl.name)}</div><div class="pl-sub">${pl.smart ? 'smart · ' : ''}${plural(plTrackIds(pl).length, 'track')}</div></div>${playingFrom === pl.id && vizOn('playlist') && currentTrack() && plTrackIds(pl).includes(currentTrack().id) ? '<canvas class="viz-pl"></canvas>' : ''}</div>`).join('')
    : `<div class="side-empty">Create a playlist with the + button, then drag songs onto it.</div>`;
}

// ---------------------------------------------------------------- render: main
function renderMain(resetScroll = false) {
  const main = $('#main');
  const scroll = main.scrollTop;
  let html = '';
  if (view.type === 'home') html = homeView();
  else if (view.type === 'library') html = libraryShell();
  else if (view.type === 'favorites') html = libraryView();
  else if (view.type === 'sounds') html = soundsView();
  else if (view.type === 'genre') html = genreView();
  else if (view.type === 'artist') html = artistView();
  else if (view.type === 'tag') html = tagView();
  else if (view.type === 'queue') html = queueView();
  else if (view.type === 'playlist') html = playlistView();
  else if (view.type === 'albums') html = albumsView();
  else if (view.type === 'album') html = albumView();
  else if (view.type === 'settings') html = settingsView();
  else if (view.type === 'lyrics') html = lyricsView();
  else if (view.type === 'stats') html = statsView();
  else if (view.type === 'soundstats') html = soundStatsView();
  else if (view.type === 'mix') html = mixView();
  main.innerHTML = html;
  refreshList();
  main.scrollTop = resetScroll ? 0 : scroll;
  const si = $('#search');
  if (si) si.value = searchQ;
}

function libraryView() {
  const fav = view.type === 'favorites';
  const all = fav ? S.tracks.filter((t) => t.favorite) : S.tracks;
  if (!S.tracks.length && !fav) {
    return `<div class="view-head"><div><div class="view-kicker"><span class="reddot"></span>Your music</div><h1 class="view-title">Library</h1></div></div>
      <div class="empty"><div class="e-icon dotted">${dotGlyph(NOTE, '')}</div><h3>Your library is empty</h3>
      <p>Drag MP3 or WAV files anywhere onto this window, or pick them from your computer.</p>
      <div class="btns"><button class="btn primary big" data-act="import">${ic.upload} Add music</button><button class="btn big" data-act="import-folder">${ic.folder} Add a folder</button></div><div class="btns" style="margin-top:10px"><button class="btn ghost" data-act="import-library">${ic.download} Import library file (.m3r4k1)</button></div></div>`;
  }
  const sortOpts = Object.entries(SORTS).map(([k, [l]]) => `<option value="${k}" ${S.settings.sort === k ? 'selected' : ''}>${l}</option>`).join('');
  return `<div class="view-head"><div>
      <div class="view-kicker"><span class="reddot"></span>${fav ? 'Collection' : 'Your music'}</div>
      <h1 class="view-title">${fav ? 'Favorites' : 'Library'}</h1>
      <div class="view-sub">${plural(all.length, 'track')} · ${fmtLong(totalDur(all))}</div></div></div>
    <div class="toolbar">
      ${fav ? '' : `<button class="btn primary" data-act="import">${ic.upload} Add music</button><button class="btn" data-act="import-folder">${ic.folder} Add folder</button>`}
      <button class="btn" data-act="play-visible">${ic.play} Play all</button>
      <button class="btn" data-act="shuffle-visible">${ic.shuffle} Shuffle</button>
      <button class="btn" data-act="queue-visible" title="Add everything shown to the end of the queue">${ic.queueAdd} Queue all</button>
      <div class="spacer"></div>
      <div class="search">${ic.search}<input id="search" placeholder="Search title, artist, album…" /></div>
      <select class="select" id="sort" title="Sort">${sortOpts}</select>
      <div class="seg"><button data-act="view-list" class="${S.settings.libView === 'list' ? 'on' : ''}" title="List">${ic.list}</button><button data-act="view-grid" class="${S.settings.libView === 'grid' ? 'on' : ''}" title="Covers">${ic.grid}</button></div>
    </div>
    <div id="list-host"></div>`;
}

function queueView() {
  const cur = currentTrack();
  const upcoming = S.queue.length - Math.max(0, S.queueIndex + 1);
  return `<div class="view-head"><div>
      <div class="view-kicker"><span class="reddot"></span>Playback</div><h1 class="view-title">Queue</h1>
      <div class="view-sub">${S.queue.length ? `${plural(S.queue.length, 'item')} · ${upcoming} up next · ${fmtLong(S.queue.reduce((a, q) => a + ((byId.get(q.id) || {}).duration || 0), 0))}` : 'Empty'}</div></div></div>
    <div class="toolbar">
      <button class="btn" data-act="q-shuffle" ${upcoming > 1 ? '' : 'disabled'}>${ic.shuffle} Shuffle upcoming</button>
      <button class="btn" data-act="q-clear-upcoming" ${upcoming ? '' : 'disabled'}>${ic.x} Clear upcoming</button>
      <button class="btn danger ghost" data-act="q-clear" ${S.queue.length ? '' : 'disabled'}>${ic.trash} Clear all</button>
      <div class="spacer"></div>
      <span class="hint">Drag to reorder · ${ic.copy.replace('<svg', '<svg style="display:inline;width:13px;height:13px;vertical-align:-2px"')} duplicates a track · the same song can be queued any number of times</span>
    </div>
    ${cur ? '' : ''}
    <div id="list-host"></div>`;
}

function playlistView() {
  const pl = S.playlists.find((p) => p.id === view.id);
  if (!pl) { view = { type: 'library' }; return libraryShell(); }
  const tracks = plTrackIds(pl).map((id) => byId.get(id));
  const nSec = pl.smart ? 0 : pl.items.filter(isSec).length;
  return `<div class="view-head">
      ${coverHTML(playlistCoverSrc(pl), pl.id, 'hero-cover')}
      <div style="min-width:0;flex:1">
        <div class="view-kicker"><span class="reddot"></span>${pl.smart ? 'Smart playlist' : 'Playlist'}</div>
        <h1 class="view-title">${esc(pl.name)}</h1>
        ${pl.description ? `<p class="view-desc">${esc(pl.description)}</p>` : ''}
        ${pl.smart ? `<div class="rule-chips">${(pl.smart.rules || []).map((r) => `<span class="rule-chip">${esc(ruleText(r))}</span>`).join(`<span class="rule-join">${pl.smart.match === 'any' ? 'or' : 'and'}</span>`) || '<span class="rule-chip">every song</span>'}</div>` : ''}
        <div class="view-sub">${plural(tracks.length, 'track')}${nSec ? ` · ${plural(nSec, 'section')}` : ''} · ${fmtLong(totalDur(tracks))}</div>
      </div></div>
    <div class="toolbar">
      <button class="round-play" data-act="pl-play" title="Play">${ic.play}</button>
      <button class="btn" data-act="pl-shuffle">${ic.shuffle} Shuffle</button>
      <button class="btn" data-act="pl-queue">${ic.queueAdd} Queue</button>
      ${pl.smart ? `<button class="btn" data-act="pl-smart-edit">${ic.spark} Edit rules</button>
        ${pl.smart.sort === 'random' ? `<button class="btn" data-act="pl-reshuffle">${ic.shuffle} New mix</button>` : ''}
        <button class="btn" data-act="pl-freeze" title="Turn it into a normal playlist you can rearrange">${ic.check} Freeze</button>`
      : `<button class="btn" data-act="pl-organize">${ic.sort} Organize</button>
        <button class="btn" data-act="pl-add-section">${ic.section} Add section</button>
        ${(pl.undo || []).length ? `<button class="btn ghost" data-act="pl-undo" title="Undo the last change">${ic.undo} Undo</button>` : ''}`}
      <button class="btn ghost" data-act="pl-send" title="Send this playlist to a device or a friend">${ic.send}</button>
      <button class="btn ghost" data-act="pl-edit" title="Edit name, cover, description">${ic.edit}</button>
      <button class="btn danger ghost" data-act="pl-delete" title="Delete playlist">${ic.trash}</button>
    </div>
    ${tracks.length && !pl.smart ? '<div class="hint" style="padding:0 32px 10px">Drag songs and section headers to rearrange · right-click a song to move it into a section</div>' : ''}
    <div id="list-host"></div>`;
}

function secRowHTML(pl, marker, i) {
  const sec = plSecs(pl)[secKey(marker)] || { title: 'Section' };
  const ids = sectionIds(pl, marker);
  return `<div class="trow sec-row ${sec.collapsed ? 'collapsed' : ''}" data-sec="${esc(marker)}" data-idx="${i}" data-ctx="playlist" draggable="true">
    <div class="sec-grip drag-handle">${ic.grip}</div>
    <button class="sec-toggle" data-act="sec-collapse" title="${sec.collapsed ? 'Expand' : 'Collapse'}">${ic.chev}</button>
    <div class="sec-text"><div class="sec-title">${esc(sec.title)}</div>${sec.note ? `<div class="sec-note">${esc(sec.note)}</div>` : ''}</div>
    <div class="sec-meta">${plural(ids.length, 'song')} · ${fmtLong(totalDur(ids.map((id) => byId.get(id))))}</div>
    <div class="sec-actions"><button class="icon-btn" data-act="sec-play" title="Play this section">${ic.play}</button><button class="icon-btn" data-act="sec-edit" title="Rename">${ic.edit}</button><button class="icon-btn" data-act="sec-more" title="More">${ic.more}</button></div>
  </div>`;
}

function openSectionEditor(pl, marker, { at } = {}) {
  const isNew = !marker;
  const sec = isNew ? { title: '', note: '' } : plSecs(pl)[secKey(marker)];
  const m = openModal(`<div class="modal-head"><h3>${isNew ? 'Add section' : 'Edit section'}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="fields" style="grid-template-columns:1fr">
      <div class="field"><label>Section name</label><input data-f="title" value="${esc(sec.title)}" placeholder="e.g. Warm-up, Side A, Late night" /></div>
      <div class="field"><label>Note (optional)</label><input data-f="note" value="${esc(sec.note || '')}" placeholder="A line about this part" /></div>
    </div>${isNew && at === undefined ? '<p class="hint" style="margin:10px 0 0">The section starts at the end of the list. Drag it, or drag songs under it, to arrange.</p>' : ''}</div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="save">${isNew ? 'Add' : 'Save'}</button></div>`, { narrow: true });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const go = () => {
    const title = m.querySelector('[data-f="title"]').value.trim() || 'Section';
    const note = m.querySelector('[data-f="note"]').value.trim();
    if (isNew) { plSnapshot(pl); plAddSection(pl, title, note, at === undefined ? pl.items.length : at); } else Object.assign(sec, { title, note });
    closeModal(); save(); renderMain();
  };
  m.querySelector('[data-x="save"]').onclick = go;
  $$('input', m).forEach((inp) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); }));
}

function organizeMenu(pl) {
  const changed = (msg) => { save(); renderMain(); if (msg) toast(msg); };
  const dupes = plDupes(pl);
  return [
    { header: pl.items.some(isSec) ? 'Sort (inside each section)' : 'Sort' },
    ...Object.entries(SORT_FIELDS).map(([k, [label]]) => ({ label, icon: ic.sort, act: () => { plSort(pl, k); changed(`Sorted: ${label}`); } })),
    { label: 'Most played first', icon: ic.sort, act: () => { plSort(pl, 'plays', -1); changed('Most played first'); } },
    { label: 'Newest added first', icon: ic.sort, act: () => { plSort(pl, 'added', -1); changed('Newest first'); } },
    { label: 'Reverse the order', icon: ic.sort, act: () => { plReverse(pl); changed('Reversed'); } },
    { label: 'Shuffle the order (keeps it)', icon: ic.shuffle, act: () => { plShuffleOrder(pl); changed('Order shuffled'); } },
    '-', { header: 'Sections' },
    ...Object.entries(GROUP_BY).map(([k, [label]]) => ({ label: `Split into sections by ${label.toLowerCase()}`, icon: ic.section, act: () => { plGroup(pl, k); changed(`Sections by ${label.toLowerCase()}`); } })),
    ...(pl.items.some(isSec) ? [{ label: 'Remove all sections (keep songs)', icon: ic.minus, act: () => { plClearSections(pl); changed('Sections removed'); } }] : []),
    '-', { header: 'Clean up' },
    { label: dupes ? `Remove ${plural(dupes, 'duplicate')}` : 'No duplicates to remove', icon: ic.copy, act: () => { if (!dupes) return; plDedupe(pl); changed(`Removed ${plural(dupes, 'duplicate')}`); } },
    { label: 'Reset to the order you added them', icon: ic.undo, act: async () => { if (await confirmDialog('Reset this playlist?', 'Songs go back to the order you added them, and sections are removed. You can undo this.', 'Reset')) { plReset(pl); changed('Reset to the original order'); } } },
    ...((pl.undo || []).length ? [{ label: 'Undo last change', icon: ic.undo, act: () => { plUndo(pl); changed('Undone'); } }] : []),
  ];
}

function sectionMenu(pl, marker) {
  const ids = sectionIds(pl, marker);
  const sec = plSecs(pl)[secKey(marker)] || {};
  return [
    { header: sec.title || 'Section' },
    { label: 'Play this section', icon: ic.play, act: () => ids.length && playList(ids) },
    { label: 'Shuffle this section', icon: ic.shuffle, act: () => ids.length && playList(ids, 0, true) },
    { label: 'Add section to queue', icon: ic.queueAdd, act: () => addToQueue(ids) },
    { label: 'Rename…', icon: ic.edit, act: () => openSectionEditor(pl, marker) },
    { label: sec.collapsed ? 'Expand' : 'Collapse', icon: ic.chev, act: () => { sec.collapsed = !sec.collapsed; save(); renderMain(); } },
    '-', { header: 'Sort this section' },
    ...['title', 'artist', 'album', 'year', 'duration'].map((k) => ({ label: SORT_FIELDS[k][0], icon: ic.sort, act: () => { plSortSection(pl, marker, k); save(); renderMain(); } })),
    '-',
    { label: 'Remove section (keep songs)', icon: ic.minus, act: () => { plRemoveSection(pl, marker, false); save(); renderMain(); } },
    { label: 'Remove section and its songs', icon: ic.trash, danger: true, act: () => { plRemoveSection(pl, marker, true); save(); renderMain(); renderSidebar(); toast('Removed · Undo is in the toolbar'); } },
  ];
}

function albumsView() {
  const n = ungroupedTagged();
  return `<div class="view-head"><div>
      <div class="view-kicker"><span class="reddot"></span>Collection</div><h1 class="view-title">Albums</h1>
      <div class="view-sub">${plural(S.albums.length, 'album')}</div></div></div>
    <div class="toolbar">
      <button class="btn primary" data-act="album-upload">${ic.folderPlus} Upload album</button>
      <button class="btn" data-act="album-upload-files">${ic.upload} From files</button>
      ${n ? `<button class="btn" data-act="album-group" title="Songs that have an Album tag but aren't in an album yet">${ic.album} Group ${plural(n, 'song')} by album tag</button>` : ''}
      <div class="spacer"></div>
      ${S.albums.length ? `<div class="search">${ic.search}<input id="search" placeholder="Search albums…" /></div>` : ''}
    </div>
    <div id="list-host"></div>`;
}
function albumsGrid() {
  if (!S.albums.length) {
    return `<div class="empty"><div class="e-icon dotted">${ic.album}</div><h3>No albums yet</h3>
      <p>Upload an album folder: its songs, track order, title, artist, year and cover art are picked up automatically. You can also drag an album folder onto this window.</p>
      <div class="btns"><button class="btn primary big" data-act="album-upload">${ic.folderPlus} Upload album</button><button class="btn big" data-act="album-upload-files">${ic.upload} From files</button></div></div>`;
  }
  const q = searchQ.trim().toLowerCase();
  const list = S.albums.filter((a) => !q || [a.title, a.artist, a.year, a.genre].some((v) => String(v || '').toLowerCase().includes(q)))
    .slice().sort((a, b) => (a.artist || '~').localeCompare(b.artist || '~') || String(a.year || '').localeCompare(String(b.year || '')) || a.title.localeCompare(b.title));
  if (!list.length) return `<div class="empty"><div class="e-icon dotted">${ic.search}</div><h3>No album matches "${esc(searchQ)}"</h3></div>`;
  return `<div class="tgrid">${list.map(albumCard).join('')}</div>`;
}
function albumView() {
  const al = albumsById.get(view.id);
  if (!al) { view = { type: 'library' }; return libraryShell(); }
  const tracks = al.items.map((id) => byId.get(id)).filter(Boolean);
  const meta = [al.artist, al.year, al.genre].filter(Boolean).map(esc).join(' · ');
  return `<div class="view-head">
      ${coverHTML(albumCoverSrc(al), al.id, 'hero-cover')}
      <div style="min-width:0;flex:1">
        <div class="view-kicker"><span class="reddot"></span>Album</div>
        <h1 class="view-title">${esc(al.title)}</h1>
        ${meta ? `<div class="album-meta">${meta}</div>` : ''}
        ${al.description ? `<p class="view-desc">${esc(al.description)}</p>` : ''}
        <div class="view-sub">${plural(tracks.length, 'song')} · ${fmtLong(totalDur(tracks))}</div>
      </div></div>
    <div class="toolbar">
      <button class="round-play" data-act="al-play" title="Play">${ic.play}</button>
      <button class="btn" data-act="al-shuffle">${ic.shuffle} Shuffle</button>
      <button class="btn" data-act="al-queue">${ic.queueAdd} Add to queue</button>
      <button class="btn" data-act="al-edit">${ic.edit} Edit</button>
      ${ownCovers(al) ? `<button class="btn" data-act="al-unify" title="Make every song use the album cover">${ic.image} Unify covers</button>` : ''}
      <button class="btn danger ghost" data-act="al-delete">${ic.trash} Delete</button>
      <div class="spacer"></div>
      ${tracks.length > 1 ? '<span class="hint">Drag to change the track order</span>' : ''}
    </div>
    <div id="list-host"></div>`;
}
function albumList() {
  const al = albumsById.get(view.id);
  if (!al) return '';
  const cur = currentTrack();
  if (!al.items.length) return `<div class="empty"><div class="e-icon dotted">${ic.album}</div><h3>This album is empty</h3><p>Right-click songs in your library → Add to album.</p><div class="btns"><button class="btn" data-nav-go="library">${ic.library} Go to library</button></div></div>`;
  return `<div class="tlist">${headHTML('album')}${al.items.map((id, i) => { const t = byId.get(id); return t ? rowHTML(t, i, { ctx: 'album', playing: cur && cur.id === t.id }) : ''; }).join('')}</div>`;
}

// ---------------------------------------------------------------- genres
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
      const e = m.get(k);
      e.ids.push(t.id);
      e.names.set(g, (e.names.get(g) || 0) + 1);
    }
  }
  return [...m.values()].map((e) => ({ key: e.key, name: [...e.names.entries()].sort((a, b) => b[1] - a[1])[0][0], ids: e.ids })).sort((a, b) => b.ids.length - a.ids.length || a.name.localeCompare(b.name));
}
function genreTile(g, i) {
  const t = byId.get(g.ids.find((id) => trackCoverSrc(byId.get(id))) || g.ids[0]);
  return `<div class="genre-tile ${i === 0 ? 'hot' : ''}" data-genre="${esc(g.key)}">
    <div class="gt-cover">${trackCover(t)}</div>
    <div class="gt-name">${esc(g.name)}</div><div class="label">${plural(g.ids.length, 'song')}</div>
    <button class="gt-play" data-act="genre-play" title="Shuffle ${esc(g.name)}">${ic.shuffle}</button></div>`;
}
function genresGrid() {
  const gs = genreIndex();
  if (!gs.length) return `<div class="empty"><div class="e-icon dotted">${ic.album}</div><h3>No genres yet</h3><p>Genres come from your songs' tags. Add one by editing a song or an album (the Genre field), e.g. Pop or Rock.</p></div>`;
  return `<div class="genre-grid">${gs.map(genreTile).join('')}</div>`;
}
function genreView() {
  const g = genreIndex().find((x) => x.key === view.id);
  if (!g) { view = { type: 'library' }; return libraryShell(); }
  const tracks = g.ids.map((id) => byId.get(id));
  return `<div class="view-head"><div>
      <div class="view-kicker"><span class="reddot"></span>Genre</div><h1 class="view-title">${esc(g.name)}</h1>
      <div class="view-sub">${plural(tracks.length, 'song')} · ${fmtLong(totalDur(tracks))}</div></div></div>
    <div class="toolbar">
      <button class="round-play" data-act="genre-shuffle" title="Shuffle">${ic.shuffle}</button>
      <button class="btn" data-act="genre-all">${ic.play} Play in order</button>
      <button class="btn" data-act="genre-queue">${ic.queueAdd} Add to queue</button>
    </div>
    <div id="list-host"></div>`;
}
function genreList() {
  const g = genreIndex().find((x) => x.key === view.id);
  if (!g) return '';
  const set = new Set(g.ids);
  const albums = S.albums.filter((a) => a.items.length && a.items.filter((id) => set.has(id)).length >= Math.ceil(a.items.length / 2));
  const inAlbums = new Set(albums.flatMap((a) => a.items));
  const cur = currentTrack();
  const singles = g.ids.filter((id) => !inAlbums.has(id)).map((id) => byId.get(id));
  return (albums.length ? `<div class="section-label">Albums</div><div class="tgrid">${albums.map(albumCard).join('')}</div>` : '')
    + (singles.length ? `<div class="section-label">${albums.length ? 'More songs' : 'Songs'}</div><div class="tlist">${headHTML('library')}${singles.map((t, i) => rowHTML(t, i, { ctx: 'genre', playing: cur && cur.id === t.id })).join('')}</div>` : '');
}

// ---------------------------------------------------------------- lyrics
let lyricsShown = -2, lyricsCache = { id: null, src: null, ly: null };
function curLyrics() {
  const t = currentTrack();
  if (!t || !t.lyrics) return null;
  if (lyricsCache.id !== t.id || lyricsCache.src !== t.lyrics) lyricsCache = { id: t.id, src: t.lyrics, ly: parseLrc(t.lyrics) };
  return lyricsCache.ly;
}
function toggleLyrics() {
  if (view.type === 'lyrics') return setView(lastView && lastView.type !== 'lyrics' ? lastView : { type: 'library' });
  lastView = { ...view };
  setView({ type: 'lyrics' });
}
let lastView = null;
function lyricsView() {
  const t = currentTrack();
  return `${vizOn('lyrics') ? '<canvas id="viz-lyrics"></canvas>' : ''}<div class="ly-head">${t ? trackCover(t) : ''}<div style="min-width:0;flex:1"><div class="view-kicker"><span class="reddot"></span>Lyrics</div><div class="ly-title">${t ? esc(shownTitle(t)) : 'Nothing playing'}</div><div class="ly-artist">${t ? esc(t.artist || 'Unknown artist') : ''}</div></div>
    ${t ? `<button class="btn" data-act="ly-edit">${ic.edit} ${t.lyrics ? 'Edit' : 'Add lyrics'}</button>` : ''}<button class="icon-btn" data-act="ly-close" title="Close (L)">${ic.x}</button></div>
    <div id="list-host"></div>`;
}
function lyricsBody() {
  const t = currentTrack();
  if (!t) return `<div class="empty"><div class="e-icon dotted">${ic.lyrics}</div><h3>Play something</h3><p>Lyrics show up here and follow the song.</p></div>`;
  const ly = curLyrics();
  if (!ly || !ly.lines.length) return `<div class="empty"><div class="e-icon dotted">${ic.lyrics}</div><h3>No lyrics yet</h3><p>Paste them in, or load an .lrc file. Tip: put <b>song.lrc</b> next to <b>song.mp3</b> before importing and M3R4K1 picks it up by itself.</p><div class="btns"><button class="btn primary big" data-act="ly-edit">${ic.edit} Add lyrics</button></div></div>`;
  return `<div class="ly-lines ${ly.synced ? 'synced' : 'plain'}">${ly.lines.map((l, i) => `<p class="ly-line" data-li="${i}"${l.t != null ? ` data-t="${l.t}"` : ''}>${l.text ? esc(l.text) : '<span class="ly-gap">· · ·</span>'}</p>`).join('')}</div>
    ${ly.synced ? '<p class="hint" style="text-align:center;margin:30px 0 60px">Click a line to jump there</p>' : '<p class="hint" style="text-align:center;margin:30px 0 60px">These lyrics have no timing, so they don\'t follow the song. An .lrc file adds it.</p>'}`;
}
function lyricsTick(force) {
  const ly = curLyrics();
  if (!ly || !ly.synced) return;
  const i = lyricIndex(ly, audio.currentTime || 0);
  if (i === lyricsShown && !force) return;
  lyricsShown = i;
  $$('.ly-line.on, .ly-line.past').forEach((el) => el.classList.remove('on', 'past'));
  $$('.ly-line').forEach((el) => { if (+el.dataset.li < i) el.classList.add('past'); });
  const el = $(`.ly-line[data-li="${i}"]`);
  if (el) { el.classList.add('on'); el.scrollIntoView({ block: 'center', behavior: force ? 'auto' : 'smooth' }); }
}

// ---------------------------------------------------------------- stats
let statsPeriod = 'year';
function dotBarsHTML(vals, labels, rows = 8) {
  const mx = Math.max(1, ...vals);
  return `<div class="dot-chart" style="grid-template-columns:repeat(${vals.length},1fr)">${vals.map((v, i) => {
    const lit = v > 0 ? Math.max(1, Math.round((v / mx) * rows)) : 0;
    return `<div class="dc-col" title="${esc(labels[i])}: ${hrs(v)}">${Array.from({ length: rows }, (_, k) => `<i class="${rows - k <= lit ? (rows - k === lit ? 'top' : 'on') : ''}"></i>`).join('')}<span>${esc(labels[i])}</span></div>`;
  }).join('')}</div>`;
}
function statsView() {
  return `<div class="view-head"><div><div class="view-kicker"><span class="reddot"></span>Your listening</div><h1 class="view-title">Stats</h1><div class="view-sub">What you play · kept on this computer</div></div></div>
    <div id="list-host"></div>`;
}
// Sounds stats: goals, streaks, nights, the journal and time with sounds and subliminals. Kept off the main Stats page.
function soundStatsView() {
  return `<div class="view-head"><div><div class="view-kicker"><span class="reddot"></span>Sounds</div><h1 class="view-title">Sounds stats</h1><div class="view-sub">Goals, nights, your journal and time with sounds · kept on this computer</div></div></div>
    <div class="toolbar"><button class="btn" data-nav-go="sounds">${ic.back} Sounds</button></div>
    <div id="list-host"></div>`;
}
function soundStatsBody() {
  const [from, to, label] = statsRange(statsPeriod);
  const r = statsFor(from, to, 'sub');
  const hourLbl = (h) => `${String(h).padStart(2, '0')}:00`;
  const period = r.music < 60 ? `<p class="hint" style="padding:0 32px">Nothing from sounds or subliminals ${label.toLowerCase() === 'all time' ? 'yet' : 'in ' + esc(label.toLowerCase())}.</p>`
    : `<div class="wrapped sub">
        <div class="wr-hero"><span class="label">${esc(label)}</span><div class="wr-big dot">${hrs(r.music)}</div><span class="wr-sub">with sounds and subliminals · ${plural(r.tracks.size, 'track')} · ${plural(r.activeDays, 'day')}</span></div>
        <div class="wr-card wr-mini"><span class="label">Most listened hour</span><b class="dot">${hourLbl(r.peakHour)}</b><span>${r.peakHour < 6 || r.peakHour >= 22 ? 'while you sleep' : r.peakHour < 12 ? 'mornings' : r.peakHour < 18 ? 'afternoons' : 'evenings'}</span></div>
      </div>
      <div class="section-label">By hour of the day</div><div class="wr-panel">${dotBarsHTML(r.hours, r.hours.map((_, h) => (h % 3 === 0 ? String(h) : '')), 6)}</div>
      <div class="section-label">Most played</div><div class="wr-list" style="padding:0 24px 40px">${r.topTracks.map(([id, sec], i) => { const t = byId.get(id); return `<div class="wr-row" data-play-id="${id}"><span class="wr-n dot">${i + 1}</span>${trackCover(t)}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${t.goal ? `goal ${t.goal} a day` : esc(t.genre || 'Sound')}</div></div><span class="wr-t">${hrs(sec)}</span></div>`; }).join('')}</div>`;
  return dailyPanelHTML() + statsChips() + period;
}
function statsChips() {
  const years = [...new Set(Object.keys(hist().days).map((k) => k.slice(0, 4)))].sort().reverse();
  const y = String(new Date().getFullYear());
  const chips = [['month', 'This month'], ['lastmonth', 'Last month'], ['year', y], ...years.filter((x) => x !== y).map((x) => [x, x]), ['all', 'All time']];
  return `<div class="toolbar" style="padding-top:28px"><div class="seg">${chips.map(([k, l]) => `<button data-stp="${k}" class="${statsPeriod === k ? 'on' : ''}" style="width:auto;padding:0 14px">${l}</button>`).join('')}</div></div>`;
}
function statsBody() {
  return statsChips().replace('padding-top:28px', 'padding-top:4px') + statsBodyPeriod();
}
function statsBodyPeriod() {
  const [from, to, label] = statsRange(statsPeriod);
  const r = statsFor(from, to);
  if (r.music + r.sound < 60) return `<div class="empty"><div class="e-icon dotted">${ic.chart}</div><h3>Nothing to show yet</h3><p>M3R4K1 counts what you listen to from now on. Play some music and come back: ${esc(label.toLowerCase() === 'all time' ? 'your' : label)} stats fill in as you go.</p></div>`;
  const top = r.topTracks[0] && byId.get(r.topTracks[0][0]);
  const topArtist = r.topArtists[0];
  const art = (name) => { const t = S.tracks.find((x) => artistsOf(x).includes(name) && x.cover) || S.tracks.find((x) => artistsOf(x).includes(name)); return t ? trackCover(t) : ''; };
  const hourLbl = (h) => `${String(h).padStart(2, '0')}:00`;
  const monthVals = [], monthLbls = [];
  if (statsPeriod === 'year' || /^\d{4}$/.test(statsPeriod) || statsPeriod === 'all') {
    const yy = /^\d{4}$/.test(statsPeriod) ? +statsPeriod : new Date().getFullYear();
    for (let m = 0; m < 12; m++) { const k = `${yy}-${String(m + 1).padStart(2, '0')}`; monthVals.push(r.months.get(k) || 0); monthLbls.push(new Date(yy, m, 1).toLocaleString('en', { month: 'short' })); }
  }
  return `<div class="wrapped">
      <div class="wr-hero"><span class="label">${esc(label)}</span><div class="wr-big dot">${hrs(r.music)}</div><span class="wr-sub">of music · ${plural(r.tracks.size, 'song')} · ${plural(r.activeDays, 'day')} listening</span></div>
      ${top ? `<div class="wr-card wr-top" data-play-id="${top.id}">${trackCover(top)}<div><span class="label">Your top song</span><b>${esc(shownTitle(top))}</b><span>${esc(top.artist || '')} · ${hrs(r.topTracks[0][1])}</span></div></div>` : ''}
      ${topArtist ? `<div class="wr-card wr-top" data-artist="${esc(topArtist[0].toLowerCase())}"><div class="wr-round">${art(topArtist[0])}</div><div><span class="label">Your top artist</span><b>${esc(topArtist[0])}</b><span>${hrs(topArtist[1])}</span></div></div>` : ''}
      <div class="wr-card wr-mini"><span class="label">Most listened hour</span><b class="dot">${hourLbl(r.peakHour)}</b><span>${r.peakHour < 6 ? 'night owl' : r.peakHour < 12 ? 'morning person' : r.peakHour < 18 ? 'afternoon listener' : 'evening listener'}</span></div>
      ${r.topGenres[0] ? `<div class="wr-card wr-mini"><span class="label">Top genre</span><b class="dot">${esc(r.topGenres[0][0])}</b><span>${hrs(r.topGenres[0][1])}</span></div>` : ''}
    </div>
    ${monthVals.length ? `<div class="section-label">By month</div><div class="wr-panel">${dotBarsHTML(monthVals, monthLbls)}</div>` : ''}
    <div class="section-label">By hour of the day</div><div class="wr-panel">${dotBarsHTML(r.hours, r.hours.map((_, h) => (h % 3 === 0 ? String(h) : '')), 6)}</div>
    <div class="wr-cols">
      <div><div class="section-label">Top songs</div><div class="wr-list">${r.topTracks.map(([id, sec], i) => { const t = byId.get(id); return `<div class="wr-row" data-play-id="${id}"><span class="wr-n dot">${i + 1}</span>${trackCover(t)}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')}</div></div><span class="wr-t">${hrs(sec)}</span></div>`; }).join('')}</div></div>
      <div><div class="section-label">Top artists</div><div class="wr-list">${r.topArtists.map(([n, sec], i) => `<div class="wr-row" data-artist="${esc(n.toLowerCase())}"><span class="wr-n dot">${i + 1}</span><div class="wr-round sm">${art(n)}</div><div class="t-text"><div class="t-title">${esc(n)}</div></div><span class="wr-t">${hrs(sec)}</span></div>`).join('')}</div>
        ${r.topAlbums.length ? `<div class="section-label">Top albums</div><div class="wr-list">${r.topAlbums.map(([id, sec], i) => { const a = albumsById.get(id); return `<div class="wr-row" data-al="${id}"><span class="wr-n dot">${i + 1}</span>${coverHTML(albumCoverSrc(a), a.id)}<div class="t-text"><div class="t-title">${esc(a.title)}</div><div class="t-artist">${esc(a.artist || '')}</div></div><span class="wr-t">${hrs(sec)}</span></div>`; }).join('')}</div>` : ''}
        ${r.topGenres.length > 1 ? `<div class="section-label">Genres</div><div class="wr-genres">${r.topGenres.map(([g, sec]) => `<span class="wr-genre">${esc(g)} <b>${hrs(sec)}</b></span>`).join('')}</div>` : ''}</div>
    </div>`;
}

// ---------------------------------------------------------------- artists
function artistsGrid() {
  const ars = artistIndex();
  if (!ars.length) return `<div class="empty"><div class="e-icon dotted">${ic.album}</div><h3>No artists yet</h3><p>Artists come from your songs' Artist field.</p></div>`;
  return `<div class="genre-grid artist-grid">${ars.map((a) => {
    const t = byId.get(a.ids.find((id) => trackCoverSrc(byId.get(id))) || a.ids[0]);
    return `<div class="genre-tile artist-tile" data-artist="${esc(a.key)}"><div class="at-cover">${trackCover(t)}</div><div class="gt-name">${esc(a.name)}</div><div class="label">${plural(a.ids.length, 'song')}</div><button class="gt-play" data-act="artist-play" title="Shuffle ${esc(a.name)}">${ic.shuffle}</button></div>`;
  }).join('')}</div>`;
}
function artistView() {
  const ar = artistIndex().find((x) => x.key === view.id);
  if (!ar) { view = { type: 'library' }; return libraryShell(); }
  const tracks = ar.ids.map((id) => byId.get(id));
  const t = tracks.find((x) => trackCoverSrc(x)) || tracks[0];
  return `<div class="view-head"><div class="artist-hero">${trackCover(t)}</div><div>
      <div class="view-kicker"><span class="reddot"></span>Artist</div><h1 class="view-title">${esc(ar.name)}</h1>
      <div class="view-sub">${plural(tracks.length, 'song')} · ${plural(artistAlbums(ar).length, 'album')} · ${fmtLong(totalDur(tracks))}</div></div></div>
    <div class="toolbar">
      <button class="round-play" data-act="artist-shuffle" title="Shuffle">${ic.shuffle}</button>
      <button class="btn" data-act="artist-all">${ic.play} Play in order</button>
      <button class="btn" data-act="artist-queue">${ic.queueAdd} Add to queue</button>
      <button class="btn" data-act="artist-smart">${ic.spark} Smart playlist</button>
      <button class="btn ghost" data-act="artist-filter" title="Show these songs in All songs">${ic.list} In All songs</button>
    </div>
    <div id="list-host"></div>`;
}
function artistList() {
  const ar = artistIndex().find((x) => x.key === view.id);
  if (!ar) return '';
  const albums = artistAlbums(ar);
  const cur = currentTrack();
  const songs = ar.ids.map((id) => byId.get(id)).sort((a, b) => (b.playCount || 0) - (a.playCount || 0) || (a.title || '').localeCompare(b.title || ''));
  return (albums.length ? `<div class="section-label">Albums</div><div class="tgrid">${albums.map((a) => albumCard(a)).join('')}</div>` : '')
    + `<div class="section-label">Songs<span class="hint" style="margin-left:10px;text-transform:none;letter-spacing:0">most played first</span></div><div class="tlist">${headHTML('library')}${songs.map((x, i) => rowHTML(x, i, { ctx: 'artist', playing: cur && cur.id === x.id })).join('')}</div>`;
}

// ---------------------------------------------------------------- library (albums & singles / songs / genres)
function libraryShell() {
  const tab = S.settings.libTab || 'overview';
  const music = S.tracks.filter((t) => !isSound(t));
  if (!music.length) {
    return `<div class="view-head"><div><div class="view-kicker"><span class="reddot"></span>Your music</div><h1 class="view-title">Library</h1></div></div>
      <div class="empty"><div class="e-icon dotted">${dotGlyph(NOTE, '')}</div><h3>Your library is empty</h3>
      <p>Upload an album folder, add songs, or drag files and folders anywhere onto this window.</p>
      <div class="btns"><button class="btn primary big" data-act="album-upload">${ic.folderPlus} Upload album</button><button class="btn big" data-act="import">${ic.upload} Add songs</button></div>
      <div class="btns" style="margin-top:10px"><button class="btn ghost" data-act="import-library">${ic.download} Import library file (.m3r4k1)</button></div></div>`;
  }
  const albums = S.albums.filter((a) => a.items.some((id) => !isSound(byId.get(id))));
  const singles = music.filter((t) => !t.albumId);
  const sortOpts = Object.entries(SORTS).map(([k, [l]]) => `<option value="${k}" ${S.settings.sort === k ? 'selected' : ''}>${l}</option>`).join('');
  const seg = (id, label) => `<button data-libtab="${id}" class="${tab === id ? 'on' : ''}">${label}</button>`;
  return `<div class="view-head"><div>
      <div class="view-kicker"><span class="reddot"></span>Your music</div><h1 class="view-title">Library</h1>
      <div class="view-sub">${plural(albums.length, 'album')} · ${plural(singles.length, 'single')} · ${plural(music.length, 'song')} in total</div></div></div>
    <div class="toolbar">
      <div class="seg big-seg">${seg('overview', 'Albums & singles')}${seg('songs', 'All songs')}${seg('artists', 'Artists')}${seg('genres', 'Genres')}${seg('tags', 'Tags')}</div>
      <div class="spacer"></div>
      <button class="btn primary" data-act="album-upload">${ic.folderPlus} Upload album</button>
      <button class="btn" data-act="import">${ic.upload} Add songs</button>
      <button class="btn" data-act="from-link" title="Internet Archive or a direct link to an audio file">${ic.link} From a link</button>
    </div>
    ${tab === 'genres' || tab === 'tags' || tab === 'artists' ? '' : tab === 'overview' && arranging ? `<div class="toolbar sub">${arrangeBar(S.musicBoard, 'albums and singles')}</div>` : `<div class="toolbar sub">
      <div class="search">${ic.search}<input id="search" placeholder="${tab === 'songs' ? 'Search title, artist, album…' : 'Search albums and singles…'}" /></div>
      ${tab === 'songs' ? `${filterSelectHTML(S.settings.songFilter)}${S.settings.songFilter ? `<button class="icon-btn small" data-act="clear-filter" title="Clear filter">${ic.x}</button>` : ''}<select class="select" id="sort" title="Sort">${sortOpts}</select><select class="select" id="groupby" title="Group by"><option value="none">No groups</option>${Object.entries(GROUP_BY).map(([k, [l]]) => `<option value="${k}" ${S.settings.groupBy === k ? 'selected' : ''}>Group: ${l}</option>`).join('')}</select><div class="seg"><button data-act="view-list" class="${S.settings.libView === 'list' ? 'on' : ''}" title="List">${ic.list}</button><button data-act="view-grid" class="${S.settings.libView === 'grid' ? 'on' : ''}" title="Covers">${ic.grid}</button></div>` : ''}
      <div class="spacer"></div>
      <button class="btn ghost" data-act="play-visible">${ic.play} Play all</button>
      <button class="btn ghost" data-act="shuffle-visible">${ic.shuffle} Shuffle</button>
      ${tab === 'overview' ? `<button class="btn" data-act="snd-arrange">${ic.grip} Arrange</button>` : ''}
      ${ungroupedTagged() ? `<button class="btn ghost" data-act="album-group" title="Songs with an Album tag that aren't in an album yet">${ic.album} Group ${ungroupedTagged()} by album tag</button>` : ''}
    </div>`}
    <div id="list-host" class="${tab === 'overview' && arranging ? 'arranging' : ''}"></div>`;
}
function albumCard(a, i) {
  const cur = currentTrack();
  const onBoard = i !== undefined && typeof i === 'number';
  return `<div class="gcard acard ${onBoard ? 'bcard' : ''} ${cur && cur.albumId === a.id ? 'playing' : ''}" data-al="${a.id}" ${onBoard ? `data-idx="${i}" ${arranging ? 'draggable="true"' : ''}` : ''}>
      ${coverHTML(albumCoverSrc(a), a.id)}
      ${onBoard && arranging ? `<div class="arr-grip">${ic.grip}</div>` : `<button class="round-play g-play" data-act="al-card-play" title="Play album">${ic.play}</button>
      <button class="icon-btn small g-more" data-act="al-card-more">${ic.more}</button>`}
      <div class="g-title">${esc(a.title)}</div><div class="g-artist">${esc([a.artist || 'Unknown artist', a.year].filter(Boolean).join(' · '))} · ${a.items.length}</div></div>`;
}
function singleTile(t, i) {
  const cur = currentTrack();
  return `<div class="gcard bcard ${cur && cur.id === t.id ? 'playing' : ''}" data-id="${t.id}" data-idx="${i}" data-ctx="library" draggable="true">
    ${trackCover(t)}
    ${arranging ? `<div class="arr-grip">${ic.grip}</div>` : `<button class="round-play g-play" data-act="row-play" title="Play">${ic.play}</button>
    <button class="icon-btn small g-more" data-act="more">${ic.more}</button>`}
    <div class="g-title">${esc(shownTitle(t))}</div><div class="g-artist">${esc(t.artist || 'Unknown artist')} · single</div></div>`;
}
function overviewList() {
  const q = arranging ? '' : searchQ.trim().toLowerCase();
  const b = musicBoard();
  const show = (x) => {
    if (!q) return true;
    const a = albumsById.get(x);
    if (a) return [a.title, a.artist, a.year, a.genre].some((v) => String(v || '').toLowerCase().includes(q)) || a.items.some((id) => matches(byId.get(id) || {}, q));
    return matches(byId.get(x) || {}, q);
  };
  let html = '', any = false;
  for (const bl of plBlocks(b)) {
    const items = bl.ids.filter(show);
    if (!bl.marker && !items.length) continue;
    if (q && !items.length) continue;
    any = any || items.length > 0;
    const hidden = bl.marker && (b.secs[secKey(bl.marker)] || {}).collapsed && !arranging && !q;
    if (bl.marker) html += soundSecHTML(b, bl.marker, b.items.indexOf(bl.marker));
    html += `<div class="tgrid snd-grid ${hidden ? 'hidden' : ''}" data-grid="${bl.marker ? esc(bl.marker) : ''}">${items.map((x) => {
      const i = b.items.indexOf(x);
      const a = albumsById.get(x);
      return a ? albumCard(a, i) : singleTile(byId.get(x), i);
    }).join('')}</div>`;
  }
  if (q && !any) return `<div class="empty"><div class="e-icon dotted">${ic.search}</div><h3>Nothing matches "${esc(searchQ)}"</h3><p>Try a different word.</p></div>`;
  if (arranging) html += `<div class="snd-add-sec" data-act="snd-add-section">${ic.plus} Add a section</div>`;
  return html;
}
function overviewIds() {
  // what "Play all" means on the Albums & singles tab: every album in order, then the singles
  const q = searchQ.trim().toLowerCase();
  const ids = [];
  $$('#list-host .snd-grid:not(.hidden) [data-al], #list-host .snd-grid:not(.hidden) .bcard[data-id]').forEach((el) => { if (el.dataset.al) { const a = albumsById.get(el.dataset.al); if (a) ids.push(...a.items); } else ids.push(el.dataset.id); });
  return q || ids.length ? ids : S.tracks.filter((t) => !isSound(t)).map((t) => t.id);
}

// the board on screen: Sounds page, or Library → Albums & singles
function onMusicBoard() { return view.type === 'library' && (S.settings.libTab || 'overview') === 'overview'; }
function currentBoard() { return view.type === 'sounds' ? soundBoard() : onMusicBoard() ? musicBoard() : null; }
function arrangeBar(b, what) {
  return `<button class="btn invert" data-act="snd-done">${ic.check} Done</button>
    <button class="btn" data-act="snd-add-section">${ic.section} Add section</button>
    <button class="btn" data-act="snd-sort">${ic.sort} Sort…</button>
    ${b && (b.undo || []).length ? `<button class="btn ghost" data-act="snd-undo">${ic.undo} Undo</button>` : ''}
    <div class="spacer"></div><span class="hint">Drag ${what} anywhere · drag a section by its ⠿ to move it with everything in it</span>`;
}
// ---------------------------------------------------------------- sounds
let arranging = false; // Sounds page "Arrange" mode
function soundsView() {
  const n = S.tracks.filter(isSound).length;
  const b = n ? soundBoard() : null;
  return `<div class="view-head"><div>
      <div class="view-kicker"><span class="reddot"></span>Ambience</div><h1 class="view-title">Sounds</h1>
      <div class="view-sub">${plural(n, 'sound')} · ${S.settings.loopSounds !== false ? 'they loop until you stop them' : 'looping is off'}</div></div></div>
    <div class="toolbar">${arranging
      ? arrangeBar(b, 'tiles')
      : `<button class="btn primary" data-act="sound-add">${ic.upload} Add sounds</button>
        <button class="btn" data-act="sound-add-folder">${ic.folder} Add a folder</button>
        ${n ? `<button class="btn" data-act="snd-arrange">${ic.grip} Arrange</button>` : ''}
        <button class="btn" data-nav-go="soundstats">${ic.chart} Sounds stats</button>
        <div class="spacer"></div>
        <span class="hint">Tip: right-click any song → Move to Sounds</span>`}
    </div>
    <div id="list-host" class="${arranging ? 'arranging' : ''}"></div>`;
}
function soundTile(t, i = 0) {
  const cur = currentTrack();
  const on = cur && cur.id === t.id && !audio.paused;
  return `<div class="gcard sound-card ${cur && cur.id === t.id ? 'playing' : ''}" data-id="${t.id}" data-idx="${i}" data-ctx="sounds" draggable="true">
    ${trackCover(t)}
    ${arranging ? `<div class="arr-grip">${ic.grip}</div>` : `<button class="round-play g-play ${on ? 'show' : ''}" data-act="sound-toggle" title="${on ? 'Stop' : 'Play'}">${on ? ic.pause : ic.play}</button>
    <button class="icon-btn small g-more" data-act="more">${ic.more}</button>`}
    <div class="g-title">${esc(shownTitle(t))}</div><div class="g-artist">${esc(t.genre || 'Sound')}${t.duration ? ' · ' + fmt(t.duration) : ''}</div></div>`;
}
function soundSecHTML(b, marker, i) {
  const s = b.secs[secKey(marker)] || { title: 'Section' };
  const n = sectionIds(b, marker).length;
  const music = b === S.musicBoard;
  const collapsed = s.collapsed && !arranging;
  return `<div class="snd-sec ${arranging ? 'arr' : ''} ${collapsed ? 'collapsed' : ''}" data-ssec="${esc(marker)}" data-idx="${i}" ${arranging ? 'draggable="true"' : ''}>
    ${arranging ? `<span class="snd-grip">${ic.grip}</span>` : `<button class="sec-toggle" data-act="ssec-collapse" title="${collapsed ? 'Expand' : 'Collapse'}">${ic.chev}</button>`}
    <span class="snd-sec-title">${esc(s.title)}</span><span class="snd-sec-n">${n}</span>${s.note ? `<span class="snd-sec-note">${esc(s.note)}</span>` : ''}
    <span class="spacer"></span>
    ${arranging ? `<button class="icon-btn small" data-act="ssec-edit" title="Rename">${ic.edit}</button><button class="icon-btn small" data-act="ssec-del" title="Remove section (keeps the sounds)">${ic.trash}</button>`
      : `${music && n ? `<button class="icon-btn small" data-act="ssec-play" title="Play this section">${ic.play}</button><button class="icon-btn small" data-act="ssec-shuffle" title="Shuffle this section">${ic.shuffle}</button>` : ''}<button class="icon-btn small" data-act="ssec-more" title="More">${ic.more}</button>`}
  </div>`;
}
function soundsList() {
  const list = S.tracks.filter(isSound);
  if (!list.length) return `<div class="empty"><div class="e-icon">${dotGlyph(RAIN, '')}</div><h3>No sounds yet</h3>
    <p>Add rain, ocean, café or any sound files here. They're kept apart from your music and loop until you stop them. Use the Genre field as a category (e.g. Rain, Nature).</p>
    <div class="btns"><button class="btn primary big" data-act="sound-add">${ic.upload} Add sounds</button></div></div>`;
  const b = soundBoard();
  let html = '', open = false, hidden = false;
  const close = () => { if (open) { html += '</div>'; open = false; } };
  b.items.forEach((x, i) => {
    if (isSec(x)) {
      close();
      html += soundSecHTML(b, x, i);
      hidden = !!(b.secs[secKey(x)] || {}).collapsed && !arranging;
      html += `<div class="tgrid snd-grid ${hidden ? 'hidden' : ''}" data-grid="${esc(x)}">`; open = true;
      return;
    }
    if (!open) { html += '<div class="tgrid snd-grid" data-grid="">'; open = true; }
    const t = byId.get(x); if (t) html += soundTile(t, i);
  });
  close();
  if (arranging) html += `<div class="snd-add-sec" data-act="snd-add-section">${ic.plus} Add a section</div>`;
  return html;
}
function soundSectionMenu(marker) {
  const b = currentBoard();
  if (!b) return [];
  const s = b.secs[secKey(marker)] || {};
  const music = b === S.musicBoard;
  const ids = () => boardTrackIds(sectionIds(b, marker));
  return [
    { header: s.title || 'Section' },
    ...(music ? [
      { label: 'Play this section', icon: ic.play, act: () => ids().length && playList(ids()) },
      { label: 'Shuffle this section', icon: ic.shuffle, act: () => ids().length && playList(ids(), 0, true) },
      { label: 'Add section to queue', icon: ic.queueAdd, act: () => addToQueue(ids()) },
    ] : []),
    { label: 'Rename…', icon: ic.edit, act: () => openSectionEditor(b, marker) },
    { label: 'Sort A–Z', icon: ic.sort, act: () => { plSortSection(b, marker, 'title'); save(); renderMain(); } },
    ...(music ? [{ label: 'Sort by artist', icon: ic.sort, act: () => { plSortSection(b, marker, 'artist'); save(); renderMain(); } },
      { label: 'Sort by year', icon: ic.sort, act: () => { plSortSection(b, marker, 'year'); save(); renderMain(); } }]
      : [{ label: 'Sort by length', icon: ic.sort, act: () => { plSortSection(b, marker, 'duration'); save(); renderMain(); } }]),
    { label: music ? 'Arrange the library…' : 'Arrange the Sounds page…', icon: ic.grip, act: () => { arranging = true; searchQ = ''; renderMain(); } },
    '-',
    { label: `Remove section (keep the ${music ? 'music' : 'sounds'})`, icon: ic.minus, act: () => { plRemoveSection(b, marker, false); save(); renderMain(); } },
  ];
}

function toggleSound(id) {
  const cur = currentTrack();
  if (cur && cur.id === id) { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); refreshList(); return; }
  playNow(id);
}

// ---------------------------------------------------------------- home
function homeView() {
  const music = S.tracks.filter((t) => !isSound(t));
  const h = new Date().getHours();
  const greet = h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  return `<div class="view-head"><div><div class="view-kicker"><span class="reddot"></span>${greet}</div><h1 class="view-title">Home</h1>
      <div class="view-sub">${plural(music.length, 'song')} · ${plural(S.albums.length, 'album')}</div></div></div>
    <div id="list-host"></div>`;
}
function homeBody() {
  const music = S.tracks.filter((t) => !isSound(t));
  if (!music.length) return `<div class="empty"><div class="e-icon dotted">${dotGlyph(NOTE, '')}</div><h3>No music yet</h3><p>Upload an album folder or add some songs to get started.</p>
    <div class="btns"><button class="btn primary big" data-act="album-upload">${ic.folderPlus} Upload album</button><button class="btn big" data-act="import">${ic.upload} Add songs</button></div></div>`;
  const gs = genreIndex().slice(0, 11);
  const favs = music.filter((t) => t.favorite);
  const recentAlbums = S.albums.filter((a) => a.items.length).slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 6);
  const top = music.filter((t) => t.playCount && !t.goal).sort((a, b) => b.playCount - a.playCount).slice(0, 6);
  const cur = currentTrack();
  return `${mixesHTML('home')}<div class="section-label">Pick a vibe</div>
    <div class="genre-grid">
      <div class="genre-tile all" data-act="home-everything"><div class="gt-cover">${dotGlyph(NOTE, 'gt-glyph')}</div><div class="gt-name">Everything</div><div class="label">${plural(music.length, 'song')} · shuffle</div><button class="gt-play" data-act="home-everything">${ic.shuffle}</button></div>
      ${favs.length ? `<div class="genre-tile" data-nav-go="favorites"><div class="gt-cover">${ic.heartFill.replace('<svg', '<svg class="gt-glyph" style="color:var(--accent)"')}</div><div class="gt-name">Favorites</div><div class="label">${plural(favs.length, 'song')}</div><button class="gt-play" data-act="home-favs">${ic.shuffle}</button></div>` : ''}
      ${gs.map((g, i) => genreTile(g, i + 1)).join('')}
    </div>
    ${gs.length ? '' : '<p class="hint" style="padding:4px 32px 0">Give songs or albums a Genre (Pop, Rock…) and they show up here as their own tiles.</p>'}
    ${(S.tags || []).length ? `<div class="section-label">Your tags</div>${tagsGrid()}` : ''}
    ${recentAlbums.length ? `<div class="section-label">Recently added albums</div><div class="tgrid">${recentAlbums.map(albumCard).join('')}</div>` : ''}
    ${top.length ? `<div class="section-label">Most played</div><div class="tlist">${headHTML('library')}${top.map((t, i) => rowHTML(t, i, { ctx: 'library', playing: cur && cur.id === t.id })).join('')}</div>` : ''}`;
}

// ---------------------------------------------------------------- 2.4: today's goals, last night, made for you, the calendar and your journal
const gdots = (n, goal) => `<span class="gdots">${Array.from({ length: Math.min(goal, 12) }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
const clockOf = (ts) => { const d = new Date(ts); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const dayName = (key) => { const [y, m, d] = key.split('-').map(Number); const dt = new Date(y, m - 1, d); const t = ymd(new Date()); const yd = new Date(); yd.setDate(yd.getDate() - 1); return key === t ? 'Today' : key === ymd(yd) ? 'Yesterday' : dt.toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' }); };
function goalsCardHTML() {
  const gs = goalTracks();
  if (!gs.length) return '';
  const key = ymd(new Date()), st = streak();
  const done = gs.filter((t) => listensOn(key, t.id) >= t.goal).length;
  return `<div class="day-card goals-card"><div class="dc-head"><span class="label">Today's goals · ${done}/${gs.length}</span><span class="streak"><b class="dot">${st.days}</b><span>day${st.days === 1 ? '' : 's'} in a row</span></span></div>
    ${gs.map((t) => { const n = listensOn(key, t.id); return `<div class="goal-row ${n >= t.goal ? 'done' : ''}">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${n >= t.goal ? 'done for today' : `${n} of ${t.goal} today`}</div></div>${gdots(n, t.goal)}<button class="icon-btn" data-goal-play="${t.id}" title="Play">${ic.play}</button></div>`; }).join('')}</div>`;
}
function nightCardHTML(ln, big) {
  if (!ln) return '';
  return `<div class="day-card night-card"><div class="dc-head"><span class="label">${ln.key === ymd(new Date()) ? 'Last night' : 'Night before ' + dayName(ln.key).toLowerCase()}</span><span class="label">${clockOf(ln.from)} – ${clockOf(ln.to)}</span></div>
    <div class="nc-big"><b class="dot">${hrs(ln.sec)}</b><span>${plural(ln.loops, 'loop')}</span></div>
    ${ln.top.map(([id, sec]) => { const t = byId.get(id); return `<div class="goal-row" data-play-id="${id}">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${hrs(sec)}</div></div></div>`; }).join('')}
    ${big ? '' : `<button class="link-btn" data-nav-go="soundstats">All nights →</button>`}</div>`;
}
function todayRowHTML() {
  const ln = lastNight();
  const fresh = ln && ln.key === ymd(new Date());
  const g = goalsCardHTML();
  if (!g && !fresh) return '';
  return `<div class="today-row">${g}${fresh ? nightCardHTML(ln) : ''}</div>`;
}
function mixCover(ids) {
  const ts = ids.map((id) => byId.get(id)).filter(Boolean);
  const withCover = ts.filter((t) => trackCoverSrc(t)).slice(0, 4);
  const pick = withCover.length >= 4 ? withCover : withCover.slice(0, 1);
  if (pick.length < 4) return `<div class="mix-cov one">${pick[0] ? trackCover(pick[0]) : dotGlyph(NOTE, '')}</div>`;
  return `<div class="mix-cov">${pick.map((t) => trackCover(t)).join('')}</div>`;
}
// Home is music only: no sounds, nothing with a daily goal, no night loops. Those live on the Sounds page.
const homeSafe = (id) => { const t = byId.get(id); return t && !isSound(t) && !t.goal; };
function mixesHTML(which) {
  const mixes = smartMixes().filter((m) => (which === 'home' ? m.id !== 'mix-night' : m.id === 'mix-night'))
    .map((m) => (which === 'home' ? { ...m, ids: m.ids.filter(homeSafe), ready: m.ids.filter(homeSafe).length >= 3 } : m));
  if (!mixes.some((m) => m.ready)) return '';
  return `<div class="section-label">Made for you</div><div class="mix-grid">${mixes.map((m) => `<div class="mix-card ${m.ready ? '' : 'waiting'}" ${m.ready ? `data-mix="${m.id}"` : ''}>
      ${m.ready ? mixCover(m.ids) : `<div class="mix-cov one">${dotGlyph(NOTE, '')}</div>`}
      ${m.ready ? `<button class="round-play g-play" data-mix-play="${m.id}" title="Play">${ic.play}</button>` : ''}
      <div class="g-title">${esc(m.name)}</div><div class="g-artist">${m.ready ? `${plural(m.ids.length, 'track')} · ${esc(m.sub)}` : 'Builds up as you listen'}</div></div>`).join('')}</div>`;
}
const mixById = (id) => { const m = smartMixes().find((x) => x.id === id); return m && m.id !== 'mix-night' ? { ...m, ids: m.ids.filter(homeSafe) } : m; };
function mixView() {
  const m = mixById(view.id);
  if (!m) { view = { type: 'home' }; return homeView(); }
  const ts = m.ids.map((id) => byId.get(id)).filter(Boolean);
  return `<div class="view-head">${mixCover(m.ids).replace('class="mix-cov', 'class="hero-cover mix-cov')}<div>
      <div class="view-kicker"><span class="reddot"></span>Made for you</div><h1 class="view-title">${esc(m.name)}</h1>
      <div class="view-sub">${esc(m.sub)} · ${plural(ts.length, 'track')} · ${fmtLong(totalDur(ts))} · updates as you listen</div></div></div>
    <div class="toolbar"><button class="round-play" data-act="mix-play" title="Play">${ic.play}</button>
      <button class="btn" data-act="mix-shuffle">${ic.shuffle} Shuffle</button>
      <button class="btn" data-act="mix-save">${ic.plus} Save as playlist</button></div>
    <div id="list-host"></div>`;
}
function mixList() {
  const m = mixById(view.id);
  if (!m) return '';
  const cur = currentTrack();
  return `<div class="tlist">${headHTML('library')}${m.ids.map((id) => byId.get(id)).filter(Boolean).map((t, i) => rowHTML(t, i, { ctx: 'mix', playing: cur && cur.id === t.id })).join('')}</div>`;
}

// ---- Stats: streak, calendar, nights, journal
let calYM = null, jrTimer = 0;
function calendarHTML() {
  const now = new Date();
  if (!calYM) calYM = [now.getFullYear(), now.getMonth()];
  const [y, m] = calYM;
  const cells = monthCells(y, m);
  const label = new Date(y, m, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' });
  return `<div class="day-card cal-card"><div class="dc-head"><span class="label">${esc(label)}</span><span class="cal-nav"><button class="icon-btn small" data-cal="-1">${ic.back}</button><button class="icon-btn small" data-cal="1" ${y === now.getFullYear() && m === now.getMonth() ? 'disabled' : ''}>${ic.fwd}</button></span></div>
    <div class="cal-grid">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="cal-dow">${d}</span>`).join('')}
      ${cells.map((c) => (c ? `<button class="cal-cell ${c.state} ${c.today ? 'today' : ''}" ${c.future ? 'disabled' : `data-day="${c.key}"`} title="${c.key}">${c.d}${c.night ? '<i class="cn"></i>' : ''}${c.journal ? '<i class="cj"></i>' : ''}</button>` : '<span></span>')).join('')}</div>
    <div class="cal-key"><span><i class="k full"></i>all goals</span><span><i class="k part"></i>some</span><span><i class="k heard"></i>listened</span><span><i class="k cn"></i>night</span><span><i class="k cj"></i>journal</span></div></div>`;
}
function nightsChartHTML() {
  const ns = recentNights(14);
  const vals = ns.map((n) => (n.r ? n.r.sec : 0));
  if (!vals.some((v) => v > 0)) return `<div class="day-card"><div class="dc-head"><span class="label">Nights</span></div><p class="hint">When something plays between 22:00 and 07:00, the night shows up here: hours and loops, night by night.</p></div>`;
  const ln = lastNight();
  return `<div class="day-card"><div class="dc-head"><span class="label">Last 14 nights</span><span class="label">${hrs(vals.reduce((a, b) => a + b, 0))} in all</span></div>
    ${dotBarsHTML(vals, ns.map((n, i) => (i % 2 === 1 ? n.key.slice(8) : '')), 8)}
    ${ln ? `<div class="nc-big small"><b class="dot">${hrs(ln.sec)}</b><span>${dayName(ln.key) === 'Today' ? 'last night' : 'night before ' + dayName(ln.key).toLowerCase()} · ${plural(ln.loops, 'loop')}</span></div>` : ''}</div>`;
}
function streakCardHTML() {
  const gs = goalTracks(), st = streak();
  if (!gs.length) return `<div class="day-card"><div class="dc-head"><span class="label">Daily goals</span></div><p class="hint">Give a subliminal or a song a daily goal (right-click it → Daily goal), like 3 listens a day. Then your streak counts here.</p></div>`;
  return `<div class="day-card"><div class="dc-head"><span class="label">Streak</span></div><div class="nc-big"><b class="dot">${st.days}</b><span>day${st.days === 1 ? '' : 's'} in a row${st.today ? ' · today done' : ''} · best ${st.best}</span></div>
    ${goalsCardHTML().replace('day-card goals-card', 'goals-inner')}</div>`;
}
function journalHTML() {
  const key = ymd(new Date());
  const j = (S.journal || {})[key] || {};
  const past = Object.entries(S.journal || {}).filter(([k]) => k !== key).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 12);
  const heard = dayListening(key);
  return `<div class="section-label">Journal <span class="hint" style="margin-left:10px;text-transform:none;letter-spacing:0">on your devices only · never sent to a server</span></div>
    <div class="journal">
      <div class="day-card jr-today"><div class="dc-head"><span class="label">Today · how do you feel?</span></div>
        <div class="moods">${[1, 2, 3, 4, 5].map((n) => `<button class="mood ${j.mood === n ? 'on' : ''}" data-mood="${n}"><b class="dot">${n}</b><span>${MOODS[n]}</span></button>`).join('')}</div>
        <textarea class="jr-note" data-jr="${key}" placeholder="Anything you noticed today: changes, dreams, mood, energy…">${esc(j.note || '')}</textarea>
        ${heard.length ? `<div class="jr-heard"><span class="label">Listened today</span>${heard.map((h) => `<span class="jr-chip">${esc(shownTitle(h.t))}${h.plays ? ` · ${h.plays}×` : ''}</span>`).join('')}</div>` : ''}</div>
      <div class="jr-past">${past.length ? past.map(([k, e]) => `<div class="jr-entry" data-day="${k}"><div class="jr-date"><b>${esc(dayName(k))}</b>${e.mood ? `<span class="jr-mood">${e.mood} · ${MOODS[e.mood]}</span>` : ''}</div>${e.note ? `<p>${esc(e.note.length > 220 ? e.note.slice(0, 220) + '…' : e.note)}</p>` : ''}<div class="jr-heard">${dayListening(k).slice(0, 3).map((h) => `<span class="jr-chip">${esc(shownTitle(h.t))}</span>`).join('')}</div></div>`).join('') : '<p class="hint" style="padding:8px">Earlier entries show up here. Click a day in the calendar to see or write about it.</p>'}</div>
    </div>`;
}
function dailyPanelHTML() {
  return `<div class="daily-grid">${streakCardHTML()}${calendarHTML()}${nightsChartHTML()}</div>${journalHTML()}`;
}
// one day: what you heard, that night, and your note
function openDay(key) {
  const j = (S.journal || {})[key] || {};
  const heard = dayListening(key);
  const night = nightReport(key);
  const g = goalsDay(key);
  const m = openModal(`<div class="modal-head"><h3>${esc(dayName(key))}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body">
      ${g.goals ? `<p class="hint" style="margin:0 0 10px">Goals: ${g.met} of ${g.goals} met</p>` : ''}
      ${heard.length ? `<div class="label" style="margin-bottom:6px">Listened</div>${heard.map((h) => `<div class="goal-row" data-play-id="${h.t.id}">${trackCover(h.t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(h.t))}</div><div class="t-artist">${hrs(h.sec)}${h.plays ? ` · ${h.plays}×` : ''}</div></div></div>`).join('')}` : '<p class="hint">Nothing played that day.</p>'}
      ${night ? `<div class="label" style="margin:14px 0 6px">The night before</div><p style="margin:0">${hrs(night.sec)} · ${plural(night.loops, 'loop')} · ${clockOf(night.from)} – ${clockOf(night.to)}</p>` : ''}
      <div class="label" style="margin:16px 0 6px">Journal</div>
      <div class="moods">${[1, 2, 3, 4, 5].map((n) => `<button class="mood ${j.mood === n ? 'on' : ''}" data-dmood="${n}"><b class="dot">${n}</b><span>${MOODS[n]}</span></button>`).join('')}</div>
      <textarea class="jr-note" data-dnote placeholder="How was this day?">${esc(j.note || '')}</textarea>
    </div>
    <div class="modal-foot"><button class="btn invert" data-x="close">Done</button></div>`, { onClose: () => { if (view.type === 'soundstats') refreshList(); } });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.addEventListener('click', (e) => {
    const md = e.target.closest('[data-dmood]');
    if (md) { const n = +md.dataset.dmood; journalSet(key, { mood: ((S.journal || {})[key] || {}).mood === n ? 0 : n }); save(); $$('[data-dmood]', m).forEach((b) => b.classList.toggle('on', +b.dataset.dmood === ((S.journal || {})[key] || {}).mood)); }
    const pid = e.target.closest('[data-play-id]'); if (pid) playNow(pid.dataset.playId);
  });
  m.querySelector('[data-dnote]').addEventListener('input', (e) => { journalSet(key, { note: e.target.value }); save(); });
}
// a daily goal for a track
function goalMenuItems(ids) {
  const t = byId.get(ids[0]);
  const cur = t && t.goal;
  const set = (n) => { for (const id of ids) { const x = byId.get(id); if (!x) continue; if (n) x.goal = n; else delete x.goal; } save(); renderMain(); toast(n ? `Daily goal: ${n} listen${n === 1 ? '' : 's'} a day` : 'Daily goal off'); };
  return [{ header: 'Listens a day' }, ...[1, 2, 3, 5, 7, 10].map((n) => ({ label: `${cur === n ? '● ' : ''}${n} a day`, icon: ic.target, act: () => set(n) })), ...(cur ? ['-', { label: 'No daily goal', icon: ic.x, act: () => set(0) }] : [])];
}
function onListen() {
  if (view.type === 'sounds') { const tr = document.querySelector('.today-row'); if (tr) tr.outerHTML = todayRowHTML() || '<div class="today-row" hidden></div>'; }
}

// ---------------------------------------------------------------- edit many songs at once
// Only what you touch changes. A field that differs between the songs shows "Several", and stays as it is unless you type in it.
function openBatchEdit(ids) {
  const ts = ids.map((id) => byId.get(id)).filter(Boolean);
  if (!ts.length) return;
  if (ts.length === 1) return openEditTrack(ts[0].id);
  const same = (k) => { const v = ts[0][k] || ''; return ts.every((t) => (t[k] || '') === v) ? v : null; };
  const coverSame = ts.every((t) => (t.cover || null) === (ts[0].cover || null));
  const cs = { cover: coverSame ? ts[0].cover || null : null, created: [] };
  let coverTouched = false, saved = false;
  const allSound = ts.every(isSound), noSound = ts.every((t) => !isSound(t));
  const allFav = ts.every((t) => t.favorite), noFav = ts.every((t) => !t.favorite);
  const tagState = new Map(); // id → 'add' | 'remove'
  const field = (k, label, full) => {
    const v = same(k);
    return `<div class="field ${full ? 'full' : ''}"><label>${label}${v === null ? ' <span class="hint">· several</span>' : ''}</label><input data-f="${k}" value="${esc(v || '')}" placeholder="${v === null ? 'Several · leave empty to keep each one' : ''}" /></div>`;
  };
  const m = openModal(`<div class="modal-head"><h3>Edit ${plural(ts.length, 'song')}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="edit-grid">${coverEditorHTML}
      <div><p class="hint" style="margin:0 0 12px">Only what you change is saved. Everything else stays as each song has it.${coverSame ? '' : ' These songs have different covers: choose one to give them all the same.'}</p>
      <div class="fields">
        ${field('artist', 'Artist')}${field('albumArtist', 'Album artist')}
        ${field('year', 'Year')}${field('genre', allSound ? 'Category' : 'Genre')}
        <div class="field"><label>Type</label><select data-f="kind"><option value="">${allSound ? 'Sound' : noSound ? 'Music' : 'Keep as is'}</option>${allSound ? '' : '<option value="sound">Make them sounds</option>'}${noSound ? '' : '<option value="music">Make them music</option>'}</select></div>
        <div class="field"><label>Favorite</label><select data-f="favorite"><option value="">${allFav ? 'Yes' : noFav ? 'No' : 'Keep as is'}</option>${allFav ? '' : '<option value="1">Make them all favorites</option>'}${noFav ? '' : '<option value="0">Remove from favorites</option>'}</select></div>
        ${(S.tags || []).length ? `<div class="field full"><label>Tags <span class="hint">· click to add to all, again to remove from all, again to leave</span></label><div class="tag-toggles" id="be-tags"></div></div>` : ''}
        <div class="field"><label>In titles, find</label><input data-f="find" placeholder="e.g. (Official Video)" /></div>
        <div class="field"><label>Replace with</label><input data-f="repl" placeholder="leave empty to remove it" /></div>
        <div class="field full"><span class="hint" id="be-find-hint"></span></div>
        <label class="check field full" style="flex-direction:row"><input type="checkbox" data-f="number" /> Number them 1–${ts.length} in the order shown</label>
      </div></div></div></div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="save">Save ${plural(ts.length, 'song')}</button></div>`,
  { onClose: () => cleanupCovers(cs, saved && coverTouched ? cs.cover : null) });
  bindCoverEditor(m, 'batch-' + uid(), () => ts[0].id, cs, () => { coverTouched = true; });
  coverTouched = false; // the first draw isn't a change
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const dirty = new Set();
  m.querySelectorAll('input[data-f], select[data-f]').forEach((el) => el.addEventListener('input', () => dirty.add(el.dataset.f)));
  const drawTags = () => {
    const box = m.querySelector('#be-tags'); if (!box) return;
    box.innerHTML = (S.tags || []).map((g) => {
      const n = ts.filter((t) => (t.tags || []).includes(g.id)).length, st = tagState.get(g.id);
      return `<button type="button" class="tag-pick ${st === 'add' || (!st && n === ts.length) ? 'on' : ''} ${st ? 'touched' : ''}" data-betag="${g.id}" style="--c:${g.color}"><span class="tp-dot"></span>${esc(g.name)}<span class="tp-n">${st === 'add' ? 'add to all' : st === 'remove' ? 'remove from all' : n ? `${n} of ${ts.length}` : ''}</span></button>`;
    }).join('');
  };
  drawTags();
  const tb = m.querySelector('#be-tags');
  if (tb) tb.addEventListener('click', (e) => { const b = e.target.closest('[data-betag]'); if (!b) return; const id = b.dataset.betag, st = tagState.get(id); if (!st) tagState.set(id, 'add'); else if (st === 'add') tagState.set(id, 'remove'); else tagState.delete(id); drawTags(); });
  const findHint = () => { const f = m.querySelector('[data-f="find"]').value; const n = f ? ts.filter((t) => (t.title || '').toLowerCase().includes(f.toLowerCase())).length : 0; m.querySelector('#be-find-hint').textContent = f ? (n ? `Changes ${plural(n, 'title')}` : 'No titles contain that') : ''; };
  m.querySelector('[data-f="find"]').addEventListener('input', findHint);
  m.querySelector('[data-x="save"]').onclick = () => {
    const val = (k) => m.querySelector(`[data-f="${k}"]`).value.trim();
    for (const k of ['artist', 'albumArtist', 'year', 'genre']) {
      if (!dirty.has(k)) continue;
      const v = val(k);
      if (!v && same(k) === null) continue; // "several" left empty: keep each one
      for (const t of ts) t[k] = v;
    }
    const kind = val('kind');
    if (kind) for (const t of ts) { if (kind === 'sound') t.kind = 'sound'; else delete t.kind; }
    const fav = val('favorite');
    if (fav) for (const t of ts) t.favorite = fav === '1';
    for (const [id, st] of tagState) for (const t of ts) { const set = new Set(t.tags || []); if (st === 'add') set.add(id); else set.delete(id); t.tags = [...set]; }
    const find = m.querySelector('[data-f="find"]').value;
    if (find) {
      const repl = m.querySelector('[data-f="repl"]').value;
      const re = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      for (const t of ts) if (re.test(t.title || '')) { re.lastIndex = 0; t.title = (t.title || '').replace(re, repl).replace(/\s{2,}/g, ' ').trim() || t.title; }
    }
    if (m.querySelector('[data-f="number"]').checked) ts.forEach((t, i) => { t.trackNo = i + 1; });
    let oldCovers = [];
    if (coverTouched) { oldCovers = ts.map((t) => t.cover).filter(Boolean); for (const t of ts) t.cover = cs.cover || null; }
    saved = true;
    closeModal();
    const gone = [...new Set(oldCovers)].filter((p) => p !== cs.cover && !coverInUse(p));
    if (gone.length) api.deleteFiles(gone);
    _tagsById = null;
    save(); renderAll(); updateMediaSession();
    if (coverTouched && S.settings.coverAccent) updateCoverAccent();
    toast(`Updated ${plural(ts.length, 'song')}`);
  };
}

// ---------------------------------------------------------------- multi-select
function selectableRows() { return $$('#list-host .trow[data-id]').filter((r) => r.dataset.ctx !== 'queue'); }
function paintSelection() {
  const rows = selectableRows();
  rows.forEach((r) => r.classList.toggle('selected', selected.has(r.dataset.id)));
  renderBulkBar();
}
function selectedIds() {
  const order = selectableRows().map((r) => r.dataset.id);
  const seen = new Set();
  return order.filter((id) => selected.has(id) && !seen.has(id) && seen.add(id));
}
function clearSelection() { selected.clear(); lastSel = null; paintSelection(); }
function handleRowSelect(e, row) {
  const id = row.dataset.id;
  if (e.ctrlKey || e.metaKey) { if (selected.has(id)) selected.delete(id); else selected.add(id); }
  else if (e.shiftKey && lastSel) {
    const ids = selectableRows().map((r) => r.dataset.id);
    const a = ids.indexOf(lastSel), b = ids.indexOf(id);
    if (a >= 0 && b >= 0) { const [x, y] = a < b ? [a, b] : [b, a]; ids.slice(x, y + 1).forEach((v) => selected.add(v)); }
  } else { selected = new Set([id]); }
  lastSel = id;
  paintSelection();
}
function bulkItems(ids) {
  const allFav = ids.every((id) => (byId.get(id) || {}).favorite);
  const allSound = ids.every((id) => isSound(byId.get(id)));
  return [
    { label: `Play ${plural(ids.length, 'song')}`, icon: ic.play, act: () => playList(ids) },
    { label: 'Play next', icon: ic.playNext, act: () => addToQueue(ids, { playNext: true }) },
    { label: 'Add to queue', icon: ic.queueAdd, act: () => addToQueue(ids) },
    { label: 'Add to playlist…', icon: ic.playlist, act: () => openPlaylistPicker(ids) },
    { label: 'Add to album…', icon: ic.album, act: () => openAlbumPicker(ids) },
    { label: 'Tags…', icon: ic.tag, act: () => openTagPicker(ids) },
    { label: `Edit ${plural(ids.length, 'song')}…`, icon: ic.edit, act: () => openBatchEdit(ids) },
    { label: 'Send to…', icon: ic.send, act: () => openSend({ trackIds: ids }) },
    { label: allFav ? 'Remove from favorites' : 'Add to favorites', icon: allFav ? ic.heartFill : ic.heart, act: () => { ids.forEach((id) => { const t = byId.get(id); if (t) t.favorite = !allFav; }); save(); renderAll(); } },
    { label: allSound ? 'Move to Music' : 'Move to Sounds', icon: allSound ? ic.library : ic.rain, act: () => setKind(ids, allSound ? 'music' : 'sound') },
    '-',
    { label: `Delete ${plural(ids.length, 'song')}…`, icon: ic.trash, danger: true, act: () => deleteTracks(ids) },
  ];
}
function renderBulkBar() {
  let bar = document.getElementById('bulkbar');
  if (selected.size < 2) { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'bulkbar'; document.body.appendChild(bar); }
  const ids = selectedIds();
  bar.innerHTML = `<span class="bb-count"><b class="dot">${ids.length}</b> selected</span>
    <button class="btn primary" data-bb="play">${ic.play} Play</button>
    <button class="btn" data-bb="queue">${ic.queueAdd} Queue</button>
    <button class="btn" data-bb="album">${ic.album} Album</button>
    <button class="btn" data-bb="playlist">${ic.playlist} Playlist</button>
    <button class="btn" data-bb="tag">${ic.tag} Tag</button>
    <button class="btn" data-bb="edit">${ic.edit} Edit</button>
    <button class="btn" data-bb="more">${ic.more}</button>
    <button class="btn ghost danger" data-bb="delete">${ic.trash}</button>
    <button class="icon-btn" data-bb="clear" title="Clear selection (Esc)">${ic.x}</button>`;
  bar.onclick = (e) => {
    const b = e.target.closest('[data-bb]');
    if (!b) return;
    const ids2 = selectedIds();
    const act = b.dataset.bb;
    if (act === 'clear') return clearSelection();
    if (act === 'more') { const r = b.getBoundingClientRect(); return showMenu(r.left, r.top - 370, bulkItems(ids2)); }
    clearSelection();
    if (act === 'play') playList(ids2);
    if (act === 'queue') addToQueue(ids2);
    if (act === 'album') openAlbumPicker(ids2);
    if (act === 'playlist') openPlaylistPicker(ids2);
    if (act === 'tag') openTagPicker(ids2);
    if (act === 'edit') openBatchEdit(ids2);
    if (act === 'delete') deleteTracks(ids2);
  };
}

const THEMES = [['dark', 'Dark', '#000', '#1b1b1b', '#f2f2f2'], ['oled', 'OLED black', '#000', '#0d0d0d', '#f5f5f5'], ['warm', 'Warm grey', '#161412', '#221f1c', '#f3ede4'], ['light', 'Light', '#e9e9e9', '#fff', '#0e0e0e'], ['cream', 'Cream', '#ece5d8', '#fbf7ef', '#1e1a14'], ['sakura', 'Sakura mist', '#eeeef0', '#fbfafb', '#2f2e33'], ['sakuradusk', 'Sakura dusk', '#1d1c20', '#29282d', '#eeeef0']];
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
async function fillStorageInfo() {
  const el = $('#storage-size');
  if (!el) return;
  try {
    const i = await api.storageInfo();
    el.textContent = `${fmtBytes(i.size)} in ${i.files} files${i.free != null ? ` · ${fmtBytes(i.free)} free on this drive` : ''}${i.isDefault ? ' · default folder' : ''}`;
  } catch { /* ignore */ }
}
function settingsView() {
  setTimeout(fillStorageInfo, 0);
  const s = S.settings;
  const tog = (key) => `<button class="toggle ${s[key] ? 'on' : ''}" data-toggle="${key}"></button>`;
  const [hue, , light] = hexToHsl(s.accent);
  const isPreset = ACCENTS.some(([c]) => c === s.accent.toLowerCase());
  return `<div class="view-head"><div><div class="view-kicker"><span class="reddot"></span>Make it yours</div><h1 class="view-title">Settings</h1></div></div>
    <div class="settings">
      <div class="set-group"><h4>Appearance</h4>
        <div class="set-row"><div class="sl"><b>Theme</b><span>The colours of the whole app</span></div>
          <div class="theme-cards">${THEMES.map(([k, l, bg, tile, tx]) => `<button class="theme-card ${s.theme === k ? 'on' : ''}" data-theme-set="${k}"><div class="tc-prev" style="background:${bg}"><i style="background:${tile}"></i><i style="background:${tx};opacity:.85"></i><i style="background:var(--accent)"></i></div><span>${l}</span></button>`).join('')}</div></div>
        <div class="set-row"><div class="sl"><b>Accent colour</b><span>Buttons, highlights, the progress bar and the visualizer</span></div>
          <div class="accent-grid">${ACCENTS.map(([c, l]) => `<button class="accent-dot ${!s.coverAccent && s.accent.toLowerCase() === c ? 'on' : ''}" data-accent="${c}" title="${l}" aria-label="${l}" style="--c:${c}"></button>`).join('')}</div></div>
        <div class="set-row"><div class="sl"><b>Any colour</b><span>Slide to pick your own shade${!isPreset ? ' · using it now' : ''}</span></div>
          <div class="any-colour"><input type="range" id="hue-range" min="0" max="360" step="1" value="${hue}" aria-label="Hue" /><div class="ac-prev" style="background:${esc(s.accent)}"></div>
            <input type="range" id="light-range" min="25" max="85" step="1" value="${Math.min(85, Math.max(25, light))}" aria-label="Brightness" style="background:linear-gradient(90deg, ${hslToHex(hue, 80, 25)}, ${hslToHex(hue, 80, 55)}, ${hslToHex(hue, 80, 85)})" /></div></div>
        <div class="set-row"><div class="sl"><b>Colour from the cover</b><span>The accent follows the cover of the song that's playing. Grey or missing covers use your accent above.</span></div>${tog('coverAccent')}</div>
        <div class="set-row"><div class="sl"><b>Dot font</b><span>How bold the dot-matrix letters are</span></div>
          <div class="dot-styles">${DOT_STYLES.map(([k, l, w, r]) => `<button class="dot-style ${(s.dotStyle || 'bold') === k ? 'on' : ''}" data-dotstyle="${k}"><b style="font-weight:${w};font-variation-settings:'ROND' ${r}">Aa</b><span>${l}</span></button>`).join('')}</div></div>
        <div class="set-row"><div class="sl"><b>Visualizers</b><span>Dots that move with the music. Turn on as many as you like.</span></div>
          <div class="viz-spots">${VIZ_SPOTS.map(([k, l, d]) => `<label class="viz-spot" title="${esc(d)}"><input type="checkbox" data-vizspot="${k}" ${vizOn(k) ? 'checked' : ''} /><span><b>${l}</b><small>${d}</small></span></label>`).join('')}</div></div>
        <div class="set-row"><div class="sl"><b>Glyph mode</b><span>The whole screen becomes dots dancing to the music. Open it with <b>G</b> or the wave button on the Now playing panel; Esc leaves.</span></div>
          <div style="display:flex;gap:8px;align-items:center"><div class="seg">${GLYPH_STYLES.map(([k, l]) => `<button data-glyph-style="${k}" class="${(s.glyphStyle || 'bars') === k ? 'on' : ''}" style="width:auto;padding:0 14px">${l}</button>`).join('')}</div><button class="btn primary" data-act="glyph-open">${ic.wave} Open</button></div></div>
        <div class="set-row"><div class="sl"><b>Equalizer</b><span>${eqSettings().on ? `On · ${(EQ_PRESETS[eqSettings().preset] || ['Custom'])[0]}${eqSettings().bass ? ` · bass +${eqSettings().bass}` : ''}` : 'Off'}</span></div><button class="btn" data-act="open-eq">${ic.eq} Open</button></div>
        <div class="set-row"><div class="sl"><b>Now playing panel</b><span>Show the big cover and description on the right</span></div>${tog('showNP')}</div>
      </div>
      <div class="set-group"><h4>Library</h4>
        <div class="set-row"><div class="sl"><b>Automatic backups</b><span>Once a day M3R4K1 keeps a copy of your library file: playlists, albums, tags, sections, lyrics, stats and settings. The last 7 days are kept. Your music files and covers stay where they are and aren't copied.</span></div><button class="btn" data-act="backups">${ic.history || ic.refresh} Backups…</button></div>
        <div class="set-row"><div class="sl"><b>Copy files into M3R4K1</b><span>Imported songs are copied into M3R4K1's own folder, so they keep working even if you move or delete the originals. Turn off to play them from where they are.</span></div>${tog('copyFiles')}</div>
        <div class="set-row"><div class="sl"><b>Double-click a track</b><span>What happens when you double-click a song in your library</span></div>
          <select class="select" id="dblclick"><option value="playNow" ${s.dblClick === 'playNow' ? 'selected' : ''}>Play it now</option><option value="enqueue" ${s.dblClick === 'enqueue' ? 'selected' : ''}>Add it to the queue</option><option value="playAll" ${s.dblClick === 'playAll' ? 'selected' : ''}>Play the whole list from it</option></select></div>
        <div class="set-row"><div class="sl"><b>Import library file</b><span>Add the songs and playlists from a .m3r4k1 file exported on another computer. Songs you already have are skipped. You can also drag the file onto the window.</span></div><button class="btn" data-act="import-library">${ic.download} Import</button></div>
        <div class="set-row"><div class="sl"><b>Where your music is stored</b><span style="word-break:break-all" id="storage-path">${esc(appInfo.dataDir)}</span><span id="storage-size"></span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end"><button class="btn primary" data-act="storage-change">${ic.folder} Change…</button><button class="btn" data-act="open-data">Open</button></div></div>
        <div class="set-row"><div class="sl"><b>Find duplicates</b><span>Songs that are in your library more than once, as the same file or the same title and artist. Keep one; its plays, favourites, tags and playlist spots are merged.</span></div><button class="btn" data-act="dupes">${ic.copy} Find</button></div>
      </div>
      <div class="set-group"><h4>Phone</h4>
        <div class="set-row"><div class="sl"><b>Your devices and friends</b><span>Send music straight to your phone, your other computer or a friend who uses M3R4K1. Your code: <b class="mono">${p2pReady ? esc(P2P.codeText()) : '…'}</b></span></div><button class="btn primary" data-act="send-phone">${ic.send} Send…</button></div>
        <div class="set-row"><div class="sl"><b>Phone app address</b><span>Where your phone app lives (your Netlify or GitHub Pages link). When set, your code's QR opens the phone app straight on Add.</span>
          <div class="field" style="margin-top:10px"><input id="phone-url" placeholder="https://your-name.github.io/m3r4k1/" value="${esc(s.phoneUrl || '')}" /></div></div></div>
      </div>
      <div class="set-group"><h4>Playback</h4>
        <div class="set-row"><div class="sl"><b>Loop sounds</b><span>Sounds (rain, ambience…) repeat until you stop them</span></div>${tog('loopSounds')}</div>
        <div class="set-row"><div class="sl"><b>Resume where you left off</b><span>Reopen M3R4K1 at the same song and position</span></div>${tog('resume')}</div>
      </div>
      <div class="set-group"><h4>Privacy</h4>
        <div class="set-row"><div class="sl"><b>Discreet mode</b><span>Shows a song's code name instead of its real title, and keeps the title, artist and cover out of the window title, your taskbar and your system's media controls. Give a song a code name in Edit details.</span></div>
          <select class="select" id="discreet"><option value="off" ${(s.discreet || 'off') === 'off' ? 'selected' : ''}>Off</option><option value="sounds" ${s.discreet === 'sounds' ? 'selected' : ''}>Sounds only</option><option value="all" ${s.discreet === 'all' ? 'selected' : ''}>Everything</option></select></div>
        <div class="set-row"><div class="sl"><b>Sounds in the sidebar</b><span>Turn off to hide Sounds (ambience, subliminals, loops) from the sidebar. Home never shows them either way. To get back to them, turn this on again.</span></div>${tog('showSounds')}</div>
        <div class="set-row"><div class="sl"><b>Updates</b><span>You have M3R4K1 ${esc(appInfo.version)}. Check asks GitHub (where M3R4K1 is published) for the newest version number. Nothing about you or your library is sent, and nothing happens unless you press it or turn on the switch below.</span></div><button class="btn" data-act="update-check">${ic.refresh} Check now</button></div>
        <div class="set-row"><div class="sl"><b>Check for updates when M3R4K1 starts</b><span>Off by default. When it finds a new version it just tells you; it never installs anything on its own.</span></div>${tog('updateOnStart')}</div>
<div class="set-row"><div class="sl"><b>Sync with my devices</b><span>Your own devices (added in Friends &amp; devices) swap plays, favourites, playlists and music stats whenever both are on. Phones also sync when they get music over Wi‑Fi. Nothing goes to a server, and friends never get any of it.</span></div>${tog('syncOn')}</div>
        <div class="set-row"><div class="sl"><b>Also sync Sounds stats and the journal</b><span>Sounds and subliminal listening, nights, daily goals, code names and your journal. Off unless you turn it on.</span></div>${tog('syncPrivate')}</div>
        <div class="set-row"><div class="sl"><b>Last synced</b><span>${syncedDevices().length ? syncedDevices().map((d) => `${esc(d.name)} · ${ago(d.at)}`).join(' &nbsp;·&nbsp; ') : 'Not yet. Open M3R4K1 on your other device with Friends &amp; devices on.'}</span></div><button class="btn" data-act="sync-now">${ic.refresh} Sync now</button></div>
        <div class="set-row"><div class="sl"><b>Your journal and listening data</b><span>Stats, nights, streaks and your journal stay in M3R4K1's folder on this computer. They're never sent to a server or to friends, only to your own devices if sync is on.</span></div></div>
      </div>
      <div class="set-group"><h4>Keyboard shortcuts</h4>
        <div class="kbd-list">
          <span><kbd>Space</kbd></span><span>Play / pause</span>
          <span><kbd>Ctrl</kbd> + <kbd>→</kbd> / <kbd>←</kbd></span><span>Next / previous track</span>
          <span><kbd>→</kbd> / <kbd>←</kbd></span><span>Skip forward / back 5 seconds</span>
          <span><kbd>Ctrl</kbd> + <kbd>↑</kbd> / <kbd>↓</kbd></span><span>Volume up / down</span>
          <span><kbd>M</kbd></span><span>Mute</span>
          <span><kbd>Ctrl</kbd> + <kbd>O</kbd></span><span>Add music</span>
          <span><kbd>Ctrl</kbd> + <kbd>F</kbd></span><span>Search library</span>
          <span><kbd>Q</kbd></span><span>Open the queue</span>
        </div>
      </div>
      <div class="set-group"><h4>Danger zone</h4>
        <div class="set-row"><div class="sl"><b>Reset M3R4K1</b><span>Remove every track, playlist and setting. Your original files are not touched.</span></div><button class="btn danger" data-act="reset">${ic.trash} Reset</button></div>
      </div>
      <div class="hint" style="padding:4px 4px 0">M3R4K1 ${esc(appInfo.version)}</div>
    </div>`;
}

// list content (re-rendered on search / track change without rebuilding the header)
function refreshList() {
  pendingToken++; pendingRows = null;
  const host = $('#list-host');
  if (!host) return;
  if (view.type === 'library') host.innerHTML = S.settings.libTab === 'songs' ? libraryList() : S.settings.libTab === 'genres' ? genresGrid() : S.settings.libTab === 'tags' ? tagsGrid() : S.settings.libTab === 'artists' ? artistsGrid() : overviewList();
  else if (view.type === 'artist') host.innerHTML = artistList();
  else if (view.type === 'favorites') host.innerHTML = libraryList();
  else if (view.type === 'sounds') host.innerHTML = (arranging ? '' : todayRowHTML() + mixesHTML('sounds')) + soundsList();
  else if (view.type === 'genre') host.innerHTML = genreList();
  else if (view.type === 'tag') host.innerHTML = tagList();
  else if (view.type === 'home') host.innerHTML = homeBody();
  else if (view.type === 'queue') host.innerHTML = queueList();
  else if (view.type === 'playlist') host.innerHTML = playlistList();
  else if (view.type === 'albums') host.innerHTML = albumsGrid();
  else if (view.type === 'album') host.innerHTML = albumList();
  else if (view.type === 'lyrics') { host.innerHTML = lyricsBody(); lyricsShown = -2; lyricsTick(true); }
  else if (view.type === 'stats') host.innerHTML = statsBody();
  else if (view.type === 'soundstats') host.innerHTML = soundStatsBody();
  else if (view.type === 'mix') host.innerHTML = mixList();
  paintSelection();
  flushPendingRows();
}

const EQ = '<span class="eq"><i></i><i></i><i></i></span>';
const playMark = () => (vizOn('row') ? '<canvas class="viz-row"></canvas>' : EQ);
function rowHTML(t, i, { ctx, playing, dim = false, draggableReorder = false, numLabel } = {}) {
  const miss = missing.has(t.id) ? '<span class="tag warn">MISSING</span>' : '';
  const actions = ctx === 'queue'
    ? `<button class="icon-btn" data-act="q-dup" title="Duplicate (queue it again right after)">${iu.copy}</button>
       <button class="icon-btn" data-act="q-remove" title="Remove from queue">${iu.x}</button>
       <button class="icon-btn" data-act="more" title="More">${iu.more}</button>`
    : `<button class="icon-btn ${t.favorite ? 'keep fav-on' : ''}" data-act="fav" title="Favorite">${t.favorite ? iu.heartFill : iu.heart}</button>
       <button class="icon-btn" data-act="enqueue" title="Add to queue (click again to add it twice)">${iu.queueAdd}</button>
       <button class="icon-btn" data-act="more" title="More">${iu.more}</button>`;
  const num = draggableReorder
    ? `<span class="n drag-handle">${playing ? playMark() : iu.grip}</span>`
    : `<span class="n">${playing ? playMark() : numLabel ?? i + 1}</span>`;
  return `<div class="trow ${playing ? 'playing' : ''} ${dim ? 'dim' : ''}" data-id="${t.id}" data-idx="${i}" data-ctx="${ctx}" draggable="true">
    <div class="t-num">${num}<button class="pbtn" data-act="row-play" title="Play">${iu.play}</button></div>
    <div class="t-main">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}<span class="tag">${esc(t.format || '')}</span>${miss}${tagChipsHTML(t, 2)}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')}</div></div></div>
    <div class="t-album">${esc(t.album || '')}</div>
    ${ctx === 'queue' ? '' : `<div class="t-plays r" title="Plays">${t.playCount || 0}</div>`}
    <div class="t-dur r">${fmt(t.duration)}</div>
    <div class="t-actions">${actions}</div></div>`;
}
function headHTML(ctx) {
  return `<div class="thead"><div style="text-align:center">#</div><div>Title</div><div>Album</div>${ctx === 'queue' ? '' : '<div class="r">Plays</div>'}<div class="r">${ic.clock.replace('<svg', '<svg style="width:15px;height:15px;display:inline"')}</div><div></div></div>`;
}

function libraryList() {
  const list = visibleTracks();
  const cur = currentTrack();
  if (!list.length) {
    if (view.type === 'favorites' && !searchQ) return `<div class="empty"><div class="e-icon dotted">${ic.heart}</div><h3>No favorites yet</h3><p>Tap the heart on any song to collect it here.</p></div>`;
    return `<div class="empty"><div class="e-icon dotted">${ic.search}</div><h3>Nothing matches "${esc(searchQ)}"</h3><p>Try a different word.</p></div>`;
  }
  if (S.settings.libView === 'grid') {
    return `<div class="tgrid">${list.map((t, i) => `<div class="gcard ${cur && cur.id === t.id ? 'playing' : ''}" data-id="${t.id}" data-idx="${i}" data-ctx="library" draggable="true">
      ${trackCover(t)}
      <button class="round-play g-play" data-act="row-play" title="Play">${ic.play}</button>
      <button class="icon-btn small g-more" data-act="more">${ic.more}</button>
      <div class="g-title">${esc(shownTitle(t))}</div><div class="g-artist">${esc(t.artist || 'Unknown artist')}</div></div>`).join('')}</div>`;
  }
  const gb = S.settings.groupBy;
  if (view.type === 'library' && gb && gb !== 'none' && GROUP_BY[gb]) {
    let i = 0;
    return `<div class="tlist">${headHTML('library')}${groupTracks(list, gb).map(([name, ts]) => `<div class="group-head"><span>${esc(name)}</span><span class="label">${plural(ts.length, 'song')}</span><button class="icon-btn" data-act="group-play" data-gids="${ts.map((t) => t.id).join(',')}" title="Play this group">${ic.play}</button></div>${ts.map((t) => rowHTML(t, i++, { ctx: 'library', playing: cur && cur.id === t.id })).join('')}`).join('')}</div>`;
  }
  // long lists: the first screenful now, the rest right after (keeps the app responsive with thousands of songs)
  const FIRST = 120;
  if (list.length > FIRST * 2) {
    pendingRows = { list, from: FIRST, cur, token: ++pendingToken };
    return `<div class="tlist" id="tlist-main">${headHTML('library')}${list.slice(0, FIRST).map((t, i) => rowHTML(t, i, { ctx: 'library', playing: cur && cur.id === t.id })).join('')}</div>`;
  }
  return `<div class="tlist">${headHTML('library')}${list.map((t, i) => rowHTML(t, i, { ctx: 'library', playing: cur && cur.id === t.id })).join('')}</div>`;
}
let pendingRows = null, pendingToken = 0;
function flushPendingRows() {
  const job = pendingRows;
  if (!job) return;
  pendingRows = null;
  const step = () => {
    const host = document.getElementById('tlist-main');
    if (!host || job.token !== pendingToken) return;
    const to = Math.min(job.list.length, job.from + 400);
    host.insertAdjacentHTML('beforeend', job.list.slice(job.from, to).map((t, k) => rowHTML(t, job.from + k, { ctx: 'library', playing: job.cur && job.cur.id === t.id })).join(''));
    job.from = to;
    if (job.from < job.list.length) setTimeout(step, 0); else paintSelection();
  };
  setTimeout(step, 0);
}

function queueList() {
  if (!S.queue.length) {
    return `<div class="empty"><div class="e-icon dotted">${ic.queue}</div><h3>The queue is empty</h3><p>Use ${ic.queueAdd.replace('<svg', '<svg style="display:inline;width:16px;height:16px;vertical-align:-3px"')} on any track, or right-click → Add to queue. You can add the same song as many times as you like.</p><div class="btns"><button class="btn" data-nav-go="library">${ic.library} Go to library</button></div></div>`;
  }
  const rows = (from, to) => S.queue.slice(from, to).map((q, k) => {
    const i = from + k;
    const t = byId.get(q.id);
    if (!t) return '';
    return rowHTML(t, i, { ctx: 'queue', playing: i === S.queueIndex, dim: i < S.queueIndex, draggableReorder: true });
  }).join('');
  const qi = S.queueIndex;
  let html = '';
  if (qi >= 0) {
    html += `<div class="section-label">Now playing</div><div class="tlist compact">${rows(qi, qi + 1)}</div>`;
    html += `<div class="section-label">Up next</div><div class="tlist compact">${qi + 1 < S.queue.length ? rows(qi + 1, S.queue.length) : '<div class="hint" style="padding:6px 12px 14px">Nothing else queued.</div>'}</div>`;
    if (qi > 0) html += `<div class="section-label">Played</div><div class="tlist compact">${rows(0, qi)}</div>`;
  } else {
    html += `<div class="tlist compact">${rows(0, S.queue.length)}</div>`;
  }
  return html;
}

function playlistList() {
  const pl = S.playlists.find((p) => p.id === view.id);
  if (!pl) return '';
  const cur = currentTrack();
  if (pl.smart) {
    const ts = smartTracks(pl);
    if (!ts.length) return `<div class="empty"><div class="e-icon dotted">${ic.spark}</div><h3>No songs match yet</h3><p>Smart playlists fill themselves from their rules. Loosen a rule, or tag some songs.</p><div class="btns"><button class="btn" data-act="pl-smart-edit">${ic.spark} Edit rules</button></div></div>`;
    return `<div class="tlist">${headHTML('playlist')}${ts.map((t, i) => rowHTML(t, i, { ctx: 'smart', playing: cur && cur.id === t.id })).join('')}</div>`;
  }
  if (pl.items.length && pl.items.some(isSec)) {
    let html = '', collapsed = false, n = 0;
    pl.items.forEach((x, i) => {
      if (isSec(x)) { collapsed = !!(plSecs(pl)[secKey(x)] || {}).collapsed; html += secRowHTML(pl, x, i); return; }
      const t = byId.get(x);
      if (!t) return;
      n++;
      if (!collapsed) html += rowHTML(t, i, { ctx: 'playlist', playing: cur && cur.id === t.id, numLabel: n });
    });
    return `<div class="tlist">${headHTML('playlist')}${html}</div>`;
  }
  if (!pl.items.length) {

    return `<div class="empty"><div class="e-icon dotted">${ic.playlist}</div><h3>This playlist is empty</h3><p>Drag songs from your library onto the playlist in the sidebar, or right-click a song → Add to playlist.</p><div class="btns"><button class="btn" data-nav-go="library">${ic.library} Go to library</button></div></div>`;
  }
  return `<div class="tlist">${headHTML('playlist')}${pl.items.map((id, i) => {
    const t = byId.get(id);
    return t ? rowHTML(t, i, { ctx: 'playlist', playing: cur && cur.id === t.id }) : '';
  }).join('')}</div>`;
}

// ---------------------------------------------------------------- render: player + now playing
function renderPlayButton() {
  $('#p-play').innerHTML = audio.paused ? ic.play : ic.pause;
  sendMini(true);
}
// ---- mini player (a small always-on-top window; it only mirrors this player)
let miniOpen = false, miniSent = 0;
function sendMini(force) {
  if (!miniOpen || (!force && Date.now() - miniSent < 450)) return;
  miniSent = Date.now();
  const t = currentTrack(), hide = t && discreetOn(t);
  const cs = getComputedStyle(document.documentElement), v = (k) => cs.getPropertyValue(k).trim();
  const src = t && !hide ? trackCoverSrc(t) : null;
  const lp = document.getElementById('p-loop');
  api.miniState({
    title: t ? shownTitle(t) : 'Nothing playing',
    sub: t ? (hide ? (isSound(t) ? 'Sound' : 'Playing') : t.artist || (isSound(t) ? t.genre || 'Sound' : 'Unknown artist')) : 'M3R4K1',
    cover: src ? api.fileUrl(src) : '', glyph: dotGlyph(t && isSound(t) ? RAIN : NOTE, ''),
    playing: !audio.paused, t: audio.currentTime || 0, d: audio.duration || (t && t.duration) || 0,
    loop: lp && !lp.hidden ? lp.textContent : '',
    theme: document.documentElement.dataset.theme, vars: { '--accent': v('--accent'), '--accent-ink': v('--accent-ink'), '--dot-wght': v('--dot-wght'), '--dot-rond': v('--dot-rond') },
  });
}
async function toggleMini(on) {
  miniOpen = await api.miniToggle(on);
  $('#p-mini').classList.toggle('on', miniOpen);
  if (miniOpen) setTimeout(() => sendMini(true), 300);
}
api.onMiniClosed(() => { miniOpen = false; $('#p-mini').classList.remove('on'); });
api.onMiniCmd((c, arg) => {
  if (c === 'hello') return sendMini(true);
  if (c === 'play') return togglePlay();
  if (c === 'next') return next();
  if (c === 'prev') return prev();
  if (c === 'seek') { const d = audio.duration || 0; if (d) { audio.currentTime = d * arg; sendMini(true); } }
});
function renderPlayer() {
  const t = currentTrack();
  $('#p-cover').outerHTML = t ? trackCover(t, 'sm').replace('class="cover sm"', 'id="p-cover" class="cover sm"') : `<div id="p-cover" class="cover sm" style="color:var(--text-3)">${dotGlyph(NOTE)}</div>`;
  $('#p-title').textContent = t ? shownTitle(t) : 'Nothing playing';
  $('#p-artist').textContent = t ? (t.artist || (isSound(t) ? (t.genre || 'Sound') : 'Unknown artist')) : (S.tracks.length ? 'Pick a song to play' : 'Add music to get started');
  const fav = $('#p-fav');
  fav.innerHTML = t && t.favorite ? ic.heartFill : ic.heart;
  fav.classList.toggle('fav-on', !!(t && t.favorite));
  fav.style.visibility = t ? 'visible' : 'hidden';
  renderPlayButton();
  $('#p-prev').innerHTML = ic.prev;
  $('#p-next').innerHTML = ic.next;
  const sh = $('#p-shuffle'); sh.innerHTML = ic.shuffle; sh.classList.toggle('on', S.settings.shuffle);
  sh.title = S.settings.shuffle ? 'Shuffle is on (random next track)' : 'Shuffle is off';
  const rp = $('#p-repeat');
  rp.innerHTML = S.settings.repeat === 'one' ? ic.repeat1 : ic.repeat;
  rp.classList.toggle('on', S.settings.repeat !== 'off');
  rp.title = { off: 'Repeat is off', all: 'Repeating the whole queue', one: 'Repeating this song' }[S.settings.repeat];
  const upcoming = S.queue.length - Math.max(0, S.queueIndex + 1);
  $('#p-queue').innerHTML = ic.queue + (upcoming > 0 ? `<span class="badge">${upcoming > 99 ? '99+' : upcoming}</span>` : '');
  $('#p-queue').classList.toggle('on', view.type === 'queue');
  $('#p-eq').classList.toggle('on', !!eqSettings().on);
  $('#p-np').innerHTML = ic.panel;
  $('#p-mini').innerHTML = ic.mini;
  $('#p-mini').classList.toggle('on', miniOpen);
  $('#p-np').classList.toggle('on', S.settings.showNP);
  renderVolume();
  document.title = t && !discreetOn(t) ? `${t.title}${t.artist ? ' — ' + t.artist : ''} · M3R4K1` : 'M3R4K1';
  updateProgress();
}
function renderVolume() {
  const v = S.settings.muted ? 0 : S.settings.volume;
  const vb = $('#p-volume');
  vb.value = Math.round(v * 100);
  vb.parentElement.style.setProperty('--fill', `${v * 100}%`);
  $('#p-mute').innerHTML = v === 0 ? ic.volMute : v < 0.5 ? ic.volLow : ic.vol;
  audio.volume = Math.pow(S.settings.volume, 1.6);
  audio.muted = S.settings.muted;
}

function ringSVG(n = 40) {
  let c = '';
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 - Math.PI / 2;
    c += `<circle cx="${(50 + 43 * Math.cos(a)).toFixed(2)}" cy="${(50 + 43 * Math.sin(a)).toFixed(2)}" r="2"/>`;
  }
  return `<svg class="ring" id="np-ring" viewBox="0 0 100 100">${c}</svg>`;
}
function updateRing(frac) {
  const ring = document.getElementById('np-ring');
  if (!ring) return;
  const dots = ring.querySelectorAll('circle');
  const on = Math.round(Math.max(0, Math.min(1, frac)) * dots.length);
  dots.forEach((d, k) => { d.classList.toggle('on', k < on); d.classList.toggle('head', on > 0 && k === on - 1); });
  const el = document.getElementById('np-elapsed');
  if (el && !seeking) el.textContent = fmt(audio.currentTime || 0);
}

function renderNP() {
  const np = $('#nowplaying');
  np.classList.toggle('hidden', !S.settings.showNP);
  if (!S.settings.showNP) return;
  const t = currentTrack();
  const head = `<div class="np-head" style="padding:2px 6px 12px"><span class="label">Now playing</span><span style="display:flex;gap:2px"><button class="icon-btn small" data-act="glyph-open" title="Glyph mode: full-screen dots (G)">${ic.wave}</button><button class="icon-btn small" data-act="np-close" title="Hide panel">${ic.x}</button></span></div>`;
  if (!t) {
    np.innerHTML = `<div class="w np-cover-tile">${head}<div class="cover np-cover" style="color:var(--text-3)">${dotGlyph(NOTE)}</div>
      <div class="np-title" style="color:var(--text-3)">Nothing playing</div><div class="np-artist">Double-click a song to start</div><div style="height:8px"></div></div>`;
    return;
  }
  const meta = [t.album, t.year, t.genre].filter(Boolean).map(esc).join(' · ');
  const upNext = S.queue.slice(S.queueIndex + 1, S.queueIndex + 6);
  const rp = S.settings.repeat;
  np.innerHTML = `
    <div class="w np-cover-tile">${head}
      ${trackCover(t, 'np-cover').replace('class="cover np-cover"', 'class="cover np-cover" data-act="np-edit" title="Click to edit"')}
      <div class="np-title">${esc(shownTitle(t))}</div>
      <div class="np-artist">${esc(t.artist || 'Unknown artist')}</div>
      ${meta ? `<div class="np-meta">${meta}</div>` : ''}<div style="height:8px"></div>
    </div>
    <div class="np-row">
      <div class="w-circle">${ringSVG()}<div class="inner"><span class="w-big" id="np-elapsed">${fmt(audio.currentTime || 0)}</span><span class="label">of ${fmt(t.duration)}</span></div></div>
      <div class="w-circle red"><div class="inner"><span class="w-big">${String(t.playCount || 0).padStart(2, '0')}</span><span class="label">Plays</span></div></div>
    </div>
    <div class="w-pills">
      <button class="w-pill ${S.settings.shuffle ? 'on' : ''}" data-act="np-shuffle">${ic.shuffle}<span>Shuffle</span></button>
      <button class="w-pill ${rp !== 'off' ? 'on' : ''}" data-act="np-repeat">${rp === 'one' ? ic.repeat1 : ic.repeat}<span>${{ off: 'Repeat', all: 'Rpt all', one: 'Rpt one' }[rp]}</span></button>
      <button class="w-pill ${view.type === 'lyrics' ? 'on' : ''}" data-act="np-lyrics">${ic.lyrics}<span>${t.lyrics ? 'Lyrics' : 'No lyrics'}</span></button>
    </div>
    <div class="w fact">
      <div class="fact-foot"><span class="label">About this track</span><button class="icon-btn small" data-act="np-edit" title="Edit details">${ic.edit}</button></div>
      ${t.description ? `<p>${esc(t.description)}</p>` : '<p class="muted">No description yet. Tap the pencil to write one.</p>'}
      <div class="rule"></div>
      <div class="fact-foot"><span class="t">${esc(t.format || '')} · ${fmt(t.duration)}</span>${t.favorite ? `<span class="fav-on" style="width:18px">${ic.heartFill}</span>` : ''}</div>
    </div>
    <div class="w">
      <div class="np-head"><span class="label">Up next</span><button class="icon-btn small" data-act="go-queue" title="Open queue">${ic.queue}</button></div>
      <div class="np-list">${upNext.length ? upNext.map((q, k) => { const u = byId.get(q.id); return u ? `<div class="np-next" data-qjump="${S.queueIndex + 1 + k}">${trackCover(u, 'xs')}<div style="min-width:0"><div class="t-title">${esc(shownTitle(u))}</div><div class="t-artist">${esc(u.artist || 'Unknown artist')}</div></div></div>` : ''; }).join('') : '<p class="hint" style="margin:4px 6px">Nothing queued after this.</p>'}</div>
    </div>`;
  const d = audio.duration || t.duration || 0;
  updateRing(d ? (audio.currentTime || 0) / d : 0);
  viz.start();
}

// date widget (sidebar)
function renderDateWidget() {
  const d = new Date();
  const mon = d.toLocaleString('en', { month: 'short' }).toUpperCase();
  const wd = d.toLocaleString('en', { weekday: 'short' }).toUpperCase();
  const el = document.getElementById('date-widget');
  if (!el) return;
  const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  if (typeof vizOn === 'function' && vizOn('date') && !audio.paused && currentTrack()) {
    if (!el.querySelector('#viz-date')) el.innerHTML = `<div class="dw-top"><span>Playing</span><span id="dw-hm">${hm}</span></div><canvas id="viz-date"></canvas>`;
    else $('#dw-hm').textContent = hm;
    el.classList.add('dw-viz');
    viz.start();
    return;
  }
  el.classList.remove('dw-viz');
  el.innerHTML = `<div class="dw-top"><span>${mon}</span><span>${wd}</span></div><div class="dw-day">${String(d.getDate()).padStart(2, '0')}</div><div class="dw-time">${hm}</div>`;
}
setInterval(renderDateWidget, 15000);

// pick a lively colour from the cover (works on a small copy, cached per cover)
const coverColourCache = new Map();
async function coverColour(t) {
  const src = t && (t.cover || (t.albumId && albumsById.get(t.albumId) && albumsById.get(t.albumId).cover));
  if (!src) return null;
  if (coverColourCache.has(src)) return coverColourCache.get(src);
  let out = null;
  try {
    const url = await api.coverDataUrl(src);
    if (url) {
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
      const c = document.createElement('canvas'); c.width = c.height = 40;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0, 40, 40);
      const px = g.getImageData(0, 0, 40, 40).data;
      const bins = new Map();
      for (let i = 0; i < px.length; i += 4) {
        const [h, sat, l] = hexToHsl('#' + [px[i], px[i + 1], px[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join(''));
        if (sat < 28 || l < 18 || l > 88) continue;
        const k = Math.round(h / 12);
        const e = bins.get(k) || { n: 0, h: 0, s: 0, l: 0 };
        const w = sat / 100;
        e.n += w; e.h += h * w; e.s += sat * w; e.l += l * w;
        bins.set(k, e);
      }
      let best = null;
      for (const e of bins.values()) if (!best || e.n > best.n) best = e;
      if (best && best.n > 18) {
        const dark = !['light', 'cream', 'sakura'].includes(S.settings.theme);
        out = hslToHex(Math.round(best.h / best.n) % 360, Math.min(90, Math.max(55, best.s / best.n)), dark ? Math.min(68, Math.max(52, best.l / best.n)) : Math.min(48, Math.max(36, best.l / best.n)));
      }
    }
  } catch { out = null; }
  coverColourCache.set(src, out);
  return out;
}
async function updateCoverAccent() {
  if (!S.settings.coverAccent) { if (coverAccentHex) { coverAccentHex = null; applyTheme(); } return; }
  const c = await coverColour(currentTrack());
  if (c !== coverAccentHex) { coverAccentHex = c; applyTheme(); }
}
function onTrackChanged() {
  updateCoverAccent();
  glyphText();
  if (view.type === 'lyrics') renderMain(true);
  renderPlayer();
  renderNP();
  renderSidebar();
  refreshList();
}

function renderAll() {
  applyTheme();
  updateCoverAccent();
  renderSidebar();
  renderMain();
  renderPlayer();
  renderNP();
}

let coverAccentHex = null; // set from the playing cover when "Colour from the cover" is on
function applyTheme() {
  const s = S.settings;
  document.documentElement.dataset.theme = THEMES.some(([k]) => k === s.theme) ? s.theme : 'dark';
  const root = document.documentElement.style;
  const ds = DOT_STYLES.find(([k]) => k === (s.dotStyle || 'bold')) || DOT_STYLES[2];
  root.setProperty('--dot-wght', ds[2]);
  root.setProperty('--dot-rond', ds[3]);
  const accent = (s.coverAccent && coverAccentHex) || s.accent;
  root.setProperty('--accent', accent);
  const hex = accent.replace('#', '');
  const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  root.setProperty('--accent-ink', lum > 0.55 ? '#16110f' : '#ffffff');
  if (typeof miniOpen !== 'undefined') sendMini(true);
}

// ---------------------------------------------------------------- toasts
function toast(msg, ms = 2400) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  const root = $('#toast-root');
  root.appendChild(el);
  const all = root.querySelectorAll('.toast:not(.progress-toast)');
  if (all.length > 3) all[0].remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, ms);
}
let activeProgress = null;
function progressToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast progress-toast';
  el.textContent = msg;
  $('#toast-root').appendChild(el);
  activeProgress = { set: (m) => { el.textContent = m; }, close: () => { el.remove(); activeProgress = null; } };
  return activeProgress;
}

// ---------------------------------------------------------------- modals
let modalClose = null;
function openModal(html, { narrow = false, onClose } = {}) {
  closeModal();
  const back = document.createElement('div');
  back.className = 'modal-back';
  back.innerHTML = `<div class="modal ${narrow ? 'narrow' : ''}">${html}</div>`;
  $('#modal-root').appendChild(back);
  back.addEventListener('mousedown', (e) => { if (e.target === back) closeModal(); });
  modalClose = () => { back.remove(); modalClose = null; if (onClose) onClose(); };
  const first = back.querySelector('input,textarea');
  if (first) setTimeout(() => first.focus(), 30);
  return back.querySelector('.modal');
}
function closeModal() { if (modalClose) modalClose(); }

function confirmDialog(title, msg, okLabel = 'OK', danger = false) {
  return new Promise((resolve) => {
    let result = false;
    const m = openModal(`<div class="modal-head"><h3>${esc(title)}</h3></div>
      <div class="modal-body"><p style="margin:0;color:var(--text-2);line-height:1.5">${esc(msg)}</p></div>
      <div class="modal-foot"><button class="btn ghost" data-x="cancel">Cancel</button><button class="btn ${danger ? 'danger' : 'primary'}" data-x="ok">${esc(okLabel)}</button></div>`,
    { narrow: true, onClose: () => resolve(result) });
    m.querySelector('[data-x="cancel"]').onclick = () => closeModal();
    m.querySelector('[data-x="ok"]').onclick = () => { result = true; closeModal(); };
    setTimeout(() => m.querySelector('[data-x="ok"]').focus(), 30);
  });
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
// after a cover is picked: choose the square, then save that (the picked original is removed)
let cropOpen = false;
async function cropCover(ownerId, p) {
  if (!p) return null;
  const data = await api.coverDataUrl(p);
  if (!data) return p;
  let img;
  try { img = await loadImage(data); } catch { return p; }
  const gif = /\.gif$/i.test(p);
  return new Promise((resolve) => {
    cropOpen = true;
    const ov = document.createElement('div');
    ov.className = 'crop-overlay';
    ov.innerHTML = `<div class="crop-card"><div class="modal-head"><h3>Crop the cover</h3></div>
      <div class="crop-host"></div>
      <p class="hint" style="margin:12px 2px 0">Drag to move · scroll or the slider to zoom · double-click to reset · Fit shows the whole picture</p>
      <div class="modal-foot" style="padding:16px 0 0"><button class="btn ghost" data-x="no">Cancel</button>${gif ? '<button class="btn" data-x="keep" title="Crop makes it a still picture">Keep the GIF as it is</button>' : ''}<button class="btn primary" data-x="ok">${ic.check} Use this</button></div></div>`;
    document.body.appendChild(ov);
    const cr = cropperUI(ov.querySelector('.crop-host'), img);
    const finish = async (how) => {
      if (!ov.isConnected) return;
      let result = null;
      if (how === 'keep') result = p;
      else if (how === 'ok') {
        try {
          const b = await cr.export(1000);
          const buf = new Uint8Array(await b.arrayBuffer());
          let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
          result = await api.coverWriteData(ownerId, btoa(bin));
        } catch { result = null; toast("Couldn't crop that picture", 3000); }
      }
      if (result !== p) api.deleteFiles([p]);
      ov.remove(); cropOpen = false; document.removeEventListener('keydown', key, true);
      resolve(result);
    };
    const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); finish('no'); } else if (e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); finish('ok'); } };
    document.addEventListener('keydown', key, true);
    ov.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (b) finish(b.dataset.x); else if (e.target === ov) finish('no'); });
  });
}

// cover editor shared by track + playlist modals
function bindCoverEditor(m, ownerId, getSeed, state, onChange) {
  const box = m.querySelector('.cover-edit');
  const redraw = () => {
    box.querySelector('.cover-slot').innerHTML = coverHTML(state.cover, getSeed(), '', '<div class="ov">Click to choose an image<br>or drop one here</div>');
    box.querySelector('[data-c="remove"]').disabled = !state.cover;
    onChange && onChange();
  };
  const setCover = async (p) => { if (!p) return; p = await cropCover(ownerId, p); if (!p) return; state.created.push(p); state.cover = p; redraw(); };
  box.querySelector('.cover-slot').addEventListener('click', async () => setCover(await api.pickCover(ownerId)));
  box.querySelector('[data-c="pick"]').onclick = async () => setCover(await api.pickCover(ownerId));
  box.querySelector('[data-c="paste"]').onclick = async () => {
    const p = await api.coverFromClipboard(ownerId);
    if (p) setCover(p); else toast('No image on the clipboard');
  };
  box.querySelector('[data-c="remove"]').onclick = () => { state.cover = null; redraw(); };
  const slot = box.querySelector('.cover-slot');
  slot.addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); e.stopPropagation(); slot.firstElementChild && slot.firstElementChild.classList.add('drag'); } });
  slot.addEventListener('dragleave', () => { slot.firstElementChild && slot.firstElementChild.classList.remove('drag'); });
  slot.addEventListener('drop', async (e) => {
    e.preventDefault(); e.stopPropagation();
    hideDropzone();
    const f = e.dataTransfer.files[0];
    if (!f) return;
    const p = await api.coverFromPath(ownerId, api.pathForFile(f));
    if (p) setCover(p); else toast('That file isn\'t an image');
  });
  m.addEventListener('paste', async (e) => {
    if (e.target.matches('input,textarea')) return;
    const p = await api.coverFromClipboard(ownerId);
    if (p) setCover(p);
  });
  redraw();
}
const coverEditorHTML = `<div class="cover-edit"><div class="cover-slot"></div>
  <div class="row"><button class="btn" data-c="pick">${ic.image} Choose…</button><button class="btn" data-c="paste" title="Paste an image you copied">${ic.paste} Paste</button><button class="btn danger ghost" data-c="remove">${ic.trash}</button></div>
  <div class="hint">JPG, PNG, WEBP or GIF. You can also drop an image on the cover.</div></div>`;

function cleanupCovers(state, keep) {
  const junk = state.created.filter((p) => p !== keep && !coverInUse(p));
  if (junk.length) api.deleteFiles(junk);
}

function openEditTrack(id, { focus } = {}) {
  const t = byId.get(id);
  if (!t) return;
  const cs = { cover: t.cover, created: [] };
  const audioDraft = { file: t.file, format: t.format, duration: t.duration, originalName: t.originalName, copied: t.copied, createdFile: null };
  let saved = false;
  const m = openModal(`<div class="modal-head"><h3>Edit track</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="edit-grid">${coverEditorHTML}
      <div><div class="fields">
        <div class="field full"><label>Title</label><input data-f="title" value="${esc(t.title)}" /></div>
        <div class="field full"><label>Code name <span class="hint">· shown instead of the title in Discreet mode</span></label><input data-f="alias" value="${esc(t.alias || '')}" placeholder="e.g. Focus 3, Rain tape" /></div>
        <div class="field"><label>Artist</label><input data-f="artist" value="${esc(t.artist)}" /></div>
        <div class="field"><label>Album</label><input data-f="album" value="${esc(t.album)}" /></div>
        <div class="field"><label>Year</label><input data-f="year" value="${esc(t.year)}" /></div>
        <div class="field"><label>${isSound(t) ? 'Category' : 'Genre'}</label><input data-f="genre" value="${esc(t.genre)}" placeholder="${isSound(t) ? 'e.g. Rain' : 'e.g. Pop'}" /></div>
        <div class="field full"><label>Tags</label><div class="tag-toggles" id="ed-tags"></div></div>
        <div class="field full"><label>Type</label><select data-f="kind"><option value="music" ${isSound(t) ? '' : 'selected'}>Music</option><option value="sound" ${isSound(t) ? 'selected' : ''}>Sound (ambience · loops)</option></select></div>
        <div class="field full"><label>Description</label><textarea data-f="description" placeholder="Notes, where you found it, memories…">${esc(t.description)}</textarea></div>
        <div class="field full"><label style="display:flex;align-items:center;gap:8px">Lyrics <span class="hint" style="text-transform:none;letter-spacing:0">paste plain text, or .lrc with [00:12.30] times to highlight along</span><button type="button" class="btn small" data-x="lrc" style="margin-left:auto">${ic.file} Load .lrc…</button></label><textarea data-f="lyrics" class="lyrics-edit" placeholder="[00:12.30] First line…">${esc(t.lyrics || '')}</textarea></div>
        <label class="check field full" style="flex-direction:row"><input type="checkbox" data-f="favorite" ${t.favorite ? 'checked' : ''}/> Favorite</label>
      </div>
      <div class="fileinfo" id="fileinfo"></div></div></div></div>
    <div class="modal-foot"><div class="left"><button class="btn danger ghost" data-x="delete">${ic.trash} Delete from library</button></div>
      <button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="save">Save</button></div>`,
  {
    onClose: () => {
      cleanupCovers(cs, saved ? cs.cover : t.cover);
      if (!saved && audioDraft.createdFile) api.deleteFiles([audioDraft.createdFile]);
    },
  });
  const drawInfo = () => {
    m.querySelector('#fileinfo').innerHTML = `<b>File</b><span>${esc(audioDraft.originalName || '')} · ${esc(audioDraft.format)} · ${fmt(audioDraft.duration)}</span>
      <b>Location</b><span class="path">${esc(audioDraft.file)}</span>
      <b>Played</b><span>${plural(t.playCount || 0, 'time')}</span>
      <div class="acts"><button class="btn" data-x="show">${ic.folder} Show file</button><button class="btn" data-x="replace">${ic.fileAudio} Replace audio file…</button></div>`;
    m.querySelector('[data-x="show"]').onclick = () => api.showInFolder(audioDraft.file);
    m.querySelector('[data-x="replace"]').onclick = async () => {
      const r = await api.replaceAudio(t.id, S.settings.copyFiles);
      if (!r) return;
      if (audioDraft.createdFile) api.deleteFiles([audioDraft.createdFile]);
      Object.assign(audioDraft, r, { createdFile: r.copied ? r.file : null });
      drawInfo();
    };
  };
  drawInfo();
  bindCoverEditor(m, t.id, () => t.id, cs);
  const tagDraft = new Set(t.tags || []);
  const drawTags = () => {
    m.querySelector('#ed-tags').innerHTML = (S.tags || []).map((g) => `<button type="button" class="tag-pick ${tagDraft.has(g.id) ? 'on' : ''}" data-edtag="${g.id}" style="--c:${g.color}"><span class="tp-dot"></span>${esc(g.name)}</button>`).join('')
      + '<input class="tag-new-inline" placeholder="+ new tag, Enter" />';
  };
  drawTags();
  m.querySelector('#ed-tags').addEventListener('click', (e) => { const b = e.target.closest('[data-edtag]'); if (!b) return; const id = b.dataset.edtag; if (tagDraft.has(id)) tagDraft.delete(id); else tagDraft.add(id); drawTags(); });
  m.querySelector('#ed-tags').addEventListener('keydown', (e) => { if (e.key !== 'Enter' || !e.target.classList.contains('tag-new-inline')) return; e.preventDefault(); e.stopPropagation(); const v = e.target.value.trim(); if (!v) return; tagDraft.add(createTag(v).id); drawTags(); m.querySelector('.tag-new-inline').focus(); });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="lrc"]').onclick = async () => { const txt = await api.pickLyrics(); if (txt != null) m.querySelector('[data-f="lyrics"]').value = txt; };
  if (focus === 'lyrics') setTimeout(() => { const ta = m.querySelector('[data-f="lyrics"]'); ta.scrollIntoView({ block: 'center' }); ta.focus(); }, 60);
  m.querySelector('[data-x="delete"]').onclick = () => { closeModal(); deleteTracks([t.id]); };

  const doSave = () => {
    const val = (f) => m.querySelector(`[data-f="${f}"]`).value.trim();
    t.title = val('title') || t.originalName || 'Untitled';
    const al2 = val('alias'); if (al2) t.alias = al2; else delete t.alias;
    for (const f of ['artist', 'album', 'year', 'genre']) t[f] = val(f);
    if (m.querySelector('[data-f="kind"]').value === 'sound') t.kind = 'sound'; else delete t.kind;
    t.tags = [...tagDraft].filter((id) => tagsById().has(id));
    t.description = m.querySelector('[data-f="description"]').value.replace(/\s+$/, '');
    const ly = m.querySelector('[data-f="lyrics"]').value.replace(/\s+$/, ''); if (ly) t.lyrics = ly; else delete t.lyrics;
    t.favorite = m.querySelector('[data-f="favorite"]').checked;
    const oldCover = t.cover;
    t.cover = cs.cover;
    const audioChanged = audioDraft.file !== t.file;
    const oldFile = t.file, oldCopied = t.copied;
    if (audioChanged) {
      Object.assign(t, { file: audioDraft.file, format: audioDraft.format, duration: audioDraft.duration, originalName: audioDraft.originalName, copied: audioDraft.copied });
      missing.delete(t.id);
    }
    saved = true;
    closeModal();
    if (oldCover && oldCover !== t.cover && !coverInUse(oldCover)) api.deleteFiles([oldCover]);
    if (audioChanged) {
      if (oldCopied) api.deleteFiles([oldFile]);
      const cur = currentItem();
      if (cur && cur.id === t.id) loadIndex(S.queueIndex, { autoplay: !audio.paused });
    }
    save();
    updateMediaSession();
    renderAll();
    toast('Saved');
  };
  m.querySelector('[data-x="save"]').onclick = doSave;
  m.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.ctrlKey) doSave(); });
}

function openPlaylistEditor(pid, { addIds = [] } = {}) {
  const existing = pid ? S.playlists.find((p) => p.id === pid) : null;
  const ownerId = existing ? existing.id : uid();
  const cs = { cover: existing ? existing.cover : null, created: [] };
  let saved = false;
  const m = openModal(`<div class="modal-head"><h3>${existing ? 'Edit playlist' : 'New playlist'}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="edit-grid">${coverEditorHTML}
      <div class="fields" style="grid-template-columns:1fr">
        <div class="field"><label>Name</label><input data-f="name" value="${esc(existing ? existing.name : '')}" placeholder="My playlist" /></div>
        <div class="field"><label>Description</label><textarea data-f="description" placeholder="What's this playlist for?">${esc(existing ? existing.description : '')}</textarea></div>
        ${addIds.length ? `<div class="hint">${plural(addIds.length, 'track')} will be added.</div>` : ''}
      </div></div></div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="save">${existing ? 'Save' : 'Create'}</button></div>`,
  { onClose: () => cleanupCovers(cs, saved ? cs.cover : existing && existing.cover) });
  bindCoverEditor(m, ownerId, () => ownerId, cs);
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const doSave = () => {
    const name = m.querySelector('[data-f="name"]').value.trim() || 'Untitled playlist';
    const description = m.querySelector('[data-f="description"]').value.trim();
    let pl = existing;
    const oldCover = existing ? existing.cover : null;
    if (pl) Object.assign(pl, { name, description, cover: cs.cover });
    else { pl = { id: ownerId, name, description, cover: cs.cover, items: addIds.slice(), createdAt: Date.now() }; S.playlists.push(pl); }
    saved = true;
    closeModal();
    if (oldCover && oldCover !== pl.cover && !coverInUse(oldCover)) api.deleteFiles([oldCover]);
    save();
    if (!existing) { setView({ type: 'playlist', id: pl.id }); toast(`Created "${pl.name}"`); } else { renderAll(); toast('Saved'); }
  };
  m.querySelector('[data-x="save"]').onclick = doSave;
  m.querySelector('[data-f="name"]').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSave(); });
}

function openSmartEditor(pid) {
  const existing = pid ? S.playlists.find((p) => p.id === pid) : null;
  const firstTag = ((S.tags || [])[0] || {}).id;
  const sm = existing ? JSON.parse(JSON.stringify(existing.smart)) : { match: 'all', rules: [firstTag ? { field: 'tag', op: 'has', value: firstTag } : { field: 'genre', op: 'contains', value: '' }], sort: 'random', desc: false, limit: 0, seed: Date.now() };
  const fieldOpts = (sel) => Object.entries(RULE_FIELDS).map(([k, f]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${f.label}</option>`).join('');
  const valueInput = (r, i) => {
    const f = RULE_FIELDS[r.field];
    if (f.type === 'tag') return `<select data-r="${i}" data-k="value" class="rv">${(S.tags || []).map((g) => `<option value="${g.id}" ${g.id === r.value ? 'selected' : ''}>${esc(g.name)}</option>`).join('') || '<option value="">(no tags yet)</option>'}</select>`;
    if (!ruleNeedsValue(r.field)) return '<span class="rv"></span>';
    return `<input data-r="${i}" data-k="value" class="rv" value="${esc(r.value || '')}" ${['num', 'days'].includes(f.type) ? 'inputmode="decimal" placeholder="number"' : 'placeholder="text"'} />`;
  };
  const m = openModal(`<div class="modal-head"><h3>${existing ? 'Edit smart playlist' : 'New smart playlist'}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body">
      <div class="field"><label>Name</label><input data-f="name" value="${esc(existing ? existing.name : '')}" placeholder="e.g. Chill pop, Never played, 2024 favourites" /></div>
      <div class="smart-match">Include songs that match <select data-f="match"><option value="all" ${sm.match !== 'any' ? 'selected' : ''}>all</option><option value="any" ${sm.match === 'any' ? 'selected' : ''}>any</option></select> of these rules:</div>
      <div id="rules"></div>
      <button class="btn ghost" data-x="add-rule">${ic.plus} Add rule</button>
      <div class="smart-opts">
        <div class="field"><label>Order</label><select data-f="sort"><option value="random" ${sm.sort === 'random' ? 'selected' : ''}>Random mix</option>${Object.entries(SORT_FIELDS).map(([k, [l]]) => `<option value="${k}" ${sm.sort === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <label class="check" style="align-self:end;padding-bottom:12px"><input type="checkbox" data-f="desc" ${sm.desc ? 'checked' : ''}/> Reverse</label>
        <div class="field"><label>Limit (0 = all)</label><input data-f="limit" inputmode="numeric" value="${sm.limit || 0}" /></div>
      </div>
      <div class="smart-preview" id="smart-preview"></div>
    </div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="save">${existing ? 'Save' : 'Create'}</button></div>`);
  const collect = () => {
    sm.match = m.querySelector('[data-f="match"]').value;
    sm.sort = m.querySelector('[data-f="sort"]').value;
    sm.desc = m.querySelector('[data-f="desc"]').checked;
    sm.limit = Math.max(0, parseInt(m.querySelector('[data-f="limit"]').value, 10) || 0);
  };
  const preview = () => { collect(); const n = smartTracks({ smart: sm }).length; m.querySelector('#smart-preview').innerHTML = `<b class="dot">${n}</b> ${n === 1 ? 'song matches' : 'songs match'} right now · it updates by itself as your library changes`; };
  const drawRules = () => {
    m.querySelector('#rules').innerHTML = sm.rules.map((r, i) => {
      const f = RULE_FIELDS[r.field];
      const ops = RULE_OPS[f.type].map(([k, l]) => `<option value="${k}" ${k === r.op ? 'selected' : ''}>${l}</option>`).join('');
      return `<div class="rule-row"><select data-r="${i}" data-k="field">${fieldOpts(r.field)}</select><select data-r="${i}" data-k="op">${ops}</select>${valueInput(r, i)}<button class="icon-btn" data-del="${i}" title="Remove rule">${ic.x}</button></div>`;
    }).join('') || '<p class="hint">No rules: every song is included.</p>';
    preview();
  };
  drawRules();
  const onEdit = (e) => {
    const r = e.target.dataset.r;
    if (r !== undefined) {
      const rule = sm.rules[+r];
      const k = e.target.dataset.k;
      rule[k] = e.target.value;
      if (k === 'field') { const f = RULE_FIELDS[rule.field]; rule.op = RULE_OPS[f.type][0][0]; rule.value = f.type === 'tag' ? ((S.tags || [])[0] || {}).id || '' : ''; return drawRules(); }
    }
    preview();
  };
  m.addEventListener('input', onEdit);
  m.addEventListener('change', onEdit);
  m.addEventListener('click', (e) => {
    const d = e.target.closest('[data-del]');
    if (d) { sm.rules.splice(+d.dataset.del, 1); drawRules(); }
    if (e.target.closest('[data-x="add-rule"]')) { const tg = ((S.tags || [])[0] || {}).id; sm.rules.push(tg ? { field: 'tag', op: 'has', value: tg } : { field: 'artist', op: 'contains', value: '' }); drawRules(); }
  });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="save"]').onclick = () => {
    collect();
    const nm = m.querySelector('[data-f="name"]').value.trim() || 'Smart playlist';
    let pl = existing;
    if (pl) Object.assign(pl, { name: nm, smart: sm });
    else { pl = { id: uid(), name: nm, description: '', cover: null, items: [], smart: sm, createdAt: Date.now() }; S.playlists.push(pl); }
    closeModal(); save();
    if (!existing) setView({ type: 'playlist', id: pl.id }); else renderAll();
    toast(existing ? 'Saved' : `Created "${pl.name}"`);
  };
}

// ---------------------------------------------------------------- tags
function openTagPicker(ids) {
  const draw = (m) => {
    const tags = S.tags || [];
    m.querySelector('#tag-list').innerHTML = tags.length ? tags.map((g) => {
      const n = ids.filter((id) => ((byId.get(id) || {}).tags || []).includes(g.id)).length;
      const state = !ids.length || n === 0 ? '' : n === ids.length ? 'on' : 'some';
      return `<button class="tag-pick ${state}" data-tag="${g.id}" style="--c:${g.color}"><span class="tp-dot"></span>${esc(g.name)}<span class="tp-n">${tagTracks(g.id).length}</span></button>`;
    }).join('') : '<p class="hint">No tags yet. Make one below: chill, gym, rainy day, summer 2024… anything.</p>';
  };
  let color = TAG_COLORS[(S.tags || []).length % TAG_COLORS.length];
  const m = openModal(`<div class="modal-head"><h3>Tags</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body">
      <p class="hint" style="margin:0 0 12px">${!ids.length ? 'Create tags here, then add them to songs.' : ids.length === 1 ? `For “${esc((byId.get(ids[0]) || {}).title || '')}”. Tap a tag to add or remove it.` : `For ${plural(ids.length, 'song')}. Tap a tag to add it to all of them (tap again to remove).`}</p>
      <div id="tag-list" class="tag-list"></div>
      <div class="new-tag"><input id="new-tag" placeholder="New tag name" /><div class="swatches small">${TAG_COLORS.map((c) => `<div class="swatch ${c === color ? 'on' : ''}" data-color="${c}" style="background:${c}"></div>`).join('')}</div><button class="btn" data-x="create">${ic.plus} Create</button></div>
    </div>
    <div class="modal-foot"><button class="btn invert" data-x="close">Done</button></div>`, { narrow: true });
  draw(m);
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const create = () => {
    const inp = m.querySelector('#new-tag');
    if (!inp.value.trim()) return inp.focus();
    const g = createTag(inp.value, color);
    if (ids.length) setTagOn(ids, g.id, true);
    inp.value = '';
    color = TAG_COLORS[(S.tags || []).length % TAG_COLORS.length];
    $$('[data-color]', m).forEach((x) => x.classList.toggle('on', x.dataset.color === color));
    save(); draw(m); refreshList(); renderSidebar();
  };
  m.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tag]');
    if (t && ids.length) { setTagOn(ids, t.dataset.tag, !t.classList.contains('on')); save(); draw(m); refreshList(); return; }
    const c = e.target.closest('[data-color]');
    if (c) { color = c.dataset.color; $$('[data-color]', m).forEach((x) => x.classList.toggle('on', x === c)); return; }
    if (e.target.closest('[data-x="create"]')) create();
  });
  m.querySelector('#new-tag').addEventListener('keydown', (e) => { if (e.key === 'Enter') create(); });
}
function smartFromTag(g) {
  const pl = { id: uid(), name: g.name, description: '', cover: null, items: [], smart: { match: 'all', rules: [{ field: 'tag', op: 'has', value: g.id }], sort: 'random', seed: Date.now(), limit: 0 }, createdAt: Date.now() };
  S.playlists.push(pl);
  save();
  setView({ type: 'playlist', id: pl.id });
  toast(`Smart playlist "${g.name}" · new songs with this tag join automatically`, 3500);
}
function tagMenu(g) {
  const ids = () => tagTracks(g.id).map((t) => t.id);
  return [
    { header: g.name },
    { label: 'Play', icon: ic.play, act: () => ids().length && playList(ids()) },
    { label: 'Shuffle', icon: ic.shuffle, act: () => ids().length && playList(ids(), 0, true) },
    { label: 'Make a smart playlist from it', icon: ic.spark, act: () => smartFromTag(g) },
    '-',
    { label: 'Rename / colour…', icon: ic.edit, act: () => openTagEditor(g) },
    { label: 'Delete tag', icon: ic.trash, danger: true, act: async () => { if (await confirmDialog(`Delete tag "${g.name}"?`, 'The songs stay; they just lose this tag.', 'Delete', true)) { deleteTag(g.id); save(); if (view.type === 'tag' && view.id === g.id) view = { type: 'library' }; renderAll(); } } },
  ];
}
function openTagEditor(g) {
  let color = g.color;
  const m = openModal(`<div class="modal-head"><h3>Edit tag</h3></div>
    <div class="modal-body"><div class="field"><label>Name</label><input data-f="name" value="${esc(g.name)}" /></div>
    <div class="swatches" style="justify-content:flex-start;margin-top:12px">${TAG_COLORS.map((c) => `<div class="swatch ${c === color ? 'on' : ''}" data-color="${c}" style="background:${c}"></div>`).join('')}</div></div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="save">Save</button></div>`, { narrow: true });
  m.addEventListener('click', (e) => { const c = e.target.closest('[data-color]'); if (c) { color = c.dataset.color; $$('[data-color]', m).forEach((x) => x.classList.toggle('on', x === c)); } });
  m.querySelector('[data-x="close"]').onclick = () => closeModal();
  m.querySelector('[data-x="save"]').onclick = () => { g.name = m.querySelector('[data-f="name"]').value.trim() || g.name; g.color = color; tagsChanged(); closeModal(); save(); renderAll(); };
}
function tagsGrid() {
  const tags = (S.tags || []).slice().sort((a, b) => tagTracks(b.id).length - tagTracks(a.id).length || a.name.localeCompare(b.name));
  return `<div class="genre-grid">${tags.map((g) => `<div class="genre-tile tag-tile" data-tagv="${g.id}" style="--c:${g.color}"><div class="tt-dot"></div><div class="gt-name">${esc(g.name)}</div><div class="label">${plural(tagTracks(g.id).length, 'song')}</div><button class="gt-play" data-act="tag-play" title="Shuffle">${ic.shuffle}</button></div>`).join('')}
    <div class="genre-tile new-tile" data-act="tag-new"><div class="gt-name">+ New tag</div><div class="label">chill · gym · rainy day…</div></div></div>
    ${tags.length ? '' : '<p class="hint" style="padding:0 32px">Tag songs from their right-click menu, the edit window, or select several and use the Tag button. A song can have as many tags as you like.</p>'}`;
}
function tagView() {
  const g = tagsById().get(view.id);
  if (!g) { view = { type: 'library' }; return libraryShell(); }
  const ts = tagTracks(g.id);
  return `<div class="view-head"><div>
      <div class="view-kicker"><span class="reddot" style="background:${g.color}"></span>Tag</div><h1 class="view-title">${esc(g.name)}</h1>
      <div class="view-sub">${plural(ts.length, 'song')} · ${fmtLong(totalDur(ts))}</div></div></div>
    <div class="toolbar">
      <button class="round-play" data-act="tag-shuffle" title="Shuffle">${ic.shuffle}</button>
      <button class="btn" data-act="tag-all">${ic.play} Play in order</button>
      <button class="btn" data-act="tag-queue">${ic.queueAdd} Queue</button>
      <button class="btn" data-act="tag-edit">${ic.edit} Rename / colour</button>
      <button class="btn" data-act="tag-smart">${ic.spark} Smart playlist</button>
    </div>
    <div id="list-host"></div>`;
}
function tagList() {
  const ts = tagTracks(view.id);
  const cur = currentTrack();
  if (!ts.length) return `<div class="empty"><div class="e-icon dotted">${ic.tag}</div><h3>No songs with this tag</h3><p>Right-click songs → Tags… to add it.</p></div>`;
  return `<div class="tlist">${headHTML('library')}${ts.map((t, i) => rowHTML(t, i, { ctx: 'tag', playing: cur && cur.id === t.id })).join('')}</div>`;
}
function newPlaylistMenu(x, y) {
  showMenu(x, y, [
    { label: 'New playlist', icon: ic.playlist, act: () => openPlaylistEditor(null) },
    { label: 'New smart playlist (rules)', icon: ic.spark, act: () => openSmartEditor(null) },
  ]);
}

function openPlaylistPicker(ids) {
  const m = openModal(`<div class="modal-head"><h3>Add to playlist</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="pick-list">
      <div class="pick-item" data-new="1"><div class="cover" style="width:40px;height:40px;background:var(--panel-2);color:var(--accent)">${ic.plus.replace('<svg', '<svg style="width:20px;height:20px"')}</div><b>New playlist…</b></div>
      ${S.playlists.filter((pl) => !pl.smart).map((pl) => `<div class="pick-item" data-pid="${pl.id}">${playlistCover(pl)}<div><div style="font-weight:600">${esc(pl.name)}</div><div class="hint">${plural(plTrackIds(pl).length, 'track')}</div></div></div>`).join('')}
    </div></div><div class="modal-foot"></div>`, { narrow: true });
  m.querySelector('[data-x="close"]').onclick = () => closeModal();
  m.querySelector('[data-new]').onclick = () => { closeModal(); openPlaylistEditor(null, { addIds: ids }); };
  $$('[data-pid]', m).forEach((el) => (el.onclick = () => { closeModal(); addToPlaylist(el.dataset.pid, ids); }));
}

// album editor: aid = existing album, or null with { draft } for a freshly uploaded one
function openAlbumEditor(aid, { draft = null, addIds = [] } = {}) {
  const existing = aid ? albumsById.get(aid) : null;
  const base = existing || draft || { id: uid(), title: '', artist: '', year: '', genre: '', description: '', cover: null, items: addIds.slice() };
  const ownerId = base.id;
  const cs = { cover: base.cover, created: draft && draft.cover ? [draft.cover] : [] };
  let saved = false;
  const songs = (existing ? existing.items : base.items).map((id) => byId.get(id)).filter(Boolean);
  const m = openModal(`<div class="modal-head"><h3>${existing ? 'Edit album' : draft ? 'New album' : 'Create album'}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="edit-grid">${coverEditorHTML}
      <div><div class="fields">
        <div class="field full"><label>Album title</label><input data-f="title" value="${esc(base.title)}" placeholder="Album name" /></div>
        <div class="field"><label>Artist</label><input data-f="artist" value="${esc(base.artist)}" /></div>
        <div class="field"><label>Year</label><input data-f="year" value="${esc(base.year)}" /></div>
        <div class="field full"><label>Genre</label><input data-f="genre" value="${esc(base.genre)}" /></div>
        <div class="field full"><label>Description</label><textarea data-f="description" placeholder="Liner notes, the story behind it, where you got it…">${esc(base.description)}</textarea></div>
      </div>
      ${songs.length ? `<div class="fileinfo" style="display:block"><b>${plural(songs.length, 'song')}${draft ? ' · in this order' : ''}</b><div class="al-songs">${songs.map((t, i) => `<div><span class="mono">${String(i + 1).padStart(2, '0')}</span> ${esc(shownTitle(t))}</div>`).join('')}</div></div>` : ''}
      ${songs.some((t) => t.cover) ? `<label class="check unify-check"><input type="checkbox" data-f="unify" /> <span><b>Unify covers</b> · every song uses this album cover <span class="hint">(${plural(songs.filter((t) => t.cover).length, 'song')} ${songs.filter((t) => t.cover).length === 1 ? 'has its' : 'have their'} own now, and ${songs.filter((t) => t.cover).length === 1 ? 'it gets' : 'those get'} deleted)</span></span></label>` : ''}
      </div></div></div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">${draft ? 'Skip (keep songs without album)' : 'Cancel'}</button><button class="btn primary" data-x="save">${existing ? 'Save' : 'Create album'}</button></div>`,
  { onClose: () => { cleanupCovers(cs, saved ? cs.cover : existing && existing.cover); if (draft && !saved) toast(`${plural(draft.items.length, 'song')} added without an album`); } });
  bindCoverEditor(m, ownerId, () => ownerId, cs);
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const doSave = () => {
    const v = (f) => m.querySelector(`[data-f="${f}"]`).value.trim();
    const fields = { title: v('title') || 'Untitled album', artist: v('artist'), year: v('year'), genre: v('genre'), description: m.querySelector('[data-f="description"]').value.replace(/\s+$/, '') };
    let al = existing;
    const oldCover = existing ? existing.cover : null;
    if (al) Object.assign(al, fields, { cover: cs.cover });
    else {
      al = { id: ownerId, ...fields, cover: cs.cover, items: [], createdAt: Date.now() };
      S.albums.push(al);
      reindex();
      for (const id of base.items) {
        const t = byId.get(id);
        if (!t) continue;
        if (t.albumId && t.albumId !== al.id) { const old = albumsById.get(t.albumId); if (old) old.items = old.items.filter((x) => x !== id); }
        al.items.push(id);
      }
    }
    syncAlbumFields(al);
    const uni = m.querySelector('[data-f="unify"]');
    const unified = uni && uni.checked ? unifyCovers(al) : 0;
    saved = true;
    closeModal();
    if (oldCover && oldCover !== al.cover && !coverInUse(oldCover)) api.deleteFiles([oldCover]);
    if (unified && S.settings.coverAccent) updateCoverAccent();
    save();
    updateMediaSession();
    if (!existing) { setView({ type: 'album', id: al.id }); toast(`Album "${al.title}" · ${plural(al.items.length, 'song')}`); } else { renderAll(); toast(unified ? `Saved · ${plural(unified, 'song')} now use the album cover` : 'Saved'); }
  };
  m.querySelector('[data-x="save"]').onclick = doSave;
  m.querySelector('[data-f="title"]').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSave(); });
}

function openAlbumPicker(ids) {
  const m = openModal(`<div class="modal-head"><h3>Add to album</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="pick-list">
      <div class="pick-item" data-new="1"><div class="cover" style="width:44px;height:44px;background:var(--tile-2);color:var(--accent)">${ic.plus.replace('<svg', '<svg style="width:20px;height:20px"')}</div><b>New album…</b></div>
      ${S.albums.slice().sort((a, b) => a.title.localeCompare(b.title)).map((a) => `<div class="pick-item" data-aid="${a.id}">${coverHTML(albumCoverSrc(a), a.id)}<div><div style="font-weight:600">${esc(a.title)}</div><div class="hint">${esc(a.artist || 'Unknown artist')} · ${plural(a.items.length, 'song')}</div></div></div>`).join('')}
    </div><p class="hint" style="margin:12px 0 0">A song can be in one album at a time; adding it here moves it.</p></div><div class="modal-foot"></div>`, { narrow: true });
  m.querySelector('[data-x="close"]').onclick = () => closeModal();
  m.querySelector('[data-new]').onclick = () => { closeModal(); openAlbumEditor(null, { addIds: ids }); };
  $$('[data-aid]', m).forEach((el) => (el.onclick = () => { closeModal(); addToAlbum(el.dataset.aid, ids); }));
}
function albumMenu(al) {
  return [
    { label: 'Play album', icon: ic.play, act: () => al.items.length && playList(al.items) },
    { label: 'Shuffle', icon: ic.shuffle, act: () => al.items.length && playList(al.items, 0, true) },
    { label: 'Play next', icon: ic.playNext, act: () => addToQueue(al.items, { playNext: true }) },
    { label: 'Add to queue', icon: ic.queueAdd, act: () => addToQueue(al.items) },
    { label: 'Add to playlist…', icon: ic.playlist, act: () => openPlaylistPicker(al.items.slice()) },
    { label: 'Send to…', icon: ic.send, act: () => openSend({ albumIds: [al.id] }) },
    '-',
    { label: 'Edit album…', icon: ic.edit, act: () => openAlbumEditor(al.id) },
    ...(ownCovers(al) ? [{ label: 'Unify covers…', icon: ic.image, act: () => confirmUnify(al) }] : []),
    '-', { label: 'Delete album…', icon: ic.trash, danger: true, act: () => deleteAlbum(al.id) },
  ];
}

function openQueueTimes(id) {
  const t = byId.get(id);
  const m = openModal(`<div class="modal-head"><h3>Queue several times</h3></div>
    <div class="modal-body"><div class="field"><label>How many times should "${esc(shownTitle(t))}" be added?</label><input type="number" min="1" max="100" value="2" data-f="n" /></div></div>
    <div class="modal-foot"><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="ok">Add to queue</button></div>`, { narrow: true });
  const go = () => {
    const n = Math.max(1, Math.min(100, parseInt(m.querySelector('[data-f="n"]').value, 10) || 1));
    closeModal();
    addToQueue(Array(n).fill(id), { silent: true });
    toast(`Added "${shownTitle(t)}" ×${n} to the queue`);
  };
  m.querySelector('[data-x="close"]').onclick = () => closeModal();
  m.querySelector('[data-x="ok"]').onclick = go;
  m.querySelector('[data-f="n"]').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
}

// ---------------------------------------------------------------- context menu
let lastMenuXY = [200, 200];
function showMenu(x, y, items) {
  hideMenu();
  lastMenuXY = [x, y];
  const el = document.createElement('div');
  el.className = 'ctx';
  el.innerHTML = items.map((it, k) => {
    if (it === '-') return '<div class="ctx-sep"></div>';
    if (it.header) return `<div class="ctx-label">${esc(it.header)}</div>`;
    return `<div class="ctx-item ${it.danger ? 'danger' : ''}" data-k="${k}">${it.icon || '<svg></svg>'}<span>${esc(it.label)}</span></div>`;
  }).join('');
  $('#menu-root').appendChild(el);
  const r = el.getBoundingClientRect();
  el.style.left = `${Math.min(x, innerWidth - r.width - 8)}px`;
  el.style.top = `${Math.min(y, innerHeight - r.height - 8)}px`;
  el.addEventListener('click', (e) => {
    const k = e.target.closest('[data-k]');
    if (!k) return;
    hideMenu();
    items[+k.dataset.k].act();
  });
}
function hideMenu() { $('#menu-root').innerHTML = ''; }
document.addEventListener('mousedown', (e) => { if (!e.target.closest('.ctx')) hideMenu(); });
window.addEventListener('blur', hideMenu);
window.addEventListener('resize', hideMenu);

function trackMenu(t, ctx, idx) {
  const items = [
    { label: 'Play now', icon: ic.play, act: () => playNow(t.id) },
    { label: 'Play next', icon: ic.playNext, act: () => addToQueue([t.id], { playNext: true }) },
    { label: 'Add to queue', icon: ic.queueAdd, act: () => addToQueue([t.id]) },
    { label: 'Add to queue several times…', icon: ic.copy, act: () => openQueueTimes(t.id) },
    { label: 'Add to playlist…', icon: ic.playlist, act: () => openPlaylistPicker([t.id]) },
    { label: 'Send to…', icon: ic.send, act: () => openSend({ trackIds: [t.id] }) },
    { label: 'Loop this…', icon: ic.repeat1, act: () => showMenu(lastMenuXY[0], lastMenuXY[1], loopMenuItems(t.id)) },
    { label: t.goal ? `Daily goal: ${t.goal} a day…` : 'Daily goal…', icon: ic.target, act: () => showMenu(lastMenuXY[0], lastMenuXY[1], goalMenuItems([t.id])) },
    { label: t.albumId ? 'Move to another album…' : 'Add to album…', icon: ic.album, act: () => openAlbumPicker([t.id]) },
    { label: `Tags…${trackTags(t).length ? ` (${trackTags(t).map((g) => g.name).join(', ')})` : ''}`, icon: ic.tag, act: () => openTagPicker([t.id]) },
    ...artistsOf(t).filter((n) => n !== 'Unknown artist').slice(0, 3).map((n) => ({ label: `Go to artist “${n}”`, icon: ic.user, act: () => setView({ type: 'artist', id: n.toLowerCase() }) })),
    ...(t.albumId && albumsById.get(t.albumId) && ctx !== 'album' ? [{ label: `Go to album “${albumsById.get(t.albumId).title}”`, icon: ic.album, act: () => setView({ type: 'album', id: t.albumId }) }] : []),
    '-',
    { label: 'Edit details…', icon: ic.edit, act: () => openEditTrack(t.id) },
    { label: t.lyrics ? 'Edit lyrics…' : 'Add lyrics…', icon: ic.lyrics, act: () => openEditTrack(t.id, { focus: 'lyrics' }) },
    { label: 'Change cover…', icon: ic.image, act: async () => {
      const p = await cropCover(t.id, await api.pickCover(t.id));
      if (!p) return;
      const old = t.cover; t.cover = p;
      if (old && !coverInUse(old)) api.deleteFiles([old]);
      save(); renderAll(); updateMediaSession();
    } },
    { label: t.favorite ? 'Remove from favorites' : 'Add to favorites', icon: t.favorite ? ic.heartFill : ic.heart, act: () => toggleFav(t.id) },
    { label: isSound(t) ? 'Move to Music' : 'Move to Sounds', icon: isSound(t) ? ic.library : ic.rain, act: () => setKind([t.id], isSound(t) ? 'music' : 'sound') },
    { label: 'Show file in folder', icon: ic.folder, act: () => api.showInFolder(t.file) },
  ];
  if (ctx === 'queue') {
    items.push('-',
      { label: 'Duplicate in queue', icon: ic.copy, act: () => duplicateQueueAt(idx) },
      { label: 'Remove from queue', icon: ic.x, act: () => removeQueueAt(idx) });
  }
  if (ctx === 'playlist') {
    const pl = S.playlists.find((p) => p.id === view.id);
    const secs = pl ? pl.items.filter(isSec) : [];
    items.push('-',
      { label: 'Insert a section above', icon: ic.section, act: () => openSectionEditor(pl, null, { at: idx }) },
      ...(secs.length ? [{ label: 'Move to section…', icon: ic.section, act: () => {
        const r = $('#main').getBoundingClientRect();
        showMenu(r.left + 200, r.top + 120, [{ header: 'Move to section' }, { label: '(top, no section)', icon: ic.minus, act: () => { plMoveToSection(pl, idx, null); save(); renderMain(); } },
          ...secs.map((mk) => ({ label: (plSecs(pl)[secKey(mk)] || {}).title || 'Section', icon: ic.section, act: () => { plMoveToSection(pl, idx, mk); save(); renderMain(); } }))]);
      } }] : []),
      { label: 'Remove from this playlist', icon: ic.minus, act: () => { if (pl) { plSnapshot(pl); plRemoveAt(pl, idx); save(); renderSidebar(); renderMain(); } } });
  }

  if (ctx === 'album') items.push('-', { label: 'Remove from this album', icon: ic.minus, act: () => removeFromAlbum(view.id, idx) });
  items.push('-', { label: 'Delete from library', icon: ic.trash, danger: true, act: () => deleteTracks([t.id]) });
  return items;
}

// ---------------------------------------------------------------- events: main area
function rowInfo(el) {
  const row = el.closest('.trow, .gcard');
  if (!row) return null;
  return { row, t: byId.get(row.dataset.id), idx: +row.dataset.idx, ctx: row.dataset.ctx };
}

function activateRow(info) {
  const { t, idx, ctx } = info;
  if (arranging) return;
  if (ctx === 'artist') { const ar = artistIndex().find((x) => x.key === view.id); return ar && playList(ar.ids, ar.ids.indexOf(t.id)); }
  if (ctx === 'queue') return loadIndex(idx);
  if (ctx === 'mix') { const mx = mixById(view.id); return mx && playList(mx.ids, mx.ids.indexOf(t.id)); }
  if (ctx === 'playlist' || ctx === 'smart') {
    const pl = S.playlists.find((p) => p.id === view.id);
    if (!pl) return;
    const items = plItems(pl);
    const before = items.slice(0, idx).filter((x) => !isSec(x) && byId.has(x)).length;
    return playList(plTrackIds(pl), before);
  }
  if (ctx === 'tag') { const ids = tagTracks(view.id).map((x) => x.id); return playList(ids, ids.indexOf(t.id)); }
  if (ctx === 'album') { const al = albumsById.get(view.id); return al && playList(al.items, idx); }
  if (ctx === 'sounds') return arranging ? null : toggleSound(t.id);
  const mode = S.settings.dblClick;
  if (mode === 'enqueue') return addToQueue([t.id]);
  if (mode === 'playAll') { const ids = visibleTracks().map((x) => x.id); return playList(ids, ids.indexOf(t.id)); }
  playNow(t.id);
}

$('#main').addEventListener('click', async (e) => {
  const go = e.target.closest('[data-nav-go]');
  if (go) return setView({ type: go.dataset.navGo });
  const tg = e.target.closest('[data-toggle]');
  if (tg) {
    const k = tg.dataset.toggle;
    S.settings[k] = !S.settings[k];
    if (k === 'coverAccent') updateCoverAccent();
    save(); renderMain(); renderNP(); renderPlayer(); renderSidebar();
    return;
  }
  const th = e.target.closest('[data-theme-set]');
  if (th) { S.settings.theme = th.dataset.themeSet; if (/^sakura/.test(S.settings.theme) && /^#(d71921|b06f79)$/i.test(S.settings.accent || '#d71921')) { S.settings.accent = '#d9bbbd'; S.settings.coverAccent = false; } coverColourCache.clear(); save(); applyTheme(); updateCoverAccent(); renderMain(); return; }
  const mxp = e.target.closest('[data-mix-play]');
  if (mxp) { const mx = mixById(mxp.dataset.mixPlay); return mx && playList(mx.ids, 0, mx.id !== 'mix-night'); }
  const mxc = e.target.closest('[data-mix]');
  if (mxc) return setView({ type: 'mix', id: mxc.dataset.mix });
  const gp = e.target.closest('[data-goal-play]');
  if (gp) return playNow(gp.dataset.goalPlay);
  const cal = e.target.closest('[data-cal]');
  if (cal) { const now = new Date(); let [y, m] = calYM || [now.getFullYear(), now.getMonth()]; m += +cal.dataset.cal; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } calYM = [y, m]; const c = document.querySelector('.cal-card'); if (c) c.outerHTML = calendarHTML(); return; }
  const dday = e.target.closest('[data-day]');
  if (dday) return openDay(dday.dataset.day);
  const mood = e.target.closest('[data-mood]');
  if (mood) { const key = ymd(new Date()), n = +mood.dataset.mood; journalSet(key, { mood: ((S.journal || {})[key] || {}).mood === n ? 0 : n }); save(); $$('[data-mood]').forEach((b) => b.classList.toggle('on', +b.dataset.mood === ((S.journal || {})[key] || {}).mood)); return; }
  const stp = e.target.closest('[data-stp]');
  if (stp) { statsPeriod = stp.dataset.stp; return renderMain(); }
  const lyl = e.target.closest('.ly-line[data-t]');
  if (lyl) { audio.currentTime = +lyl.dataset.t; if (audio.paused) audio.play().catch(() => {}); return lyricsTick(true); }
  const pid = e.target.closest('[data-play-id]');
  if (pid && (view.type === 'stats' || view.type === 'soundstats' || view.type === 'sounds' || view.type === 'home')) return playNow(pid.dataset.playId);
  const gst = e.target.closest('[data-glyph-style]');
  if (gst) { S.settings.glyphStyle = gst.dataset.glyphStyle; save(); return renderMain(); }
  const dst = e.target.closest('[data-dotstyle]');
  if (dst) { S.settings.dotStyle = dst.dataset.dotstyle; save(); applyTheme(); renderMain(); return; }
  const ac = e.target.closest('[data-accent]');
  if (ac) { S.settings.accent = ac.dataset.accent; S.settings.coverAccent = false; coverAccentHex = null; save(); applyTheme(); renderMain(); return; }

  const lt = e.target.closest('[data-libtab]');
  if (lt) { if (lt.dataset.libtab !== S.settings.libTab) navPush(); S.settings.libTab = lt.dataset.libtab; arranging = false; save(); searchQ = ''; selected.clear(); return renderMain(true); }
  const btn = e.target.closest('[data-act]');
  if (!btn) {
    if (arranging) return;
    const card = e.target.closest('[data-al]');
    if (card) return setView({ type: 'album', id: card.dataset.al });
    const art = e.target.closest('[data-artist]');
    if (art) return setView({ type: 'artist', id: art.dataset.artist });
    const gt = e.target.closest('[data-genre]');
    if (gt) return setView({ type: 'genre', id: gt.dataset.genre });
    const tg2 = e.target.closest('[data-tagv]');
    if (tg2) return setView({ type: 'tag', id: tg2.dataset.tagv });
    const sc = e.target.closest('.sound-card');
    if (sc) return arranging ? null : toggleSound(sc.dataset.id);
    const row = e.target.closest('.trow[data-id]');
    if (row && row.dataset.ctx !== 'queue') handleRowSelect(e, row);
    return;
  }
  const act = btn.dataset.act;
  const info = rowInfo(btn);
  switch (act) {
    case 'import': return doImport('files');
    case 'import-folder': return doImport('folder');
    case 'play-visible': return playList(view.type === 'library' && S.settings.libTab !== 'songs' ? overviewIds() : visibleTracks().map((t) => t.id));
    case 'shuffle-visible': return playList(view.type === 'library' && S.settings.libTab !== 'songs' ? overviewIds() : visibleTracks().map((t) => t.id), 0, true);
    case 'queue-visible': return addToQueue(visibleTracks().map((t) => t.id));
    case 'view-list': S.settings.libView = 'list'; save(); return renderMain();
    case 'view-grid': S.settings.libView = 'grid'; save(); return renderMain();
    case 'row-play': return info && activateRow(info);
    case 'fav': return info && toggleFav(info.t.id);
    case 'enqueue': return info && addToQueue([info.t.id]);
    case 'more': {
      if (!info) return;
      const r = btn.getBoundingClientRect();
      return showMenu(r.left - 180, r.bottom + 4, trackMenu(info.t, info.ctx, info.idx));
    }
    case 'q-dup': return info && duplicateQueueAt(info.idx);
    case 'q-remove': return info && removeQueueAt(info.idx);
    case 'q-shuffle': return shuffleUpcoming();
    case 'q-clear-upcoming': return clearUpcoming();
    case 'q-clear': if (await confirmDialog('Clear the whole queue?', 'This stops playback and empties the queue. Your library is not affected.', 'Clear', true)) clearQueue(); return;
    case 'pl-play': { const pl = S.playlists.find((p) => p.id === view.id); return pl && plTrackIds(pl).length ? playList(plTrackIds(pl)) : toast('This playlist is empty'); }
    case 'pl-shuffle': { const pl = S.playlists.find((p) => p.id === view.id); return pl && plTrackIds(pl).length && playList(plTrackIds(pl), 0, true); }
    case 'pl-queue': { const pl = S.playlists.find((p) => p.id === view.id); return pl && addToQueue(plTrackIds(pl)); }
    case 'pl-organize': { const pl = S.playlists.find((p) => p.id === view.id); const r = btn.getBoundingClientRect(); return pl && showMenu(r.left, r.bottom + 6, organizeMenu(pl)); }
    case 'pl-add-section': { const pl = S.playlists.find((p) => p.id === view.id); return pl && openSectionEditor(pl, null); }
    case 'pl-undo': { const pl = S.playlists.find((p) => p.id === view.id); if (pl && plUndo(pl)) { save(); renderMain(); toast('Undone'); } return; }
    case 'pl-smart-edit': return openSmartEditor(view.id);
    case 'pl-reshuffle': { const pl = S.playlists.find((p) => p.id === view.id); if (pl && pl.smart) { pl.smart.seed = Date.now(); save(); renderMain(); } return; }
    case 'pl-freeze': { const pl = S.playlists.find((p) => p.id === view.id); if (pl && pl.smart) { pl.items = smartTracks(pl).map((x) => x.id); pl.added = pl.items.slice(); delete pl.smart; save(); renderAll(); toast('Frozen into a normal playlist · rearrange away'); } return; }
    case 'sec-collapse': case 'sec-play': case 'sec-edit': case 'sec-more': {
      const pl = S.playlists.find((p) => p.id === view.id);
      const row = btn.closest('[data-sec]');
      if (!pl || !row) return;
      const mk = row.dataset.sec;
      if (act === 'sec-collapse') { const sc = plSecs(pl)[secKey(mk)]; if (sc) { sc.collapsed = !sc.collapsed; save(); refreshList(); } return; }
      if (act === 'sec-play') { const ids = sectionIds(pl, mk); return ids.length ? playList(ids) : toast('This section is empty'); }
      if (act === 'sec-edit') return openSectionEditor(pl, mk);
      const r = btn.getBoundingClientRect(); return showMenu(r.left - 200, r.bottom + 4, sectionMenu(pl, mk));
    }
    case 'tag-new': return openTagPicker([]);
    case 'tag-play': { const id = btn.closest('[data-tagv]').dataset.tagv; const ids = tagTracks(id).map((x) => x.id); return ids.length ? playList(ids, 0, true) : toast('No songs with this tag yet'); }
    case 'tag-shuffle': { const ids = tagTracks(view.id).map((x) => x.id); return ids.length && playList(ids, 0, true); }
    case 'tag-all': { const ids = tagTracks(view.id).map((x) => x.id); return ids.length && playList(ids); }
    case 'tag-queue': return addToQueue(tagTracks(view.id).map((x) => x.id));
    case 'tag-edit': { const g = tagsById().get(view.id); return g && openTagEditor(g); }
    case 'tag-smart': { const g = tagsById().get(view.id); return g && smartFromTag(g); }
    case 'group-play': { const ids = (btn.dataset.gids || '').split(',').filter(Boolean); return ids.length && playList(ids); }

    case 'pl-edit': return openPlaylistEditor(view.id);
    case 'pl-send': return openSend({ playlistIds: [view.id] });
    case 'pl-delete': return deletePlaylist(view.id);
    case 'open-data': return api.openDataDir();
    case 'open-eq': return openEqualizer();
    case 'glyph-open': return openGlyph();
    case 'ly-edit': { const t = currentTrack(); return t && openEditTrack(t.id, { focus: 'lyrics' }); }
    case 'ly-close': return toggleLyrics();
    case 'storage-change': return changeStorageFolder();
    case 'dupes': return openDuplicates();
    case 'send-phone': return openSend();
    case 'import-library': return importLibraryFile();
    case 'album-upload': return uploadAlbum('folder');
    case 'from-link': return openLinkImport();
    case 'sound-add': return doImport('files', null, { asSound: true });
    case 'sound-add-folder': return doImport('folder', null, { asSound: true });
    case 'sound-toggle': return info && toggleSound(info.t.id);
    case 'snd-arrange': arranging = true; searchQ = ''; clearSelection && clearSelection(); return renderMain();
    case 'snd-done': arranging = false; return renderMain();
    case 'snd-add-section': return openSectionEditor(currentBoard(), null);
    case 'snd-undo': { if (plUndo(currentBoard())) { save(); renderMain(); } return; }
    case 'snd-sort': {
      const r = btn.getBoundingClientRect(); const b = currentBoard(); if (!b) return;
      const music = b === S.musicBoard;
      const go = (fn) => () => { fn(); save(); renderMain(); };
      return showMenu(r.left, r.bottom + 6, [
        { header: 'Sort inside every section' },
        { label: 'A–Z', icon: ic.sort, act: go(() => plSort(b, 'title')) },
        ...(music ? [{ label: 'Artist', icon: ic.sort, act: go(() => plSort(b, 'artist')) }, { label: 'Year (oldest first)', icon: ic.sort, act: go(() => plSort(b, 'year')) }]
          : [{ label: 'Length (shortest first)', icon: ic.sort, act: go(() => plSort(b, 'duration')) }]),
        { label: 'Most played first', icon: ic.sort, act: go(() => plSort(b, 'plays', -1)) },
        { label: 'Newest first', icon: ic.sort, act: go(() => plSort(b, 'added', -1)) },
        ...(music ? ['-', { header: 'Make sections automatically' },
          ...['artist', 'genre', 'decade', 'year', 'added'].map((k) => ({ label: `By ${GROUP_BY[k][0].toLowerCase()}`, icon: ic.section, act: go(() => plGroup(b, k)) }))] : []),
        '-',
        { label: music ? 'Back to Albums / Singles' : 'Back to sections by category', icon: ic.undo, act: go(() => boardResetToCategories(b)) },
      ]);
    }
    case 'ssec-edit': case 'ssec-del': case 'ssec-collapse': case 'ssec-more': case 'ssec-play': case 'ssec-shuffle': {
      const sec = btn.closest('[data-ssec]'); if (!sec) return;
      const b = currentBoard(); if (!b) return; const m = sec.dataset.ssec;
      if (btn.dataset.act === 'ssec-play' || btn.dataset.act === 'ssec-shuffle') { const ids = boardTrackIds(sectionIds(b, m)); return ids.length && playList(ids, 0, btn.dataset.act === 'ssec-shuffle'); }
      if (btn.dataset.act === 'ssec-edit') return openSectionEditor(b, m);
      if (btn.dataset.act === 'ssec-del') { plRemoveSection(b, m, false); save(); return renderMain(); }
      if (btn.dataset.act === 'ssec-more') { const r = btn.getBoundingClientRect(); return showMenu(r.left, r.bottom + 6, soundSectionMenu(m)); }
      const s = b.secs[secKey(m)]; if (s) { s.collapsed = !s.collapsed; save(); renderMain(); }
      return;
    }
    case 'clear-filter': S.settings.songFilter = ''; save(); return renderMain();
    case 'artist-play': { const ar = artistIndex().find((x) => x.key === btn.closest('[data-artist]').dataset.artist); return ar && playList(ar.ids, 0, true); }
    case 'artist-shuffle': case 'artist-all': case 'artist-queue': case 'artist-smart': case 'artist-filter': {
      const ar = artistIndex().find((x) => x.key === view.id); if (!ar) return;
      if (btn.dataset.act === 'artist-queue') return addToQueue(ar.ids);
      if (btn.dataset.act === 'artist-filter') { S.settings.libTab = 'songs'; S.settings.songFilter = 'artist:' + ar.key; save(); return setView({ type: 'library' }); }
      if (btn.dataset.act === 'artist-smart') {
        const pl = { id: uid(), name: ar.name, description: '', cover: null, items: [], smart: { match: 'all', rules: [{ field: 'artist', op: 'contains', value: ar.name }], sort: 'random', seed: Date.now(), limit: 0 }, createdAt: Date.now() };
        S.playlists.push(pl); save(); setView({ type: 'playlist', id: pl.id }); return toast(`Smart playlist "${ar.name}" · new songs by them join automatically`, 3200);
      }
      return playList(ar.ids, 0, btn.dataset.act === 'artist-shuffle');
    }
    case 'genre-play': { const g = genreIndex().find((x) => x.key === btn.closest('[data-genre]').dataset.genre); return g && playList(g.ids, 0, true); }
    case 'genre-shuffle': { const g = genreIndex().find((x) => x.key === view.id); return g && playList(g.ids, 0, true); }
    case 'genre-all': { const g = genreIndex().find((x) => x.key === view.id); return g && playList(g.ids); }
    case 'genre-queue': { const g = genreIndex().find((x) => x.key === view.id); return g && addToQueue(g.ids); }
    case 'mix-play': { const mx = mixById(view.id); return mx && playList(mx.ids); }
    case 'mix-shuffle': { const mx = mixById(view.id); return mx && playList(mx.ids, 0, true); }
    case 'mix-save': { const mx = mixById(view.id); if (!mx) return; const pl = { id: uid(), name: `${mx.name} · ${new Date().toLocaleDateString('en', { day: 'numeric', month: 'short' })}`, description: 'Saved from Made for you', cover: null, items: mx.ids.slice(), createdAt: Date.now() }; S.playlists.push(pl); save(); renderSidebar(); return toast(`Saved as "${pl.name}"`); }
    case 'update-check': return checkForUpdate(false);
    case 'backups': return openBackups();
    case 'sync-now': return syncNowUI();
    case 'home-everything': return playList(S.tracks.filter((t) => !isSound(t)).map((t) => t.id), 0, true);
    case 'home-favs': return playList(S.tracks.filter((t) => t.favorite && !isSound(t)).map((t) => t.id), 0, true);
    case 'album-upload-files': return uploadAlbum('files');
    case 'album-group': return groupSongsIntoAlbums();
    case 'al-card-play': { const al = albumsById.get(btn.closest('[data-al]').dataset.al); return al && al.items.length && playList(al.items); }
    case 'al-card-more': { const al = albumsById.get(btn.closest('[data-al]').dataset.al); const r = btn.getBoundingClientRect(); return al && showMenu(r.left - 180, r.bottom + 4, albumMenu(al)); }
    case 'al-play': { const al = albumsById.get(view.id); return al && al.items.length ? playList(al.items) : toast('This album is empty'); }
    case 'al-shuffle': { const al = albumsById.get(view.id); return al && al.items.length && playList(al.items, 0, true); }
    case 'al-queue': { const al = albumsById.get(view.id); return al && addToQueue(al.items); }
    case 'al-edit': return openAlbumEditor(view.id);
    case 'al-unify': { const al = albumsById.get(view.id); return al && confirmUnify(al); }
    case 'al-delete': return deleteAlbum(view.id);
    case 'reset': {
      if (!(await confirmDialog('Reset M3R4K1?', 'Every track, playlist, queue item and setting will be removed. Copies inside M3R4K1\'s folder are deleted; your original files are not touched.', 'Reset everything', true))) return;
      const files = [];
      S.tracks.forEach((t) => { if (t.copied) files.push(t.file); if (t.cover) files.push(t.cover); });
      S.playlists.forEach((p) => p.cover && files.push(p.cover));
      S.albums.forEach((a) => a.cover && files.push(a.cover));
      await api.deleteFiles(files);
      stopAudio();
      Object.assign(S, { tracks: [], playlists: [], albums: [], tags: [], queue: [], queueIndex: -1, settings: { ...DEFAULT_SETTINGS } });
      reindex(); missing.clear(); save(); view = { type: 'library' }; renderAll();
      return toast('M3R4K1 has been reset');
    }
  }
});

$('#main').addEventListener('dblclick', (e) => {
  if (e.target.closest('button')) return;
  const info = rowInfo(e.target);
  if (info && info.t) activateRow(info);
});

$('#main').addEventListener('contextmenu', (e) => {
  const card = e.target.closest('[data-al]');
  if (card) { e.preventDefault(); const al = albumsById.get(card.dataset.al); if (al) showMenu(e.clientX, e.clientY, albumMenu(al)); return; }
  const tt = e.target.closest('[data-tagv]');
  if (tt) { e.preventDefault(); const g = tagsById().get(tt.dataset.tagv); if (g) showMenu(e.clientX, e.clientY, tagMenu(g)); return; }
  const sr = e.target.closest('.sec-row');
  if (sr) { e.preventDefault(); const pl = S.playlists.find((p) => p.id === view.id); if (pl) showMenu(e.clientX, e.clientY, sectionMenu(pl, sr.dataset.sec)); return; }
  const info = rowInfo(e.target);
  if (!info || !info.t) return;
  e.preventDefault();
  if (selected.size > 1 && selected.has(info.t.id)) return showMenu(e.clientX, e.clientY, [{ header: `${selected.size} selected` }, ...bulkItems(selectedIds())]);
  showMenu(e.clientX, e.clientY, trackMenu(info.t, info.ctx, info.idx));
});

$('#main').addEventListener('input', (e) => {
  if (e.target.id === 'search') { searchQ = e.target.value; clearTimeout(searchTimer); searchTimer = setTimeout(refreshList, list100() ? 0 : 140); }
  if (e.target.dataset && e.target.dataset.jr) { journalSet(e.target.dataset.jr, { note: e.target.value }); clearTimeout(jrTimer); jrTimer = setTimeout(save, 400); }
  if (e.target.id === 'hue-range' || e.target.id === 'light-range') {
    const h = +$('#hue-range').value, l = +$('#light-range').value;
    S.settings.accent = hslToHex(h, 80, l); S.settings.coverAccent = false; coverAccentHex = null; applyTheme();
    const pv = $('.any-colour .ac-prev'); if (pv) pv.style.background = S.settings.accent;
    const lr = $('#light-range'); if (lr) lr.style.background = `linear-gradient(90deg, ${hslToHex(h, 80, 25)}, ${hslToHex(h, 80, 55)}, ${hslToHex(h, 80, 85)})`;
    $$('.accent-dot.on').forEach((x) => x.classList.remove('on'));
  }
});
$('#main').addEventListener('change', (e) => {
  if (e.target.id === 'sort') { S.settings.sort = e.target.value; save(); refreshList(); }
  if (e.target.id === 'groupby') { S.settings.groupBy = e.target.value; save(); refreshList(); }
  if (e.target.id === 'songfilter') { S.settings.songFilter = e.target.value; save(); renderMain(); }
  if (e.target.id === 'dblclick') { S.settings.dblClick = e.target.value; save(); }
  if (e.target.id === 'discreet') { S.settings.discreet = e.target.value; save(); renderPlayer(); renderNP(); updateMediaSession(); glyphText(); toast(e.target.value === 'off' ? 'Discreet mode off' : 'Discreet mode on'); }
  if (e.target.id === 'phone-url') { S.settings.phoneUrl = e.target.value.trim(); save(); toast('Phone app address saved'); }
  if (e.target.id === 'hue-range' || e.target.id === 'light-range') { save(); renderMain(); }
  if (e.target.dataset && e.target.dataset.vizspot) {
    const v = { ...(S.settings.vizSpots || {}) };
    VIZ_SPOTS.forEach(([k]) => { if (!(k in v)) v[k] = true; });
    v[e.target.dataset.vizspot] = e.target.checked;
    S.settings.vizSpots = v; save();
    renderDateWidget(); renderSidebar(); refreshList(); renderPlayer(); viz.start(); syncTaskbarTimer();
  }
});

// ---------------------------------------------------------------- drag & drop (rows, sections, dock, sidebar, files)
let drag = null; // { ids, id, ctx, idx } or { sec, ctx, idx } or { plMove }
const TRACK_MIME = 'application/x-m3r4k1-track';
function clearDropMarks() {
  $$('.dragging, .drop-before, .drop-after, .drop-left, .drop-right, .drop-into').forEach((el) => el.classList.remove('dragging', 'drop-before', 'drop-after', 'drop-left', 'drop-right', 'drop-into'));
  $$('.drop-target').forEach((el) => el.classList.remove('drop-target'));
}
// the dock: drop songs on a playlist, tag, the queue…
function showDock(ids) {
  let el = document.getElementById('dropdock');
  if (!el) { el = document.createElement('div'); el.id = 'dropdock'; document.body.appendChild(el); }
  const icon = (d) => (d.kind === 'tag' ? (d.add ? ic.plus : `<span class="dk-dot" style="background:${d.color}"></span>`) : d.kind === 'pl' ? (d.add ? ic.plus : ic.playlist) : d.k === 'queue' ? ic.queueAdd : d.k === 'next' ? ic.playNext : ic.heart);
  const group = (kind, label) => {
    const ds = dockTargets().filter((d) => d.kind === kind);
    return `<div class="dk-group"><div class="dk-label">${label}</div><div class="dk-row">${ds.map((d) => `<div class="dk ${d.add ? 'add' : ''}" data-dock="${esc(d.k)}" ${d.color ? `style="--c:${d.color}"` : ''}>${icon(d)}<span>${esc(d.label)}</span></div>`).join('')}</div></div>`;
  };
  el.innerHTML = `<div class="dk-head"><span class="reddot"></span>Drop ${ids.length === 1 ? `“${esc((byId.get(ids[0]) || {}).title || 'song')}”` : `${ids.length} songs`} on…</div>${group('act', 'Play')}${group('tag', 'Tag')}${group('pl', 'Playlist')}`;
  el.classList.add('show');
}
function hideDock() { const el = document.getElementById('dropdock'); if (el) el.classList.remove('show'); }
function dockDrop(k, ids) {
  ids = ids.filter((id) => byId.has(id));
  if (!ids.length) return;
  const n = ids.length === 1 ? 'Song' : `${ids.length} songs`;
  if (k === 'queue') return addToQueue(ids);
  if (k === 'next') return addToQueue(ids, { playNext: true });
  if (k === 'fav') { ids.forEach((id) => { const t = byId.get(id); if (t) t.favorite = true; }); save(); renderSidebar(); refreshList(); return toast(`${n} added to favorites`); }
  if (k === 'newtag') return openTagPicker(ids);
  if (k === 'newpl') return openPlaylistEditor(null, { addIds: ids });
  if (k.startsWith('tag:')) { const g = tagsById().get(k.slice(4)); if (!g) return; setTagOn(ids, g.id, true); save(); refreshList(); return toast(`${n} tagged “${g.name}”`); }
  if (k.startsWith('pl:')) return addToPlaylist(k.slice(3), ids);
}
document.addEventListener('dragover', (e) => {
  const d = e.target.closest && e.target.closest('[data-dock]');
  if (!d || !drag || !drag.ids) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
  $$('#dropdock .dk.over').forEach((x) => x !== d && x.classList.remove('over'));
  d.classList.add('over');
});
document.addEventListener('dragleave', (e) => {
  const d = e.target.closest && e.target.closest('[data-dock]');
  if (d && !d.contains(e.relatedTarget)) d.classList.remove('over');
});
document.addEventListener('drop', (e) => {
  const d = e.target.closest && e.target.closest('[data-dock]');
  if (!d || !drag || !drag.ids) return;
  e.preventDefault(); e.stopPropagation();
  const ids = drag.ids;
  hideDock(); clearDropMarks();
  dockDrop(d.dataset.dock, ids);
}, true);

$('#main').addEventListener('dragstart', (e) => {
  const bt = arranging && e.target.closest && e.target.closest('.bcard[data-idx], .sound-card[data-idx]');
  if (bt) {
    drag = { ctx: 'board', idx: +bt.dataset.idx };
    e.dataTransfer.setData('text/plain', 'tile');
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => bt.classList.add('dragging'), 0);
    return;
  }
  const ss = arranging && e.target.closest && e.target.closest('.snd-sec');
  if (ss) {
    drag = { ssec: ss.dataset.ssec, idx: +ss.dataset.idx, ctx: 'board' };
    e.dataTransfer.setData('text/plain', 'section');
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => { ss.classList.add('dragging'); const g = ss.nextElementSibling; if (g) g.classList.add('dragging'); }, 0);
    return;
  }
  const secRow = e.target.closest && e.target.closest('.sec-row');
  if (secRow) {
    drag = { sec: secRow.dataset.sec, ctx: 'playlist', idx: +secRow.dataset.idx };
    e.dataTransfer.setData('text/plain', 'section');
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => { secRow.classList.add('dragging'); const pl = S.playlists.find((p) => p.id === view.id); if (pl) sectionIds(pl, drag.sec).forEach((id) => { const r = $(`#list-host .trow[data-id="${CSS.escape(id)}"]`); if (r) r.classList.add('dragging'); }); }, 0);
    return;
  }
  const info = rowInfo(e.target);
  if (!info || !info.t) return;
  const ids = selected.size > 1 && selected.has(info.t.id) ? selectedIds() : [info.t.id];
  drag = { id: info.t.id, ids, ctx: info.ctx, idx: info.idx };
  e.dataTransfer.setData(TRACK_MIME, ids.join(','));
  e.dataTransfer.effectAllowed = 'copyMove';
  if (ids.length > 1) {
    const g = document.createElement('div'); g.className = 'drag-ghost'; g.textContent = `${ids.length} songs`;
    document.body.appendChild(g); e.dataTransfer.setDragImage(g, 20, 20); setTimeout(() => g.remove(), 0);
  }
  setTimeout(() => { info.row.classList.add('dragging'); if (drag && drag.ids) showDock(ids); }, 0);
});
$('#main').addEventListener('dragend', () => { drag = null; hideDock(); clearDropMarks(); });
// Sounds "Arrange" mode: drop a tile before/after another tile, onto a section header (goes first) or into a section's empty space (goes last)
function soundDropSpot(e) {
  if (!arranging || !drag || drag.ctx !== 'board') return null;
  const b = currentBoard();
  if (!b) return null;
  const tile = e.target.closest('.sound-card[data-idx], .bcard[data-idx]');
  const head = e.target.closest('.snd-sec');
  const grid = e.target.closest('.snd-grid');
  if (drag.ssec) {
    const el = head || tile || (grid && grid.previousElementSibling && grid.previousElementSibling.classList.contains('snd-sec') ? grid.previousElementSibling : null);
    if (!el) return null;
    const idx = +el.dataset.idx;
    return { el: head || el, kind: 'sec', idx, after: idx > drag.idx };
  }
  if (tile) { const r = tile.getBoundingClientRect(); const after = e.clientX > r.left + r.width / 2; return { el: tile, kind: 'tile', to: +tile.dataset.idx + (after ? 1 : 0), cls: after ? 'drop-right' : 'drop-left' }; }
  if (head) return { el: head, kind: 'head', to: +head.dataset.idx + 1, cls: 'drop-into' };
  if (grid) { const m = grid.dataset.grid || null; return { el: grid, kind: 'grid', to: sectionEnd(b, m), cls: 'drop-into' }; }
  return null;
}
$('#main').addEventListener('dragover', (e) => {
  const sp = soundDropSpot(e);
  if (!sp) return;
  e.preventDefault(); e.stopImmediatePropagation();
  e.dataTransfer.dropEffect = 'move';
  $$('.drop-left, .drop-right, .drop-into, .drop-before, .drop-after').forEach((el) => el !== sp.el && el.classList.remove('drop-left', 'drop-right', 'drop-into', 'drop-before', 'drop-after'));
  sp.el.classList.remove('drop-left', 'drop-right', 'drop-into', 'drop-before', 'drop-after');
  sp.el.classList.add(sp.kind === 'sec' ? (sp.after ? 'drop-after' : 'drop-before') : sp.cls);
}, true);
$('#main').addEventListener('drop', (e) => {
  const sp = soundDropSpot(e);
  if (!sp) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const b = currentBoard();
  const ok = sp.kind === 'sec' ? plMoveBlock(b, drag.ssec, sp.idx, sp.after) : boardMove(b, drag.idx, sp.to);
  clearDropMarks();
  if (ok) { save(); renderMain(); }
}, true);
const reorderable = () => drag && ['queue', 'playlist', 'album'].includes(drag.ctx) && !(drag.ctx === 'playlist' && (S.playlists.find((p) => p.id === view.id) || {}).smart);
$('#main').addEventListener('dragover', (e) => {
  if (!reorderable()) return;
  const row = e.target.closest('.trow');
  if (!row || row.dataset.ctx !== drag.ctx) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  const r = row.getBoundingClientRect();
  const after = e.clientY > r.top + r.height / 2;
  $$('.drop-before, .drop-after').forEach((el) => el.classList.remove('drop-before', 'drop-after'));
  row.classList.add(after ? 'drop-after' : 'drop-before');
});
$('#main').addEventListener('drop', (e) => {
  if (!reorderable()) return;
  const row = e.target.closest('.trow');
  if (!row || row.dataset.ctx !== drag.ctx) return;
  e.preventDefault();
  const r = row.getBoundingClientRect();
  const after = e.clientY > r.top + r.height / 2;
  const to = +row.dataset.idx + (after ? 1 : 0);
  const from = drag.idx;
  if (drag.sec) {
    const pl = S.playlists.find((p) => p.id === view.id);
    if (pl && plMoveBlock(pl, drag.sec, +row.dataset.idx, after)) { save(); renderMain(); }
    return;
  }
  if (to === from || to === from + 1) return;
  if (drag.ctx === 'queue') moveQueue(from, to);
  else if (drag.ctx === 'album') {
    const al = albumsById.get(view.id);
    if (!al) return;
    const [x] = al.items.splice(from, 1);
    al.items.splice(to > from ? to - 1 : to, 0, x);
    save(); refreshList();
  } else {
    const pl = S.playlists.find((p) => p.id === view.id);
    if (!pl || pl.smart) return;
    plSnapshot(pl);
    const [x] = pl.items.splice(from, 1);
    pl.items.splice(to > from ? to - 1 : to, 0, x);
    save(); renderMain();
  }
});

// sidebar
$('#sidebar').addEventListener('click', (e) => {
  const n = e.target.closest('[data-nav]');
  if (n && n.dataset.nav === 'phone') return openSend();
  if (n) return setView({ type: n.dataset.nav });
  const p = e.target.closest('[data-pl]');
  if (p) return setView({ type: 'playlist', id: p.dataset.pl });
  const nb = e.target.closest('#btn-new-playlist');
  if (nb) { const r = nb.getBoundingClientRect(); newPlaylistMenu(r.left, r.bottom + 4); }
});
$('#sidebar').addEventListener('contextmenu', (e) => {
  const p = e.target.closest('[data-pl]');
  if (!p) return;
  e.preventDefault();
  const pl = S.playlists.find((x) => x.id === p.dataset.pl);
  showMenu(e.clientX, e.clientY, [
    { label: 'Play', icon: ic.play, act: () => plTrackIds(pl).length && playList(plTrackIds(pl)) },
    { label: 'Add to queue', icon: ic.queueAdd, act: () => addToQueue(plTrackIds(pl)) },
    { label: 'Edit…', icon: ic.edit, act: () => (pl.smart ? openSmartEditor(pl.id) : openPlaylistEditor(pl.id)) },
    { label: 'Send to…', icon: ic.send, act: () => openSend({ playlistIds: [pl.id] }) },
    '-', { label: 'Delete playlist', icon: ic.trash, danger: true, act: () => deletePlaylist(pl.id) },
  ]);
});
// drag playlists in the sidebar to reorder them
$('#sidebar').addEventListener('dragstart', (e) => {
  const p = e.target.closest && e.target.closest('[data-pl]');
  if (!p) return;
  drag = { plMove: p.dataset.pl };
  e.dataTransfer.setData('text/plain', 'playlist');
  e.dataTransfer.effectAllowed = 'move';
  setTimeout(() => p.classList.add('dragging'), 0);
});
$('#sidebar').addEventListener('dragend', () => { drag = null; clearDropMarks(); });
const sideTarget = (e) => e.target.closest('[data-nav="queue"], [data-nav="favorites"], [data-pl]');
$('#sidebar').addEventListener('dragover', (e) => {
  if (drag && drag.plMove) {
    const p = e.target.closest('[data-pl]');
    $$('#playlist-nav .drop-before, #playlist-nav .drop-after').forEach((el) => el.classList.remove('drop-before', 'drop-after'));
    if (!p || p.dataset.pl === drag.plMove) return;
    e.preventDefault();
    const r = p.getBoundingClientRect();
    p.classList.add(e.clientY > r.top + r.height / 2 ? 'drop-after' : 'drop-before');
    return;
  }
  if (!e.dataTransfer.types.includes(TRACK_MIME)) return;
  const tgt = sideTarget(e);
  $$('.drop-target').forEach((el) => el !== tgt && el.classList.remove('drop-target'));
  if (!tgt) return;
  if (tgt.dataset.pl && (S.playlists.find((x) => x.id === tgt.dataset.pl) || {}).smart) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
  tgt.classList.add('drop-target');
});
$('#sidebar').addEventListener('dragleave', (e) => {
  const tgt = e.target.closest('.drop-target');
  if (tgt && !tgt.contains(e.relatedTarget)) tgt.classList.remove('drop-target');
});
$('#sidebar').addEventListener('drop', (e) => {
  if (drag && drag.plMove) {
    const p = e.target.closest('[data-pl]');
    clearDropMarks();
    if (!p || p.dataset.pl === drag.plMove) return;
    e.preventDefault();
    const r = p.getBoundingClientRect();
    const from = S.playlists.findIndex((x) => x.id === drag.plMove);
    const [pl] = S.playlists.splice(from, 1);
    let to = S.playlists.findIndex((x) => x.id === p.dataset.pl) + (e.clientY > r.top + r.height / 2 ? 1 : 0);
    S.playlists.splice(to, 0, pl);
    save(); renderSidebar();
    if (view.type === 'library') renderMain();
    return;
  }
  const raw = e.dataTransfer.getData(TRACK_MIME);
  const tgt = sideTarget(e);
  clearDropMarks(); hideDock();
  if (!raw || !tgt) return;
  e.preventDefault();
  const ids = raw.split(',');
  if (tgt.dataset.pl) addToPlaylist(tgt.dataset.pl, ids);
  else dockDrop(tgt.dataset.nav === 'favorites' ? 'fav' : 'queue', ids);
});

// files dropped from Explorer
let dzDepth = 0;
function hideDropzone() { dzDepth = 0; $('#dropzone').classList.add('hidden'); }
window.addEventListener('dragenter', (e) => {
  if (!e.dataTransfer.types.includes('Files') || modalClose) return;
  dzDepth++;
  $('#dropzone').classList.remove('hidden');
});
window.addEventListener('dragleave', (e) => {
  if (!e.dataTransfer.types.includes('Files')) return;
  dzDepth = Math.max(0, dzDepth - 1);
  if (!dzDepth) hideDropzone();
});
window.addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
window.addEventListener('drop', (e) => {
  if (!e.dataTransfer.types.includes('Files')) return;
  e.preventDefault();
  hideDropzone();
  if (modalClose) return;
  const paths = Array.from(e.dataTransfer.files).map((f) => api.pathForFile(f)).filter(Boolean);
  const bundles = paths.filter((p) => /\.m3r4k1$/i.test(p));
  const audioPaths = paths.filter((p) => !/\.m3r4k1$/i.test(p));
  (async () => {
    for (const b of bundles) await importLibraryFile(b);
    if (!audioPaths.length) return;
    const isDir = await api.areDirs(audioPaths);
    const dirs = audioPaths.filter((_, i) => isDir[i]);
    const files = audioPaths.filter((_, i) => !isDir[i]);
    if (dirs.length) {
      const asAlbums = await askFoldersAsAlbums(dirs.length);
      if (asAlbums === null) return;
      if (asAlbums) await uploadAlbum('paths', dirs); else await doImport('paths', dirs);
    }
    if (files.length) await doImport('paths', files, { asSound: view.type === 'sounds' });
  })();
});

// image load failures fall back to the gradient placeholder
document.addEventListener('error', (e) => { if (e.target && e.target.tagName === 'IMG') e.target.remove(); }, true);

// ---------------------------------------------------------------- events: player + now playing
$('#p-play').onclick = togglePlay;
$('#p-next').onclick = () => next();
$('#p-prev').onclick = prev;
$('#p-shuffle').onclick = () => { S.settings.shuffle = !S.settings.shuffle; shuffleHistory = []; save(); renderPlayer(); renderNP(); toast(S.settings.shuffle ? 'Shuffle on' : 'Shuffle off', 1200); };
$('#p-repeat').addEventListener('contextmenu', (e) => { e.preventDefault(); showMenu(e.clientX - 80, e.clientY - 400, loopMenuItems()); });
$('#p-repeat').onclick = () => {
  S.settings.repeat = { off: 'all', all: 'one', one: 'off' }[S.settings.repeat];
  save(); renderPlayer(); renderNP();
  toast({ off: 'Repeat off', all: 'Repeat queue', one: 'Repeat this song' }[S.settings.repeat], 1200);
};
$('#p-eq').innerHTML = ic.eq;
$('#p-eq').onclick = () => openEqualizer();
$('#p-mini').onclick = () => toggleMini(!miniOpen);
$('#p-queue').onclick = () => setView(view.type === 'queue' ? { type: 'library' } : { type: 'queue' });
$('#p-np').onclick = () => { S.settings.showNP = !S.settings.showNP; save(); renderNP(); renderPlayer(); };
$('#p-fav').onclick = () => { const t = currentTrack(); if (t) toggleFav(t.id); };
$('#player').addEventListener('click', (e) => { if (e.target.closest('#p-cover')) { const t = currentTrack(); if (t) openEditTrack(t.id); } });
$('#p-title').addEventListener('click', () => { if (currentTrack()) setView({ type: 'queue' }); });
$('#p-title').style.cursor = 'pointer';
$('#p-mute').onclick = () => { S.settings.muted = !S.settings.muted; if (!S.settings.muted && S.settings.volume === 0) S.settings.volume = 0.5; save(); renderVolume(); };
$('#p-volume').addEventListener('input', (e) => {
  S.settings.volume = e.target.value / 100; S.settings.muted = false; renderVolume(); save();
});
$('#p-volume').addEventListener('wheel', (e) => { e.preventDefault(); changeVolume(e.deltaY < 0 ? 0.05 : -0.05); }, { passive: false });
function changeVolume(d) { S.settings.volume = Math.max(0, Math.min(1, S.settings.volume + d)); S.settings.muted = false; renderVolume(); save(); }
const seekbar = $('#p-seekbar');
seekbar.addEventListener('input', () => {
  seeking = true;
  const d = audio.duration || 0;
  seekbar.parentElement.style.setProperty('--fill', `${seekbar.value / 10}%`);
  $('#p-cur').textContent = fmt((seekbar.value / 1000) * d);
});
seekbar.addEventListener('change', () => {
  const d = audio.duration || 0;
  if (d && loadedQid) audio.currentTime = (seekbar.value / 1000) * d;
  seeking = false;
  updateProgress();
});

$('#nowplaying').addEventListener('click', (e) => {
  const a = e.target.closest('[data-act]');
  const j = e.target.closest('[data-qjump]');
  if (j) return loadIndex(+j.dataset.qjump);
  if (!a) return;
  if (a.dataset.act === 'np-close') { S.settings.showNP = false; save(); renderNP(); renderPlayer(); }
  if (a.dataset.act === 'glyph-open') openGlyph();
  if (a.dataset.act === 'np-lyrics') toggleLyrics();
  if (a.dataset.act === 'np-edit') { const t = currentTrack(); if (t) openEditTrack(t.id); }
  if (a.dataset.act === 'go-queue') setView({ type: 'queue' });
  if (a.dataset.act === 'np-shuffle') $('#p-shuffle').click();
  if (a.dataset.act === 'np-repeat') $('#p-repeat').click();
});

// ---------------------------------------------------------------- keyboard
document.addEventListener('keydown', (e) => {
  if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); return e.key === 'ArrowLeft' ? goBack() : goForward(); }
  if (e.key === 'BrowserBack') { e.preventDefault(); return goBack(); }
  if (e.key === 'BrowserForward') { e.preventDefault(); return goForward(); }
  if (e.key === 'Escape' && glyphOpen) return closeGlyph();
  if (e.key === 'Escape') { if (cropOpen) return; if ($('#menu-root').firstChild) return hideMenu(); if (modalClose) return closeModal(); if (selected.size) return clearSelection(); }
  const typing = e.target.matches('input:not([type=range]):not([type=checkbox]):not([type=color]), textarea, select');
  if (e.ctrlKey && e.key.toLowerCase() === 'o') { e.preventDefault(); return doImport('files'); }
  if (e.ctrlKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    if (view.type !== 'library' && view.type !== 'favorites') setView({ type: 'library' });
    const s = $('#search'); if (s) { s.focus(); s.select(); }
    return;
  }
  if (typing || modalClose) return;
  if (e.ctrlKey && e.key.toLowerCase() === 'a') { const rows = selectableRows(); if (rows.length) { e.preventDefault(); selected = new Set(rows.map((r) => r.dataset.id)); paintSelection(); } return; }
  if (e.code === 'Space') { e.preventDefault(); return togglePlay(); }
  if (e.key === 'ArrowRight') { e.preventDefault(); return e.ctrlKey ? next() : (audio.currentTime = Math.min((audio.duration || 0), audio.currentTime + 5)); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); return e.ctrlKey ? prev() : (audio.currentTime = Math.max(0, audio.currentTime - 5)); }
  if (e.key === 'ArrowUp' && e.ctrlKey) { e.preventDefault(); return changeVolume(0.05); }
  if (e.key === 'ArrowDown' && e.ctrlKey) { e.preventDefault(); return changeVolume(-0.05); }
  if (e.key.toLowerCase() === 'm') return $('#p-mute').click();
  if (e.key.toLowerCase() === 'q') return setView(view.type === 'queue' ? { type: 'library' } : { type: 'queue' });
  if (e.key.toLowerCase() === 'l') return toggleLyrics();
  if (e.key.toLowerCase() === 'g') return glyphOpen ? closeGlyph() : openGlyph();
});

// ---------------------------------------------------------------- open files from Explorer ("Open with")
async function openExternal(files) {
  for (const b of files.filter((f) => /\.m3r4k1$/i.test(f))) await importLibraryFile(b);
  files = files.filter((f) => !/\.m3r4k1$/i.test(f));
  if (!files.length) return;
  const tracks = await doImport('paths', files);
  if (!tracks.length) return;
  playNow(tracks[0].id);
  if (tracks.length > 1) addToQueue(tracks.slice(1).map((t) => t.id), { playNext: true, silent: true });
}
api.onOpenFiles(openExternal);

function askFoldersAsAlbums(n) {
  return new Promise((resolve) => {
    let result = null;
    const m = openModal(`<div class="modal-head"><h3>${n === 1 ? 'Add this folder as' : `Add ${n} folders as`}</h3></div>
      <div class="modal-body"><p style="margin:0;color:var(--text-2);line-height:1.5">${n === 1 ? 'An album keeps the songs together with their track order, cover and details.' : 'Each folder becomes its own album, with track order and cover picked up automatically.'}</p></div>
      <div class="modal-foot"><button class="btn ghost" data-x="cancel">Cancel</button><button class="btn" data-x="songs">${ic.note('').replace('class=""', 'style="width:16px;height:16px"')} Just songs</button><button class="btn primary" data-x="album">${ic.album} ${n === 1 ? 'An album' : `${n} albums`}</button></div>`,
    { narrow: true, onClose: () => resolve(result) });
    m.querySelector('[data-x="cancel"]').onclick = () => closeModal();
    m.querySelector('[data-x="songs"]').onclick = () => { result = false; closeModal(); };
    m.querySelector('[data-x="album"]').onclick = () => { result = true; closeModal(); };
  });
}

// ---------------------------------------------------------------- import a library file (.m3r4k1)
async function importLibraryFile(file) {
  const pt = progressToast('Importing library…');
  let res;
  try { res = await api.importLibrary(file || null, S.tracks.map((t) => t.id), S.playlists.map((p) => p.id), S.albums.map((a) => a.id)); } finally { pt.close(); }
  if (!res) return;
  if (res.error) return toast(res.error, 4000);
  toast(mergeImported(res).join(' · '), 4000);
}
// add imported songs, playlists and albums (from a library file or from a contact); never overwrites anything
function mergeImported(res) {
  // re-check against the library as it is now, in case it changed while the file was being read
  const newTracks = res.tracks.filter((t) => !byId.has(t.id));
  const newPlaylists = res.playlists.filter((p) => !S.playlists.some((x) => x.id === p.id));
  res.skipped += res.tracks.length - newTracks.length;
  res.tracks = newTracks; res.playlists = newPlaylists;
  const newAlbums = (res.albums || []).filter((a) => !albumsById.has(a.id));
  for (const g of res.tags || []) if (!tagsById().has(g.id)) { S.tags.push(g); tagsChanged(); }
  S.tracks.push(...newTracks);
  S.playlists.push(...newPlaylists);
  S.albums.push(...newAlbums);
  reindex();
  // new songs that belong to an album this library already has
  for (const t of newTracks) {
    if (!t.albumId) continue;
    const al = albumsById.get(t.albumId);
    if (al && !al.items.includes(t.id)) al.items.push(t.id);
    else if (!al) delete t.albumId;
  }
  save();
  renderAll();
  const parts = [res.tracks.length ? `${plural(res.tracks.length, 'song')} added` : 'Nothing new'];
  if (newAlbums.length) parts.push(plural(newAlbums.length, 'album'));
  if (res.playlists.length) parts.push(plural(res.playlists.length, 'playlist'));
  if (res.skipped) parts.push(`${plural(res.skipped, 'song')} already in your library`);
  if (res.failed) parts.push(`${res.failed} failed`);
  return parts;
}

// ---------------------------------------------------------------- send to phone
let shareUI = null;
function qrSVG(qr) {
  const n = qr.size, q = 2;
  const finderAt = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  let dots = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (qr.data[y * n + x] && !finderAt(x, y)) dots += `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.45"/>`;
  }
  const finder = (x, y) => `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.7" fill="none" stroke="#000" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.9"/>`;
  return `<svg viewBox="${-q} ${-q} ${n + 2 * q} ${n + 2 * q}" fill="#000">${dots}${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
}
const fmtBytes = (b) => (b > 1e9 ? `${(b / 1e9).toFixed(1)} GB` : b > 1e6 ? `${Math.round(b / 1e6)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);

function shareLibJson() {
  return JSON.stringify({ tracks: S.tracks.filter((t) => !missing.has(t.id)), playlists: S.playlists, albums: S.albums, tags: S.tags, soundBoard: soundBoard(), musicBoard: musicBoard() });
}

async function exportLibraryFile() {
  if (!S.tracks.length) return toast('Add some music first');
  const pt = progressToast('Exporting…');
  let res;
  try { res = await api.exportLibrary(shareLibJson()); } finally { pt.close(); }
  if (!res) return;
  if (res.error) return toast(`Export failed: ${res.error}`, 4000);
  toast(`Exported ${plural(res.tracks, 'song')} · ${fmtBytes(res.bytes)}`, 3500);
  api.showInFolder(res.path);
}
api.onExportProgress((p) => { if (activeProgress) activeProgress.set(`Exporting… ${p.total ? Math.round((p.done / p.total) * 100) : 100}%`); });

async function openSendToPhone() {
  if (!S.tracks.length) return toast('Add some music first');
  const info = await api.shareStart(shareLibJson(), S.settings.phoneUrl || '');
  if (!info || info.error) return toast(`Couldn't start sharing: ${(info && info.error) || 'unknown error'}`, 4000);
  const hasNet = !!(info.host && info.qr);
  const win = appInfo.platform === 'win32';
  const m = openModal(`<div class="modal-head"><h3>Send to phone</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body">
      <div class="share-grid">
        <div class="qr-tile">${hasNet ? qrSVG(info.qr) : `<div class="qr-none">${ic.wifi}<span>No network</span></div>`}</div>
        <div class="share-side">
          <div class="steps">
            <div class="step"><b>01</b><span>Point your phone's <strong>camera</strong> (or Google Lens) at the code and open the link.</span></div>
            <div class="step"><b>02</b><span>Tap <strong>Receive on this phone</strong>. M3R4K1 opens and ${plural(info.tracks, 'song')} copy over Wi-Fi.</span></div>
            <div class="step"><b>03</b><span>Keep this window open until it says done.</span></div>
          </div>
          ${hasNet ? `<div class="share-addr mono" style="margin-top:14px">${esc(info.payload)}</div>` : ''}
          <div class="share-status" id="share-status">${hasNet ? '<span class="reddot pulse"></span><span>Waiting for your phone…</span>' : '<span>This computer isn\'t on a network. Use <b>Export library file</b> instead.</span>'}</div>
          <div class="dotbar share-bar hidden" id="share-bar"><div class="db-base"></div><div class="db-fill"></div></div>
        </div>
      </div>
      <div class="share-help">
        <div><b>Nothing happens on the phone?</b> Both devices must be on the same Wi-Fi (not a guest network). ${win ? 'Windows Firewall often blocks it silently: click <b>Fix firewall</b> once (it asks for admin rights).' : 'On Bazzite/Fedora, run <span class="mono">sudo firewall-cmd --permanent --add-port=47321-47330/tcp &amp;&amp; sudo firewall-cmd --reload</span> once.'}</div>
        <div style="margin-top:8px"><b>iPhone, or still stuck?</b> Use <b>Export library file</b> and open it in the phone app (Receive → Import library file).</div>
      </div>
    </div>
    <div class="modal-foot"><div class="left"><button class="btn" data-x="export">${ic.download} Export library file</button>${win ? `<button class="btn" data-x="firewall">${ic.wifi} Fix firewall</button>` : ''}</div><button class="btn invert" data-x="close">Done</button></div>`,
  { onClose: () => { api.shareStop(); shareUI = null; } });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="export"]').onclick = () => exportLibraryFile();
  const fw = m.querySelector('[data-x="firewall"]');
  if (fw) fw.onclick = async () => {
    fw.disabled = true;
    const r = await api.fixFirewall();
    fw.disabled = false;
    if (r.ok) toast('Firewall fixed · try the phone again', 3500);
    else toast(r.error === 'cancelled' ? 'Cancelled · the firewall was not changed' : `Couldn't change the firewall: ${r.error}`, 4500);
  };
  shareUI = { status: m.querySelector('#share-status'), bar: m.querySelector('#share-bar') };
}

api.onShareEvent((ev) => {
  if (ev.type === 'phoneurl') { S.settings.phoneUrl = ev.url; save(); }
  if (!shareUI) return;
  const st = shareUI.status, bar = shareUI.bar;
  if (ev.type === 'opened') st.innerHTML = '<span class="reddot pulse"></span><span>Phone opened the link · waiting for “Receive on this phone”…</span>';
  if (ev.type === 'connected') st.innerHTML = '<span class="reddot pulse"></span><span>Phone connected · checking what it needs…</span>';
  if (ev.type === 'status') {
    if (ev.state === 'syncing') {
      const done = +ev.done || 0, total = +ev.total || 0;
      st.innerHTML = `<span class="reddot pulse"></span><span>Sending <b class="dot">${done}/${total}</b> ${esc(ev.title || '')}</span>`;
      bar.classList.remove('hidden');
      bar.style.setProperty('--fill', `${total ? (done / total) * 100 : 0}%`);
    } else if (ev.state === 'done') {
      st.innerHTML = `<span class="reddot" style="background:#3ddc84"></span><span>Done · ${esc(ev.summary || 'your phone is up to date')}</span>`;
      bar.classList.remove('hidden');
      bar.style.setProperty('--fill', '100%');
    } else if (ev.state === 'error') {
      st.innerHTML = `<span class="reddot"></span><span>Phone reported a problem: ${esc(ev.message || 'unknown')}</span>`;
    }
  }
});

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

// ---------------------------------------------------------------- friends & devices: send music straight to someone's M3R4K1
const P2P_TF = ['id', 'title', 'artist', 'album', 'year', 'genre', 'description', 'format', 'duration', 'favorite', 'playCount', 'addedAt', 'albumId', 'albumArtist', 'trackNo', 'discNo', 'fp', 'kind', 'tags', 'lyrics'];
let p2pReady = false;
let p2pFail = '';
const p2pSending = new Map(); // contact code -> { text, pct, abort }
const deviceName = () => (S.settings.deviceName || '').trim() || appInfo.hostname || 'Computer';
const firstName = (n) => String(n || '').split(/[\s·]/)[0] || n;

// what the user picked → a small library (everything, or some songs / playlists / albums)
function selectionLib(sel) {
  const here = (t) => t && !missing.has(t.id);
  if (!sel || sel.all) return { lib: { tracks: S.tracks.filter(here), playlists: S.playlists, albums: S.albums, tags: S.tags, soundBoard: soundBoard(), musicBoard: musicBoard() }, title: 'Your whole library' };
  const ids = new Set(sel.trackIds || []);
  const pls = S.playlists.filter((p) => (sel.playlistIds || []).includes(p.id));
  pls.forEach((p) => plTrackIds(p).forEach((id) => ids.add(id)));
  const pickedAl = S.albums.filter((a) => (sel.albumIds || []).includes(a.id));
  pickedAl.forEach((a) => a.items.forEach((id) => ids.add(id)));
  const tracks = [...ids].map((id) => byId.get(id)).filter(here);
  const have = new Set(tracks.map((t) => t.id));
  // an album comes along when you send all of it
  const albums = S.albums.filter((a) => pickedAl.includes(a) || (a.items.length && a.items.every((id) => have.has(id))));
  // a smart playlist travels as a normal one with today's songs
  const playlists = pls.map((p) => (p.smart ? { ...p, smart: undefined, items: plTrackIds(p), secs: {} } : p));
  const used = new Set(tracks.flatMap((t) => t.tags || []));
  const title = pls.length === 1 && !pickedAl.length && !(sel.trackIds || []).length ? `Playlist “${pls[0].name}”`
    : pickedAl.length === 1 && !pls.length && !(sel.trackIds || []).length ? `Album “${pickedAl[0].title}”`
    : tracks.length === 1 ? `“${tracks[0].title}”` : plural(tracks.length, 'song');
  return { lib: { tracks, playlists, albums, tags: S.tags.filter((g) => used.has(g.id)) }, title };
}

const p2pHost = {
  load: () => S.p2p || {},
  save: (d) => { S.p2p = d; save(); },
  deviceName,
  syncPacket: () => (S.settings.syncOn === false ? null : syncPacket()),
  applySync: (m) => (S.settings.syncOn === false ? null : afterSync(applySync(m))),
  relayUrls: () => (appInfo.relays && appInfo.relays.length ? appInfo.relays : (S.settings.p2pRelays || null)),
  turn: () => (Array.isArray(S.settings.turn) && S.settings.turn.length ? S.settings.turn : null),
  setTurn: (t) => { S.settings.turn = t; save(); },
  emit: (type, d) => {
    if (type === 'contacts' || type === 'paired') { renderSendModal(); renderSidebar(); }
    if (type === 'paired') toast(`${d.contact.name} added`, 3000);
    if (type === 'pair-request') pairRequestCard(d);
    if (type === 'incoming') incomingCard(d);
    if (type === 'removed-by') toast(`${d.contact.name} removed you from their contacts`, 4000);
  },
  async makeIndex(sel) {
    const { lib, title } = selectionLib(sel);
    const index = await api.p2pIndex(JSON.stringify(lib));
    const keys = new Map(index.files.map((f) => [f.name, f.size]));
    const bytes = index.files.reduce((s, f) => s + f.size, 0);
    return { index, keys, summary: { title, songs: index.tracks.length, playlists: index.playlists.length, albums: index.albums.length, bytes } };
  },
  readChunk: (key, off, len) => api.p2pRead(key, off, len),
  receive: (o) => p2pReceive(o),
};

// Friends & devices is opt-in: while it's off, M3R4K1 connects to nothing at all
const p2pEnabled = () => (S.settings.p2pOn === undefined ? !!(S.p2p && S.p2p.identity) : !!S.settings.p2pOn);
const P2P_EXPLAIN = 'When it\'s on, M3R4K1 connects to public meeting points (Nostr relays) so your contacts can find you. They never see your music, names or files, but like any server they see your IP address, when you\'re online, and could tell which devices look for each other. When it\'s off, M3R4K1 connects to nothing, and you can still send music as a file (USB stick, Bluetooth, Quick Share, Signal).';
function setP2P(on) {
  S.settings.p2pOn = !!on;
  saveNow();
  if (on) { p2pFail = ''; startP2P(); toast('Friends & devices on'); }
  else setTimeout(() => location.reload(), 150); // a clean restart closes every connection
}
async function startP2P() {
  if (!p2pEnabled()) { p2pReady = false; renderSendModal(); return; }
  if (p2pReady) return;
  try {
    if (typeof Trystero === 'undefined' || typeof P2P === 'undefined') throw new Error('missing library');
    await P2P.init(p2pHost);
    p2pReady = true;
  } catch (e) { p2pFail = String(e && e.message || e); console.error('p2p', e); }
  renderSendModal();
}

// receive files from a contact into this library
async function p2pReceive({ contact, index, pull, report }) {
  const files = new Map((index.files || []).map((f) => [f.name, f]));
  const friend = !contact.mine;
  const todo = index.tracks.filter((t) => !byId.has(t.id) && files.has(`audio/${t.id}`));
  const size = (k) => (files.get(k) || { size: 0 }).size;
  const totalBytes = todo.reduce((s, t) => s + size(`audio/${t.id}`) + size(`cover/${t.id}`), 0);
  const card = progressCard(`Receiving from ${contact.name}`);
  let bytes = 0, done = 0, failed = 0, stopErr = null;
  const tick = (title) => {
    const pct = totalBytes ? bytes / totalBytes : 1;
    card.set(`${done}/${todo.length} · ${title || ''}`, pct);
    report({ state: 'sending', done, total: todo.length, bytes, totalBytes, title: title || '' });
  };
  const fetchTo = async (kind, key, name, title) => {
    const h = await api.p2pOpen(kind, name);
    let ok = false, out = null;
    try {
      await pull(key, size(key), async (b) => { await api.p2pWrite(h, b); bytes += b.length; tick(title); });
      ok = true;
    } finally { out = await api.p2pClose(h, ok); }
    return out;
  };
  card.onCancel = () => { card.cancelled = true; };
  const tracks = [];
  for (const t of todo) {
    if (card.cancelled) { stopErr = Object.assign(new Error('cancel'), { kind: 'cancel' }); break; }
    const ext = '.' + String(t.format || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '');
    try {
      const file = await fetchTo('lib', `audio/${t.id}`, t.id + ext, t.title);
      let cover = null;
      if (files.has(`cover/${t.id}`)) { try { cover = await fetchTo('cover', `cover/${t.id}`, `${t.id}-${Date.now()}.jpg`, t.title); } catch (e) { if (e && (e.kind === 'gone' || e.kind === 'cancel')) throw e; } }
      const n = {};
      for (const k of P2P_TF) if (t[k] !== undefined) n[k] = t[k];
      Object.assign(n, { file, cover, copied: true, originalName: `${t.title || t.id}${ext}` });
      for (const k of ['artist', 'album', 'year', 'genre', 'description']) if (n[k] == null) n[k] = '';
      n.favorite = friend ? false : !!n.favorite; n.playCount = friend ? 0 : n.playCount || 0; n.addedAt = Date.now(); n.duration = n.duration || 0;
      if (friend) delete n.tags;
      tracks.push(n);
    } catch (e) {
      if (e && (e.kind === 'gone' || e.kind === 'cancel')) { stopErr = e; break; }
      failed++;
    }
    done++; tick(t.title);
  }
  // playlists and albums (with their covers)
  const known = new Set([...S.tracks.map((t) => t.id), ...tracks.map((t) => t.id)]);
  const playlists = [], albums = [];
  if (!stopErr) {
    for (const p of index.playlists || []) {
      if (S.playlists.some((x) => x.id === p.id)) continue;
      let cover = null;
      if (files.has(`plcover/${p.id}`)) { try { cover = await fetchTo('cover', `plcover/${p.id}`, `${p.id}-${Date.now()}.jpg`); } catch { cover = null; } }
      const pl = { id: p.id, name: p.name || 'Playlist', description: p.description || '', items: (p.items || []).filter((id) => isSec(id) || known.has(id)), secs: p.secs || {}, added: (p.added || []).filter((id) => known.has(id)), cover, createdAt: p.createdAt || Date.now() };
      if (p.smart && !friend) pl.smart = p.smart;
      playlists.push(pl);
    }
    for (const a of index.albums || []) {
      if (albumsById.has(a.id)) continue;
      let cover = null;
      if (files.has(`alcover/${a.id}`)) { try { cover = await fetchTo('cover', `alcover/${a.id}`, `${a.id}-${Date.now()}.jpg`); } catch { cover = null; } }
      albums.push({ id: a.id, title: a.title || 'Album', artist: a.artist || '', year: a.year || '', genre: a.genre || '', description: a.description || '', cover, items: (a.items || []).filter((id) => known.has(id)), createdAt: a.createdAt || Date.now() });
    }
  }
  const res = { tracks, playlists, albums, tags: friend ? [] : index.tags || [], skipped: index.tracks.length - todo.length, failed };
  const parts = mergeImported(res);
  card.close();
  if (stopErr) {
    toast(stopErr.kind === 'cancel' ? `Stopped · kept ${plural(tracks.length, 'song')}` : `Connection to ${contact.name} lost · kept ${plural(tracks.length, 'song')}. Try again for the rest.`, 4500);
    throw stopErr;
  }
  toast(`From ${contact.name}: ${parts.join(' · ')}`, 4500);
  return { added: tracks.length };
}

// ---- floating cards (requests, incoming music, progress): they never close what you're doing
function p2pCard(html, cls = '') {
  let root = document.getElementById('p2p-cards');
  if (!root) { root = document.createElement('div'); root.id = 'p2p-cards'; document.body.appendChild(root); }
  const el = document.createElement('div');
  el.className = 'p2p-card ' + cls;
  el.innerHTML = html;
  root.appendChild(el);
  return el;
}
function progressCard(title) {
  const el = p2pCard(`<div class="pc-head"><span class="reddot pulse"></span><b>${esc(title)}</b><button class="icon-btn" data-x="cancel" title="Stop">${ic.x}</button></div>
    <div class="pc-sub">Connecting…</div><div class="dotbar"><div class="db-base"></div><div class="db-fill"></div></div>`, 'progress');
  const o = {
    el, cancelled: false, onCancel: null,
    set: (text, pct) => { el.querySelector('.pc-sub').textContent = `${text}${pct != null ? ` · ${Math.round(pct * 100)}%` : ''}`; el.querySelector('.dotbar').style.setProperty('--fill', `${Math.round((pct || 0) * 100)}%`); },
    close: () => el.remove(),
  };
  el.querySelector('[data-x="cancel"]').onclick = () => { if (o.onCancel) o.onCancel(); };
  return o;
}
function pairRequestCard(req) {
  const el = p2pCard(`<div class="pc-head">${ic.user}<b>${esc(req.name)} wants to connect</b></div>
    <div class="pc-sub">Code <span class="mono">${esc(req.codeText)}</span>. Only accept if you know who this is.</div>
    <label class="pc-check"><input type="checkbox" data-f="mine" ${req.mine ? 'checked' : ''}/> This is my own device (it can see and get my music)</label>
    <div class="pc-btns"><button class="btn ghost" data-x="no">Decline</button><button class="btn primary" data-x="yes">${ic.check} Accept</button></div>`);
  el.querySelector('[data-x="no"]').onclick = () => { req.decline(); el.remove(); };
  el.querySelector('[data-x="yes"]').onclick = async () => { el.remove(); await req.accept(el.querySelector('[data-f="mine"]').checked); };
  setTimeout(() => el.isConnected && (req.decline(), el.remove()), 9 * 60000);
}
function offerText(s) {
  const bits = [];
  if (s.title && !/song/.test(s.title)) bits.push(s.title);
  bits.push(plural(s.songs || 0, 'song'));
  if (s.bytes) bits.push(fmtBytes(s.bytes));
  return bits.join(' · ');
}
function incomingCard(offer) {
  const go = async (el) => {
    if (el) el.remove();
    try { await offer.accept(); } catch (e) { if (e && e.kind !== 'cancel' && e.kind !== 'gone') toast(`Receiving failed: ${e.message || e}`, 4000); }
  };
  if (offer.auto) { go(null); return; } // your own device: no questions
  const el = p2pCard(`<div class="pc-head">${ic.download}<b>${esc(offer.contact.name)} wants to send you music</b></div>
    <div class="pc-sub">${esc(offerText(offer.summary))}</div>
    <div class="pc-btns"><button class="btn ghost" data-x="no">Decline</button><button class="btn primary" data-x="yes">${ic.check} Accept</button></div>`);
  el.querySelector('[data-x="no"]').onclick = () => { offer.decline(); el.remove(); };
  el.querySelector('[data-x="yes"]').onclick = () => go(el);
}

// ---- the Send window
let sendUI = null; // { m, sel, title }
function ago(ts) {
  if (!ts) return '';
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 2) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60); if (h < 24) return `${h} h ago`;
  return plural(Math.round(h / 24), 'day') + ' ago';
}
function contactRow(c) {
  const s = p2pSending.get(c.code);
  const status = s ? `<span class="c-prog"><span class="reddot pulse"></span>${esc(s.text)}</span>` : c.online ? '<span class="c-on">online</span>' : `<span>offline${c.seen ? ` · seen ${ago(c.seen)}` : ''}</span>`;
  const sendBtn = s ? `<button class="btn" data-c="stop" data-code="${c.code}">Stop</button>`
    : `<button class="btn ${c.online ? 'primary' : ''}" data-c="send" data-code="${c.code}" title="${c.online ? '' : "Looks offline. It'll look for them for 20 seconds first"}">${ic.send} Send</button>`;
  return `<div class="c-row ${c.online ? 'on' : ''}" data-code="${c.code}">
    <div class="c-av">${esc((c.name || '?').trim()[0] || '?').toUpperCase()}${c.online ? '<i></i>' : ''}</div>
    <div class="c-txt"><b>${esc(c.name)}</b><span>${c.mine ? 'Your device' : 'Friend'} · ${status}</span></div>
    ${c.mine && c.online && !s ? `<button class="btn ghost" data-c="get" data-code="${c.code}" title="See what's on it and copy it here">${ic.download} Get…</button>` : ''}
    ${sendBtn}
    <button class="icon-btn" data-c="more" data-code="${c.code}">${ic.more}</button></div>`;
}
function renderSendModal() {
  if (!sendUI || !sendUI.m.isConnected) return;
  const host = sendUI.m.querySelector('#send-body');
  if (!host) return;
  const list = p2pReady ? P2P.contacts() : [];
  const mineFirst = list.sort((a, b) => (b.online - a.online) || (b.mine - a.mine) || String(a.name).localeCompare(b.name));
  host.innerHTML = `
    <div class="send-what">${ic.library}<div style="flex:1;min-width:0"><span class="label">Sending</span><b>${esc(sendUI.title)}</b></div><button class="btn ghost" data-c="choose">${ic.edit} Choose…</button></div>
    ${!p2pEnabled() ? `<div class="p2p-off"><b>Friends &amp; devices is off.</b> Nothing leaves this computer.<br>${P2P_EXPLAIN}
        <div class="btns"><button class="btn primary" data-c="file-private">${ic.download} Save as a file</button><button class="btn" data-c="p2p-on">${ic.wifi} Turn on Friends &amp; devices</button></div></div>`
      : !p2pReady ? `<div class="send-empty">${p2pFail ? `Direct sending isn't available: ${esc(p2pFail)}` : 'Starting…'}</div>`
      : mineFirst.length ? `<div class="c-list">${mineFirst.map(contactRow).join('')}</div>`
      : `<div class="send-empty"><b>Nobody here yet.</b><br>Add your phone, your other computer or a friend who uses M3R4K1. You swap codes once, then sending is one click.</div>`}
    ${p2pEnabled() ? `<div style="display:flex;gap:8px;margin-top:12px"><button class="btn" data-c="add">${ic.plus} Add someone</button><button class="btn ghost" data-c="check">${ic.wifi} Connection check</button></div>` : ''}
    ${p2pEnabled() ? `<div class="p2p-onrow">${ic.wifi}<span>Friends &amp; devices is on: connected to public meeting points so contacts can find you.</span><button class="btn ghost" data-c="p2p-off">Turn off</button></div>` : ''}
    <div class="send-me" ${p2pEnabled() ? '' : 'style="display:none"'}>
      <div><span class="label">Your code</span><b class="dot code-big">${p2pReady ? esc(P2P.codeText()) : '····-····'}</b></div>
      <button class="btn ghost" data-c="copy">${ic.copy} Copy</button>
      <div class="send-name"><span class="label">Others see you as</span><input id="dev-name" value="${esc(deviceName())}" maxlength="40" /></div>
    </div>`;
}
async function openSend(sel = { all: true }) {
  if (!S.tracks.length) return toast('Add some music first');
  const { title, lib } = selectionLib(sel);
  if (!lib.tracks.length) return toast('Nothing to send');
  const m = openModal(`<div class="modal-head"><h3>Send</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body" id="send-body"></div>
    <div class="modal-foot"><div class="left"><button class="btn ghost" data-x="file">${ic.download} Save as a file</button><button class="btn ghost" data-x="wifi">${ic.phone} Old way: phone on the same Wi-Fi</button></div><button class="btn invert" data-x="close">Done</button></div>`,
  { onClose: () => { sendUI = null; } });
  sendUI = { m, sel, title: `${title}${sel.all ? ` · ${plural(lib.tracks.length, 'song')}` : ''}` };
  renderSendModal();
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="file"]').onclick = () => saveSelectionFile(sel);
  m.querySelector('[data-x="wifi"]').onclick = () => { closeModal(); openSendToPhone(); };
  m.addEventListener('change', (e) => {
    if (e.target.id === 'dev-name') { S.settings.deviceName = e.target.value.trim(); save(); if (p2pReady) P2P.rename(deviceName()); toast('Name saved'); }
  });
  m.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    const code = b.dataset.code;
    const c = code && P2P.contacts().find((x) => x.code === code);
    switch (b.dataset.c) {
      case 'add': return openAddContact();
      case 'choose': return chooseToSend();
      case 'file-private': return saveSelectionFile(sendUI.sel);
      case 'p2p-on': return setP2P(true);
      case 'p2p-off': if (await confirmDialog('Turn off Friends & devices?', 'M3R4K1 stops connecting to the meeting points. Your contacts stay saved, and you can turn it back on anytime.', 'Turn off')) setP2P(false); return;
      case 'check': return connectionCheck();
      case 'copy': navigator.clipboard.writeText(P2P.codeText()).then(() => toast('Code copied')); return;
      case 'send': return sendTo(c, sendUI.sel);
      case 'stop': { const s = p2pSending.get(code); if (s && s.abort) s.abort.abort(); return; }
      case 'file': return saveSelectionFile(sendUI.sel, c);
      case 'get': return openGetFrom(c);
      case 'more': {
        const r = b.getBoundingClientRect();
        return showMenu(r.left - 160, r.bottom + 4, [
          { header: c.name },
          { label: 'Rename…', icon: ic.edit, act: async () => { const sel = sendUI.sel; const n = await promptDialog('Rename', 'Name', c.name); if (n) await P2P.update(code, { name: n }); openSend(sel); } },
          { label: 'Send as a file instead', icon: ic.download, act: () => saveSelectionFile(sendUI.sel, c) },
          { label: c.mine ? 'Mark as a friend (not mine)' : 'Mark as my own device', icon: c.mine ? ic.user : ic.phone, act: () => P2P.update(code, { mine: !c.mine }) },
          '-', { label: 'Remove', icon: ic.trash, danger: true, act: async () => { const sel = sendUI.sel; if (await confirmDialog(`Remove ${c.name}?`, 'You can add each other again later with your codes.', 'Remove', true)) await P2P.remove(code); openSend(sel); } },
        ]);
      }
    }
  });
}
function promptDialog(title, label, value) {
  return new Promise((resolve) => {
    let out = null;
    const m = openModal(`<div class="modal-head"><h3>${esc(title)}</h3></div>
      <div class="modal-body"><div class="field"><label>${esc(label)}</label><input data-f="v" value="${esc(value || '')}" maxlength="60"/></div></div>
      <div class="modal-foot"><button class="btn ghost" data-x="cancel">Cancel</button><button class="btn primary" data-x="ok">Save</button></div>`,
    { narrow: true, onClose: () => resolve(out) });
    const ok = () => { out = m.querySelector('[data-f="v"]').value.trim() || null; closeModal(); };
    m.querySelector('[data-x="cancel"]').onclick = () => closeModal();
    m.querySelector('[data-x="ok"]').onclick = ok;
    m.querySelector('[data-f="v"]').addEventListener('keydown', (e) => { if (e.key === 'Enter') ok(); });
  });
}

async function sendTo(c, sel) {
  if (!c || p2pSending.has(c.code)) return;
  const ac = new AbortController();
  const st = { text: 'Connecting…', abort: ac };
  p2pSending.set(c.code, st);
  renderSendModal();
  const card = progressCard(`Sending to ${c.name}`);
  card.onCancel = () => ac.abort();
  const set = (text, pct) => { st.text = text; card.set(text, pct); renderSendModal(); };
  try {
    const r = await P2P.send(c.code, sel, {
      signal: ac.signal,
      onState: (s) => {
        if (s.state === 'looking') set(`Looking for ${firstName(c.name)}…`);
        if (s.state === 'offered') set(`Waiting for ${firstName(c.name)} to accept…`);
        if (s.state === 'accepted') set('Starting…');
        if (s.state === 'sending') { const pct = s.totalBytes ? s.bytes / s.totalBytes : 0; set(`${s.done}/${s.total} songs · ${Math.round(pct * 100)}%`, pct); }
      },
    });
    toast(r.added ? `Sent ${plural(r.added, 'song')} to ${c.name}` : `${c.name} already had all of it`, 4000);
  } catch (e) {
    const k = e && e.kind;
    if (k === 'offline') { offlineCard(c, sel); return; }
    const msg = k === 'offline' ? ''
      : k === 'declined' ? `${c.name} said no thanks`
      : k === 'noanswer' ? `${c.name} didn't answer`
      : k === 'cancel' ? 'Stopped'
      : k === 'theycancelled' ? `${c.name} stopped it`
      : k === 'empty' ? 'Nothing to send'
      : `Couldn't finish: ${(e && e.message) || e}. Try again, or use Send as file.`;
    toast(msg, 5000);
  } finally {
    p2pSending.delete(c.code);
    card.close();
    renderSendModal();
  }
}

function offlineCard(c, sel) {
  const el = p2pCard(`<div class="pc-head">${ic.wifi}<b>Couldn't reach ${esc(c.name)}</b></div>
    <div class="pc-sub">M3R4K1 has to be open on their side, with internet. You can send it as a file instead (Telegram, Quick Share…).</div>
    <div class="pc-btns"><button class="btn ghost" data-x="no">Close</button><button class="btn primary" data-x="file">${ic.download} Save as a file</button></div>`);
  el.querySelector('[data-x="no"]').onclick = () => el.remove();
  el.querySelector('[data-x="file"]').onclick = () => { el.remove(); saveSelectionFile(sel, c); };
  setTimeout(() => el.isConnected && el.remove(), 60000);
}
// what the connection is doing, in plain words, with a log to copy
function connectionCheck() {
  const back = sendUI ? sendUI.sel : null;
  const draw = () => {
    const st = P2P.status();
    const open = st.relays.filter((r) => r.open).length;
    return `<div class="cc-top"><div><span class="label">Meeting points</span><b class="dot code-big">${open}/${st.relays.length || 0}</b></div><div><span class="label">Your code</span><b class="dot code-big">${esc(st.code)}</b></div></div>
      <p class="hint">${!st.relays.length ? 'Not started yet.' : open ? 'This device can be found. If someone still shows offline, M3R4K1 is probably closed or asleep on their side.' : "Can't reach any meeting point. Check the internet connection, or whether a firewall, VPN or ad blocker is blocking it."}</p>
      <div class="cc-list">${st.contacts.map((c) => `<div><span class="reddot" style="background:${c.online ? '#3ddc84' : 'var(--dot-off)'}"></span>${esc(c.name)} <span class="hint">${c.online ? 'online' : 'not found right now'}</span></div>`).join('')}</div>
      <pre class="cc-log">${esc(st.log.slice(-40).join('\n'))}</pre>`;
  };
  const m = openModal(`<div class="modal-head"><h3>Connection check</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body" id="cc-body">${draw()}</div>
    <div class="modal-foot"><div class="left"><button class="btn ghost" data-x="copy">${ic.copy} Copy the log</button><button class="btn ghost" data-x="relay">${ic.link} Relay${P2P.status().turn ? ' · on' : ''}</button></div><button class="btn" data-x="retry">${ic.wifi} Look again</button><button class="btn invert" data-x="close">Done</button></div>`,
  { onClose: () => { clearInterval(t); if (back && !toRelay) setTimeout(() => openSend(back), 0); } });
  let toRelay = false;
  m.querySelector('[data-x="relay"]').onclick = () => { toRelay = true; closeModal(); relaySettings(back); };
  const t = setInterval(() => { const b = m.querySelector('#cc-body'); if (b) b.innerHTML = draw(); }, 1500);
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="copy"]').onclick = () => { const st = P2P.status(); navigator.clipboard.writeText([`M3R4K1 ${appInfo.version} · ${st.code}`, ...st.relays.map((r) => `${r.open ? 'open ' : 'closed'} ${r.url}`), ...st.log].join('\n')).then(() => toast('Log copied')); };
  m.querySelector('[data-x="retry"]').onclick = () => { P2P.wake(true); toast('Looking again…'); };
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
// a relay passes the music along when two devices can't connect directly (different networks, mobile data)
function relaySettings(back) {
  const cur = Array.isArray(S.settings.turn) ? S.settings.turn : null;
  const m = openModal(`<div class="modal-head"><h3>Relay</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body">
      <p style="margin:0 0 10px;line-height:1.55;color:var(--text-2)">Devices on different networks, like a phone on mobile data and a friend's phone somewhere else, often can't connect straight to each other. A relay passes the music along between them, still encrypted end to end. Status: <b>${cur ? `on · ${plural(cur.length, 'server')}` : 'off'}</b></p>
      <ol class="relay-steps"><li>Make a free account at <b>metered.ca</b> → <b>Open Relay</b> (20 GB a month free, no card).</li><li>In its dashboard, copy the <b>ICE servers</b> list (it starts with <span class="mono">[</span> and has <span class="mono">turn:</span> addresses, a username and a credential).</li><li>Paste it below. Your own devices get it automatically the next time they connect.</li></ol>
      <div class="field"><textarea id="turn-in" rows="6" class="mono" placeholder='[{"urls":"turn:…:443","username":"…","credential":"…"}]'></textarea></div>
    </div>
    <div class="modal-foot"><div class="left">${cur ? `<button class="btn ghost danger" data-x="off">Turn off</button>` : ''}</div><button class="btn ghost" data-x="close">Cancel</button><button class="btn primary" data-x="save">${ic.check} Save</button></div>`,
  { onClose: () => { if (back) setTimeout(() => openSend(back), 0); } });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const off = m.querySelector('[data-x="off"]');
  if (off) off.onclick = () => { S.settings.turn = null; save(); P2P.restart(); toast('Relay off'); closeModal(); };
  m.querySelector('[data-x="save"]').onclick = () => {
    const t = parseTurn(m.querySelector('#turn-in').value);
    if (!t) return toast("That doesn't look like a TURN server list. Copy the whole ICE servers list.", 4500);
    S.settings.turn = t; save(); P2P.restart();
    toast(`Relay on · ${plural(t.length, 'server')}`, 3000);
    closeModal();
  };
}

async function saveSelectionFile(sel, c) {
  const { lib, title } = selectionLib(sel);
  if (!lib.tracks.length) return toast('Nothing to save');
  const pt = progressToast('Packing…');
  let res;
  try { res = await api.p2pExportFile(JSON.stringify(lib), sel.all ? 'M3R4K1 library' : title.replace(/[“”"]/g, '')); } finally { pt.close(); }
  if (!res) return;
  if (res.error) return toast(`Couldn't save: ${res.error}`, 4000);
  api.showInFolder(res.path);
  toast(`Saved ${fmtBytes(res.bytes)}. Send this file${c ? ` to ${c.name}` : ''} on Telegram or any messenger; they open it with M3R4K1.`, 6000);
}

// ---- add someone by code
async function openAddContact(prefill = '') {
  if (!p2pEnabled()) return toast('Turn on Friends & devices first (in Send)', 3500);
  if (!p2pReady) return toast(p2pFail ? `Not available: ${p2pFail}` : 'Starting… try again in a moment');
  const back = sendUI ? sendUI.sel : null;
  const code = P2P.codeText();
  const base = (S.settings.phoneUrl || '').replace(/[?#].*$/, '');
  const qr = await api.makeQR(base ? `${base}#add=${P2P.code()}` : `M3R4K1:${P2P.code()}`);
  let ac = null;
  const m = openModal(`<div class="modal-head"><h3>Add someone</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><div class="add-grid">
      <div class="add-left">
        <div class="field"><label>Their code</label><input id="add-code" class="mono code-in" placeholder="XXXX-XXXX" maxlength="9" value="${esc(P2P.fmt(P2P.norm(prefill)))}" autocomplete="off" spellcheck="false"/></div>
        <label class="pc-check"><input type="checkbox" id="add-mine"/> This is my own device (my phone or my other computer)</label>
        <button class="btn primary" data-x="go" style="margin-top:12px">${ic.plus} Add</button>
        <div class="add-status" id="add-status"></div>
        <p class="hint">They see a request and tap Accept. M3R4K1 has to be open on both sides, and you only do this once.</p>
      </div>
      <div class="add-right">
        <span class="label">Or they add you</span>
        <b class="dot code-big">${esc(code)}</b>
        ${qr ? `<div class="qr-tile small">${qrSVG(qr)}</div><span class="hint">Your phone: M3R4K1 → Friends → Scan</span>` : ''}
      </div></div></div>
    <div class="modal-foot"><button class="btn invert" data-x="close">Done</button></div>`,
  { onClose: () => { if (ac) ac.abort(); if (back) setTimeout(() => openSend(back), 0); } });
  const inp = m.querySelector('#add-code');
  const status = m.querySelector('#add-status');
  inp.addEventListener('input', () => { const v = P2P.norm(inp.value); inp.value = v.length > 4 ? v.slice(0, 4) + '-' + v.slice(4) : v; });
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const go = async () => {
    const v = P2P.norm(inp.value);
    if (v.length !== 8) { status.innerHTML = '<span>A code has 8 letters and numbers, like K7QX-4PDZ.</span>'; return; }
    if (ac) ac.abort();
    ac = new AbortController();
    const mine = m.querySelector('#add-mine').checked;
    status.innerHTML = `<span class="reddot pulse"></span><span>Looking for ${esc(P2P.fmt(v))}…</span>`;
    const unwait = (ev) => { if (ev === v && m.isConnected) status.innerHTML = '<span class="reddot pulse"></span><span>Found it · waiting for them to tap Accept…</span>'; };
    p2pWaiting = unwait;
    try {
      const r = await P2P.add(v, { mine, signal: ac.signal });
      status.innerHTML = `<span class="reddot" style="background:#3ddc84"></span><span>${esc(r.contact.name)} ${r.existed ? 'is already in your list' : 'added'}.</span>`;
      setTimeout(() => m.isConnected && closeModal(), 900);
    } catch (e) {
      const k = e && e.kind;
      status.innerHTML = `<span>${k === 'offline' ? `Couldn't find ${esc(P2P.fmt(v))}. Check the code, and make sure M3R4K1 is open on that device and it's online.`
        : k === 'declined' ? 'They declined.' : k === 'noanswer' ? 'No answer. Try again when they\'re there.'
        : k === 'self' ? "That's this computer's own code." : k === 'cancel' ? '' : esc(e.message || String(e))}</span>`;
    } finally { p2pWaiting = null; }
  };
  m.querySelector('[data-x="go"]').onclick = go;
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  if (prefill) go();
}
let p2pWaiting = null;
const p2pEmitOrig = p2pHost.emit;
p2pHost.emit = (type, d) => { if (type === 'pair-waiting' && p2pWaiting) p2pWaiting(d.code); p2pEmitOrig(type, d); };

// ---- your own device: see what it has and take exactly what you want
async function openGetFrom(c) {
  const pt = progressToast(`Asking ${c.name}…`);
  let r;
  try { r = await P2P.browse(c.code); } catch (e) { pt.close(); return toast(e && e.kind === 'offline' ? `Couldn't reach ${c.name}. M3R4K1 has to be open there.` : `Couldn't ask ${c.name}: ${(e && e.message) || e}`, 4500); }
  pt.close();
  const idx = r.index;
  const files = new Map(idx.files.map((f) => [f.name, f.size]));
  const sizeOf = (id) => (files.get(`audio/${id}`) || 0) + (files.get(`cover/${id}`) || 0);
  const have = (id) => byId.has(id);
  const m = openModal(`<div class="modal-head"><h3>Get from ${esc(c.name)}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body pk-body"></div>
    <div class="modal-foot"><span class="hint" id="pk-sum">Tick what you want</span><button class="btn primary" data-x="get" disabled>${ic.download} Get</button></div>`);
  const sum = m.querySelector('#pk-sum'), btn = m.querySelector('[data-x="get"]');
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const pk = musicPicker(m.querySelector('.pk-body'), idx, {
    mode: 'get', have, sizeOf,
    onCount: (n, b, np, na) => { sum.textContent = n ? `${plural(n, 'song')} · ${fmtBytes(b)}` : np || na ? 'Nothing new in that' : 'Tick what you want'; btn.disabled = !n && !np && !na; },
  });
  btn.onclick = async () => {
    const sel = pk.selection();
    closeModal();
    try { await P2P.receive(c, r.oid, pickedIndex(idx, sel, have)); } catch (e) { if (e && e.kind !== 'cancel' && e.kind !== 'gone') toast(`Couldn't finish: ${e.message || e}`, 4000); }
  };
}
// choose exactly what to send from this library
async function chooseToSend() {
  const before = sendUI ? sendUI.sel : { all: true };
  const pt = progressToast('Reading your library…');
  let idx;
  try { idx = await api.p2pIndex(JSON.stringify(selectionLib({ all: true }).lib)); } finally { pt.close(); }
  const files = new Map(idx.files.map((f) => [f.name, f.size]));
  const sizeOf = (id) => (files.get(`audio/${id}`) || 0) + (files.get(`cover/${id}`) || 0);
  let chosen = null;
  const m = openModal(`<div class="modal-head"><h3>What to send</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body pk-body"></div>
    <div class="modal-foot"><span class="hint" id="pk-sum">Tick what to send</span><button class="btn primary" data-x="ok" disabled>${ic.check} Use this</button></div>`,
  { onClose: () => setTimeout(() => openSend(chosen || before), 0) });
  const sum = m.querySelector('#pk-sum'), btn = m.querySelector('[data-x="ok"]');
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  const pk = musicPicker(m.querySelector('.pk-body'), idx, {
    mode: 'send', sizeOf,
    onCount: (n, b) => { sum.textContent = n ? `${plural(n, 'song')} · ${fmtBytes(b)}` : 'Tick what to send'; btn.disabled = !n; },
  });
  btn.onclick = () => { chosen = pk.selection(); closeModal(); };
}

// ---------------------------------------------------------------- back / forward (mouse side buttons, Alt+←/→, the arrows on top)
const navBack = [], navFwd = [];
let navLock = false;
const navSnap = () => ({ view: { ...view }, libTab: S.settings.libTab, scroll: $('#main') ? $('#main').scrollTop : 0 });
function navPush() {
  if (navLock) return;
  const s = navSnap(), last = navBack[navBack.length - 1];
  if (!last || JSON.stringify([last.view, last.libTab]) !== JSON.stringify([s.view, s.libTab])) navBack.push(s);
  if (navBack.length > 80) navBack.shift();
  navFwd.length = 0;
  renderNavArrows();
}
function navGo(s) {
  navLock = true;
  try { S.settings.libTab = s.libTab; setView(s.view); } finally { navLock = false; }
  requestAnimationFrame(() => { $('#main').scrollTop = s.scroll || 0; });
  renderNavArrows();
}
// Back first closes whatever is on top (menu, window, Glyph mode, selection, arranging), then goes to the previous page
function goBack() {
  if ($('#menu-root').firstChild) return hideMenu();
  if (modalClose) return closeModal();
  if (glyphOpen) return closeGlyph();
  if (selected.size) return clearSelection();
  if (arranging) { arranging = false; return renderMain(); }
  const s = navBack.pop();
  if (!s) return renderNavArrows();
  navFwd.push(navSnap());
  navGo(s);
}
function goForward() {
  const s = navFwd.pop();
  if (!s) return;
  navBack.push(navSnap());
  navGo(s);
}
function renderNavArrows() {
  let el = document.getElementById('nav-arrows');
  if (!el) {
    el = document.createElement('div');
    el.id = 'nav-arrows';
    el.innerHTML = `<button class="icon-btn" data-navgo="back" title="Back (mouse back button · Alt+←)">${ic.back}</button><button class="icon-btn" data-navgo="fwd" title="Forward (Alt+→)">${ic.fwd}</button>`;
    document.getElementById('app').appendChild(el);
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-navgo]'); if (b) (b.dataset.navgo === 'back' ? goBack : goForward)(); });
  }
  el.querySelector('[data-navgo="back"]').disabled = !navBack.length;
  el.querySelector('[data-navgo="fwd"]').disabled = !navFwd.length;
  el.classList.toggle('hidden', !navBack.length && !navFwd.length);
}
// mouse side buttons (button 3 = back, 4 = forward); stop the browser's own back
// (Windows can report the same click twice: as a mouse button and as an app command)
let navDevAt = 0;
const navDevice = (dir) => { const now = Date.now(); if (now - navDevAt < 300) return; navDevAt = now; (dir === 'back' ? goBack : goForward)(); };
window.addEventListener('mouseup', (e) => { if (e.button === 3 || e.button === 4) { e.preventDefault(); navDevice(e.button === 3 ? 'back' : 'forward'); } });
window.addEventListener('mousedown', (e) => { if (e.button === 3 || e.button === 4) e.preventDefault(); });
if (api.onNavigate) api.onNavigate((dir) => navDevice(dir));

let searchTimer = null;
const list100 = () => S.tracks.length < 400;
// ---------------------------------------------------------------- automatic backups
const backupLabel = (b) => {
  const [y, mo, d] = b.date.split('-').map(Number);
  const dt = new Date(y, mo - 1, d), today = ymd(new Date()), yd = new Date(); yd.setDate(yd.getDate() - 1);
  const day = b.date === today ? 'Today' : b.date === ymd(yd) ? 'Yesterday' : dt.toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' });
  return b.kind === 'before' ? `${day} · before a restore` : day;
};
async function openBackups() {
  const m = openModal(`<div class="modal-head"><h3>Backups</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body"><p class="hint" style="margin:0 0 12px">One copy a day, the last 7 days. Restoring puts playlists, albums, tags, lyrics, stats and settings back to how they were that day. Before it does, the current state is saved as a backup too, so you can go back.</p>
      <div id="bk-list"><p class="hint">Loading…</p></div></div>
    <div class="modal-foot"><button class="btn" data-x="open">${ic.folder || ic.library} Open folder</button><span style="flex:1"></span><button class="btn" data-x="now">Back up now</button><button class="btn primary" data-x="close">Done</button></div>`);
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="open"]').onclick = () => api.backupOpen();
  const draw = async () => {
    const { list } = await api.backupList();
    const host = m.querySelector('#bk-list');
    if (!host) return;
    host.innerHTML = list.length ? `<div class="bk-list">${list.map((b) => `<div class="bk-row"><div class="t-text"><div class="t-title">${esc(backupLabel(b))}</div><div class="t-artist">${clockOf(b.at)} · ${(b.size / 1024).toFixed(0)} KB</div></div><button class="btn" data-restore="${esc(b.name)}" data-label="${esc(backupLabel(b))}">Restore</button></div>`).join('')}</div>`
      : '<p class="hint">No backups yet. The first one is made a few seconds after M3R4K1 starts, or press Back up now.</p>';
  };
  m.querySelector('[data-x="now"]').onclick = async () => { save(); await saveNow(); const r = await api.backupNow(); toast(r && r.ok ? 'Backed up' : `Couldn't back up${r && r.error ? ': ' + r.error : ''}`); draw(); };
  m.addEventListener('click', (e) => {
    const b = e.target.closest('[data-restore]');
    if (!b) return;
    confirmRestore(b.dataset.restore, b.dataset.label);
  });
  draw();
}
function confirmRestore(name, label) {
  const m = openModal(`<div class="modal-head"><h3>Restore ${esc(label)}?</h3></div>
    <div class="modal-body"><p style="margin:0;color:var(--text-2);line-height:1.5">Playlists, albums, tags, lyrics, stats and settings go back to how they were then, and M3R4K1 restarts. Songs added after that day stay on your disk but leave the library, so add them again if you need them. Your current state is backed up first.</p></div>
    <div class="modal-foot"><button class="btn ghost" data-x="no">Cancel</button><button class="btn primary" data-x="yes">Restore</button></div>`, { narrow: true });
  m.querySelector('[data-x="no"]').onclick = () => closeModal();
  m.querySelector('[data-x="yes"]').onclick = async () => {
    save(); await saveNow();
    restoring = true;
    const r = await api.backupRestore(name);
    if (!r || !r.ok) { restoring = false; closeModal(); return toast(`Couldn't restore${r && r.error ? ': ' + r.error : ''}`, 3600); }
    m.querySelector('.modal-body').innerHTML = '<p style="margin:0">Restoring…</p>';
  };
}

// ---------------------------------------------------------------- one-click updates
let updateBusy = false;
async function checkForUpdate(quiet) {
  if (updateBusy) return;
  updateBusy = true;
  if (!quiet) toast('Checking for updates…', 1500);
  let r;
  try { r = await api.updateCheck(); } finally { updateBusy = false; }
  if (!r || !r.ok) { if (!quiet) toast(`Couldn't check: ${(r && r.error) || 'no connection'}`, 3600); return; }
  if (!r.newer) { if (!quiet) toast(`You have the newest version (${r.current})`); return; }
  if (quiet) {
    const el = document.createElement('div');
    el.className = 'toast update-toast';
    el.innerHTML = `<span>M3R4K1 ${esc(r.version)} is out</span><button class="btn small invert">See what's new</button>`;
    el.querySelector('button').onclick = () => { el.remove(); openUpdate(r); };
    $('#toast-root').appendChild(el);
    setTimeout(() => el.remove(), 15000);
    return;
  }
  openUpdate(r);
}
function openUpdate(r) {
  const can = !!r.asset && r.kind !== 'manual';
  const mb = r.asset && r.asset.size ? ` · ${(r.asset.size / 1048576).toFixed(0)} MB` : '';
  const notes = (r.notes || '').replace(/\r/g, '').split('\n').map((l) => l.replace(/^#+\s*/, '').replace(/\*\*/g, '')).filter((l, i, a) => l.trim() || (a[i - 1] || '').trim()).slice(0, 40).join('\n').trim();
  const m = openModal(`<div class="modal-head"><h3>M3R4K1 ${esc(r.version)}</h3><button class="icon-btn" data-x="close">${ic.x}</button></div>
    <div class="modal-body">
      <p class="hint" style="margin:0 0 12px">You have ${esc(r.current)}. ${can ? `Update downloads the new ${r.kind === 'appimage' ? 'AppImage' : r.kind === 'installer' ? 'installer' : 'app'}${mb} from GitHub, ${r.kind === 'installer' ? 'opens it' : 'swaps it in and restarts M3R4K1'}. Your music, playlists, stats and settings stay where they are.` : 'This copy can\'t replace itself, so get the new version from the releases page.'}</p>
      ${notes ? `<div class="upd-notes">${esc(notes)}</div>` : ''}
      <div class="upd-bar" hidden><div class="dotbar"><i></i></div><span class="label" data-upd-txt>Downloading…</span></div>
    </div>
    <div class="modal-foot"><button class="btn" data-x="page">Releases page</button><span style="flex:1"></span><button class="btn" data-x="close">Later</button>${can ? `<button class="btn primary" data-x="go">${ic.download} Update and restart</button>` : ''}</div>`);
  $$('[data-x="close"]', m).forEach((b) => (b.onclick = () => closeModal()));
  m.querySelector('[data-x="page"]').onclick = () => api.updatePage();
  const go = m.querySelector('[data-x="go"]');
  if (!go) return;
  go.onclick = async () => {
    go.disabled = true; go.textContent = 'Updating…';
    m.querySelector('.upd-bar').hidden = false;
    save(); await saveNow();
    const res = await api.updateInstall();
    if (!res.ok) { go.disabled = false; go.innerHTML = `${ic.download} Try again`; m.querySelector('[data-upd-txt]').textContent = res.error || 'Update failed'; return; }
    m.querySelector('[data-upd-txt]').textContent = r.kind === 'installer' ? 'Opening the installer…' : 'Restarting…';
  };
}
api.onUpdateProgress((p) => {
  const bar = document.querySelector('.upd-bar .dotbar i'); const txt = document.querySelector('[data-upd-txt]');
  if (bar && p.total) bar.style.width = `${Math.round((p.got / p.total) * 100)}%`;
  if (txt) txt.textContent = p.done ? 'Downloaded · installing' : `Downloading ${(p.got / 1048576).toFixed(1)}${p.total ? ` of ${(p.total / 1048576).toFixed(0)}` : ''} MB`;
});
// ---------------------------------------------------------------- boot
(async function boot() {
  buildSprite();
  appInfo = await api.appInfo();
  let saved = await api.loadState();
  if (saved && saved.__unreadable) {
    restoring = true; // nothing gets saved over the real file this session
    saved = null;
    setTimeout(() => openModal(`<div class="modal-head"><h3>Couldn't read your library</h3></div><div class="modal-body"><p style="margin:0;line-height:1.5;color:var(--text-2)">M3R4K1 couldn't open its library file this time, and there's no backup yet. <b>Nothing was changed or deleted.</b> Close M3R4K1 completely and open it again. If this keeps happening, send me the file from the folder below.</p></div><div class="modal-foot"><button class="btn" data-x="open">Open folder</button><button class="btn primary" data-x="ok">OK</button></div>`, { narrow: true }), 600);
    document.addEventListener('click', (e) => { const b = e.target.closest('[data-x="open"]'); if (b) api.backupOpen(); if (e.target.closest('[data-x="ok"]')) closeModal(); });
  } else if (saved && saved.__restoredFrom) {
    const d = saved.__restoredFrom; delete saved.__restoredFrom;
    setTimeout(() => toast(`Your library file couldn't be read, so M3R4K1 opened the backup from ${d}`, 7000), 1500);
  }
  if (saved && typeof saved === 'object') {
    S.tracks = Array.isArray(saved.tracks) ? saved.tracks : [];
    S.playlists = Array.isArray(saved.playlists) ? saved.playlists : [];
    S.albums = Array.isArray(saved.albums) ? saved.albums : [];
    S.tags = Array.isArray(saved.tags) ? saved.tags : [];
    S.soundBoard = saved.soundBoard && Array.isArray(saved.soundBoard.items) ? saved.soundBoard : null;
    S.musicBoard = saved.musicBoard && Array.isArray(saved.musicBoard.items) ? saved.musicBoard : null;
    S.history = saved.history && saved.history.days ? saved.history : { days: {} };
    S.journal = saved.journal && typeof saved.journal === 'object' ? saved.journal : {};
    S.remote = saved.remote && typeof saved.remote === 'object' ? saved.remote : {};
    S.syncDel = saved.syncDel && typeof saved.syncDel === 'object' ? saved.syncDel : {};
    S.queue = Array.isArray(saved.queue) ? saved.queue : [];
    S.queueIndex = Number.isInteger(saved.queueIndex) ? saved.queueIndex : -1;
    S.settings = { ...DEFAULT_SETTINGS, ...(saved.settings || {}) };
    S.resume = saved.resume || { time: 0 };
    S.p2p = saved.p2p && typeof saved.p2p === 'object' ? saved.p2p : null;
  }
  reindex();
  const cur = S.queue[S.queueIndex];
  S.queue = S.queue.filter((q) => byId.has(q.id));
  S.queueIndex = cur ? S.queue.indexOf(cur) : -1;
  S.playlists.forEach((pl) => { pl.items = (pl.items || []).filter((id) => isSec(id) || byId.has(id)); });
  S.albums.forEach((al) => { al.items = (al.items || []).filter((id) => byId.has(id)); });
  document.body.classList.add('is-paused');
  renderDateWidget();
  $('#dz-icon').innerHTML = dotGlyph(NOTE, '');
  renderAll();

  if (S.queueIndex >= 0) {
    const t = currentTrack();
    if (t) {
      loadedQid = S.queue[S.queueIndex].qid;
      audio.src = api.fileUrl(t.file);
      audio.loop = false;
      if (S.settings.resume && S.resume.time > 1) {
        audio.addEventListener('loadedmetadata', () => { audio.currentTime = Math.min(S.resume.time, (audio.duration || 1) - 1); }, { once: true });
      }
      updateMediaSession();
    }
  }

  const noFp = S.tracks.filter((t) => !t.fp);
  if (noFp.length) api.fingerprints(noFp.map((t) => t.file)).then((fps) => { fps.forEach((fp, i) => { if (fp) noFp[i].fp = fp; }); save(); }).catch(() => {});
  if (S.tracks.length) {
    api.filesExist(S.tracks.map((t) => t.file)).then((res) => {
      res.forEach((ok, i) => { if (!ok) missing.add(S.tracks[i].id); });
      if (missing.size) refreshList();
    });
  }
  const pending = await api.takePendingOpen();
  if (pending && pending.length) openExternal(pending);
  startP2P();
  if (S.settings.updateOnStart) setTimeout(() => checkForUpdate(true), 8000);
  syncStamp(true);
  setInterval(() => { if (p2pEnabled() && S.settings.syncOn !== false) P2P.syncAll().catch(() => {}); }, 10 * 60000);
})();
