// The everyday extras: picking many songs at once, dragging to reorder, mixes, lyrics, music stats,
// accent colours and covers. Music only: nothing here ever shows sounds or subliminals.
import { S, byId, albumsById, saveTrack, saveAlbum, savePlaylist, putCover, coverBlob, coverKeyOf, deleteTracks } from './store.js';
import { hist, isPrivate, smartMixes, shownTitle, dayHours } from './listen.js';
import * as P from './player.js';
import { esc, ic, plural, fmt, fmtBytes, ymd, uid, isSound } from './util.js';
import { openLayer, closeTop, actionSheet, confirmSheet, promptSheet, toast, renderAll, renderMain, trackCover, coverBox, hydrate } from './ui.js';
import { openFriends } from './friends.js';
import { setKind } from './sounds.js';

const music = () => S.tracks.filter((t) => !isSound(t));
const hrs = (sec) => (sec >= 3600 ? `${(sec / 3600).toFixed(sec >= 36000 ? 0 : 1)} h` : `${Math.round(sec / 60)} min`);

// ---------------------------------------------------------------- accent colours
export const ACCENTS = [['#d71921', 'Nothing red'], ['#d9bbbd', 'Sakura'], ['#9e1b3c', 'Cherry'], ['#c4577d', 'Dusty rose'], ['#ff7a8a', 'Coral pink'], ['#a58cff', 'Lilac'], ['#7fd4ff', 'Ice blue'], ['#4f7dff', 'Cobalt'], ['#6fe0b0', 'Mint'], ['#c6e05a', 'Lime'], ['#f2a93b', 'Amber'], ['#e8e8e8', 'Graphite white']];
export function accentChips() {
  const cur = (S.settings.accent || '#d71921').toLowerCase();
  return `<div class="accent-row">${ACCENTS.map(([c, n]) => `<button class="accent-dot ${cur === c ? 'on' : ''}" data-accent="${c}" style="--c:${c}" aria-label="${esc(n)}" title="${esc(n)}"></button>`).join('')}</div>`;
}

// ---------------------------------------------------------------- drag to reorder (by the handle on the right)
export function makeSortable(list, onMove) {
  if (!list || list.dataset.sortable) return;
  list.dataset.sortable = '1';
  list.addEventListener('pointerdown', (e) => {
    const h = e.target.closest('[data-drag]');
    if (!h) return;
    const row = h.closest('.row');
    if (!row) return;
    e.preventDefault();
    const rows = () => [...list.querySelectorAll(':scope > .row')];
    const from = rows().indexOf(row);
    const scroller = list.closest('.layer-inner') || document.getElementById('main');
    row.classList.add('dragging');
    try { h.setPointerCapture(e.pointerId); } catch { /* the document listeners below still follow the finger */ }
    let last = e.clientY, raf = 0;
    // the row moves to wherever the finger is (no floating copy: simple and steady)
    const place = () => {
      for (const r of rows()) {
        if (r === row) continue;
        const b = r.getBoundingClientRect();
        if (last > b.top && last < b.bottom) {
          const mid = b.top + b.height / 2;
          if (last < mid && r !== row.nextSibling) list.insertBefore(row, r);
          else if (last >= mid && r.nextSibling !== row) list.insertBefore(row, r.nextSibling);
          break;
        }
      }
    };
    const move = (ev) => {
      last = ev.clientY;
      place();
      cancelAnimationFrame(raf);
      const sb = scroller.getBoundingClientRect();
      const edge = last < sb.top + 70 ? -10 : last > sb.bottom - 120 ? 10 : 0;
      if (edge) { const tick = () => { scroller.scrollTop += edge; place(); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }
    };
    const up = () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
      row.classList.remove('dragging');
      const to = rows().indexOf(row);
      if (to !== from && to >= 0) onMove(from, to);
    };
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  });
}
// a playlist's order: only songs on this phone are shown, the others keep their place at the end
export function movePlaylistSong(p, from, to) {
  const shown = p.items.filter((id) => byId.has(id)), hidden = p.items.filter((id) => !byId.has(id));
  const [x] = shown.splice(from, 1); shown.splice(to, 0, x);
  p.items = [...shown, ...hidden];
  return savePlaylist(p).catch(() => {});
}

