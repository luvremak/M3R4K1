// Playback. What this file promises:
// - a song's audio is read from storage only when it plays (no thousands of open files at start)
// - a song that can't play is skipped with a message, never a silent stop
// - looping uses the browser's own loop, which keeps working when the screen is off
// - everything is driven by the audio element's own events, not by timers (Android slows timers down)
import { S, byId, audioBlob, hasAudio, saveKV, saveTrack, coverKeyOf, coverURL } from './store.js';
import { histAdd, histPlay, shownTitle } from './listen.js';
import { uid, shuffleArr } from './util.js';

export const audio = new Audio();
audio.preload = 'auto';
let srcURL = null, loadedQid = null, loading = 0;
let fails = 0; // songs in a row that couldn't play
const failed = new Set();
const subs = new Set();
export const onPlayer = (fn) => { subs.add(fn); return () => subs.delete(fn); };
const emit = (what) => { for (const fn of subs) { try { fn(what); } catch (e) { console.error(e); } } };
export let notify = (msg) => console.warn(msg); // set by the UI
export const setNotify = (fn) => { notify = fn; };

export const currentItem = () => S.queue[S.queueIndex] || null;
export const currentTrack = () => { const it = currentItem(); return it ? byId.get(it.id) || null : null; };
export const isFailed = (id) => failed.has(id);
const loopsHere = (t) => !!t && (S.settings.repeat === 'one' || (t.kind === 'sound' && S.settings.loopSounds !== false));

function saveQueue() { saveKV('queue', 300); }

async function loadAt(i, { autoplay = true, startAt = 0 } = {}) {
  if (i < 0 || i >= S.queue.length) return false;
  const my = ++loading;
  S.queueIndex = i;
  const it = S.queue[i], t = byId.get(it.id);
  saveQueue();
  emit('track');
  if (!t) return skipBroken(it, 'not in the library any more');
  let blob = null;
  try { blob = await audioBlob(t.id); } catch (e) { blob = null; }
  if (my !== loading) return false; // something else was chosen meanwhile
  if (!blob) return skipBroken(it, hasAudio(t.id) ? "its file couldn't be read" : 'its file is missing: get it again from your computer');
  const url = URL.createObjectURL(blob);
  const old = srcURL;
  srcURL = url; loadedQid = it.qid;
  audio.loop = loopsHere(t);
  audio.src = url;
  if (old) setTimeout(() => URL.revokeObjectURL(old), 2000);
  if (startAt > 0) audio.addEventListener('loadedmetadata', () => { try { audio.currentTime = Math.min(startAt, Math.max(0, (audio.duration || startAt) - 1)); } catch { /* fine */ } }, { once: true });
  lastT = startAt; counted = false;
  updateSession(t);
  if (autoplay) await playNowSafe();
  emit('state');
  return true;
}
async function playNowSafe() {
  try { await audio.play(); }
  catch (e) {
    if (e && e.name === 'NotAllowedError') { emit('state'); return; } // the browser wants a tap first
    if (e && e.name === 'AbortError') return; // a newer song was chosen
    onError();
  }
}
function skipBroken(it, why) {
  const t = byId.get(it.id);
  failed.add(it.id);
  fails++;
  notify(`Couldn't play “${t ? shownTitle(t) : 'a song'}”: ${why}. Skipping it.`);
  emit('track');
  if (fails >= 5) { fails = 0; stop(); notify('Several songs in a row couldn\'t play, so playback stopped. Try getting them again from your computer.'); return false; }
  const n = nextIndex(S.queueIndex);
  if (n === -1) { stop(); return false; }
  return loadAt(n);
}
function onError() {
  const it = currentItem();
  if (!it || it.qid !== loadedQid) return;
  skipBroken(it, "its file is damaged or in a format this phone can't play");
}
function nextIndex(i) {
  if (i + 1 < S.queue.length) return i + 1;
  return S.settings.repeat === 'all' && S.queue.length ? 0 : -1;
}

