// Screens. Same look as the old app; every action goes through store/player and every failure is shown.
import { $, $$, esc, fmt, fmtLong, fmtBytes, plural, uid, ic, dotGlyph, NOTE, RAIN, EQ, isSound } from './util.js';
import { S, byId, albumsById, plById, has, hasAudio, saveTrack, savePlaylist, deletePlaylist, saveAlbum, deleteAlbum, saveKV, saveSettings, deleteTracks, coverKeyOf, albumCoverKey, playlistCoverKey, coverURL, cachedCover } from './store.js';
import { db } from './db.js';
import { NATIVE, appInfo } from './native.js';
import { wipeOnPurpose } from './store.js';
import * as P from './player.js';
import { shownTitle, syncedDevices } from './listen.js';
import { parsePair, wifiSource, bridgeSource, fileSource, runImport, protectStorage } from './receive.js';
import { openFriends, friendsStatus, hasOwnDevices, syncNow, enabled as friendsOn } from './friends.js';
import { addToAlbumSheet, newAlbum, editAlbumSheet, moveAlbumSong, removeFromAlbum, putSongsInAlbum, sel, selectToggle, startSelect, endSelect, drawSelBar, setLibIds, makeSortable, movePlaylistSong, songChooser, addToPlaylistSheet, mixesHTML, mixIds, recentlyAdded, recentlyPlayed, lyricsSheet, statsPage, accentChips, changeTrackCover, removeTrackCover, changeAlbumCover, unifyAlbumCovers, changePlaylistCover } from './extras.js';
import { eqSheet, eqLabel, eqSettings, openGlyphMode, setGlyphBorder } from './fx.js';
import { storageSheet, autoShrink } from './storage.js';
import { afterSoundsRender, soundsView, soundsClick, soundsInput, trackExtras, loopSheet, sleepSheet, loopLabel, sleepLabel, addFromPhone } from './sounds.js';

export const APP_VERSION = '3.3.0';
export const view = { tab: 'home', lib: 'songs', open: null };
let searchQ = '';

// ---------------------------------------------------------------- small pieces
export function toast(msg, ms = 2600) {
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  const root = $('#toast-root'); root.appendChild(el);
  const all = root.querySelectorAll('.toast'); if (all.length > 3) all[0].remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, ms);
}
const glyphs = new Map();
const glyph = (g) => { if (!glyphs.has(g)) glyphs.set(g, dotGlyph(g)); return glyphs.get(g); };
export function coverBox(key, cls = '', g = NOTE) {
  const url = key ? cachedCover(key) : null;
  return `<div class="cover ${cls}" ${key && !url ? `data-ck="${esc(key)}"` : ''}>${url ? `<img src="${esc(url)}" alt="" draggable="false">` : glyph(g)}</div>`;
}
export const trackCover = (t, cls) => coverBox(coverKeyOf(t), cls, isSound(t) ? RAIN : NOTE);
// fill covers in after drawing (they're read from storage only when shown)
export function hydrate(root = document) {
  for (const el of root.querySelectorAll('[data-ck]')) {
    const key = el.dataset.ck; el.removeAttribute('data-ck');
    coverURL(key).then((url) => { if (url && el.isConnected) el.innerHTML = `<img src="${esc(url)}" alt="" draggable="false">`; });
  }
}
function head(kicker, title, sub) {
  return `<div class="view-head"><div class="view-kicker"><span class="reddot"></span>${esc(kicker)}</div><h1 class="view-title">${esc(title)}</h1>${sub ? `<div class="view-sub">${sub}</div>` : ''}</div>`;
}
function rowHTML(t, i, ctx, { handle = false } = {}) {
  if (ctx === 'lib' && sel.on) {
    return `<div class="row ${sel.ids.has(t.id) ? 'chosen' : ''}" data-id="${t.id}" data-idx="${i}" data-ctx="${ctx}">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')}${t.duration ? ` · ${fmt(t.duration)}` : ''}</div></div><span class="pk-box ${sel.ids.has(t.id) ? 'on' : ''}"></span></div>`;
  }
  const cur = P.currentTrack(), playing = cur && cur.id === t.id && ctx !== 'q' ? true : ctx === 'q' && i === S.queueIndex;
  const bad = P.isFailed(t.id) || !hasAudio(t.id);
  return `<div class="row ${playing ? 'playing' : ''} ${bad ? 'dim' : ''}" data-id="${t.id}" data-idx="${i}" data-ctx="${ctx}">
    ${trackCover(t, 'xs')}
    <div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${bad ? '<span class="warn">not on this phone · </span>' : ''}${esc(t.artist || (isSound(t) ? t.genre || 'Sound' : 'Unknown artist'))}${t.duration ? ` · ${fmt(t.duration)}` : ''}</div></div>
    ${playing ? EQ : ''}
    ${ctx === 'q' ? `<button class="icon-btn" data-act="q-remove" aria-label="Remove from queue">${ic.x}</button>` : `<button class="icon-btn" data-act="more" aria-label="More">${ic.more}</button>`}
    ${handle ? '<span class="drag" data-drag aria-label="Hold and drag to move">⋮⋮</span>' : ''}</div>`;
}
const music = () => S.tracks.filter((t) => !isSound(t));
const sounds = () => S.tracks.filter(isSound);
const byTitle = (a, b) => (a.title || '').localeCompare(b.title || '', undefined, { sensitivity: 'base', numeric: true });

// ---------------------------------------------------------------- layers (sheets and full screens) with the back button
const layers = [];
let ignorePop = 0;
export function openLayer(html, { type = 'sheet', onClose } = {}) {
  const el = document.createElement('div');
  el.className = `layer ${type}`;
  el.innerHTML = type === 'sheet' ? `<div class="sheet-body"><div class="grabber"></div>${html}</div>` : `<div class="layer-inner">${html}</div>`;
  $('#layers').appendChild(el);
  layers.push({ el, onClose });
  history.pushState({ layer: layers.length }, '');
  if (type === 'sheet') el.addEventListener('click', (e) => { if (e.target === el) closeTop(); });
  hydrate(el);
  return el;
}
function drop(entry) { entry.el.remove(); if (entry.onClose) { try { entry.onClose(); } catch (e) { console.error(e); } } }
export function closeTop() { const e = layers.pop(); if (!e) return; drop(e); ignorePop++; history.back(); }
window.addEventListener('popstate', () => { if (ignorePop) { ignorePop--; return; } const e = layers.pop(); if (e) drop(e); });
export function actionSheet(headHTML, items) {
  const el = openLayer(`${headHTML ? `<div class="act-head">${headHTML}</div>` : ''}<div class="act-list">${items.map((it, k) => (it === '-' ? '<div class="act-sep"></div>' : `<button class="act ${it.danger ? 'danger' : ''}" data-k="${k}">${it.icon || ''}<span>${esc(it.label)}</span></button>`)).join('')}</div>`);
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; closeTop(); setTimeout(() => items[+b.dataset.k].act(), 30); });
}
export function confirmSheet(title, msg, ok = 'OK', danger = false) {
  return new Promise((resolve) => {
    let answer = false;
    const el = openLayer(`<h2 class="sheet-title">${esc(title)}</h2><p class="sheet-p">${esc(msg)}</p><div class="sheet-btns"><button class="btn" data-x="no">Cancel</button><button class="btn ${danger ? 'danger' : 'primary'}" data-x="yes">${esc(ok)}</button></div>`, { onClose: () => resolve(answer) });
    el.querySelector('[data-x="no"]').onclick = () => closeTop();
    el.querySelector('[data-x="yes"]').onclick = () => { answer = true; closeTop(); };
  });
}
export function promptSheet(title, value = '', placeholder = '', ok = 'Save') {
  return new Promise((resolve) => {
    let answer = null;
    const el = openLayer(`<h2 class="sheet-title">${esc(title)}</h2><input class="field-in" id="pr-in" value="${esc(value)}" placeholder="${esc(placeholder)}" /><div class="sheet-btns"><button class="btn" data-x="no">Cancel</button><button class="btn primary" data-x="yes">${esc(ok)}</button></div>`, { onClose: () => resolve(answer) });
    const inp = el.querySelector('#pr-in');
    setTimeout(() => inp.focus(), 120);
    const done = () => { answer = inp.value.trim(); closeTop(); };
    el.querySelector('[data-x="no"]').onclick = () => closeTop();
    el.querySelector('[data-x="yes"]').onclick = done;
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') done(); });
  });
}