// ---------------------------------------------------------------- choosing many songs at once (Library → Select)
export const sel = { on: false, ids: new Set() };
export function selectToggle(id) { if (sel.ids.has(id)) sel.ids.delete(id); else sel.ids.add(id); drawSelBar(); }
export function startSelect(firstId) { sel.on = true; sel.ids.clear(); if (firstId) sel.ids.add(firstId); renderMain(); drawSelBar(); }
export function endSelect() { sel.on = false; sel.ids.clear(); const b = document.getElementById('sel-bar'); if (b) b.remove(); renderMain(); }
export function drawSelBar() {
  let bar = document.getElementById('sel-bar');
  if (!sel.on) { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'sel-bar'; document.getElementById('app').appendChild(bar); bar.addEventListener('click', selBarClick); }
  const n = sel.ids.size;
  bar.innerHTML = `<button class="icon-btn" data-sel="close" aria-label="Done">${ic.x}</button><b>${n ? `${n} chosen` : 'Tap songs to choose'}</b>
    <button class="icon-btn" data-sel="all" aria-label="Choose all">${ic.check}</button>
    <button class="icon-btn" data-sel="playlist" aria-label="Add to playlist" ${n ? '' : 'disabled'}>${ic.playlist}</button>
    <button class="icon-btn" data-sel="queue" aria-label="Play next" ${n ? '' : 'disabled'}>${ic.playNext}</button>
    <button class="icon-btn" data-sel="more" aria-label="More" ${n ? '' : 'disabled'}>${ic.more}</button>`;
  document.querySelectorAll('#main .row[data-ctx="lib"]').forEach((r) => { const b = r.querySelector('.pk-box'); if (b) b.classList.toggle('on', sel.ids.has(r.dataset.id)); });
}
let libIdsFn = () => [];
export function setLibIds(fn) { libIdsFn = fn; }
async function selBarClick(e) {
  const b = e.target.closest('[data-sel]'); if (!b || b.disabled) return;
  const ids = libIdsFn().filter((id) => sel.ids.has(id)); // in the order shown
  switch (b.dataset.sel) {
    case 'close': return endSelect();
    case 'all': { const all = libIdsFn(); if (sel.ids.size === all.length) sel.ids.clear(); else all.forEach((id) => sel.ids.add(id)); return drawSelBar(); }
    case 'playlist': return addToPlaylistSheet(ids, endSelect);
    case 'queue': P.addNext(ids); toast(`${plural(ids.length, 'song')} play next`); return endSelect();
    case 'more':
      return actionSheet(`<span class="label">${plural(ids.length, 'song')}</span>`, [
        { label: 'Play these', icon: ic.play, act: () => { P.playList(ids, 0); endSelect(); } },
        { label: 'Add to the end of the queue', icon: ic.queueAdd, act: () => { P.addToQueue(ids); toast('Added to the queue'); endSelect(); } },
        { label: 'Add to an album…', icon: ic.album, act: () => addToAlbumSheet(ids, endSelect) },
        { label: 'Add to favorites', icon: ic.heart, act: async () => { for (const id of ids) { const t = byId.get(id); if (t && !t.favorite) { t.favorite = true; t.syncAt = Date.now(); await saveTrack(t).catch(() => {}); } } toast('Added to favorites'); endSelect(); } },
        { label: 'Send to…', icon: ic.send, act: () => { openFriends({ trackIds: ids }); endSelect(); } },
        { label: 'Move to Sounds', icon: ic.rain || ic.library, act: () => { setKind(ids, 'sound'); endSelect(); } },
        '-',
        { label: 'Remove from this phone', icon: ic.trash, danger: true, act: async () => {
          if (!(await confirmSheet(`Remove ${plural(ids.length, 'song')} from this phone?`, 'Songs from your computer come back if you get them again. Songs only on this phone are gone.', 'Remove', true))) return;
          await deleteTracks(ids); toast(`Removed ${plural(ids.length, 'song')}`); endSelect(); renderAll();
        } },
      ]);
  }
}
export function addToPlaylistSheet(ids, after) {
  const el = openLayer(`<h2 class="sheet-title">Add ${plural(ids.length, 'song')} to</h2><div class="act-list"><button class="act" data-new="1">${ic.plus}<span>New playlist…</span></button>${S.playlists.map((p) => `<button class="act" data-pl="${p.id}">${ic.playlist}<span>${esc(p.name)}</span></button>`).join('')}</div>`);
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-pl],[data-new]'); if (!b) return;
    let p;
    closeTop();
    if (b.dataset.new) {
      const name = await promptSheet('New playlist', '', 'Name', 'Create');
      if (!name) return;
      p = { id: uid(), name, description: '', items: [], secs: {}, createdAt: Date.now() };
      S.playlists.push(p);
    } else p = S.playlists.find((x) => x.id === b.dataset.pl);
    if (!p) return;
    const add = ids.filter((id) => !p.items.includes(id));
    p.items.push(...add);
    await savePlaylist(p).catch(() => {});
    toast(add.length ? `${plural(add.length, 'song')} added to “${p.name}”` : 'Already in that playlist');
    if (after) after();
    renderMain();
  });
}
// a list of songs to tick, for "Add songs" inside a playlist
export function songChooser(title, exclude, onDone) {
  const chosen = new Set();
  let q = '';
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-c="close" aria-label="Close">${ic.down}</button><span class="label">${esc(title)}</span><span style="width:40px"></span></div>
    <div class="pk-body"><input class="pk-search" id="ch-q" placeholder="Search" autocomplete="off" /><div id="ch-list"></div></div>
    <div class="pk-foot"><span class="hint" id="ch-sum">Tick songs to add</span><button class="btn primary" data-c="go" disabled>${ic.plus} Add</button></div>`, { type: 'full' });
  const draw = () => {
    const list = music().filter((t) => !exclude.has(t.id) && (!q || [t.title, t.artist, t.album, t.alias].some((v) => String(v || '').toLowerCase().includes(q))))
      .sort((a, b) => (a.title || '').localeCompare(b.title || '', undefined, { numeric: true, sensitivity: 'base' })).slice(0, 400);
    el.querySelector('#ch-list').innerHTML = list.map((t) => `<div class="pk-row" data-id="${t.id}"><span class="pk-box ${chosen.has(t.id) ? 'on' : ''}"></span><span class="pk-name">${esc(shownTitle(t))}<i>${esc(t.artist || '')}</i></span></div>`).join('') || '<p class="hint pad">Nothing to add.</p>';
    el.querySelector('#ch-sum').textContent = chosen.size ? plural(chosen.size, 'song') : 'Tick songs to add';
    el.querySelector('[data-c="go"]').disabled = !chosen.size;
  };
  el.querySelector('#ch-q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-c="close"]')) return closeTop();
    if (e.target.closest('[data-c="go"]')) { const ids = [...chosen]; closeTop(); return setTimeout(() => onDone(ids), 60); }
    const r = e.target.closest('.pk-row[data-id]');
    if (r) { if (chosen.has(r.dataset.id)) chosen.delete(r.dataset.id); else chosen.add(r.dataset.id); draw(); }
  });
  draw();
}

// ---------------------------------------------------------------- Home: mixes, recently added, recently played
const homeSafe = (id) => { const t = byId.get(id); return t && !isSound(t) && !t.goal && !isPrivate(t); };
export function homeMixes() {
  return smartMixes().filter((m) => m.id !== 'mix-night').map((m) => ({ ...m, ids: m.ids.filter(homeSafe) })).filter((m) => m.ids.length >= 3);
}
export function mixesHTML() {
  const mixes = homeMixes();
  if (!mixes.length) return '';
  return `<div class="section-label"><span class="label">Made for you</span></div><div class="mix-row">${mixes.map((m) => `<button class="mix-card" data-mix="${m.id}">${coverBox(coverKeyOf(byId.get(m.ids[0])), 'card')}<div class="p-name">${esc(m.name)}</div><div class="p-sub">${esc(m.sub)}</div></button>`).join('')}</div>`;
}
export const recentlyAdded = (n = 6) => music().filter((t) => !t.goal).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)).slice(0, n);
export const recentlyPlayed = (n = 6) => music().filter((t) => t.lastPlayed && !t.goal).sort((a, b) => b.lastPlayed - a.lastPlayed).slice(0, n);
export function mixIds(id) { const m = homeMixes().find((x) => x.id === id); return m ? m : null; }

// ---------------------------------------------------------------- lyrics (synced ones follow the song)
function parseLyrics(text) {
  const lines = [];
  let synced = false;
  for (const raw of String(text || '').split(/\r?\n/)) {
    const tags = [...raw.matchAll(/\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g)];
    const words = raw.replace(/\[[^\]]*\]/g, '').trim();
    if (tags.length) { synced = true; for (const m of tags) lines.push({ t: +m[1] * 60 + +m[2] + (m[3] ? +('0.' + m[3]) : 0), words }); }
    else if (!/^\[[a-z]+:/i.test(raw)) lines.push({ t: null, words });
  }
  if (synced) lines.sort((a, b) => (a.t ?? 0) - (b.t ?? 0));
  return { lines, synced };
}
export function lyricsSheet() {
  const t = P.currentTrack();
  if (!t || !(t.lyrics || '').trim()) return toast('No lyrics for this song. Add them on the computer (Edit details) and get the song again.', 4000);
  const { lines, synced } = parseLyrics(t.lyrics);
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-ly="close" aria-label="Close">${ic.down}</button><span class="label">${esc(shownTitle(t))}</span><span style="width:40px"></span></div>
    <div class="lyrics ${synced ? 'synced' : ''}">${lines.map((l, i) => `<p data-li="${i}" ${l.t != null ? `data-t="${l.t}"` : ''}>${esc(l.words) || '&nbsp;'}</p>`).join('')}</div>`, { type: 'full', onClose: () => { off = true; } });
  let off = false, cur = -1;
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-ly="close"]')) return closeTop();
    const p = e.target.closest('[data-t]'); if (p && synced) P.seek(+p.dataset.t);
  });
  if (!synced) return;
  const follow = () => {
    if (off || !el.isConnected) return;
    const now = P.audio.currentTime + 0.25;
    let k = -1;
    for (let i = 0; i < lines.length; i++) if (lines[i].t != null && lines[i].t <= now) k = i;
    if (k !== cur) {
      cur = k;
      el.querySelectorAll('.lyrics p.on').forEach((x) => x.classList.remove('on'));
      const p = el.querySelector(`[data-li="${k}"]`);
      if (p) { p.classList.add('on'); p.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    }
    setTimeout(follow, 300);
  };
  follow();
}

