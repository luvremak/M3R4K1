// Start-up. The order matters: read everything first; if reading fails, open locked and write nothing.
import { db, oldDb } from './db.js';
import { S, load, migrateFromOld, flushKV, saveKVNow, restoreFromSnapshot, scheduleSnapshot, writeSnapshot } from './store.js';
import { NATIVE } from './native.js';
import { hooks } from './listen.js';
import * as P from './player.js';
import { renderAll, wire, toast, setProblem, applyTheme, handleHash, APP_VERSION } from './ui.js';
import { esc, plural } from './util.js';
import { initFriends, myName } from './friends.js';
import { initFx } from './fx.js';

window.__m3next = { S, db, P, version: APP_VERSION }; // for tests and for checking problems by hand

function lockedScreen(err) {
  document.getElementById('main').innerHTML = `<div class="empty locked"><h3>Your library couldn't be read</h3>
    <p>Nothing was changed and nothing was deleted. This usually clears up when the app reopens.</p>
    <p class="hint">${esc(String((err && err.message) || err || ''))}</p>
    <button class="btn primary" onclick="location.reload()">Try again</button></div>`;
  document.getElementById('tabs').innerHTML = '';
}

async function boot() {
  db.onError = (e, what) => setProblem(`${what}: ${e && e.message ? e.message : e}`);
  let meta;
  try {
    ({ meta } = await load());
  } catch (e) {
    db.locked = true; // never write over a library we couldn't read
    console.error('load failed', e);
    lockedScreen(e);
    return;
  }
  // Android app: if the database is empty but the library file has songs, put them back (nothing is ever lost there)
  if (NATIVE && !S.tracks.length) {
    try {
      const n = await restoreFromSnapshot();
      if (n) { ({ meta } = await load()); setTimeout(() => toast(`Your library was restored from the app's own backup: ${plural(n, 'song')}`, 5000), 600); }
    } catch (e) { console.warn('restore', e); setProblem(`Couldn't read the library backup file: ${(e && e.message) || e}`); }
  }
  // first start: bring the old app's library across (info only; songs are played from where they are)
  if (!meta && !S.tracks.length) {
    try {
      if (await oldDb.exists()) {
        const r = await migrateFromOld();
        if (r) setTimeout(() => toast(`Brought over ${plural(r.tracks, 'song')} and ${plural(r.playlists, 'playlist')} from the old app. It isn't changed.`, 5000), 600);
      }
    } catch (e) { console.warn('copying from the old app failed', e); setProblem("Couldn't read the old app's library. It wasn't changed."); }
    if (!S.tracks.length) await db.put('kv', { fresh: true, at: Date.now() }, 'meta').catch(() => {});
  }
  hooks.syncName = myName;
  P.setNotify((m) => toast(m, 3200));
  applyTheme();
  wire();
  renderAll();
  P.restore();
  handleHash();
  initFriends();
  initFx();
  // save what's pending when the app goes to the background (the phone may kill it there)
  document.addEventListener('visibilitychange', () => { if (document.hidden) { flushKV(); if (NATIVE) setTimeout(() => writeSnapshot().catch(() => {}), 300); } });
  window.addEventListener('pagehide', () => flushKV());
  if (NATIVE) { scheduleSnapshot(3000); setInterval(() => scheduleSnapshot(1000), 5 * 60000); }
  if (navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then((p) => { if (!p && S.tracks.length) navigator.storage.persist().catch(() => {}); }).catch(() => {});
  // two copies open at once: the other one may have saved changes, so this one reloads them instead of overwriting
  try {
    const bc = new BroadcastChannel('m3next-tabs');
    let stale = false;
    bc.onmessage = (e) => { if (e.data === 'saved') stale = true; };
    db.onWrite = () => { bc.postMessage('saved'); scheduleSnapshot(); };
    const reread = async () => {
      if (!stale || document.hidden) return;
      stale = false;
      const keep = { queue: S.queue, queueIndex: S.queueIndex, resume: S.resume };
      try { await load(); } catch (e) { db.locked = true; setProblem("Couldn't re-read the library. Nothing is saved until the app reopens."); return; }
      if (!P.audio.paused || P.isLoaded()) Object.assign(S, keep); // don't yank the song that's playing
      renderAll();
    };
    document.addEventListener('visibilitychange', reread);
    window.addEventListener('focus', reread);
  } catch { db.onWrite = () => scheduleSnapshot(); }
  if (!NATIVE && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => {});
  }
}
boot().catch((e) => { console.error(e); lockedScreen(e); });
void saveKVNow;