// ---------------------------------------------------------------- the shell
export function renderAll() { renderTabs(); renderMain(); renderMini(); renderBanner(); }
function renderTabs() {
  const tab = (id, icon, label) => `<button class="tab ${view.tab === id ? 'on' : ''}" data-tab="${id}">${icon}<span>${label}</span></button>`;
  $('#tabs').innerHTML = tab('home', ic.home, 'Home') + tab('library', ic.library, 'Library') + (sounds().length && S.settings.showSounds !== false ? tab('sounds', ic.rain, 'Sounds') : '') + tab('queue', ic.queue, 'Queue') + tab('more', ic.settings, 'More');
}
export function renderMain() {
  const main = $('#main'), y = main.scrollTop;
  const v = view.tab;
  main.innerHTML = v === 'home' ? homeView() : v === 'library' ? libraryView() : v === 'sounds' ? soundsView() : v === 'queue' ? queueView() : moreView();
  main.scrollTop = y;
  hydrate(main);
  const si = $('#search'); if (si) { si.value = searchQ; }
  if (v === 'more') fillStorage();
  if (v === 'sounds') afterSoundsRender();
  if (v === 'queue') {
    const ql = document.getElementById('q-list');
    if (ql) { const order = [...ql.querySelectorAll('.row')].map((r) => +r.dataset.idx); makeSortable(ql, (from, to) => { P.moveInQueue(order[from], order[to]); }); }
  }
  if (v !== 'library' && sel.on) { sel.on = false; sel.ids.clear(); }
  drawSelBar();
}
let problem = '';
export function setProblem(msg) { problem = msg; renderBanner(); }
function renderBanner() {
  let b = $('#banner');
  if (!b) { b = document.createElement('div'); b.id = 'banner'; $('#app').insertBefore(b, $('#main')); }
  b.hidden = !problem;
  b.innerHTML = problem ? `<b>Something went wrong</b><span>${esc(problem)}</span><button class="icon-btn" data-act="banner-x" aria-label="Dismiss">${ic.x}</button>` : '';
}

// ---------------------------------------------------------------- Home
function homeView() {
  const h = new Date().getHours();
  const greet = h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const m = music();
  if (!S.tracks.length) return head(greet, 'Home', '') + emptyLibrary();
  let html = head(greet, 'Home', `${plural(m.length, 'song')} · ${plural(S.albums.length, 'album')}`);
  const cur = P.currentTrack();
  if (cur && !isSound(cur) && !cur.goal) html += `<div class="section-label"><span class="label">Continue</span></div><div class="list">${rowHTML(cur, S.queueIndex, 'cont')}</div>`;
  html += `<div class="home-acts"><button class="btn primary" data-act="play-all">${ic.play} Play all</button><button class="btn" data-act="shuffle-all">${ic.shuffle} Shuffle</button><button class="btn" data-act="music-add">${ic.plus} Add from phone</button></div>`;
  html += mixesHTML();
  const ra = recentlyAdded(5);
  if (ra.length) html += `<div class="section-label"><span class="label">Recently added</span></div><div class="list">${ra.map((t, i) => rowHTML(t, i, 'ra')).join('')}</div>`;
  const rp = recentlyPlayed(5);
  if (rp.length) html += `<div class="section-label"><span class="label">Recently played</span></div><div class="list">${rp.map((t, i) => rowHTML(t, i, 'rp')).join('')}</div>`;
  const recentAlbums = S.albums.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 8);
  if (recentAlbums.length) html += `<div class="section-label"><span class="label">Albums</span></div><div class="mix-row">${recentAlbums.map(albumCard).join('')}</div>`;
  if (S.playlists.length) html += `<div class="section-label"><span class="label">Playlists</span></div><div class="mix-row">${S.playlists.slice(0, 10).map(playlistCard).join('')}</div>`;
  const top = m.filter((t) => t.playCount && !t.goal).sort((a, b) => b.playCount - a.playCount).slice(0, 6);
  if (top.length) html += `<div class="section-label"><span class="label">Most played</span></div><div class="list">${top.map((t, i) => rowHTML(t, i, 'top')).join('')}</div>`;
  html += `<div class="home-acts" style="margin-top:14px"><button class="btn" data-act="stats">${ic.chart || ic.library} Your stats</button></div>`;
  return html;
}
function emptyLibrary() {
  return `<div class="empty"><div class="e-icon">${glyph(NOTE)}</div><h3>No music yet</h3><p>Add songs that are already on this phone (Downloads, Music…), or get them from your computer: on the computer open <b>Send to phone</b>.</p><button class="btn primary" data-act="music-add">${ic.plus} Add music from this phone</button><button class="btn" data-act="receive" style="margin-top:10px">${ic.receive} Get music from my computer</button></div>`;
}
function albumCard(a) {
  return `<button class="mix-card" data-open-al="${a.id}">${coverBox(albumCoverKey(a), 'card')}<div class="p-name">${esc(a.title || 'Album')}</div><div class="p-sub">${esc(a.artist || plural(a.items.length, 'song'))}</div></button>`;
}
function playlistCard(p) {
  return `<button class="mix-card" data-open-pl="${p.id}">${coverBox(playlistCoverKey(p), 'card')}<div class="p-name">${esc(p.name)}</div><div class="p-sub">${plural(p.items.filter((id) => byId.has(id)).length, 'song')}</div></button>`;
}

