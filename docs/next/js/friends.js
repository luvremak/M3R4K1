// Friends & devices: send music straight to someone's M3R4K1, get music from your own devices, sync with them.
// Off until the person turns it on (while off, nothing connects anywhere). Every tap answers: there's always
// a message saying what's happening, a transfer that drops pauses and continues, and nothing can hang forever.
import { S, byId, audioBlob, coverBlob, saveKVNow } from './store.js';
import { syncPacket } from './listen.js';
import { runImport, applyAndSave, rxHooks } from './receive.js';
import { esc, ic, plural, fmtBytes } from './util.js';
import { NATIVE, shareBlob } from './native.js';
import { openLayer, closeTop, actionSheet, confirmSheet, promptSheet, toast, renderAll, renderMain, view } from './ui.js';

const P2P = () => window.P2P;
let ready = false, fail = '', starting = null;
let fr = null; // the open Friends screen
const sending = new Map(); // contact code → { text, abort }
const panels = new Map(); // transfer id → its progress screen

export const enabled = () => !!S.settings.p2pOn;
export const isReady = () => ready;
export const myName = () => (S.settings.deviceName || '').trim() || 'Phone (new app)';
const first = (n) => String(n || '').split(/[\s·(]/)[0] || n;
const contacts = () => (ready ? P2P().contacts() : []);
export const hasOwnDevices = () => contacts().some((c) => c.mine);
export function friendsStatus() {
  if (!enabled()) return 'Off';
  if (!ready) return fail ? 'Not working' : 'Starting…';
  const list = contacts(), on = list.filter((c) => c.online).length;
  return list.length ? `${plural(list.length, 'contact')}${on ? ` · ${on} online` : ''}` : 'On · nobody added yet';
}

// ---------------------------------------------------------------- what this phone sends
const FIELDS = ['id', 'title', 'artist', 'album', 'year', 'genre', 'description', 'format', 'duration', 'favorite', 'playCount', 'addedAt', 'albumId', 'albumArtist', 'trackNo', 'discNo', 'fp', 'kind', 'tags', 'lyrics'];
function selection(sel) {
  if (!sel || sel.all) return { tracks: S.tracks.slice(), playlists: S.playlists, albums: S.albums, tags: S.tags || [], title: 'Your whole library', all: true };
  const ids = new Set(sel.trackIds || []);
  const pls = S.playlists.filter((p) => (sel.playlistIds || []).includes(p.id));
  pls.forEach((p) => p.items.forEach((id) => byId.has(id) && ids.add(id)));
  const als = S.albums.filter((a) => (sel.albumIds || []).includes(a.id));
  als.forEach((a) => a.items.forEach((id) => byId.has(id) && ids.add(id)));
  const tracks = [...ids].map((id) => byId.get(id)).filter(Boolean);
  const have = new Set(tracks.map((t) => t.id));
  const albums = S.albums.filter((a) => als.includes(a) || (a.items.length && a.items.every((id) => have.has(id))));
  const used = new Set(tracks.flatMap((t) => t.tags || []));
  const title = pls.length === 1 && !als.length && !(sel.trackIds || []).length ? `Playlist “${pls[0].name}”`
    : als.length === 1 && !pls.length && !(sel.trackIds || []).length ? `Album “${als[0].title}”`
    : tracks.length === 1 ? `“${tracks[0].title}”` : plural(tracks.length, 'song');
  return { tracks, playlists: pls, albums, tags: (S.tags || []).filter((g) => used.has(g.id)), title };
}
export const selectionTitle = (sel) => selection(sel).title;
async function makeIndex(sel) {
  const pick = selection(sel);
  const files = [], keys = new Map();
  const add = (name, b) => { files.push({ name, size: b.size, type: b.type || 'application/octet-stream' }); keys.set(name, b.size); };
  const tracks = [];
  for (const t of pick.tracks) {
    const a = await audioBlob(t.id);
    if (!a) continue; // its file isn't on this phone
    const o = {};
    for (const k of FIELDS) if (t[k] !== undefined) o[k] = t[k];
    o.audioSize = a.size;
    add(`audio/${t.id}`, a);
    const c = await coverBlob(t.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`cover/${t.id}`, c); }
    tracks.push(o);
  }
  const ids = new Set(tracks.map((t) => t.id));
  const playlists = [];
  for (const p of pick.playlists) {
    const o = { id: p.id, name: p.name, description: p.description || '', createdAt: p.createdAt, updatedAt: p.updatedAt, items: (p.items || []).filter((x) => ids.has(x)), secs: p.secs || {} };
    const c = await coverBlob('pl:' + p.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`plcover/${p.id}`, c); }
    playlists.push(o);
  }
  const albums = [];
  for (const a of pick.albums) {
    const o = { id: a.id, title: a.title, artist: a.artist || '', year: a.year || '', genre: a.genre || '', description: a.description || '', createdAt: a.createdAt, items: (a.items || []).filter((x) => ids.has(x)) };
    const c = await coverBlob('al:' + a.id);
    if (c) { o.coverKey = `phone-${c.size}`; add(`alcover/${a.id}`, c); }
    albums.push(o);
  }
  const bytes = files.reduce((s, f) => s + f.size, 0);
  const index = { tracks, playlists, albums, tags: pick.tags, computer: myName(), files };
  return { index, keys, summary: { title: pick.title, songs: tracks.length, playlists: playlists.length, albums: albums.length, bytes } };
}
const blobCache = new Map();
async function blobFor(key) {
  if (blobCache.has(key)) return blobCache.get(key);
  const [kind, id] = key.split('/');
  const b = kind === 'audio' ? await audioBlob(id) : kind === 'cover' ? await coverBlob(id) : kind === 'plcover' ? await coverBlob('pl:' + id) : kind === 'alcover' ? await coverBlob('al:' + id) : null;
  if (!b) throw new Error('missing');
  blobCache.set(key, b);
  if (blobCache.size > 6) blobCache.delete(blobCache.keys().next().value);
  return b;
}

