// Playback. What this file promises:
// - a song's audio is read from storage only when it plays (no thousands of open files at start)
// - a song that can't play is skipped with a message, never a silent stop
// - looping uses the browser's own loop, which keeps working when the screen is off
// - everything is driven by the audio element's own events, not by timers (Android slows timers down)
import { S, byId, audioBlob, audioSrc, hasAudio, saveKV, saveTrack, coverKeyOf, coverURL, coverBlob, has } from './store.js';
import { NATIVE, nativeSession, nativeWidget, files } from './native.js';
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
// ---- loop rules: forever, N times, or for a while, then stop. Kept by the audio element itself (screen-off safe):
// the element loops on its own; when the rule is met, its loop is switched off so the last pass ends and it stops.
const run = { count: 0, startedAt: Date.now(), finishing: false };
const freshRun = () => { run.count = 0; run.startedAt = Date.now(); run.finishing = false; };
export const loopRule = () => (S.settings.loopRule && typeof S.settings.loopRule === 'object' ? S.settings.loopRule : { kind: 'forever' });
export const wantsLoop = (t) => !!t && (S.settings.repeat === 'one' || (t.kind === 'sound' && S.settings.loopSounds !== false));
const loopsHere = (t) => wantsLoop(t) && !run.finishing && !(sleep && sleep.end === 'track');
function checkRule() {
  const t = currentTrack();
  if (!wantsLoop(t) || run.finishing) return;
  const r = loopRule();
  const met = r.kind === 'times' ? run.count >= r.n - 1 : r.kind === 'time' ? Date.now() - run.startedAt >= r.ms : false;
  if (met) { run.finishing = true; audio.loop = false; emit('loop'); }
}
export function loopStatus() {
  const t = currentTrack();
  if (!wantsLoop(t)) return '';
  const r = loopRule();
  if (r.kind === 'times') return `${Math.min(run.count + 1, r.n)} of ${r.n}`;
  if (r.kind === 'time') { const m = Math.ceil(Math.max(0, r.ms - (Date.now() - run.startedAt)) / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min left` : `${m} min left`; }
  return run.count ? `×${run.count + 1}` : 'forever';
}
export function setLoopRule(rule) {
  S.settings.loopRule = rule;
  const t = currentTrack();
  if (t && !(t.kind === 'sound' && S.settings.loopSounds !== false)) S.settings.repeat = 'one';
  freshRun();
  audio.loop = loopsHere(t);
  saveKV('settings', 100); emit('state'); emit('loop');
}
export function stopLooping() { S.settings.repeat = 'off'; S.settings.loopRule = { kind: 'forever' }; freshRun(); audio.loop = loopsHere(currentTrack()); saveKV('settings', 100); emit('state'); emit('loop'); }

// ---- sleep timer: a time, or the end of this song. Fades out over the last 20 seconds.
let sleep = null;
const SLEEP_FADE = 20000;
export const sleepInfo = () => sleep;
export const sleepLeft = () => (sleep && sleep.end !== 'track' ? Math.max(0, sleep.end - Date.now()) : 0);
export function setSleep(what) {
  sleep = what === 'track' ? { end: 'track' } : { end: Date.now() + what * 60000 };
  audio.volume = 1; amb.volume = ambVol();
  audio.loop = loopsHere(currentTrack());
  emit('sleep');
}
export function clearSleep() { sleep = null; audio.volume = 1; amb.volume = ambVol(); audio.loop = loopsHere(currentTrack()); emit('sleep'); }
function sleepCheck() {
  if (!sleep || sleep.end === 'track') return;
  const left = sleepLeft();
  if (left <= 0) return sleepStop();
  const f = left < SLEEP_FADE ? left / SLEEP_FADE : 1;
  audio.volume = f; amb.volume = ambVol() * f;
}
function sleepStop() {
  sleep = null;
  audio.pause(); amb.pause(); ambWasOn = false;
  audio.volume = 1; amb.volume = ambVol();
  audio.loop = loopsHere(currentTrack());
  notify('Sleep timer · goodnight');
  emit('sleep'); emit('state');
}
setInterval(sleepCheck, 1000); // on screen; with the screen off the audio's own time updates keep it going

// ---- a sound under your music (its own loop and volume)
export const amb = new Audio();
amb.loop = true; amb.preload = 'auto';
let ambId = null, ambURL = null, ambLastT = 0, ambWasOn = false;
const ambVol = () => (S.settings.ambVol == null ? 0.45 : S.settings.ambVol);
export const ambCurrent = () => ambId;
export async function ambPlay(id) {
  const t = byId.get(id);
  const src = t ? await audioSrc(id).catch(() => null) : null;
  if (!src) { notify("This sound's file isn't on this phone."); return; }
  ambStop(true);
  ambURL = src.temp ? src.url : null; ambId = id; ambLastT = 0;
  amb.src = src.url; amb.loop = true; amb.volume = ambVol();
  try { await amb.play(); } catch (e) { if (!(e && e.name === 'AbortError')) notify("Couldn't play that sound."); }
  emit('amb');
}
export function ambStop(quiet) { amb.pause(); amb.removeAttribute('src'); try { amb.load(); } catch { /* fine */ } if (ambURL) { URL.revokeObjectURL(ambURL); ambURL = null; } ambId = null; ambWasOn = false; if (!quiet) emit('amb'); }
export function ambSetVol(v) { S.settings.ambVol = Math.max(0, Math.min(1, v)); amb.volume = ambVol() * (sleep && sleep.end !== 'track' ? Math.min(1, sleepLeft() / SLEEP_FADE) : 1); saveKV('settings', 400); }
export const ambToggle = async () => { if (!ambId) return; if (amb.paused) { try { await amb.play(); } catch { /* fine */ } } else amb.pause(); emit('amb'); };
amb.addEventListener('timeupdate', () => {
  const now = amb.currentTime;
  if (ambId && !amb.paused) {
    const d = now - ambLastT;
    if (d > 0 && d <= 2.5) histAdd(ambId, d);
    if (now + 1 < ambLastT && ambLastT > (amb.duration || 0) - 2.5) histPlay(ambId);
  }
  ambLastT = now;
  sleepCheck();
});
amb.addEventListener('error', () => { if (ambId) { notify("The sound under your music couldn't play."); ambStop(); } });

function saveQueue() { saveKV('queue', 300); }

async function loadAt(i, { autoplay = true, startAt = 0 } = {}) {
  if (i < 0 || i >= S.queue.length) return false;
  const my = ++loading;
  S.queueIndex = i;
  const it = S.queue[i], t = byId.get(it.id);
  saveQueue();
  emit('track');
  if (!t) return skipBroken(it, 'not in the library any more');
  let src = null;
  try { src = await audioSrc(t.id); } catch (e) { src = null; }
  if (my !== loading) { if (src && src.temp) URL.revokeObjectURL(src.url); return false; } // something else was chosen meanwhile
  if (!src) return skipBroken(it, hasAudio(t.id) ? "its file couldn't be read" : 'its file is missing: get it again from your computer');
  const url = src.url;
  const old = srcURL;
  srcURL = src.temp ? url : null; loadedQid = it.qid;
  freshRun();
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
    if (audio.loop && now + 1 < lastT && lastT > (audio.duration || 0) - 2.5) {
      histPlay(t.id); run.count++; emit('loop');
      if (sleep && sleep.end === 'track') { sleep = null; audio.pause(); try { audio.currentTime = 0; } catch { /* fine */ } amb.pause(); notify('Sleep timer · goodnight'); emit('sleep'); }
    }
    checkRule();
  }
  lastT = now;
  sleepCheck();
  if (S.settings.resume) { S.resume = { time: now, qid: loadedQid }; saveKV('resume', 5000); }
  emit('time');
  if (isFinite(audio.duration) && audio.duration > 0) session.position(audio.duration, Math.min(now, audio.duration), audio.playbackRate || 1);
});
audio.addEventListener('playing', () => { fails = 0; failed.delete((currentTrack() || {}).id); emit('state'); });
audio.addEventListener('pause', () => { if (ambId && !amb.paused && !audio.ended) { amb.pause(); ambWasOn = true; emit('amb'); } emit('state'); });
audio.addEventListener('play', () => { if (ambId && ambWasOn && amb.paused) { ambWasOn = false; amb.play().catch(() => {}); emit('amb'); } });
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
  // a loop rule was met: stop here (pressing play starts it over)
  if (run.finishing) {
    const n = run.count + 1;
    freshRun(); audio.loop = loopsHere(t); counted = false;
    try { audio.currentTime = 0; } catch { /* fine */ }
    notify(`Looped ${n === 1 ? 'once' : n + ' times'} · stopped`);
    emit('loopdone'); emit('state');
    return;
  }
  // sleep timer "at the end of this song"
  if (sleep && sleep.end === 'track') { sleep = null; audio.loop = loopsHere(t); amb.pause(); notify('Sleep timer · goodnight'); emit('sleep'); emit('state'); return; }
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

// ---- lock screen, headphones, car. In the Android app this is a media playback service: it shows the
// controls and keeps the app running with the screen off while something plays.
const session = (() => {
  const web = 'mediaSession' in navigator ? navigator.mediaSession : null;
  let lastPos = 0;
  return {
    meta(m) {
      if (NATIVE) return nativeSession.setMetadata(m).catch(() => {});
      if (!web) return;
      try { web.metadata = new MediaMetadata(m); } catch { /* fine */ }
    },
    state(st) {
      if (NATIVE) return nativeSession.setPlaybackState({ playbackState: st }).catch(() => {});
      if (web) try { web.playbackState = st; } catch { /* fine */ }
    },
    position(duration, position, playbackRate) {
      if (NATIVE) { if (Date.now() - lastPos < 4000) return; lastPos = Date.now(); return nativeSession.setPositionState({ duration, position, playbackRate }).catch(() => {}); }
      if (web && web.setPositionState) try { web.setPositionState({ duration, position, playbackRate }); } catch { /* fine */ }
    },
    action(a, fn) {
      if (NATIVE) return nativeSession.setActionHandler({ action: a }, (d) => fn(d || {})).catch(() => {});
      if (web) try { web.setActionHandler(a, fn); } catch { /* not supported */ }
    },
  };
})();
// ---- the home-screen widget (Android): what's playing, and its buttons
const widget = (() => {
  let last = '', meta = { title: '', artist: '', cover: '' }, timer = 0;
  const push = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const playing = !audio.paused || !!(ambId && !amb.paused);
      const o = { ...meta, playing };
      const k = JSON.stringify(o);
      if (k === last) return;
      last = k;
      nativeWidget.update(o).catch(() => {});
    }, 120);
  };
  return {
    meta(m) { if (!nativeWidget) return; meta = { title: m.title || '', artist: m.artist || '', cover: m.cover || '' }; push(); },
    state() { if (nativeWidget) push(); },
  };
})();
if (nativeWidget) {
  nativeWidget.addListener('action', (e) => {
    const a = e && e.action;
    if (a === 'play') toggle(); else if (a === 'next') next(); else if (a === 'prev') prev();
  }).catch(() => {});
  widget.meta({}); // a fresh start: nothing's playing yet
}
const blobDataURL = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => res(null); r.readAsDataURL(b); });
async function updateSession(t) {
  if (!t) return;
  const discreet = S.settings.discreet === 'all' || (S.settings.discreet === 'sounds' && t.kind === 'sound');
  const meta = { title: discreet ? (t.alias || 'M3R4K1') : t.title || 'Untitled', artist: discreet ? '' : t.artist || '', album: discreet ? '' : t.album || '' };
  session.meta(meta);
  const key = coverKeyOf(t);
  if (nativeWidget) {
    let cover = '';
    if (!discreet && key && has.covers.has(key)) cover = await files.path('covers', key).catch(() => '');
    if (currentTrack() === t) widget.meta({ title: meta.title, artist: meta.artist, cover });
  }
  if (discreet) return;
  if (!key) return;
  // the Android notification can't read the app's own addresses: it gets the picture itself (small enough)
  let src = null;
  if (NATIVE) { const b = await coverBlob(key).catch(() => null); if (b && b.size < 1500000) src = await blobDataURL(b); }
  else src = await coverURL(key);
  if (src && currentTrack() === t) session.meta({ ...meta, artwork: [{ src, sizes: '512x512' }] });
}
session.action('play', () => toggle(true));
session.action('pause', () => toggle(false));
session.action('nexttrack', () => next());
session.action('previoustrack', () => prev());
session.action('seekto', (d) => { if (d && isFinite(d.seekTime)) seek(d.seekTime); });
session.action('seekbackward', () => seek(Math.max(0, audio.currentTime - 10)));
session.action('seekforward', () => seek(audio.currentTime + 10));
if (!NATIVE) session.action('stop', () => toggle(false));
// the service runs while something plays (main player or the sound under your music), so the app keeps going with the screen off
const syncSessionState = () => { session.state(!audio.paused || (ambId && !amb.paused) ? 'playing' : currentTrack() ? 'paused' : 'none'); widget.state(); };
audio.addEventListener('play', syncSessionState);
audio.addEventListener('playing', syncSessionState);
audio.addEventListener('pause', () => setTimeout(syncSessionState, 50));
audio.addEventListener('ended', () => setTimeout(syncSessionState, 50));
amb.addEventListener('play', syncSessionState);
amb.addEventListener('pause', () => setTimeout(syncSessionState, 50));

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
export function seek(sec) { if (!isFinite(sec)) return; lastT = Math.max(0, sec); try { audio.currentTime = Math.max(0, Math.min(sec, (audio.duration || sec) - 0.2)); } catch { /* not loaded yet */ } emit('time'); }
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
export function setRepeat(mode) { S.settings.repeat = mode; if (mode !== 'one') S.settings.loopRule = { kind: 'forever' }; freshRun(); audio.loop = loopsHere(currentTrack()); saveKV('settings', 100); emit('state'); }
export function setShuffle(on) {
  S.settings.shuffle = on;
  if (on && S.queue.length > S.queueIndex + 2) { const up = S.queue.splice(S.queueIndex + 1); S.queue.push(...shuffleArr(up)); saveQueue(); }
  saveKV('settings', 100); emit('queue'); emit('state');
}
export const isLoaded = () => { const it = currentItem(); return !!it && it.qid === loadedQid; };
// after starting the app: show the last song without playing it
export function restore() { if (currentItem()) { emit('track'); updateSession(currentTrack()); } }
export function refreshLoop() { audio.loop = loopsHere(currentTrack()); }