// ---------------------------------------------------------------- Library
function libraryView() {
  const seg = (k, l) => `<button data-lib="${k}" class="${view.lib === k ? 'on' : ''}">${l}</button>`;
  let html = head('Your music', 'Library', '') + `<div class="seg lib-seg">${seg('songs', 'Songs')}${seg('albums', 'Albums')}${seg('artists', 'Artists')}${seg('playlists', 'Playlists')}</div>`;
  if (view.lib === 'songs') {
    const so = S.settings.libSort || 'title';
    const sc = (k, l) => `<button class="chip ${so === k ? 'on' : ''}" data-sort="${k}">${l}</button>`;
    html += `<div class="search">${ic.search}<input id="search" placeholder="Search songs, artists, albums" autocomplete="off" /></div>
      <div class="chips lib-sort">${sc('title', 'A–Z')}${sc('artist', 'Artist')}${sc('added', 'Recently added')}${sc('plays', 'Most played')}</div>
      <div class="home-acts"><button class="btn" data-act="music-add">${ic.plus} Add from this phone</button>${sel.on ? '' : `<button class="btn" data-act="select">${ic.check} Select</button>`}</div><div id="lib-list">${songList()}</div>`;
  } else if (view.lib === 'albums') {
    const al = S.albums.slice().sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    html += `<div class="home-acts"><button class="btn" data-act="new-album">${ic.plus} New album</button></div>`;
    html += al.length ? `<div class="pgrid">${al.map(albumCard).join('')}</div>` : '<p class="hint pad">No albums yet.</p>';
  } else if (view.lib === 'artists') {
    const map = new Map();
    for (const t of music()) { const a = t.artist || 'Unknown artist'; map.set(a, (map.get(a) || 0) + 1); }
    const list = [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    html += `<div class="list">${list.map(([a, n]) => `<div class="row" data-open-ar="${esc(a)}"><div class="cover xs round">${glyph(NOTE)}</div><div class="t-text"><div class="t-title">${esc(a)}</div><div class="t-artist">${plural(n, 'song')}</div></div></div>`).join('')}</div>`;
  } else {
    html += `<div class="home-acts"><button class="btn" data-act="new-playlist">${ic.plus} New playlist</button></div>`;
    html += S.playlists.length ? `<div class="pgrid">${S.playlists.map(playlistCard).join('')}</div>` : '<p class="hint pad">No playlists yet.</p>';
  }
  return html;
}
const SORTS = {
  title: byTitle,
  artist: (a, b) => (a.artist || '\uffff').localeCompare(b.artist || '\uffff', undefined, { sensitivity: 'base' }) || (a.album || '').localeCompare(b.album || '') || (a.discNo || 0) - (b.discNo || 0) || (a.trackNo || 0) - (b.trackNo || 0) || byTitle(a, b),
  added: (a, b) => (b.addedAt || 0) - (a.addedAt || 0) || byTitle(a, b),
  plays: (a, b) => (b.playCount || 0) - (a.playCount || 0) || byTitle(a, b),
};
function libList() {
  const q = searchQ.trim().toLowerCase();
  let list = music();
  if (q) list = list.filter((t) => [t.title, t.alias, t.artist, t.album, t.genre].some((v) => String(v || '').toLowerCase().includes(q)));
  return list.sort(SORTS[S.settings.libSort] || byTitle);
}
function songList() {
  const q = searchQ.trim().toLowerCase();
  const list = libList();
  if (!list.length) return `<p class="hint pad">${q ? 'Nothing matches.' : 'No songs yet.'}</p>`;
  return `<div class="list">${list.slice(0, 400).map((t, i) => rowHTML(t, i, 'lib')).join('')}</div>${list.length > 400 ? `<p class="hint pad">Showing 400 of ${list.length}. Search to find the rest.</p>` : ''}`;
}
const libIds = () => libList().map((t) => t.id);
setLibIds(libIds);

// ---------------------------------------------------------------- album, playlist, artist pages
function detail(kicker, title, sub, coverKey, ids, extra = '', ctx = 'd') {
  const ts = ids.map((id) => byId.get(id)).filter(Boolean);
  const handle = ctx === 'pl' || ctx === 'al';
  return `<div class="layer-head"><button class="icon-btn" data-x="close" aria-label="Back">${ic.back}</button><span class="label">${esc(kicker)}</span><button class="icon-btn" data-x="menu" aria-label="More">${ic.more}</button></div>
    <div class="detail-hero">${coverBox(coverKey, 'hero')}<div><h1 class="view-title">${esc(title)}</h1><div class="view-sub">${sub}</div></div></div>
    <div class="home-acts"><button class="btn primary" data-x="play">${ic.play} Play</button><button class="btn" data-x="shuffle">${ic.shuffle} Shuffle</button>${extra}</div>
    <div class="list">${ts.map((t, i) => rowHTML(t, i, ctx, { handle })).join('') || '<p class="hint pad">No songs here yet.</p>'}</div>`;
}
function openAlbum(id) {
  const a = albumsById.get(id); if (!a) return;
  const ids = a.items.filter((x) => byId.has(x));
  const dur = ids.reduce((n, x) => n + (byId.get(x).duration || 0), 0);
  const el = openLayer(detail('Album', a.title || 'Album', `${esc(a.artist || '')}${a.year ? ` · ${esc(a.year)}` : ''} · ${plural(ids.length, 'song')} · ${fmtLong(dur)}${ids.length > 1 ? ' · hold ⋮⋮ to move' : ''}`, albumCoverKey(a), ids, `<button class="btn" data-x="add">${ic.plus} Add songs</button>`, 'al'), { type: 'full' });
  el.dataset.al = id;
  makeSortable(el.querySelector('.list'), async (from, to) => { await moveAlbumSong(a, from, to); renderMain(); });
  el.addEventListener('click', (e) => {
    if (!e.target.closest('[data-x="add"]')) return;
    songChooser(`Add to ${a.title || 'the album'}`, new Set(a.items), async (add) => { await putSongsInAlbum(a, add); toast(`${plural(add.length, 'song')} added`); closeTop(); openAlbum(id); renderMain(); });
  });
  wireDetail(el, () => a.items.filter((x) => byId.has(x)), () => actionSheet(`<b>${esc(a.title)}</b>`, [
    { label: 'Add to queue', icon: ic.queueAdd, act: () => { P.addToQueue(ids); toast('Added to the queue'); } },
    { label: 'Send to…', icon: ic.send, act: () => openFriends({ albumIds: [id] }) },
    { label: 'Edit album (name, artist, year)', icon: ic.edit, act: () => editAlbumSheet(a, () => { closeTop(); openAlbum(id); renderMain(); }) },
    { label: 'Change cover…', icon: ic.image || ic.edit, act: async () => { if (await changeAlbumCover(a)) { closeTop(); openAlbum(id); } } },
    { label: 'Use the album cover for every song', icon: ic.copy || ic.check, act: async () => { if (await confirmSheet('Same cover for every song?', 'Each song in this album gets the album cover. Their own covers are replaced.', 'Use for all')) { await unifyAlbumCovers(a); closeTop(); openAlbum(id); } } },
    '-',
    { label: 'Delete album (songs stay)', icon: ic.trash, danger: true, act: async () => { if (await confirmSheet('Delete this album?', 'The songs stay in your library.', 'Delete', true)) { await deleteAlbum(id); closeTop(); renderMain(); toast('Album deleted'); } } },
  ]));
}
function openPlaylist(id) {
  const p = plById.get(id); if (!p) return;
  const ids = p.items.filter((x) => byId.has(x));
  const missing = p.items.filter((x) => !byId.has(x)).length;
  const el = openLayer(detail('Playlist', p.name, `${plural(ids.length, 'song')}${missing ? ` · ${missing} not on this phone` : ''}${ids.length > 1 ? ' · hold ⋮⋮ to move' : ''}`, playlistCoverKey(p), ids, `<button class="btn" data-x="add">${ic.plus} Add songs</button>`, 'pl'), { type: 'full' });
  el.dataset.pl = id;
  makeSortable(el.querySelector('.list'), (from, to) => { movePlaylistSong(p, from, to); renderMain(); });
  el.addEventListener('click', (e) => {
    if (!e.target.closest('[data-x="add"]')) return;
    songChooser(`Add to ${p.name}`, new Set(p.items), async (add) => { p.items.push(...add); await savePlaylist(p).catch(() => {}); toast(`${plural(add.length, 'song')} added`); closeTop(); openPlaylist(id); renderMain(); });
  });
  wireDetail(el, () => p.items.filter((x) => byId.has(x)), () => actionSheet(`<b>${esc(p.name)}</b>`, [
    { label: 'Add to queue', icon: ic.queueAdd, act: () => { P.addToQueue(ids); toast('Added to the queue'); } },
    { label: 'Send to…', icon: ic.send, act: () => openFriends({ playlistIds: [id] }) },
    { label: 'Rename', icon: ic.edit, act: async () => { const n = await promptSheet('Playlist name', p.name); if (n) { p.name = n; await savePlaylist(p); closeTop(); openPlaylist(id); renderMain(); } } },
    { label: 'Change cover…', icon: ic.image || ic.edit, act: async () => { await changePlaylistCover(p); closeTop(); openPlaylist(id); } },
    '-',
    { label: 'Delete playlist', icon: ic.trash, danger: true, act: async () => { if (await confirmSheet(`Delete “${p.name}”?`, 'The songs stay in your library.', 'Delete', true)) { await deletePlaylist(id); closeTop(); renderMain(); toast('Playlist deleted'); } } },
  ]));
}
function openMix(mid) {
  const m = mixIds(mid); if (!m) return;
  const el = openLayer(detail('Made for you', m.name, `${esc(m.sub)} · ${plural(m.ids.length, 'song')}`, coverKeyOf(byId.get(m.ids[0])), m.ids), { type: 'full' });
  wireDetail(el, () => m.ids, null);
}
function openArtist(name) {
  const ids = music().filter((t) => (t.artist || 'Unknown artist') === name).sort(byTitle).map((t) => t.id);
  const el = openLayer(detail('Artist', name, plural(ids.length, 'song'), null, ids), { type: 'full' });
  wireDetail(el, () => ids, null);
}
function wireDetail(el, idsFn, menu) {
  el.addEventListener('click', (e) => {
    const x = e.target.closest('[data-x]');
    if (x) {
      if (x.dataset.x === 'close') return closeTop();
      if (x.dataset.x === 'menu' && menu) return menu();
      if (x.dataset.x === 'play') return P.playList(idsFn(), 0);
      if (x.dataset.x === 'shuffle') return P.playList(idsFn(), Math.floor(Math.random() * idsFn().length), { shuffle: true });
    }
    rowClick(e, idsFn, el);
  });
}

// ---------------------------------------------------------------- Queue
function queueView() {
  if (!S.queue.length) return head('Up next', 'Queue', '') + '<p class="hint pad">Nothing queued. Play a song, album or playlist.</p>';
  const rows = S.queue.map((q, i) => { const t = byId.get(q.id); return t ? rowHTML(t, i, 'q', { handle: true }) : ''; }).join('');
  return head('Up next', 'Queue', `${plural(S.queue.length, 'song')} · hold ⋮⋮ to move`) + `<div class="home-acts"><button class="btn" data-act="q-clear-up">Clear upcoming</button><button class="btn" data-act="q-save">${ic.playlist} Save as playlist</button></div><div class="list" id="q-list">${rows}</div>`;
}

// ---------------------------------------------------------------- More
const THEMES = [['dark', 'Dark'], ['oled', 'OLED'], ['warm', 'Warm'], ['light', 'Light'], ['cream', 'Cream'], ['sakura', 'Sakura mist'], ['sakuradusk', 'Sakura dusk']];
function moreView() {
  const s = S.settings;
  const tog = (k, label, sub) => `<div class="set-row"><div class="sl"><b>${label}</b>${sub ? `<span>${sub}</span>` : ''}</div><button class="toggle ${s[k] !== false && s[k] ? 'on' : ''}" data-tog="${k}" aria-label="${esc(label)}"></button></div>`;
  const dev = syncedDevices().filter((d) => d.name !== 'Earlier on this phone');
  return head('Settings', 'More', NATIVE ? `M3R4K1 for Android · ${APP_VERSION}` : `M3R4K1 phone · new version ${APP_VERSION}`) + `
    ${NATIVE ? `<div class="set-group"><h4>App</h4>
      <div class="set-row"><div class="sl"><b>Check for a new version</b><span id="upd-sub">Asks GitHub only when you tap. Nothing else ever does.</span></div><button class="btn" data-act="check-update">Check</button></div></div>` : ''}
    <div class="set-group"><h4>Getting music</h4>
      <div class="set-row"><div class="sl"><b>Get music from my computer</b><span>On the computer open Send to phone. Then scan its code or type the address it shows.</span></div><button class="btn primary" data-act="receive">${ic.receive}</button></div>
      <div class="set-row"><div class="sl"><b>Add music from this phone</b><span>Pick songs from Downloads, Music or any folder: tick as many as you like. They're copied into M3R4K1.</span></div><button class="btn primary" data-act="music-add">${ic.plus}</button></div>
      <div class="set-row"><div class="sl"><b>Import a library file</b><span>A .m3r4k1 file from Send to phone → Export library file.</span></div><button class="btn" data-act="import-file">${ic.file}</button></div>
      ${tog('syncOn', 'Sync with my computer', 'Plays, favourites, playlists and music stats are swapped every time you get music. Nothing goes to a server.')}
      ${tog('syncPrivate', 'Also sync Sounds stats and the journal', 'Off unless you turn it on.')}
      ${tog('backupToPc', 'Copy phone-only songs to the computer', 'So a wiped phone never means lost songs.')}
      ${tog('mirror', 'Remove songs the computer removed', 'Off: songs are never removed from the phone by a sync.')}
      <div class="set-row"><div class="sl"><b>Last synced</b><span>${dev.length ? dev.map((d) => esc(d.name)).join(', ') : 'Not yet'}</span></div></div>
    </div>
    <div class="set-group"><h4>Friends &amp; devices</h4>
      <div class="set-row"><div class="sl"><b>Send to friends and my own devices</b><span>${esc(friendsStatus())}</span></div><button class="btn" data-act="friends">${ic.send}</button></div>
      ${friendsOn() && hasOwnDevices() ? `<div class="set-row"><div class="sl"><b>Sync now</b><span>With your computer and other devices, over the internet. M3R4K1 has to be open there.</span></div><button class="btn" data-act="sync-now">Sync</button></div>` : ''}
    </div>
    <div class="set-group"><h4>Privacy</h4>
      <div class="set-row"><div class="sl"><b>Discreet mode</b><span>Shows code names instead of titles here and on the lock screen. Give something a code name in its ⋯ menu.</span></div></div>
      <div class="theme-row">${[['off', 'Off'], ['sounds', 'Sounds only'], ['all', 'Everything']].map(([k, l]) => `<button class="chip ${(s.discreet || 'off') === k ? 'on' : ''}" data-discreet="${k}">${l}</button>`).join('')}</div>
      ${tog('showSounds', 'Sounds tab', 'Shows up once you have sounds. Off: hidden. Your sounds stay, and still sync.')}
      <div class="set-row"><div class="sl"><b>Add sounds from this phone</b><span>Rain, ocean, subliminals: they live on the Sounds tab, never on Home.</span></div><button class="btn" data-act="sound-add-more">${ic.plus}</button></div>
    </div>
    <div class="set-group"><h4>Playback</h4>
      ${tog('resume', 'Resume where you left off')}
      ${tog('loopSounds', 'Sounds loop until you stop them')}
    </div>
    <div class="set-group"><h4>Theme</h4><div class="theme-row">${THEMES.map(([k, l]) => `<button class="chip ${s.theme === k ? 'on' : ''}" data-theme-set="${k}">${l}</button>`).join('')}</div>
      <div class="set-row" style="border:none"><div class="sl"><b>Accent colour</b><span>Buttons, the playing song and the dots.</span></div></div>${accentChips()}</div>
    <div class="set-group"><h4>Your music</h4><div class="set-row"><div class="sl"><b>Stats</b><span>What you listen to, when, and your top songs and artists. Sounds and subliminals have their own stats on the Sounds tab.</span></div><button class="btn" data-act="stats">Open</button></div></div>
    <div class="set-group"><h4>Sound &amp; light</h4>
      <div class="set-row"><div class="sl"><b>Equalizer</b><span>${esc(eqSettings().on ? eqLabel() + ' · on' : 'Off')}</span></div><button class="btn" data-act="eq">Open</button></div>
      <div class="set-row"><div class="sl"><b>Glyph mode</b><span>The whole screen dances in dots: bars, ring, wave or the phone's border.</span></div><button class="btn" data-act="glyph">Open</button></div>
      ${tog('glyphBorder', 'Glyph border', 'Dots all around the edge of the screen light up with the music while it plays.')}
    </div>
    <div class="set-group"><h4>Storage</h4><div id="st-box"><p class="hint">Measuring…</p></div>
      <div class="set-row"><div class="sl"><b>Storage &amp; phone-size copies</b><span>See what takes space, make songs smaller, remove the ones you don't play.</span></div><button class="btn" data-act="storage">Open</button></div></div>
    <div class="set-group"><h4>Problems</h4>
      <div class="set-row"><div class="sl"><b>What went wrong lately</b><span>${db.log.length ? `${plural(db.log.length, 'problem')} since the app opened` : 'Nothing so far'}</span></div>${db.log.length ? `<button class="btn" data-act="problems">Show</button>` : ''}</div>
    </div>
    <div class="set-group"><h4>Danger zone</h4>
      <div class="set-row"><div class="sl"><b>Delete everything${NATIVE ? '' : ' in this new app'}</b><span>${NATIVE ? 'Every song, playlist and setting in this app. Your computer keeps its copy.' : "Only this new version's data. The old app and its songs aren't touched."}</span></div><button class="btn danger" data-act="wipe">Delete</button></div>
    </div>`;
}
async function fillStorage() {
  const box = $('#st-box'); if (!box) return;
  if (NATIVE) {
    const here = S.tracks.filter((t) => has.audio.has(t.id)).length, none = S.tracks.length - here;
    const bytes = S.tracks.filter((t) => has.audio.has(t.id)).reduce((n, t) => n + (t.audioSize || 0), 0);
    box.innerHTML = `<div class="set-row"><div class="sl"><b>${plural(here, 'song')} · about ${fmtBytes(bytes)}</b><span>Saved as files inside the app. Android never clears them by itself: only uninstalling M3R4K1 or “Clear storage” in its app settings does.${none ? ` <span class="warn">${none} without their file.</span>` : ''}</span></div></div>
      <div class="set-row"><div class="sl"><b>Library backup</b><span>Your playlists, favourites and stats are also kept in a file in the app, and come back by themselves if anything goes wrong.</span></div></div>`;
    return;
  }
  let est = {};
  try { est = await navigator.storage.estimate(); } catch { /* unknown */ }
  let persisted = null;
  try { persisted = await navigator.storage.persisted(); } catch { /* unknown */ }
  const here = S.tracks.filter((t) => has.audio.has(t.id)).length, old = S.tracks.filter((t) => !has.audio.has(t.id) && has.oldAudio.has(t.id)).length, none = S.tracks.filter((t) => !hasAudio(t.id)).length;
  if (!box.isConnected) return;
  box.innerHTML = `<div class="set-row"><div class="sl"><b>${est.usage ? fmtBytes(est.usage) : '?'} used</b><span>${est.quota ? `${fmtBytes(est.quota - est.usage)} free for M3R4K1` : ''}</span></div></div>
    <div class="set-row"><div class="sl"><b>Songs</b><span>${plural(here, 'song')} saved in this version${old ? ` · ${old} played from the old app's storage (not copied, so no extra space)` : ''}${none ? ` · <span class="warn">${none} without their file</span>` : ''}</span></div></div>
    <div class="set-row"><div class="sl"><b>Protected from cleanup</b><span>${persisted ? 'Yes: Chrome won\'t delete M3R4K1\'s data to free space.' : 'No: Chrome may delete it when the phone is low on space. Add M3R4K1 to your home screen, then tap Protect.'}</span></div>${persisted ? '' : '<button class="btn" data-act="protect">Protect</button>'}</div>`;
}

// ---------------------------------------------------------------- mini player and Now Playing
function renderMini() {
  const t = P.currentTrack(), mini = $('#mini');
  mini.classList.toggle('hidden', !t);
  if (!t) return;
  mini.innerHTML = `<div class="dotbar small mini-bar"><div class="db-base"></div><div class="db-fill"></div></div>
    ${trackCover(t)}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || (isSound(t) ? 'Sound' : 'Unknown artist'))}</div></div>
    <button class="icon-btn" data-mini="next" aria-label="Next">${ic.next}</button>
    <button class="mini-play" data-mini="play" aria-label="Play or pause">${P.audio.paused ? ic.play : ic.pause}</button>`;
  hydrate(mini);
  updateTime();
}
function updateTime() {
  const d = P.audio.duration, c = P.audio.currentTime;
  const f = d > 0 && isFinite(d) ? Math.min(1, c / d) : 0;
  const bar = $('#mini .mini-bar'); if (bar) bar.style.setProperty('--fill', `${f * 100}%`);
  const np = document.getElementById('np-seek');
  if (np && !np.dataset.drag) { np.value = Math.round(f * 1000); const nb = document.getElementById('np-bar'); if (nb) nb.style.setProperty('--fill', `${f * 100}%`); }
  const a = document.getElementById('np-cur'); if (a) a.textContent = fmt(c);
  const b = document.getElementById('np-dur'); if (b) b.textContent = isFinite(d) ? fmt(d) : '–:––';
}
function openNowPlaying() {
  const t = P.currentTrack(); if (!t) return;
  const rep = S.settings.repeat;
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-np="close" aria-label="Close">${ic.down}</button><span class="label">Now playing</span><button class="icon-btn" data-np="menu" aria-label="More">${ic.more}</button></div>
    <div class="np-cover-box">${trackCover(t, 'np-cover')}</div>
    <div class="np-titlerow"><div style="flex:1;min-width:0"><div class="np-title">${esc(shownTitle(t))}</div><div class="np-artist">${esc(t.artist || (isSound(t) ? 'Sound' : 'Unknown artist'))}</div></div>
      <button class="icon-btn ${t.favorite ? 'fav-on' : ''}" data-np="fav" aria-label="Favorite">${t.favorite ? ic.heartFill : ic.heart}</button></div>
    <div class="np-seek"><div class="dotbar" id="np-bar"><div class="db-base"></div><div class="db-fill"></div><input type="range" id="np-seek" min="0" max="1000" value="0" aria-label="Seek" /></div>
      <div class="np-times"><span class="time" id="np-cur">0:00</span><span class="time dur" id="np-dur">–:––</span></div></div>
    <div class="np-controls">
      <button class="icon-btn ${S.settings.shuffle ? 'on' : ''}" data-np="shuffle" aria-label="Shuffle">${ic.shuffle}</button>
      <button class="circ-btn" data-np="prev" aria-label="Previous">${ic.prev}</button>
      <button class="play-btn" data-np="play" id="np-play" aria-label="Play or pause">${P.audio.paused ? ic.play : ic.pause}</button>
      <button class="circ-btn" data-np="next" aria-label="Next">${ic.next}</button>
      <button class="icon-btn ${rep !== 'off' ? 'on' : ''}" data-np="repeat" aria-label="Repeat">${rep === 'one' ? ic.repeat1 : ic.repeat}</button>
    </div>
    <div class="np-extras"><button class="pill-btn ${P.wantsLoop(t) ? 'on' : ''}" data-np="loop">${ic.repeat1}<span data-loop-label>${esc(loopLabel())}</span></button><button class="pill-btn ${P.sleepInfo() ? 'on' : ''}" data-np="sleep">${ic.moon}<span data-sleep-label>${esc(sleepLabel())}</span></button><button class="pill-btn" data-np="queue">${ic.queue}<span>Queue</span></button><button class="pill-btn ${eqSettings().on ? 'on' : ''}" data-np="eq">${ic.eq || ic.settings}<span>${esc(eqLabel())}</span></button><button class="pill-btn" data-np="glyph">${ic.glyph || ic.rain}<span>Glyph</span></button>${(t.lyrics || '').trim() ? `<button class="pill-btn" data-np="lyrics">${ic.lyrics || ic.file}<span>Lyrics</span></button>` : ''}</div>`, { type: 'full', onClose: () => { npEl = null; } });
  npEl = el;
  const seek = el.querySelector('#np-seek');
  const secs = () => (+seek.value / 1000) * (isFinite(P.audio.duration) ? P.audio.duration : 0);
  seek.addEventListener('input', () => { seek.dataset.drag = '1'; const c = document.getElementById('np-cur'); if (c) c.textContent = fmt(secs()); el.querySelector('#np-bar').style.setProperty('--fill', `${+seek.value / 10}%`); });
  seek.addEventListener('change', () => { delete seek.dataset.drag; P.seek(secs()); });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-np]'); if (!b) return;
    const a = b.dataset.np;
    if (a === 'close') return closeTop();
    if (a === 'play') return P.toggle();
    if (a === 'next') return P.next();
    if (a === 'prev') return P.prev();
    if (a === 'shuffle') { P.setShuffle(!S.settings.shuffle); b.classList.toggle('on', S.settings.shuffle); return; }
    if (a === 'repeat') { const nx = { off: 'all', all: 'one', one: 'off' }[S.settings.repeat] || 'all'; P.setRepeat(nx); b.classList.toggle('on', nx !== 'off'); b.innerHTML = nx === 'one' ? ic.repeat1 : ic.repeat; toast(nx === 'off' ? 'Repeat off' : nx === 'all' ? 'Repeat all' : 'Repeat this song'); return; }
    if (a === 'fav') { const cur = P.currentTrack(); if (cur) toggleFav(cur); b.classList.toggle('fav-on', !!(cur && cur.favorite)); b.innerHTML = cur && cur.favorite ? ic.heartFill : ic.heart; return; }
    if (a === 'queue') { closeTop(); view.tab = 'queue'; renderAll(); return; }
    if (a === 'loop') { const cur = P.currentTrack(); return loopSheet(cur && cur.id); }
    if (a === 'sleep') return sleepSheet();
    if (a === 'lyrics') return lyricsSheet();
    if (a === 'eq') return eqSheet(() => { const b = npEl && npEl.querySelector('[data-np="eq"]'); if (b) { b.classList.toggle('on', eqSettings().on); b.querySelector('span').textContent = eqLabel(); } });
    if (a === 'glyph') return openGlyphMode();
    if (a === 'menu') { const cur = P.currentTrack(); if (cur) trackMenu(cur); }
  });
  updateTime();
}
let npEl = null;
let chipT = 0;
function updateChips() {
  if (!npEl || !npEl.isConnected || Date.now() - chipT < 900) return;
  chipT = Date.now();
  const l = npEl.querySelector('[data-loop-label]'); if (l) { l.textContent = loopLabel(); l.parentElement.classList.toggle('on', P.wantsLoop(P.currentTrack())); }
  const z = npEl.querySelector('[data-sleep-label]'); if (z) { z.textContent = sleepLabel(); z.parentElement.classList.toggle('on', !!P.sleepInfo()); }
}
function refreshNP() {
  if (!npEl || !npEl.isConnected) return;
  const t = P.currentTrack(); if (!t) return closeTop();
  const c = npEl.querySelector('.np-cover-box'); if (c) { c.innerHTML = trackCover(t, 'np-cover'); hydrate(c); }
  const fv = npEl.querySelector('[data-np="fav"]'); if (fv) { fv.classList.toggle('fav-on', !!t.favorite); fv.innerHTML = t.favorite ? ic.heartFill : ic.heart; }
  npEl.querySelector('.np-title').textContent = shownTitle(t);
  npEl.querySelector('.np-artist').textContent = t.artist || (isSound(t) ? 'Sound' : 'Unknown artist');
  const pl = document.getElementById('np-play'); if (pl) pl.innerHTML = P.audio.paused ? ic.play : ic.pause;
}