// ---------------------------------------------------------------- receiving (from a friend, or from my own device)
function transferPanel(contact, oid) {
  if (panels.has(oid)) return panels.get(oid);
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-t="hide" aria-label="Hide">${ic.down}</button><span class="label">From ${esc(contact.name)}</span><span style="width:40px"></span></div>
    <div id="tp-body"><div class="rx-live"><div class="label" id="tp-state">Starting…</div><div class="rx-count dot" id="tp-count"></div>
    <div class="dotbar accent storage-bar" id="tp-bar"><div class="db-base"></div><div class="db-fill"></div></div><div class="hint" id="tp-title"></div>
    <p class="hint" id="tp-note">Keep M3R4K1 open on both until it says done.</p>
    <button class="btn block" data-t="stop" style="margin-top:14px">${ic.x} Stop</button></div></div>`, { type: 'full', onClose: () => { p.hidden = true; } });
  const $ = (s) => el.querySelector(s);
  let wake = null;
  try { navigator.wakeLock.request('screen').then((w) => { wake = w; }).catch(() => {}); } catch { /* fine */ }
  const p = {
    el, hidden: false, signal: { cancel: false }, cancel: null,
    onState: (s) => {
      if (s.state === 'paused') { const st = $('#tp-state'); if (st) st.textContent = `Connection to ${contact.name} dropped`; const n = $('#tp-note'); if (n) n.innerHTML = `<b>Waiting for it to come back…</b> Nothing is lost: it carries on from here. Keep M3R4K1 open on both.`; }
      if (s.state === 'resumed') { const st = $('#tp-state'); if (st) st.textContent = 'Receiving…'; const n = $('#tp-note'); if (n) n.textContent = 'Back again. Keep M3R4K1 open on both until it says done.'; }
    },
    progress: ({ done, total, title }) => {
      const c = $('#tp-count'); if (c) c.textContent = total ? `${done}/${total}` : '';
      const b = $('#tp-bar'); if (b) b.style.setProperty('--fill', `${total ? (done / total) * 100 : 100}%`);
      const t = $('#tp-title'); if (t) t.textContent = title || '';
      const st = $('#tp-state'); if (st && st.textContent === 'Starting…') st.textContent = 'Receiving…';
    },
    finish: (html) => {
      if (wake) wake.release().catch(() => {});
      panels.delete(oid);
      if (p.hidden || !el.isConnected) { const tmp = document.createElement('div'); tmp.innerHTML = html; toast(tmp.querySelector('p') ? tmp.querySelector('p').textContent : 'Done', 4500); return; }
      $('#tp-body').innerHTML = `<div class="rx-done">${html}<button class="btn primary block" data-t="ok">OK</button></div>`;
    },
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    if (b.dataset.t === 'hide' || b.dataset.t === 'ok') return closeTop();
    if (b.dataset.t === 'stop') { p.signal.cancel = true; if (p.cancel) p.cancel(); b.disabled = true; b.textContent = 'Stopping…'; }
  });
  panels.set(oid, p);
  return p;
}
function rxErrorText(e, contact) {
  const k = e && e.kind;
  if (k === 'cancel') return 'Stopped. The songs that already arrived are kept.';
  if (k === 'senderclosed') return `${esc(contact.name)} closed M3R4K1 or stopped sending. The songs that already arrived are kept: send again and only the rest comes.`;
  if (k === 'gone') return `Lost ${esc(contact.name)} and they didn't come back. The songs that already arrived are kept: send again and only the rest comes.`;
  if (k === 'full' || k === 'locked') return esc(e.message);
  return `Something went wrong: ${esc(String((e && e.message) || e))}. The songs that already arrived are kept.`;
}
async function hostReceive({ contact, index, pull, report, oid, cancel }) {
  const panel = transferPanel(contact, oid);
  panel.cancel = cancel;
  const files = new Map((index.files || []).map((f) => [f.name, f]));
  const friend = !contact.mine;
  let bytes = 0;
  // from a friend: only songs I don't have yet (my own favourites, plays and details are never touched)
  const incoming = friend ? index.tracks.filter((t) => !byId.has(t.id)).map((t) => ({ ...t, favorite: false, playCount: 0, tags: [] })) : index.tracks;
  const totalBytes = incoming.filter((t) => !byId.has(t.id)).reduce((s, t) => s + ((files.get(`audio/${t.id}`) || {}).size || 0), 0);
  const get = async (key) => {
    const f = files.get(key);
    if (!f) throw new Error('missing ' + key);
    const parts = [];
    await pull(key, f.size, async (b) => { parts.push(b); bytes += b.length; });
    return new Blob(parts, { type: f.type || '' });
  };
  const src = {
    label: contact.name,
    library: { tracks: incoming, playlists: index.playlists || [], albums: index.albums || [], tags: friend ? [] : index.tags || [], computer: contact.name },
    async init() {},
    audio: (id) => get(`audio/${id}`), cover: (id) => get(`cover/${id}`), plcover: (id) => get(`plcover/${id}`), alcover: (id) => get(`alcover/${id}`),
    report: (o) => { if (o.state === 'syncing') report({ state: 'sending', done: o.done, total: o.total, title: o.title, bytes, totalBytes }); },
  };
  // tell the sender how far it got, every second (also while one big song is coming)
  let pos = { done: 0, total: 0, title: '' };
  const tick = setInterval(() => {
    report({ state: 'sending', ...pos, bytes, totalBytes });
    const bar = panel.el.querySelector('#tp-bar'); if (bar && totalBytes) bar.style.setProperty('--fill', `${Math.min(100, (bytes / totalBytes) * 100)}%`);
  }, 1000);
  const onProgress = (p) => { pos = { done: p.done, total: p.total, title: p.title || '' }; panel.progress(p); const st = panel.el.querySelector('#tp-title'); if (st && totalBytes) st.textContent = `${p.title || ''} · ${Math.round((bytes / totalBytes) * 100)}%`; };
  try {
    const sum = await runImport(src, { onProgress, signal: panel.signal, source: friend ? 'friend' : 'device', partial: true });
    clearInterval(tick);
    renderAll();
    if (sum.added) import('./storage.js').then((m) => m.autoShrink()).catch(() => {});
    if (sum.cancelled) { panel.finish(`<h2 class="sheet-title">Stopped</h2><p class="sheet-p">${rxErrorText({ kind: 'cancel' }, contact)}</p>`); const e = new Error('cancel'); e.kind = 'cancel'; throw e; }
    const parts = [];
    if (sum.added) parts.push(`${plural(sum.added, 'new song')}`);
    if (sum.updated) parts.push(`${sum.updated} updated`);
    panel.finish(`<h2 class="sheet-title">Done</h2><p class="sheet-p">${esc(parts.join(' · ') || 'You already had all of it')} from ${esc(contact.name)}</p>
      ${sum.failed.length ? `<div class="rx-failed"><b>${plural(sum.failed.length, 'song')} didn't arrive</b><ul>${sum.failed.slice(0, 20).map((f) => `<li>${esc(f.title)} <span class="hint">${esc(f.why)}</span></li>`).join('')}</ul><p class="hint">Ask them to send again: only these come.</p></div>` : ''}`);
    return { added: sum.added, failed: sum.failed };
  } catch (e) {
    clearInterval(tick);
    if (!(e && e.kind === 'cancel' && !panels.has(oid))) panel.finish(`<h2 class="sheet-title">${e && e.kind === 'cancel' ? 'Stopped' : "That didn't finish"}</h2><p class="sheet-p">${rxErrorText(e, contact)}</p>`);
    renderAll();
    throw e;
  }
}
function incomingSheet(offer) {
  const go = () => { const panel = transferPanel(offer.contact, offer.oid); offer.accept({ onState: panel.onState }).catch(() => {}); };
  if (offer.auto) return go(); // my own device: no questions
  let done = false;
  const s = offer.summary || {};
  const what = [s.title && !/song/.test(s.title) ? s.title : '', plural(s.songs || 0, 'song'), s.bytes ? fmtBytes(s.bytes) : ''].filter(Boolean).join(' · ');
  const el = openLayer(`<h2 class="sheet-title">${esc(offer.contact.name)} wants to send you music</h2><p class="sheet-p">${esc(what)}</p>
    <div class="foot-btns"><button class="btn" data-x="no">Decline</button><button class="btn primary" data-x="yes">${ic.check} Accept</button></div>`, { onClose: () => { if (!done) offer.decline(); } });
  el.querySelector('[data-x="no"]').onclick = () => closeTop();
  el.querySelector('[data-x="yes"]').onclick = () => { done = true; closeTop(); setTimeout(go, 80); };
}
function pairRequestSheet(req) {
  let done = false;
  const el = openLayer(`<h2 class="sheet-title">${esc(req.name)} wants to connect</h2>
    <p class="sheet-p">Code <b class="mono">${esc(req.codeText)}</b>. Only accept if you know who this is.</p>
    <div class="set-row" style="border:none;padding:6px 4px 14px"><div class="sl"><b>This is my own device</b><span>It can see and copy my music, and they sync</span></div><button class="toggle ${req.mine ? 'on' : ''}" data-x="mine" aria-label="My own device"></button></div>
    <div class="foot-btns"><button class="btn" data-x="no">Decline</button><button class="btn primary" data-x="yes">${ic.check} Accept</button></div>`, { onClose: () => { if (!done) req.decline(); } });
  el.querySelector('[data-x="mine"]').onclick = (e) => e.currentTarget.classList.toggle('on');
  el.querySelector('[data-x="no"]').onclick = () => closeTop();
  el.querySelector('[data-x="yes"]').onclick = () => { done = true; const mine = el.querySelector('[data-x="mine"]').classList.contains('on'); closeTop(); req.accept(mine); };
}

// ---------------------------------------------------------------- starting and stopping
const host = {
  load: () => S.p2p || {},
  save: (d) => { S.p2p = d; return saveKVNow('p2p').catch(() => {}); },
  deviceName: myName,
  syncPacket: () => (S.settings.syncOn === false ? null : syncPacket()),
  applySync: async (m) => { if (S.settings.syncOn === false) return null; const r = await applyAndSave(m); renderAll(); return r; },
  relayUrls: () => (Array.isArray(S.settings.p2pRelays) && S.settings.p2pRelays.length ? S.settings.p2pRelays : null),
  turn: () => (Array.isArray(S.settings.turn) && S.settings.turn.length ? S.settings.turn : null),
  setTurn: (t) => { S.settings.turn = t; saveKVNow('settings').catch(() => {}); },
  emit: (type, d) => {
    if (type === 'contacts' || type === 'paired') { renderFriends(); if (view.tab === 'more') renderMain(); }
    if (type === 'paired') toast(`${d.contact.name} added`, 2500);
    if (type === 'pair-waiting' && fr && fr.adding === d.code) setAddStatus('Found · waiting for them to tap Accept…', true);
    if (type === 'pair-request') pairRequestSheet(d);
    if (type === 'incoming') incomingSheet(d);
    if (type === 'removed-by') toast(`${d.contact.name} removed you`, 3000);
  },
  makeIndex,
  async readChunk(key, off, len) { const b = await blobFor(key); return b.slice(off, off + len).arrayBuffer(); },
  receive: (o) => hostReceive(o),
};
export function startFriends() {
  if (!enabled()) { ready = false; return Promise.resolve(false); }
  if (ready) return Promise.resolve(true);
  if (starting) return starting;
  starting = (async () => {
    try {
      if (typeof window.Trystero === 'undefined' || !P2P()) throw new Error('the connection library is missing');
      await P2P().init(host);
      ready = true; fail = '';
    } catch (e) { fail = String((e && e.message) || e); console.error('p2p', e); }
    starting = null;
    renderFriends(); if (view.tab === 'more') renderMain();
    return ready;
  })();
  return starting;
}
async function setOn(on) {
  S.settings.p2pOn = !!on;
  await saveKVNow('settings').catch(() => {});
  if (on) { fail = ''; renderFriends(); await startFriends(); toast(ready ? 'Friends & devices on' : `Couldn't start: ${fail}`, 3000); }
  else location.reload(); // closes every connection for sure
}
// Wi-Fi pairing: when the phone gets music over Wi-Fi, it and the computer become each other's devices (no codes)
rxHooks.syncExtra = () => (ready && P2P().me() ? { pair: { userId: P2P().me().userId, name: P2P().me().name } } : {});
rxHooks.syncBack = async (back) => {
  if (!back || !back.pair || !back.pair.secret || !ready) return;
  const known = contacts().find((c) => c.code && c.mine && c.name && back.pair.userId && c.userId === back.pair.userId);
  const c = await P2P().pairDirect(back.pair);
  if (c && !known) toast('Your phone and computer are now paired: they sync on their own whenever both are on', 4800);
};

// ---------------------------------------------------------------- syncing with my own devices
export async function syncNow({ quiet = false } = {}) {
  if (!enabled()) { if (!quiet) toast('Turn on Friends & devices first, or get music over Wi‑Fi: that syncs too', 3600); return 0; }
  await startFriends();
  if (!ready) { if (!quiet) toast(`Friends & devices isn't working: ${fail}`, 3600); return 0; }
  if (!hasOwnDevices()) { if (!quiet) toast('Add your computer in Friends & devices first (or get music over Wi‑Fi once: that pairs them)', 4200); return 0; }
  if (!quiet) toast('Syncing… (M3R4K1 has to be open on your other device)', 2500);
  const n = await P2P().syncAll().catch(() => 0);
  if (!quiet) toast(n ? `Synced with ${plural(n, 'device')}` : "Couldn't reach your other devices. Open M3R4K1 on them and try again", 4000);
  if (n) renderAll();
  return n;
}
let lastAuto = 0;
function autoSync() {
  if (!ready || !hasOwnDevices() || S.settings.syncOn === false || document.hidden) return;
  if (Date.now() - lastAuto < 2 * 60000) return;
  lastAuto = Date.now();
  P2P().syncAll().then((n) => { if (n) renderAll(); }).catch(() => {});
}

// ---------------------------------------------------------------- sending
export async function sendTo(c, sel) {
  if (!c) return;
  if (sending.has(c.code)) return toast(`Already sending to ${c.name}. Tap ✕ next to them to stop it`, 3000);
  const ac = new AbortController();
  const st = { text: 'Getting ready…', abort: ac };
  sending.set(c.code, st);
  const set = (t) => { st.text = t; renderFriends(); };
  renderFriends();
  try {
    const r = await P2P().send(c.code, sel, {
      signal: ac.signal,
      onState: (s) => {
        if (s.state === 'looking') set(`looking for ${first(c.name)}…`);
        if (s.state === 'offered') set(`waiting for ${first(c.name)} to accept…`);
        if (s.state === 'accepted') set('starting…');
        if (s.state === 'paused') set(`connection dropped · waiting for ${first(c.name)}…`);
        if (s.state === 'sending') set(`${s.done}/${s.total}${s.totalBytes ? ` · ${Math.round((s.bytes / s.totalBytes) * 100)}%` : ''}`);
      },
    });
    toast(r.added ? `Sent ${plural(r.added, 'song')} to ${c.name}${r.failed ? ` · ${r.failed} didn't arrive, send again for those` : ''}` : r.failed ? `${r.failed} songs didn't arrive. Send again` : `${c.name} already had all of it`, 4500);
  } catch (e) {
    const k = e && e.kind;
    sending.delete(c.code); renderFriends();
    if (k === 'offline') {
      if (await confirmSheet(`Couldn't find ${c.name}`, `M3R4K1 has to be open on ${first(c.name)}'s side, on the screen, with internet. Or send it as a file instead (Quick Share, Telegram…), and they open it with M3R4K1.`, 'Send as a file')) sendFile(sel);
      return;
    }
    toast(k === 'declined' ? `${c.name} said no thanks` : k === 'noanswer' ? `${c.name} didn't answer` : k === 'cancel' ? 'Stopped'
      : k === 'theycancelled' ? `${c.name} stopped it` : k === 'gone' ? `Lost ${c.name}. What arrived is kept there: send again and only the rest goes` : k === 'empty' ? "Those songs' files aren't on this phone"
      : `Couldn't finish: ${(e && e.message) || e}`, 4500);
  } finally { sending.delete(c.code); renderFriends(); }
}
export async function sendFile(sel) {
  const { index, summary } = await makeIndex(sel || { all: true });
  if (!index.tracks.length) return toast('Nothing to send: those songs\' files aren\'t on this phone', 3000);
  const parts = [], files = [];
  let offset = 0;
  for (const f of index.files) { const b = await blobFor(f.name); files.push({ ...f, offset }); parts.push(b); offset += b.size; }
  const full = { format: 'm3r4k1-library', version: 1, exportedAt: new Date().toISOString(), computer: myName(), ...index, files };
  const json = new TextEncoder().encode(JSON.stringify(full));
  const head = new Uint8Array(16);
  head.set([...'M3R4K1LB'].map((ch) => ch.charCodeAt(0)), 0);
  const dv = new DataView(head.buffer); dv.setUint32(8, 1, true); dv.setUint32(12, json.length, true);
  const blob = new Blob([head, json, ...parts], { type: 'application/octet-stream' });
  const name = `${summary.title.replace(/[“”"\\/:*?<>|]/g, '').trim() || 'M3R4K1 music'}.m3r4k1`;  if (NATIVE) {
    toast(`Preparing ${fmtBytes(blob.size)}…`, 2500);
    try { await shareBlob(name, blob, 'M3R4K1 music'); } catch (err) { toast(`Couldn't share it: ${(err && err.message) || err}`, 4000); }
    return;
  }

  try {
    const file = new File([blob], name, { type: 'application/octet-stream' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'M3R4K1 music' }); return; }
  } catch (err) { if (err && err.name === 'AbortError') return; }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 120000);
  toast(`Saved ${name} to Downloads`, 3000);
}
// my own device: see what it has, take what I want
async function getFrom(c) {
  toast(`Asking ${c.name}…`, 2000);
  let r;
  try { r = await P2P().browse(c.code); } catch (e) { return toast(e && e.kind === 'offline' ? `Couldn't find ${c.name}. M3R4K1 has to be open there` : `Couldn't ask ${c.name}: ${(e && e.message) || e}`, 4000); }
  const idx = r.index;
  const sizes = new Map(idx.files.map((f) => [f.name, f.size]));
  picker(`Get from ${c.name}`, idx, { mode: 'get', have: (id) => byId.has(id), sizeOf: (id) => sizes.get(`audio/${id}`) || 0, verb: 'Get', icon: ic.receive }, (sel) => {
    const sub = pickedIndex(idx, sel);
    const panel = transferPanel(c, r.oid);
    P2P().receive(c, r.oid, sub, { onState: panel.onState }).catch(() => {});
  });
}
function pickedIndex(idx, sel) {
  const ids = new Set();
  if (sel.all) idx.tracks.forEach((t) => ids.add(t.id));
  (sel.trackIds || []).forEach((id) => ids.add(id));
  const pls = idx.playlists.filter((p) => sel.all || (sel.playlistIds || []).includes(p.id));
  const als = idx.albums.filter((a) => sel.all || (sel.albumIds || []).includes(a.id));
  pls.forEach((p) => p.items.forEach((id) => ids.add(id)));
  als.forEach((a) => a.items.forEach((id) => ids.add(id)));
  const tracks = idx.tracks.filter((t) => ids.has(t.id));
  const keep = new Set([...tracks.flatMap((t) => [`audio/${t.id}`, `cover/${t.id}`]), ...pls.map((p) => `plcover/${p.id}`), ...als.map((a) => `alcover/${a.id}`)]);
  return { ...idx, tracks, playlists: pls, albums: als, files: idx.files.filter((f) => keep.has(f.name)) };
}