// ---------------------------------------------------------------- Stats (your music only; sounds have their own)
function dotBars(vals, labels, rows = 7) {
  const mx = Math.max(1, ...vals);
  return `<div class="dot-chart" style="grid-template-columns:repeat(${vals.length},1fr)">${vals.map((v, i) => {
    const lit = v > 0 ? Math.max(1, Math.round((v / mx) * rows)) : 0;
    return `<div class="dc-col">${Array.from({ length: rows }, (_, k) => `<i class="${rows - k <= lit ? (rows - k === lit ? 'top' : 'on') : ''}"></i>`).join('')}<span>${esc(labels[i])}</span></div>`;
  }).join('')}</div>`;
}
function range(period) {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth();
  if (period === 'week') { const s = new Date(d); s.setDate(d.getDate() - 6); return [ymd(s), ymd(d), 'Last 7 days']; }
  if (period === 'month') return [ymd(new Date(y, m, 1)), ymd(d), d.toLocaleString('en', { month: 'long' })];
  if (period === 'year') return [`${y}-01-01`, ymd(d), String(y)];
  return [null, null, 'All time'];
}
function musicStats(from, to) {
  const r = { sec: 0, plays: 0, tracks: new Map(), artists: new Map(), hours: new Array(24).fill(0), dow: new Array(7).fill(0), days: 0 };
  for (const [key, day] of Object.entries(hist().days)) {
    if ((from && key < from) || (to && key > to)) continue;
    let ds = 0;
    for (const [id, sec] of Object.entries(day.s || {})) {
      const t = byId.get(id);
      if (!t || isPrivate(t) || isSound(t)) continue;
      r.sec += sec; ds += sec;
      r.tracks.set(id, (r.tracks.get(id) || 0) + sec);
      const a = t.artist || 'Unknown artist'; r.artists.set(a, (r.artists.get(a) || 0) + sec);
    }
    for (const [id, n] of Object.entries(day.p || {})) { const t = byId.get(id); if (t && !isPrivate(t) && !isSound(t)) r.plays += n; }
    dayHours(day, 'music').forEach((v, i) => { r.hours[i] += v || 0; });
    if (ds > 30) { r.days++; const [yy, mm, dd] = key.split('-').map(Number); r.dow[(new Date(yy, mm - 1, dd).getDay() + 6) % 7] += ds; }
  }
  r.top = [...r.tracks.entries()].filter(([, sec]) => sec >= 30).sort((a, b) => b[1] - a[1]).slice(0, 10);
  r.topArtists = [...r.artists.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  return r;
}
let period = 'month';
export function statsPage() {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-st="close" aria-label="Close">${ic.down}</button><span class="label">Stats · your music</span><span style="width:40px"></span></div><div id="st-body"></div>`, { type: 'full' });
  const draw = () => {
    const [from, to, label] = range(period);
    const r = musicStats(from, to);
    const chips = [['week', '7 days'], ['month', 'This month'], ['year', 'This year'], ['all', 'All time']].map(([k, l]) => `<button class="chip ${period === k ? 'on' : ''}" data-per="${k}">${l}</button>`).join('');
    const fav = music().filter((t) => t.favorite).length;
    el.querySelector('#st-body').innerHTML = `<div class="chips st-chips">${chips}</div>` + (r.sec < 60 ? `<p class="hint pad">Nothing played ${label === 'All time' ? 'yet' : 'in ' + esc(label.toLowerCase())}. Stats fill up as you listen.</p>` : `
      <div class="wr-hero"><span class="label">${esc(label)}</span><div class="wr-big">${hrs(r.sec)}</div><span class="wr-sub">${plural(r.plays, 'play')} · ${plural(r.tracks.size, 'song')} · ${plural(r.days, 'day')} with music</span></div>
      <div class="section-label"><span class="label">Top songs</span></div><div class="list">${r.top.map(([id, sec], i) => { const t = byId.get(id); return `<div class="row" data-stplay="${id}"><span class="wr-n">${i + 1}</span>${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc(t.artist || '')}</div></div><span class="wr-t">${hrs(sec)}</span></div>`; }).join('')}</div>
      <div class="section-label"><span class="label">Top artists</span></div><div class="list">${r.topArtists.map(([a, sec], i) => `<div class="row"><span class="wr-n">${i + 1}</span><div class="t-text"><div class="t-title">${esc(a)}</div></div><span class="wr-t">${hrs(sec)}</span></div>`).join('')}</div>
      <div class="section-label"><span class="label">When you listen</span></div><div class="wr-panel">${dotBars(r.hours, r.hours.map((_, h) => (h % 6 === 0 ? String(h) : '')))}</div>
      <div class="wr-panel" style="margin-top:10px">${dotBars(r.dow, ['M', 'T', 'W', 'T', 'F', 'S', 'S'])}</div>`) +
      `<div class="section-label"><span class="label">Your library</span></div><div class="wr-panel lib-facts"><div><b class="dot">${music().length}</b><span>songs</span></div><div><b class="dot">${S.albums.length}</b><span>albums</span></div><div><b class="dot">${S.playlists.length}</b><span>playlists</span></div><div><b class="dot">${fav}</b><span>favorites</span></div></div><div style="height:40px"></div>`;
    hydrate(el);
  };
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-st="close"]')) return closeTop();
    const c = e.target.closest('[data-per]'); if (c) { period = c.dataset.per; return draw(); }
    const p = e.target.closest('[data-stplay]'); if (p) P.playNow(p.dataset.stplay);
  });
  draw();
}

// ---------------------------------------------------------------- covers from your photos
export function pickImage() {
  return new Promise((resolve) => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
    i.onchange = async () => {
      const f = i.files && i.files[0];
      if (!f) return resolve(null);
      try {
        const bmp = await createImageBitmap(f);
        const s = Math.min(1, 800 / Math.max(bmp.width, bmp.height));
        const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
        c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
        c.toBlob((b) => resolve(b), 'image/jpeg', 0.88);
      } catch { toast("That picture couldn't be read", 3000); resolve(null); }
    };
    i.click();
  });
}
export async function changeTrackCover(t) {
  const b = await pickImage(); if (!b) return;
  await putCover(t.id, b); t.coverKey = `phone-${b.size}`; t.syncAt = Date.now(); await saveTrack(t).catch(() => {});
  renderAll(); toast('Cover changed');
}
export async function removeTrackCover(t) { await putCover(t.id, null); delete t.coverKey; await saveTrack(t).catch(() => {}); renderAll(); toast('Cover removed'); }
export async function changeAlbumCover(a, { unifyAfter = true } = {}) {
  const b = await pickImage(); if (!b) return false;
  await putCover('al:' + a.id, b); a.coverKey = `phone-${b.size}`; await saveAlbum(a).catch(() => {});
  renderAll(); toast('Album cover changed');
  if (unifyAfter && a.items.length && (await confirmSheet('Use it for every song too?', `The ${plural(a.items.filter((id) => byId.has(id)).length, 'song')} in this album get this cover as well. Their own covers are replaced.`, 'Use for all'))) await unifyAlbumCovers(a);
  return true;
}
export async function unifyAlbumCovers(a) {
  const b = await coverBlob('al:' + a.id);
  if (!b) return toast('Give the album a cover first', 2500);
  let n = 0;
  for (const id of a.items) { const t = byId.get(id); if (!t) continue; await putCover(id, b); t.coverKey = `phone-${b.size}`; await saveTrack(t).catch(() => {}); n++; }
  renderAll(); toast(`Cover used for ${plural(n, 'song')}`);
}
export async function changePlaylistCover(p) {
  const b = await pickImage(); if (!b) return;
  await putCover('pl:' + p.id, b); p.coverKey = `phone-${b.size}`; await savePlaylist(p).catch(() => {});
  renderAll(); toast('Playlist cover changed');
}
export { albumsById, fmtBytes, fmt };

// ---------------------------------------------------------------- albums made and changed on the phone
const markAlbum = (a) => { a.editedAt = Date.now(); return saveAlbum(a).catch(() => {}); };
const renumber = async (a) => {
  // the album's order is the track order
  let n = 0;
  for (const id of a.items) {
    const t = byId.get(id); if (!t) continue;
    n++;
    if (t.trackNo !== n || t.albumId !== a.id || t.album !== a.title) {
      t.trackNo = n; t.albumId = a.id; t.album = a.title;
      if (a.artist) t.albumArtist = a.artist;
      t.localEdits = { ...(t.localEdits || {}), trackNo: Date.now(), albumId: Date.now(), album: Date.now(), ...(a.artist ? { albumArtist: Date.now() } : {}) };
      await saveTrack(t).catch(() => {});
    }
  }
};
export async function putSongsInAlbum(a, ids) {
  for (const id of ids) {
    const t = byId.get(id); if (!t) continue;
    // out of the album it was in before
    const old = t.albumId && t.albumId !== a.id ? albumsById.get(t.albumId) : null;
    if (old) { old.items = old.items.filter((x) => x !== id); await markAlbum(old); await renumber(old); }
    if (!a.items.includes(id)) a.items.push(id);
  }
  await markAlbum(a);
  await renumber(a);
}
export async function removeFromAlbum(a, id) {
  a.items = a.items.filter((x) => x !== id);
  await markAlbum(a);
  const t = byId.get(id);
  if (t && t.albumId === a.id) { delete t.albumId; delete t.trackNo; t.localEdits = { ...(t.localEdits || {}), albumId: Date.now(), trackNo: Date.now() }; await saveTrack(t).catch(() => {}); }
  await renumber(a);
}
export async function moveAlbumSong(a, from, to) {
  const shown = a.items.filter((id) => byId.has(id)), hidden = a.items.filter((id) => !byId.has(id));
  const [x] = shown.splice(from, 1); shown.splice(to, 0, x);
  a.items = [...shown, ...hidden];
  await markAlbum(a);
  await renumber(a);
}
function albumForm(title, a, onSave) {
  const el = openLayer(`<h2 class="sheet-title">${esc(title)}</h2>
    <label class="f-lab">Album name<input class="field-in" data-a="title" value="${esc(a.title || '')}" /></label>
    <label class="f-lab">Artist<input class="field-in" data-a="artist" value="${esc(a.artist || '')}" /></label>
    <div class="f-pair"><label class="f-lab">Year<input class="field-in" data-a="year" inputmode="numeric" value="${esc(a.year || '')}" /></label><label class="f-lab">Genre<input class="field-in" data-a="genre" value="${esc(a.genre || '')}" /></label></div>
    <div class="sheet-btns"><button class="btn" data-x="no">Cancel</button><button class="btn primary" data-x="yes">Save</button></div>`);
  setTimeout(() => { const i = el.querySelector('[data-a="title"]'); if (i && !a.title) i.focus(); }, 150);
  el.querySelector('[data-x="no"]').onclick = () => closeTop();
  el.querySelector('[data-x="yes"]').onclick = async () => {
    const v = (k) => el.querySelector(`[data-a="${k}"]`).value.trim();
    if (!v('title')) return toast('Give the album a name');
    closeTop();
    await onSave({ title: v('title'), artist: v('artist'), year: v('year'), genre: v('genre') });
  };
}
export function newAlbum(after) {
  albumForm('New album', {}, async (f) => {
    const a = { id: uid(), ...f, description: '', items: [], createdAt: Date.now(), source: 'phone' };
    S.albums.push(a); albumsById.set(a.id, a);
    await markAlbum(a);
    toast('Album made: add songs to it');
    if (after) after(a);
  });
}
export function editAlbumSheet(a, after) {
  albumForm('Edit album', a, async (f) => {
    Object.assign(a, f);
    await markAlbum(a);
    // the songs follow the album's name and artist
    for (const id of a.items) { const t = byId.get(id); if (t) { t.album = a.title; if (a.artist) t.albumArtist = a.artist; if (a.year && !t.year) t.year = a.year; t.localEdits = { ...(t.localEdits || {}), album: Date.now(), albumArtist: Date.now() }; await saveTrack(t).catch(() => {}); } }
    toast('Saved');
    if (after) after();
  });
}
export function addToAlbumSheet(ids, after) {
  const el = openLayer(`<h2 class="sheet-title">${ids.length === 1 ? 'Put it in an album' : `Put ${plural(ids.length, 'song')} in an album`}</h2><div class="act-list"><button class="act" data-new="1">${ic.plus}<span>New album…</span></button>${S.albums.slice().sort((x, y) => (x.title || '').localeCompare(y.title || '')).map((a) => `<button class="act" data-al="${a.id}">${ic.album}<span>${esc(a.title || 'Album')}${a.artist ? ` · ${esc(a.artist)}` : ''}</span></button>`).join('')}</div>`);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-al],[data-new]'); if (!b) return;
    closeTop();
    const go = async (a) => { await putSongsInAlbum(a, ids); toast(`${ids.length === 1 ? 'Added' : plural(ids.length, 'song') + ' added'} to “${a.title}”`); if (after) after(); renderAll(); };
    if (b.dataset.new) return setTimeout(() => newAlbum(go), 80);
    const a = albumsById.get(b.dataset.al); if (a) go(a);
  });
}