// ---------------------------------------------------------------- song actions
function toggleFav(t) { t.favorite = !t.favorite; t.syncAt = Date.now(); saveTrack(t).catch(() => {}); toast(t.favorite ? 'Added to favorites' : 'Removed from favorites', 1400); }
function trackMenu(t, ctx, idx, container) {
  const head = `${trackCover(t, 'xs')}<div class="t-text" style="min-width:0"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || 'Unknown artist')}</div></div>`;
  const items = [
    { label: 'Play next', icon: ic.playNext, act: () => { P.addNext([t.id]); toast('Plays next'); } },
    { label: 'Add to queue', icon: ic.queueAdd, act: () => { P.addToQueue([t.id]); toast('Added to the queue'); } },
    { label: 'Add to playlist…', icon: ic.playlist, act: () => playlistPicker([t.id]) },
    { label: t.favorite ? 'Remove from favorites' : 'Add to favorites', icon: t.favorite ? ic.heartFill : ic.heart, act: () => { toggleFav(t); renderMain(); } },
  ];
  if (t.albumId && albumsById.has(t.albumId)) items.push({ label: 'Go to album', icon: ic.album, act: () => openAlbum(t.albumId) });
  if (t.artist) items.push({ label: 'Go to artist', icon: ic.user, act: () => openArtist(t.artist) });
  items.push({ label: t.albumId && albumsById.has(t.albumId) ? 'Move to another album…' : 'Add to an album…', icon: ic.album, act: () => addToAlbumSheet([t.id]) });
  if (ctx === 'al' && container && container.dataset.al) {
    const a = albumsById.get(container.dataset.al);
    if (a) items.push({ label: 'Take out of this album', icon: ic.minus, act: async () => { await removeFromAlbum(a, t.id); closeTop(); openAlbum(a.id); renderMain(); toast('Taken out of the album'); } });
  }
  items.push({ label: 'Send to…', icon: ic.send, act: () => openFriends({ trackIds: [t.id] }) });
  items.push({ label: 'Edit details', icon: ic.edit, act: () => editTrack(t) });
  if (ctx === 'pl' && container && container.dataset.pl) {
    const p = plById.get(container.dataset.pl);
    if (p) items.push({ label: 'Remove from this playlist', icon: ic.minus, act: async () => { const k = p.items.indexOf(t.id); if (k >= 0) { p.items.splice(k, 1); await savePlaylist(p); closeTop(); openPlaylist(p.id); renderMain(); toast('Removed from the playlist'); } } });
  }
  items.push(...trackExtras(t));
  items.push('-', { label: 'Remove from this phone', icon: ic.trash, danger: true, act: async () => {
    if (!(await confirmSheet('Remove from this phone?', t.source === 'computer' ? 'It stays on your computer and comes back if you get it again.' : 'This song is only on this phone. It will be gone.', 'Remove', true))) return;
    await deleteTracks([t.id]); renderAll(); toast('Removed');
  } });
  actionSheet(head, items);
}
async function editTrack(t) {
  const fld = (k, label, attrs = '') => `<label class="f-lab">${label}<input class="field-in" data-f="${k}" value="${esc(t[k] == null ? '' : t[k])}" ${attrs} /></label>`;
  const al = t.albumId && albumsById.get(t.albumId);
  const el = openLayer(`<h2 class="sheet-title">Edit details</h2>
    <div class="cover-edit">${trackCover(t, 'xs')}<button class="btn" data-x="cover">Change cover</button>${has.covers.has(t.id) ? '<button class="btn ghost" data-x="nocover">Remove</button>' : ''}</div>
    ${fld('title', 'Title')}${fld('artist', 'Artist')}
    <div class="f-pair">${fld('trackNo', 'Track no.', 'inputmode="numeric"')}${fld('discNo', 'Disc', 'inputmode="numeric"')}${fld('year', 'Year', 'inputmode="numeric"')}</div>
    ${fld('album', 'Album name')}${fld('albumArtist', 'Album artist')}${fld('genre', 'Genre')}
    <div class="f-album"><span class="hint">${al ? `In the album <b>${esc(al.title)}</b>` : 'Not in an album here'}</span><button class="btn" data-x="album">${al ? 'Change album' : 'Add to an album'}</button></div>
    <label class="f-lab">Lyrics<textarea class="field-in lyr-in" data-f="lyrics" rows="7" placeholder="Paste the lyrics. Lines with times like [01:23.45] follow the song.">${esc(t.lyrics || '')}</textarea></label>
    <p class="hint" style="margin:0 4px 10px">What you change here stays on this phone: getting music from the computer won't undo it.</p>
    <div class="sheet-btns"><button class="btn" data-x="no">Cancel</button><button class="btn primary" data-x="yes">Save</button></div>`);
  hydrate(el);
  el.querySelector('[data-x="cover"]').onclick = async () => { closeTop(); await changeTrackCover(t); refreshNP(); };
  const nc = el.querySelector('[data-x="nocover"]'); if (nc) nc.onclick = async () => { closeTop(); await removeTrackCover(t); refreshNP(); };
  el.querySelector('[data-x="album"]').onclick = () => { closeTop(); addToAlbumSheet([t.id]); };
  el.querySelector('[data-x="no"]').onclick = () => closeTop();
  el.querySelector('[data-x="yes"]').onclick = async () => {
    const v = (k) => { const x = el.querySelector(`[data-f="${k}"]`); return x ? (k === 'lyrics' ? x.value.replace(/\s+$/, '') : x.value.trim()) : undefined; };
    const num = (x) => { const n = parseInt(x, 10); return Number.isFinite(n) && n > 0 ? n : undefined; };
    const next = { title: v('title') || t.title, artist: v('artist'), album: v('album'), albumArtist: v('albumArtist'), genre: v('genre'), year: v('year'), trackNo: num(v('trackNo')), discNo: num(v('discNo')), lyrics: v('lyrics') };
    t.localEdits = t.localEdits || {};
    for (const [k, val] of Object.entries(next)) {
      const old = t[k] == null ? '' : String(t[k]), nv = val == null ? '' : String(val);
      if (old === nv) continue;
      if (val === undefined || val === '') delete t[k]; else t[k] = val;
      t.localEdits[k] = Date.now();
    }
    try { await saveTrack(t); toast('Saved'); } catch { /* shown by the banner */ }
    closeTop(); renderAll(); refreshNP();
  };
}
function playlistPicker(ids) {
  const el = openLayer(`<h2 class="sheet-title">Add to playlist</h2><div class="act-list"><button class="act" data-new="1">${ic.plus}<span>New playlist…</span></button>${S.playlists.map((p) => `<button class="act" data-pl="${p.id}">${ic.playlist}<span>${esc(p.name)}</span></button>`).join('')}</div>`);
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-pl],[data-new]'); if (!b) return;
    let p;
    if (b.dataset.new) {
      closeTop();
      const name = await promptSheet('New playlist', '', 'Name', 'Create');
      if (!name) return;
      p = { id: uid(), name, description: '', items: [], secs: {}, createdAt: Date.now() };
      S.playlists.push(p);
    } else { p = plById.get(b.dataset.pl); closeTop(); }
    if (!p) return;
    const add = ids.filter((id) => !p.items.includes(id));
    p.items.push(...add);
    try { await savePlaylist(p); toast(add.length ? `Added to “${p.name}”` : 'Already in that playlist'); } catch { /* banner */ }
    renderMain();
  });
}
async function newPlaylist() {
  const name = await promptSheet('New playlist', '', 'Name', 'Create');
  if (!name) return;
  const p = { id: uid(), name, description: '', items: [], secs: {}, createdAt: Date.now() };
  S.playlists.push(p);
  await savePlaylist(p).catch(() => {});
  renderMain(); toast('Playlist created');
}