// ---------------------------------------------------------------- picking what to send or get
export function picker(title, idx, opts, onGo) {
  const chosen = { tracks: new Set(), albums: new Set(), playlists: new Set(), all: false };
  let tab = idx.albums.length ? 'albums' : 'songs', q = '';
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-g="close" aria-label="Close">${ic.down}</button><span class="label">${esc(title)}</span><span style="width:40px"></span></div>
    <div class="pk-body"><div class="pk-quick"><div class="pk-row" data-g="all"><span class="pk-box"></span><span class="pk-name">Everything<i>${plural(idx.tracks.length, 'song')}</i></span></div></div>
    <div class="seg lib-seg" id="pk-tabs"></div><input class="pk-search" id="pk-q" placeholder="Search" autocomplete="off" /><div id="pk-list"></div></div>
    <div class="pk-foot"><span class="hint" id="pk-sum">Tick what you want</span><button class="btn primary" data-g="go" disabled>${opts.icon || ic.check} ${esc(opts.verb || 'OK')}</button></div>`, { type: 'full' });
  const tById = new Map(idx.tracks.map((t) => [t.id, t]));
  const have = opts.have || (() => false);
  const songIds = () => {
    const ids = new Set(chosen.all ? idx.tracks.map((t) => t.id) : chosen.tracks);
    if (!chosen.all) {
      for (const p of idx.playlists) if (chosen.playlists.has(p.id)) p.items.forEach((id) => tById.has(id) && ids.add(id));
      for (const a of idx.albums) if (chosen.albums.has(a.id)) a.items.forEach((id) => tById.has(id) && ids.add(id));
    }
    return [...ids];
  };
  const count = () => {
    const ids = songIds().filter((id) => !have(id));
    const bytes = ids.reduce((s, id) => s + (opts.sizeOf ? opts.sizeOf(id) : 0), 0);
    const any = chosen.all || chosen.tracks.size || chosen.albums.size || chosen.playlists.size;
    el.querySelector('#pk-sum').textContent = ids.length ? `${plural(ids.length, opts.mode === 'get' ? 'new song' : 'song')}${bytes ? ` · ${fmtBytes(bytes)}` : ''}` : any ? (opts.mode === 'get' ? 'You already have all of that' : 'Nothing picked') : 'Tick what you want';
    el.querySelector('[data-g="go"]').disabled = !any || (opts.mode === 'get' && !ids.length && !chosen.playlists.size && !chosen.albums.size);
    el.querySelector('[data-g="all"] .pk-box').className = `pk-box ${chosen.all ? 'on' : ''}`;
  };
  const row = (kind, id, name, sub, on, dim) => `<div class="pk-row ${dim ? 'dim' : ''}" data-k="${kind}" data-id="${esc(id)}"><span class="pk-box ${on ? 'on' : ''}"></span><span class="pk-name">${esc(name)}<i>${esc(sub)}</i></span></div>`;
  const draw = () => {
    const seg = (k, l, n) => (n ? `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${l}</button>` : '');
    el.querySelector('#pk-tabs').innerHTML = seg('albums', 'Albums', idx.albums.length) + seg('playlists', 'Playlists', idx.playlists.length) + seg('songs', 'Songs', idx.tracks.length);
    const m = (s) => !q || String(s || '').toLowerCase().includes(q);
    let html = '';
    if (tab === 'albums') html = idx.albums.filter((a) => m(a.title) || m(a.artist)).slice(0, 300).map((a) => row('albums', a.id, a.title || 'Album', `${a.artist ? a.artist + ' · ' : ''}${plural(a.items.length, 'song')}`, chosen.all || chosen.albums.has(a.id), a.items.every((id) => have(id)))).join('');
    if (tab === 'playlists') html = idx.playlists.filter((p) => m(p.name)).slice(0, 300).map((p) => row('playlists', p.id, p.name, plural(p.items.filter((id) => tById.has(id)).length, 'song'), chosen.all || chosen.playlists.has(p.id), false)).join('');
    if (tab === 'songs') html = idx.tracks.filter((t) => m(t.title) || m(t.artist)).sort((a, b) => String(a.title).localeCompare(String(b.title))).slice(0, 400).map((t) => row('tracks', t.id, t.title || 'Untitled', `${t.artist || ''}${have(t.id) ? ' · already here' : ''}`, chosen.all || chosen.tracks.has(t.id), have(t.id))).join('');
    el.querySelector('#pk-list').innerHTML = html || '<p class="hint pad">Nothing here.</p>';
    count();
  };
  el.querySelector('#pk-q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; return draw(); }
    const g = e.target.closest('[data-g]');
    if (g && g.dataset.g === 'close') return closeTop();
    if (g && g.dataset.g === 'all') { chosen.all = !chosen.all; return draw(); }
    if (g && g.dataset.g === 'go') {
      const sel = chosen.all ? { all: true } : { trackIds: [...chosen.tracks], albumIds: [...chosen.albums], playlistIds: [...chosen.playlists] };
      closeTop(); return setTimeout(() => onGo(sel), 60);
    }
    const r = e.target.closest('.pk-row[data-k]');
    if (r) {
      if (chosen.all) { chosen.all = false; idx.tracks.forEach((x) => chosen.tracks.add(x.id)); }
      const set = chosen[r.dataset.k];
      if (set.has(r.dataset.id)) set.delete(r.dataset.id); else set.add(r.dataset.id);
      draw();
    }
  });
  draw();
}
export function chooseAndSend(c) {
  const idx = { tracks: S.tracks, playlists: S.playlists, albums: S.albums };
  picker(`Send to ${c.name}`, idx, { mode: 'send', sizeOf: (id) => (byId.get(id) || {}).audioSize || 0, verb: 'Send', icon: ic.send }, (sel) => sendTo(c, sel));
}

// ---------------------------------------------------------------- the Friends & devices screen
export function openFriends(sel = null, { addCode = '' } = {}) {
  if (fr) closeTop();
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-fr="close" aria-label="Close">${ic.down}</button><span class="label">Friends &amp; devices</span><span style="width:40px"></span></div><div id="fr-body"></div>`,
    { type: 'full', onClose: () => { stopScan(); fr = null; } });
  fr = { el, sel, stage: addCode ? 'add' : 'list', addCode, mine: false };
  el.addEventListener('click', frClick);
  el.addEventListener('change', (e) => {
    if (e.target.id === 'dev-name') { S.settings.deviceName = e.target.value.trim(); saveKVNow('settings').catch(() => {}); if (ready) P2P().rename(myName()); toast('Name saved'); }
  });
  renderFriends();
  if (enabled() && !ready) startFriends();
  if (addCode) setTimeout(() => doAdd(addCode), 50);
}
const ago = (ts) => { if (!ts) return ''; const m = Math.round((Date.now() - ts) / 60000); if (m < 2) return 'just now'; if (m < 60) return `${m} min ago`; const h = Math.round(m / 60); return h < 24 ? `${h} h ago` : `${plural(Math.round(h / 24), 'day')} ago`; };
function contactRow(c) {
  const s = sending.get(c.code);
  const status = s ? `<span class="c-prog">${esc(s.text)}</span>` : c.online ? '<span class="c-on">online</span>' : `<span>not seen right now${c.seen ? ` · last ${ago(c.seen)}` : ''}</span>`;
  return `<div class="c-row ${c.online ? 'on' : ''}" data-code="${c.code}">
    <div class="c-av">${esc((c.name || '?').trim()[0] || '?').toUpperCase()}${c.online ? '<i></i>' : ''}</div>
    <div class="c-txt"><b>${esc(c.name)}</b><span>${c.mine ? 'Your device' : 'Friend'} · ${status}</span></div>
    ${s ? `<button class="circ-btn" data-fr="stop" data-code="${c.code}" aria-label="Stop sending">${ic.x}</button>`
      : `<button class="circ-btn red" data-fr="send" data-code="${c.code}" aria-label="Send to ${esc(c.name)}">${ic.send}</button>`}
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
const PRIVACY = "While it's on, M3R4K1 connects to public meeting points (Nostr relays) so your contacts can find you. They never see your music, names or files, but like any server they see your IP address and when you're online. Music goes straight from device to device, encrypted.";
export function renderFriends() {
  if (!fr) return;
  const body = fr.el.querySelector('#fr-body');
  const what = fr.sel ? selection(fr.sel) : null;
  const sendingWhat = what ? `<div class="send-what">${ic.library}<div><span class="label">Sending</span><b>${esc(what.title)}</b></div></div>` : '';
  if (fr.stage === 'scan') {
    body.innerHTML = `<div class="scanner"><video id="fr-video" playsinline muted></video><div class="frame"></div><div class="scan-label"><span class="label">Point at their M3R4K1 code</span></div></div>
      <button class="btn ghost block" data-fr="add">Type the code instead</button>`;
    startScan(body.querySelector('#fr-video'), (text) => {
      const m = String(text).match(/add=([2-9A-Z-]{8,9})/i) || String(text).match(/^M3R4K1:([2-9A-Z-]{8,9})$/i);
      if (!m) return false;
      fr.stage = 'add'; renderFriends(); doAdd(m[1]); return true;
    });
    return;
  }
  if (fr.stage === 'add') {
    body.innerHTML = `<h2 class="sheet-title">Add someone</h2>
      <p class="sheet-p">Type their code, or scan the code on their screen. They tap Accept, and you only do this once. M3R4K1 has to be open on both, on the screen.</p>
      <div class="field"><label>Their code</label><input id="fr-code" class="code-input" maxlength="9" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(fr.addCode ? P2P().fmt(P2P().norm(fr.addCode)) : '')}" /></div>
      <div class="set-row" style="border:none;padding:4px 4px 14px"><div class="sl"><b>This is my own device</b><span>My computer or my other phone</span></div><button class="toggle ${fr.mine ? 'on' : ''}" data-fr="mine" aria-label="My own device"></button></div>
      <div class="add-status" id="fr-status"></div>
      <button class="btn primary block" data-fr="go">${ic.plus} Add</button>
      <button class="btn block" data-fr="scan" style="margin-top:10px">${ic.scan} Scan their code</button>
      <button class="btn ghost block" data-fr="list" style="margin-top:10px">Back</button>`;
    const inp = body.querySelector('#fr-code');
    inp.addEventListener('input', () => { const v = P2P().norm(inp.value); inp.value = v.length > 4 ? v.slice(0, 4) + '-' + v.slice(4) : v; });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') doAdd(inp.value); });
    return;
  }
  if (fr.stage === 'relay') {
    const cur = Array.isArray(S.settings.turn) ? S.settings.turn : null;
    body.innerHTML = `<h2 class="sheet-title">Relay</h2>
      <p class="sheet-p">Devices on different networks (mobile data, another Wi‑Fi) often can't connect straight to each other. A relay passes the music along, still encrypted. Status: <b>${cur ? `on · ${plural(cur.length, 'server')}` : 'off'}</b></p>
      <ol class="relay-steps"><li>Make a free account at <b>metered.ca</b> → <b>Open Relay</b>.</li><li>Copy the <b>ICE servers</b> list from its dashboard.</li><li>Paste it here. Your own devices get it automatically.</li></ol>
      <div class="field"><textarea id="turn-in" rows="6" placeholder='[{"urls":"turn:…","username":"…","credential":"…"}]' style="font-family:var(--mono);font-size:12px"></textarea></div>
      <button class="btn primary block" data-fr="relay-save">${ic.check} Save</button>
      ${cur ? '<button class="btn block" data-fr="relay-off" style="margin-top:10px">Turn off</button>' : ''}
      <button class="btn ghost block" data-fr="check" style="margin-top:10px">Back</button>`;
    return;
  }
  if (fr.stage === 'check') {
    const st = ready ? P2P().status() : { relays: [], contacts: [], log: [], code: '' };
    const open = st.relays.filter((r) => r.open).length;
    body.innerHTML = `<h2 class="sheet-title">Connection check</h2>
      <div class="cc-top"><div><span class="label">Meeting points</span><b class="code-big">${open}/${st.relays.length}</b></div><div><span class="label">Your code</span><b class="code-big">${esc(st.code)}</b></div></div>
      <p class="hint" style="margin:8px 4px 12px">${!st.relays.length ? 'Not started yet.' : open ? 'This phone can be found. If someone still isn\'t found, M3R4K1 is probably closed or asleep on their side.' : "Can't reach any meeting point. Check your internet, or whether a VPN or ad blocker blocks them."}</p>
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
    const base = NATIVE ? 'https://luvremak.github.io/M3R4K1/next/' : location.href.replace(/[?#].*$/, '');
    let qr = '';
    try { if (window.QRMake && ready) qr = qrDots(window.QRMake(`${base}#add=${P2P().code()}`)); } catch { /* no qr */ }
    body.innerHTML = `<div class="fr-me-big"><span class="label">Your code</span><b class="code-huge">${ready ? esc(P2P().codeText()) : '····-····'}</b>
      ${qr ? `<div class="qr-tile fr-qr">${qr}</div>` : ''}<p class="hint" style="text-align:center">Let them scan this in M3R4K1 (Friends &amp; devices → Add → Scan), or with their phone's camera.</p></div>
      <button class="btn ghost block" data-fr="list">Back</button>`;
    return;
  }
  if (!enabled()) {
    body.innerHTML = `${sendingWhat}<h2 class="sheet-title">Send privately</h2>
      <p class="sheet-p">Nothing leaves this phone except the file you send. Share it over <b>Quick Share</b>, Bluetooth, a cable or Signal: no internet, no servers. The other phone opens it with M3R4K1 (More → Import a library file).</p>
      <button class="btn primary block" data-fr="file">${ic.file} ${what ? 'Send this as a file' : 'Choose what to send as a file'}</button>
      <div class="set-group" style="margin-top:22px"><h4>Friends &amp; devices · off</h4>
        <p class="hint" style="margin:6px 4px 12px">Send with a code while both apps are open, get music from your own devices, and sync with your computer. ${PRIVACY}</p>
        <button class="btn block" data-fr="on">${ic.wifi} Turn on</button></div>`;
    return;
  }
  const list = contacts().sort((a, b) => (b.online - a.online) || (b.mine - a.mine) || String(a.name).localeCompare(b.name));
  body.innerHTML = `${sendingWhat}
    <div class="fr-me" data-fr="me"><div><span class="label">Your code · tap for QR</span><b class="code-big">${ready ? esc(P2P().codeText()) : '····-····'}</b></div>${ic.scan}</div>
    ${!ready ? `<div class="send-empty">${fail ? `Not working: ${esc(fail)}. <button class="btn" data-fr="restart">Try again</button>` : 'Starting…'}</div>`
      : list.length ? `<div class="c-list">${list.map(contactRow).join('')}</div>`
      : '<div class="send-empty"><b>Nobody here yet.</b><br>Add your computer, your other phone or a friend who uses M3R4K1. You swap codes once, then sending is one tap. Getting music over Wi‑Fi also adds your computer by itself.</div>'}
    <button class="btn block" data-fr="add" style="margin-top:12px">${ic.plus} Add someone</button>
    ${list.some((c) => c.mine) ? `<button class="btn block" data-fr="sync" style="margin-top:8px">${ic.sync || ic.wifi} Sync now with my devices</button>` : ''}
    <button class="btn ghost block" data-fr="check" style="margin-top:8px">${ic.wifi} Connection check</button>
    <div class="field" style="margin-top:18px"><label>Others see this phone as</label><input id="dev-name" value="${esc(myName())}" maxlength="40" /></div>
    <p class="hint" style="margin:10px 4px">M3R4K1 has to be open on both, and both need internet. ${PRIVACY}</p>
    <button class="btn block" data-fr="file" style="margin-top:6px">${ic.file} Send as a file instead (no internet)</button>
    <button class="btn ghost block" data-fr="off" style="margin-top:8px">Turn off Friends &amp; devices</button>`;
}
function setAddStatus(text, busy) {
  const st = fr && fr.el.querySelector('#fr-status');
  if (st) st.innerHTML = text ? `${busy ? '<span class="reddot pulse"></span>' : ''}<span>${text}</span>` : '';
}
let addAbort = null;
async function doAdd(raw) {
  if (!enabled()) return toast('Turn on Friends & devices first', 3000);
  if (!ready) { setAddStatus('Starting…', true); await startFriends(); }
  if (!ready) return setAddStatus(`Friends & devices isn't working: ${esc(fail)}`);
  const v = P2P().norm(raw);
  if (fr) { fr.addCode = v; if (fr.stage !== 'add') { fr.stage = 'add'; renderFriends(); } }
  if (v.length !== 8) return setAddStatus('A code has 8 letters and numbers, like K7QX-4PDZ.');
  if (addAbort) addAbort.abort();
  addAbort = new AbortController();
  if (fr) fr.adding = v;
  setAddStatus(`Looking for ${esc(P2P().fmt(v))}…`, true);
  try {
    const r = await P2P().add(v, { mine: !!(fr && fr.mine), signal: addAbort.signal });
    setAddStatus(`${esc(r.contact.name)} ${r.existed ? 'is already in your list' : 'added'} ✓`);
    if (navigator.vibrate) navigator.vibrate(30);
    setTimeout(() => { if (fr) { fr.stage = 'list'; fr.addCode = ''; renderFriends(); } }, 900);
  } catch (e) {
    const k = e && e.kind;
    setAddStatus(k === 'offline' ? `Couldn't find ${esc(P2P().fmt(v))}. Check the code, and that M3R4K1 is open on that device, on the screen.`
      : k === 'declined' ? 'They declined.' : k === 'noanswer' ? "No answer. Try again when they're there."
      : k === 'self' ? "That's this phone's own code." : k === 'badcode' ? 'A code has 8 letters and numbers, like K7QX-4PDZ.' : k === 'cancel' ? '' : esc(e.message || String(e)));
  } finally { if (fr) fr.adding = null; }
}
function parseTurn(text) {
  let v; try { v = JSON.parse(String(text || '').trim()); } catch { return null; }
  if (v && !Array.isArray(v) && Array.isArray(v.iceServers)) v = v.iceServers;
  if (!Array.isArray(v)) return null;
  const out = v.filter((x) => x && x.urls && x.username && x.credential && [].concat(x.urls).some((u) => /^turns?:/i.test(u)))
    .map((x) => ({ urls: [].concat(x.urls).filter((u) => /^turns?:/i.test(u)), username: String(x.username), credential: String(x.credential) }));
  return out.length ? out : null;
}
function frClick(e) {
  const b = e.target.closest('[data-fr]');
  if (!b || !fr) return;
  const code = b.dataset.code;
  const c = code ? contacts().find((x) => x.code === code) : null;
  switch (b.dataset.fr) {
    case 'close': return closeTop();
    case 'list': stopScan(); if (addAbort) addAbort.abort(); fr.stage = 'list'; return renderFriends();
    case 'add': stopScan(); fr.stage = 'add'; return renderFriends();
    case 'scan': fr.stage = 'scan'; return renderFriends();
    case 'me': fr.stage = 'me'; return renderFriends();
    case 'check': fr.stage = 'check'; return renderFriends();
    case 'relay': fr.stage = 'relay'; return renderFriends();
    case 'on': return setOn(true);
    case 'off': return confirmSheet('Turn off Friends & devices?', 'M3R4K1 stops connecting to the meeting points. Your contacts stay saved, and you can turn it back on anytime.', 'Turn off').then((ok) => ok && setOn(false));
    case 'restart': fail = ''; renderFriends(); return startFriends();
    case 'sync': return syncNow();
    case 'file': return fr.sel ? sendFile(fr.sel) : picker('Send as a file', { tracks: S.tracks, playlists: S.playlists, albums: S.albums }, { mode: 'send', sizeOf: (id) => (byId.get(id) || {}).audioSize || 0, verb: 'Make the file', icon: ic.file }, (sel) => sendFile(sel));
    case 'relay-save': { const t = parseTurn(fr.el.querySelector('#turn-in').value); if (!t) return toast("That doesn't look like a TURN server list. Copy the whole ICE servers list.", 4000); S.settings.turn = t; saveKVNow('settings').catch(() => {}); if (ready) P2P().restart(); toast(`Relay on · ${plural(t.length, 'server')}`); fr.stage = 'check'; return renderFriends(); }
    case 'relay-off': S.settings.turn = null; saveKVNow('settings').catch(() => {}); if (ready) P2P().restart(); toast('Relay off'); fr.stage = 'check'; return renderFriends();
    case 'retry': if (ready) P2P().wake(true); return toast('Looking again…');
    case 'copylog': { const st = P2P().status(); navigator.clipboard.writeText([`M3R4K1 phone (new) · ${st.code}`, ...st.relays.map((r) => `${r.open ? 'open ' : 'closed'} ${r.url}`), ...st.log].join('\n')).then(() => toast('Log copied')).catch(() => toast("Couldn't copy")); return; }
    case 'mine': fr.mine = !fr.mine; b.classList.toggle('on', fr.mine); return;
    case 'go': return doAdd(fr.el.querySelector('#fr-code').value);
    case 'stop': { const s = sending.get(code); if (s) { s.abort.abort(); s.text = 'stopping…'; renderFriends(); } return; }
    case 'send':
      if (!c) return toast('That contact is gone. Add them again', 3000);
      return fr.sel ? sendTo(c, fr.sel) : chooseAndSend(c);
    case 'more':
      if (!c) return;
      return actionSheet(`<span class="label">${esc(c.name)}</span>`, [
        ...(c.mine ? [{ label: `Get music from ${c.name}…`, icon: ic.receive, act: () => getFrom(c) }] : []),
        { label: 'Send as a file instead', icon: ic.file, act: () => (fr && fr.sel ? sendFile(fr.sel) : sendFile({ all: true })) },
        { label: 'Rename…', icon: ic.edit, act: () => renameContact(c) },
        { label: c.mine ? 'Mark as a friend (not mine)' : 'Mark as my own device', icon: c.mine ? ic.user : ic.phone || ic.user, act: () => P2P().update(c.code, { mine: !c.mine }) },
        '-', { label: 'Remove', icon: ic.trash, danger: true, act: async () => { if (await confirmSheet(`Remove ${c.name}?`, 'You can add each other again later with your codes.', 'Remove', true)) P2P().remove(c.code); } },
      ]);
  }
}
async function renameContact(c) {
  const v = await promptSheet('Rename', c.name);
  if (v) P2P().update(c.code, { name: v });
}
let scanStream = null, scanTimer = null;
function stopScan() { clearInterval(scanTimer); if (scanStream) { scanStream.getTracks().forEach((t) => t.stop()); scanStream = null; } }
async function startScan(video, onText) {
  if (!window.jsQR) return toast("The code scanner is missing. Type the code instead.");
  try { scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); } catch { toast("The camera isn't available. Type the code instead.", 3000); return; }
  video.srcObject = scanStream; await video.play().catch(() => {});
  const cv = document.createElement('canvas'), x = cv.getContext('2d', { willReadFrequently: true });
  scanTimer = setInterval(() => {
    if (!video.videoWidth) return;
    cv.width = video.videoWidth; cv.height = video.videoHeight; x.drawImage(video, 0, 0);
    const r = window.jsQR(x.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height);
    if (r && onText(r.data)) stopScan();
  }, 250);
}

// ---------------------------------------------------------------- start-up
export function initFriends() {
  if (enabled()) startFriends().then((ok) => { if (ok) setTimeout(autoSync, 6000); });
  setInterval(autoSync, 10 * 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(autoSync, 3000); });
  // someone's code link (from their QR, scanned with the phone's camera)
  const m = location.hash.match(/#add=([2-9A-Za-z-]{8,9})/);
  if (m) { history.replaceState(null, '', location.pathname + location.search); setTimeout(() => openFriends(null, { addCode: m[1] }), 300); }
}