// ---- listening time and full listens, from the element's own time updates
let lastT = 0, counted = false;
audio.addEventListener('timeupdate', () => {
  const t = currentTrack(), now = audio.currentTime;
  if (t && !audio.paused) {
    const d = now - lastT;
    if (d > 0 && d <= 2.5) histAdd(t.id, d);
    // the native loop jumped back to the start: one more full listen
    if (audio.loop && now + 1 < lastT && lastT > (audio.duration || 0) - 2.5) { histPlay(t.id); emit('loop'); }
  }
  lastT = now;
  if (S.settings.resume) { S.resume = { time: now, qid: loadedQid }; saveKV('resume', 5000); }
  emit('time');
  if ('mediaSession' in navigator && navigator.mediaSession.setPositionState && isFinite(audio.duration) && audio.duration > 0) {
    try { navigator.mediaSession.setPositionState({ duration: audio.duration, playbackRate: audio.playbackRate || 1, position: Math.min(now, audio.duration) }); } catch { /* fine */ }
  }
});
audio.addEventListener('playing', () => { fails = 0; failed.delete((currentTrack() || {}).id); emit('state'); });
audio.addEventListener('pause', () => emit('state'));
audio.addEventListener('error', onError);
// a play counts once the song really starts (a broken song never counts)
let startedQid = null;
audio.addEventListener('playing', () => {
  if (!loadedQid || loadedQid === startedQid) return;
  startedQid = loadedQid;
  const t = currentTrack(); if (!t) return;
  t.playCount = (t.playCount || 0) + 1; t.lastPlayed = Date.now();
  saveTrack(t).catch(() => {});
});
audio.addEventListener('ended', () => {
  const t = currentTrack();
  if (t && !counted) { histPlay(t.id); counted = true; }
  const n = nextIndex(S.queueIndex);
  if (n === -1) { audio.currentTime = 0; emit('state'); return; } // end of the queue
  loadAt(n);
});
// stuck loading for a long time: try the same song once more, then skip it
let stallTimer = null, stallTries = 0;
audio.addEventListener('waiting', () => {
  clearTimeout(stallTimer);
  stallTimer = setTimeout(() => {
    if (audio.paused || audio.readyState >= 3) return;
    const it = currentItem(); if (!it) return;
    if (stallTries++ < 1) loadAt(S.queueIndex, { startAt: audio.currentTime });
    else { stallTries = 0; skipBroken(it, 'it stopped loading'); }
  }, 12000);
});
audio.addEventListener('canplay', () => { clearTimeout(stallTimer); stallTries = 0; });

// ---- lock screen, headphones, car
async function updateSession(t) {
  if (!('mediaSession' in navigator) || !t) return;
  const discreet = S.settings.discreet === 'all' || (S.settings.discreet === 'sounds' && t.kind === 'sound');
  const meta = { title: discreet ? (t.alias || 'M3R4K1') : t.title || 'Untitled', artist: discreet ? '' : t.artist || '', album: discreet ? '' : t.album || '' };
  try { navigator.mediaSession.metadata = new MediaMetadata(meta); } catch { return; }
  if (discreet) return;
  const url = await coverURL(coverKeyOf(t));
  if (url && currentTrack() === t) { try { navigator.mediaSession.metadata = new MediaMetadata({ ...meta, artwork: [{ src: url, sizes: '512x512' }] }); } catch { /* fine */ } }
}
if ('mediaSession' in navigator) {
  const set = (a, fn) => { try { navigator.mediaSession.setActionHandler(a, fn); } catch { /* not supported */ } };
  set('play', () => toggle(true));
  set('pause', () => toggle(false));
  set('nexttrack', () => next());
  set('previoustrack', () => prev());
  set('seekto', (d) => { if (d && isFinite(d.seekTime)) seek(d.seekTime); });
  set('seekbackward', () => seek(Math.max(0, audio.currentTime - 10)));
  set('seekforward', () => seek(audio.currentTime + 10));
}