// tapping a row: play it in the context it's shown in
function rowClick(e, idsFn, container) {
  const row = e.target.closest('.row[data-id]'); if (!row) return false;
  const t = byId.get(row.dataset.id); if (!t) return true;
  const act = e.target.closest('[data-act]');
  if (act && act.dataset.act === 'more') { trackMenu(t, row.dataset.ctx, +row.dataset.idx, container); return true; }
  if (act && act.dataset.act === 'q-remove') { P.removeAt(+row.dataset.idx); renderAll(); return true; }
  if (row.dataset.ctx === 'q') { P.jump(+row.dataset.idx); return true; }
  if (row.dataset.ctx === 'cont') { P.toggle(); return true; }
  if (!hasAudio(t.id)) { toast("This song's file isn't on this phone. Get it again from your computer."); return true; }
  const ids = idsFn();
  P.playList(ids, Math.max(0, ids.indexOf(t.id)));
  return true;
}

// ---------------------------------------------------------------- receiving
let rxSignal = null;
export function openReceive() {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-rx="close" aria-label="Close">${ic.down}</button><span class="label">Get music</span><span style="width:40px"></span></div>
    <div id="rx-body">
      <p class="sheet-p">On your computer open <b>Send to phone</b>. Then either scan its code here, or type the address it shows (like <b>192.168.1.20:47321</b>) and the 6-digit code.</p>
      <button class="btn primary block" data-rx="scan">${ic.scan} Scan the code</button>
      <div class="rx-or label">or type it</div>
      <input class="field-in" id="rx-addr" placeholder="Address, e.g. 192.168.1.20:47321" inputmode="url" autocomplete="off" />
      <input class="field-in" id="rx-code" placeholder="6-digit code" inputmode="numeric" maxlength="6" autocomplete="off" />
      <button class="btn block" data-rx="go">Connect</button>
      <p class="hint" style="margin-top:14px">Phone and computer must be on the same Wi‑Fi. Or use Import a library file in More.</p>
    </div>`, { type: 'full', onClose: () => { if (rxSignal) rxSignal.cancel = true; stopScan(); } });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rx]'); if (!b) return;
    if (b.dataset.rx === 'close') return closeTop();
    if (b.dataset.rx === 'scan') return startScan(el);
    if (b.dataset.rx === 'go') {
      const addr = el.querySelector('#rx-addr').value.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      const code = el.querySelector('#rx-code').value.trim();
      const pair = parsePair(`${addr}/?k=${code}`);
      if (!pair) return toast('Check the address (numbers:port) and the 6-digit code');
      receiveWith(wifiSource(pair), el, pair);
    }
    if (b.dataset.rx === 'retry' && el.dataset.retry) { const pair = JSON.parse(el.dataset.retry); receiveWith(wifiSource(pair), el, pair); }
    if (b.dataset.rx === 'done') closeTop();
  });
  return el;
}
let scanStream = null, scanTimer = null;
function stopScan() { clearInterval(scanTimer); if (scanStream) { scanStream.getTracks().forEach((t) => t.stop()); scanStream = null; } }
async function startScan(el) {
  if (!window.jsQR) return toast('The code scanner is missing. Type the address instead.');
  const body = el.querySelector('#rx-body');
  body.innerHTML = '<video id="rx-video" playsinline muted></video><p class="hint">Point the camera at the code on your computer.</p>';
  try { scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); } catch { body.innerHTML = '<p class="sheet-p">The camera isn\'t available. Close this and type the address instead.</p>'; return; }
  const v = body.querySelector('#rx-video'); v.srcObject = scanStream; await v.play().catch(() => {});
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
  scanTimer = setInterval(() => {
    if (!v.videoWidth) return;
    c.width = v.videoWidth; c.height = v.videoHeight; x.drawImage(v, 0, 0);
    const r = window.jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
    const pair = r && parsePair(r.data);
    if (pair) { stopScan(); receiveWith(wifiSource(pair), el, pair); }
  }, 250);
}
export async function receiveWith(src, el, pair) {
  el = el && el.isConnected ? el : openReceive();
  const body = el.querySelector('#rx-body');
  rxSignal = { cancel: false };
  body.innerHTML = `<div class="rx-live"><div class="label" id="rx-src">Connecting…</div><div class="rx-count dot" id="rx-count"></div><div class="dotbar accent storage-bar" id="rx-bar"><div class="db-base"></div><div class="db-fill"></div></div><div class="hint" id="rx-title"></div><p class="hint">Keep this screen open until it says done.</p></div>`;
  let wake = null;
  try { wake = await navigator.wakeLock.request('screen'); } catch { /* fine */ }
  try {
    await src.init();
    body.querySelector('#rx-src').textContent = src.label;
    // so the computer's camera code opens this app next time
    if (pair && src.post && !NATIVE) fetch(`http://${pair.host}/api/phoneurl?k=${pair.token}&u=${encodeURIComponent(location.href.replace(/#.*$/, ''))}`, { targetAddressSpace: 'local' }).catch(() => {});
    const sum = await runImport(src, { signal: rxSignal, onProgress: ({ done, total, title }) => {
      const c = document.getElementById('rx-count'); if (c) c.textContent = total ? `${done}/${total}` : '';
      const b = document.getElementById('rx-bar'); if (b) b.style.setProperty('--fill', `${total ? (done / total) * 100 : 100}%`);
      const tt = document.getElementById('rx-title'); if (tt) tt.textContent = title || '';
    } });
    const parts = [];
    if (sum.added) parts.push(`${sum.added} new`);
    if (sum.updated) parts.push(`${sum.updated} updated`);
    if (sum.removed) parts.push(`${sum.removed} removed`);
    if (sum.backedUp) parts.push(`${plural(sum.backedUp, 'phone-only song')} copied to the computer`);
    if (sum.synced) parts.push('synced');
    if (sum.added || sum.updated) autoShrink();
    body.innerHTML = `<div class="rx-done"><h2 class="sheet-title">${sum.cancelled ? 'Stopped' : 'Done'}</h2><p class="sheet-p">${esc(parts.join(' · ') || 'Already up to date')}</p>
      ${sum.failed.length ? `<div class="rx-failed"><b>${plural(sum.failed.length, 'song')} didn't arrive</b><ul>${sum.failed.slice(0, 20).map((f) => `<li>${esc(f.title)} <span class="hint">${esc(f.why)}</span></li>`).join('')}</ul><p class="hint">Getting music again tries only these.</p></div>` : ''}
      <button class="btn primary block" data-rx="done">OK</button></div>`;
    renderAll();
  } catch (e) {
    if (pair) el.dataset.retry = JSON.stringify(pair);
    body.innerHTML = `<div class="rx-done"><h2 class="sheet-title">That didn't work</h2><p class="sheet-p">${rxError(e, pair)}</p>${pair ? '<button class="btn primary block" data-rx="retry">Try again</button>' : ''}<button class="btn block" data-rx="done">Close</button></div>`;
    renderAll();
  } finally { if (wake) wake.release().catch(() => {}); if (src.close) src.close(); }
}
function rxError(e, pair) {
  const k = e && e.kind;
  if (k === 'code') return "<b>The code didn't match.</b> Check the 6 digits in the Send to phone window, or close and reopen it for a fresh code.";
  if (k === 'full') return esc(e.message);
  if (k === 'locked') return esc(e.message);
  if (k === 'notbundle') return "<b>That isn't an M3R4K1 library file.</b> On the computer use Send to phone → Export library file.";
  if (k === 'noopener' || k === 'bridge-timeout') return '<b>The page your camera opened didn\'t answer.</b> Keep it open in the other tab and tap the button there again.';
  if (k === 'timeout') return '<b>Your computer stopped answering.</b> Keep the Send to phone window open, stay on the same Wi‑Fi, and on Windows click Fix firewall in that window once.';
  return pair ? `<b>Couldn't reach your computer at ${esc(pair.host)}.</b> Same Wi‑Fi on both? Is Send to phone still open? If Chrome asked to connect to devices on your local network, allow it.` : `<b>Something went wrong:</b> ${esc(String((e && e.message) || e))}`;
}
export function pickFile(accept) {
  return new Promise((resolve) => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => resolve(i.files && i.files[0]); i.click(); });
}

// ---------------------------------------------------------------- events
export function wire() {
  $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (!b) return; view.tab = b.dataset.tab; renderAll(); $('#main').scrollTop = 0; });
  $('#mini').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mini]');
    if (b) { e.stopPropagation(); if (b.dataset.mini === 'play') P.toggle(); else P.next(); return; }
    openNowPlaying();
  });
  $('#btn-receive').innerHTML = ic.receive;
  $('#btn-receive').onclick = () => openReceive();
  $('#app').addEventListener('click', (e) => { if (e.target.closest('[data-act="banner-x"]')) setProblem(''); });
  // hold a song in the Library to start choosing several
  $('#main').addEventListener('contextmenu', (e) => {
    const r = e.target.closest('.row[data-ctx="lib"]');
    if (!r) return;
    e.preventDefault();
    if (!sel.on) startSelect(r.dataset.id); else selectToggle(r.dataset.id);
  });
  $('#main').addEventListener('input', (e) => { if (soundsInput(e)) return; if (e.target.id === 'search') { searchQ = e.target.value; const l = $('#lib-list'); if (l) { l.innerHTML = songList(); hydrate(l); } } });
  $('#main').addEventListener('click', async (e) => {
    if ((view.tab === 'sounds' || e.target.closest('.today-row')) && soundsClick(e)) return;
    const dz = e.target.closest('[data-discreet]'); if (dz) { S.settings.discreet = dz.dataset.discreet; saveSettings(); renderAll(); refreshNP(); P.restore(); return; }
    const al = e.target.closest('[data-open-al]'); if (al) return openAlbum(al.dataset.openAl);
    const pl = e.target.closest('[data-open-pl]'); if (pl) return openPlaylist(pl.dataset.openPl);
    const ar = e.target.closest('[data-open-ar]'); if (ar) return openArtist(ar.dataset.openAr);
    const lb = e.target.closest('[data-lib]'); if (lb) { view.lib = lb.dataset.lib; searchQ = ''; return renderMain(); }
    const th = e.target.closest('[data-theme-set]'); if (th) { S.settings.theme = th.dataset.themeSet; if (/^sakura/.test(S.settings.theme) && /^#d71921$/i.test(S.settings.accent || '#d71921')) S.settings.accent = '#d9bbbd'; saveSettings(); applyTheme(); return renderMain(); }
    const ac = e.target.closest('[data-accent]'); if (ac) { S.settings.accent = ac.dataset.accent; saveSettings(); applyTheme(); return renderMain(); }
    const so = e.target.closest('[data-sort]'); if (so) { S.settings.libSort = so.dataset.sort; saveSettings(); return renderMain(); }
    const mx = e.target.closest('[data-mix]'); if (mx) return openMix(mx.dataset.mix);
    if (sel.on && view.tab === 'library') { const r = e.target.closest('.row[data-ctx="lib"]'); if (r) return selectToggle(r.dataset.id); }
    const tg = e.target.closest('[data-tog]');
    if (tg) { const k = tg.dataset.tog; S.settings[k] = !(S.settings[k] !== false && S.settings[k]); saveSettings(); if (k === 'loopSounds') P.refreshLoop(); if (k === 'glyphBorder') setGlyphBorder(S.settings.glyphBorder); renderAll(); return; }
    const a = e.target.closest('[data-act]');
    const row = e.target.closest('.row[data-id]');
    if (row) {
      const ctx = row.dataset.ctx;
      const ids = ctx === 'ra' ? recentlyAdded(5).map((t) => t.id) : ctx === 'rp' ? recentlyPlayed(5).map((t) => t.id) : ctx === 'lib' ? libIds() : ctx === 'snd' ? sounds().sort(byTitle).map((t) => t.id) : ctx === 'top' ? music().filter((t) => t.playCount && !t.goal).sort((x, y) => y.playCount - x.playCount).slice(0, 6).map((t) => t.id) : [row.dataset.id];
      if (rowClick(e, () => ids)) return;
    }
    if (!a) return;
    switch (a.dataset.act) {
      case 'receive': return openReceive();
      case 'music-add': return addFromPhone({ asSound: false });
      case 'select': return startSelect();
      case 'stats': return statsPage();
      case 'eq': return eqSheet(() => renderMain());
      case 'glyph': return openGlyphMode();
      case 'storage': return storageSheet();
      case 'q-save': { const ids = S.queue.map((q) => q.id).filter((id) => byId.has(id)); if (!ids.length) return; return addToPlaylistSheet(ids); }
      case 'sound-add-more': return addFromPhone({ asSound: true });
      case 'friends': return openFriends();
      case 'check-update': return checkUpdate();
      case 'sync-now': return syncNow();
      case 'import-file': { const f = await pickFile(NATIVE ? '' : '.m3r4k1,application/octet-stream'); if (!f) return; try { await receiveWith(await fileSource(f), null, null); } catch (err) { toast(rxError(err).replace(/<[^>]+>/g, ''), 5000); } return; }
      case 'play-all': return P.playList(music().sort(byTitle).map((t) => t.id), 0);
      case 'shuffle-all': { const ids = music().map((t) => t.id); return P.playList(ids, Math.floor(Math.random() * ids.length), { shuffle: true }); }
      case 'new-playlist': return newPlaylist();
      case 'new-album': return newAlbum((a) => { renderMain(); openAlbum(a.id); });
      case 'q-clear-up': P.clearUpcoming(); return renderMain();
      case 'protect': { const ok = await protectStorage(); toast(ok ? 'Protected: Chrome won\'t delete your music to free space' : 'Chrome said no. Add M3R4K1 to your home screen first, then tap Protect again', 4500); return fillStorage(); }
      case 'problems': return openLayer(`<h2 class="sheet-title">What went wrong</h2><div class="act-list">${db.log.slice().reverse().map((l) => `<div class="prob"><b>${esc(l.what)}</b><span>${new Date(l.at).toLocaleTimeString()} · ${esc(l.error)}</span></div>`).join('')}</div>`);
      case 'wipe': {
        if (!(await confirmSheet(NATIVE ? 'Delete everything?' : 'Delete everything in this new app?', NATIVE ? 'Every song, playlist and setting in this app is removed. Your computer keeps its copy.' : 'Songs saved in this version, playlists and settings here are removed. The old app and its songs stay untouched.', 'Delete all', true))) return;
        P.stop(); wipeOnPurpose(); db.locked = false; await db.clearAll(); location.reload(); return;
      }
    }
  });
  P.onPlayer((what) => {
    if (what === 'time') { updateTime(); updateChips(); return; }
    if (what === 'state') {
      const mp = $('#mini [data-mini="play"]'); if (mp) mp.innerHTML = P.audio.paused ? ic.play : ic.pause; const np = document.getElementById('np-play'); if (np) np.innerHTML = P.audio.paused ? ic.play : ic.pause;
      if (view.tab === 'sounds') { const card = document.querySelector('#main .scard.playing .s-play'); if (card) { card.innerHTML = P.audio.paused ? ic.play : ic.pause; card.classList.toggle('on', !P.audio.paused); } }
      return;
    }
    if (what === 'track' || what === 'queue') { renderMini(); refreshNP(); if (view.tab === 'queue' || view.tab === 'home' || view.tab === 'library' || view.tab === 'sounds') renderMain(); }
    if (what === 'loop' || what === 'loopdone' || what === 'sleep') { chipT = 0; updateChips(); }
    if ((what === 'amb' || what === 'loopdone') && view.tab === 'sounds') renderMain();
  });
}
const THEME_BG = { dark: '#000', oled: '#000', warm: '#161412', light: '#e9e9e9', cream: '#ece5d8', sakura: '#eeeef0', sakuradusk: '#1d1c20' };
const DOT_STYLES = { light: [500, 100], regular: [700, 100], bold: [900, 100], square: [900, 0] };
export function applyTheme() {
  const s = S.settings, root = document.documentElement;
  const theme = THEMES.some(([k]) => k === s.theme) ? s.theme : 'dark';
  root.dataset.theme = theme;
  const ds = DOT_STYLES[s.dotStyle || 'bold'] || DOT_STYLES.bold;
  root.style.setProperty('--dot-wght', ds[0]); root.style.setProperty('--dot-rond', ds[1]);
  const accent = /^#[0-9a-f]{6}$/i.test(s.accent || '') ? s.accent : '#d71921';
  root.style.setProperty('--accent', accent);
  const h = accent.slice(1), lum = (0.299 * parseInt(h.slice(0, 2), 16) + 0.587 * parseInt(h.slice(2, 4), 16) + 0.114 * parseInt(h.slice(4, 6), 16)) / 255;
  root.style.setProperty('--accent-ink', lum > 0.55 ? '#16110f' : '#ffffff');
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = THEME_BG[theme] || '#000';
}
export function handleHash() {
  const m = location.hash.match(/^#bridge=(.+)$/);
  if (m) {
    const origin = decodeURIComponent(m[1]);
    history.replaceState(null, '', location.pathname + location.search);
    try { receiveWith(bridgeSource(origin), null, null); } catch (e) { const el = openReceive(); el.querySelector('#rx-body').innerHTML = `<p class="sheet-p">${rxError(e)}</p>`; }
  }
}

// ---------------------------------------------------------------- Android app: is there a newer version? (only when asked)
async function checkUpdate() {
  const sub = document.getElementById('upd-sub');
  const say = (t) => { if (sub) sub.innerHTML = t; };
  say('Asking GitHub…');
  try {
    const info = await appInfo();
    const r = await fetch('https://api.github.com/repos/luvremak/M3R4K1/releases/tags/android', { cache: 'no-store' });
    if (!r.ok) throw new Error(r.status === 404 ? 'no Android version published yet' : `GitHub answered ${r.status}`);
    const rel = await r.json();
    const apk = (rel.assets || []).find((a) => /\.apk$/i.test(a.name));
    const latest = String(rel.name || '').match(/(\d+(?:\.\d+)+)/);
    const mine = info && info.version;
    const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
    if (!apk || !latest) return say('No Android version published yet.');
    if (mine && !newer(latest[1], mine)) return say(`You have the newest version (${esc(mine)}).`);
    say(`<b>Version ${esc(latest[1])} is ready.</b> Download it and open the file: it installs over this one and keeps everything.`);
    if (await confirmSheet(`Version ${latest[1]} is ready`, 'It downloads in your browser. Open the file when it finishes: it installs over this one, and your music and playlists stay.', 'Download')) location.href = apk.browser_download_url;
  } catch (e) { say(`Couldn't check: ${esc(String((e && e.message) || e))}`); }
}