// ---- what the UI calls
const item = (id) => ({ id, qid: uid() });
export function playList(ids, start = 0, { shuffle = false } = {}) {
  ids = ids.filter((id) => byId.has(id));
  if (!ids.length) return notify('Nothing to play');
  let order = ids.map(item);
  if (shuffle || S.settings.shuffle) {
    const first = order.splice(Math.max(0, start), 1);
    order = [...first, ...shuffleArr(order)];
    start = 0;
  }
  S.queue = order;
  fails = 0;
  return loadAt(Math.max(0, Math.min(start, order.length - 1)));
}
export const playNow = (id) => playList([id], 0);
export function addNext(ids) {
  const at = S.queueIndex + 1;
  S.queue.splice(at, 0, ...ids.filter((id) => byId.has(id)).map(item));
  saveQueue(); emit('queue');
}
export function addToQueue(ids) { S.queue.push(...ids.filter((id) => byId.has(id)).map(item)); saveQueue(); emit('queue'); }
export async function toggle(force) {
  const it = currentItem();
  if (!it) { if (S.queue.length) return loadAt(0); return; }
  if (loadedQid !== it.qid) return loadAt(S.queueIndex, { startAt: S.resume && S.resume.qid === it.qid ? S.resume.time : 0 });
  const play = force === undefined ? audio.paused : force;
  if (play) await playNowSafe(); else audio.pause();
}
export function next() { const n = nextIndex(S.queueIndex); if (n === -1) { audio.pause(); audio.currentTime = 0; emit('state'); return; } return loadAt(n); }
export function prev() { if (audio.currentTime > 3 || S.queueIndex <= 0) { seek(0); return; } return loadAt(S.queueIndex - 1); }
export function jump(i) { return loadAt(i); }
export function seek(sec) { if (!isFinite(sec)) return; try { audio.currentTime = Math.max(0, Math.min(sec, (audio.duration || sec) - 0.2)); } catch { /* not loaded yet */ } emit('time'); }
export function stop() { audio.pause(); audio.removeAttribute('src'); try { audio.load(); } catch { /* fine */ } loadedQid = null; if (srcURL) { URL.revokeObjectURL(srcURL); srcURL = null; } emit('state'); }
export function removeAt(i) {
  if (i < 0 || i >= S.queue.length) return;
  const cur = currentItem();
  S.queue.splice(i, 1);
  if (i === S.queueIndex) { if (S.queue.length) loadAt(Math.min(i, S.queue.length - 1), { autoplay: !audio.paused }); else stop(); }
  else S.queueIndex = cur ? S.queue.indexOf(cur) : -1;
  saveQueue(); emit('queue');
}
export function moveInQueue(from, to) {
  if (from === to || from < 0 || to < 0 || from >= S.queue.length || to >= S.queue.length) return;
  const cur = currentItem();
  const [x] = S.queue.splice(from, 1); S.queue.splice(to, 0, x);
  S.queueIndex = cur ? S.queue.indexOf(cur) : -1;
  saveQueue(); emit('queue');
}
export function clearUpcoming() { S.queue.splice(S.queueIndex + 1); saveQueue(); emit('queue'); }
export function setRepeat(mode) { S.settings.repeat = mode; audio.loop = loopsHere(currentTrack()); saveKV('settings', 100); emit('state'); }
export function setShuffle(on) {
  S.settings.shuffle = on;
  if (on && S.queue.length > S.queueIndex + 2) { const up = S.queue.splice(S.queueIndex + 1); S.queue.push(...shuffleArr(up)); saveQueue(); }
  saveKV('settings', 100); emit('queue'); emit('state');
}
export const isLoaded = () => { const it = currentItem(); return !!it && it.qid === loadedQid; };
// after starting the app: show the last song without playing it
export function restore() { if (currentItem()) { emit('track'); updateSession(currentTrack()); } }
export function refreshLoop() { audio.loop = loopsHere(currentTrack()); }
