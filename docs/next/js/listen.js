// Listening data and two-way sync. Same data format as the computer app, so the two understand each other.
import { S, byId, saveTrack, saveKV } from './store.js';
import { ymd, uid } from './util.js';
export const hooks = { onListen: null, syncName: () => S.settings.deviceName || 'Phone' };
const syncDirty = (t) => { saveTrack(t).catch(() => {}); };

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
  histVer++; saveKV('history', 4000);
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
  histVer++; saveKV('history', 1000);
  const day = H.days[ymd(d)] || (H.days[ymd(d)] = { s: {}, h: new Array(24).fill(0) });
  day.p = day.p || {};
  day.p[trackId] = (day.p[trackId] || 0) + 1;
  const nk = nightKeyOf(d);
  if (nk) { const n = H.nights[nk] || (H.nights[nk] = { s: 0, t: {}, loops: 0, first: Date.now(), last: Date.now() }); n.loops++; n.last = Date.now(); }
  if (hooks.onListen) hooks.onListen(trackId);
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

// ---------------------------------------------------------------- two-way sync between your own devices
// What travels between your own devices (never to friends, never to a server): this device's own listening per day,
// favourites, playlists and the newest change to each. Sounds stats, goals, code names and the journal only when you turn that on.
const deviceKey = () => { if (!S.settings.deviceKey) { S.settings.deviceKey = uid() + uid(); saveKV('settings', 100); } return S.settings.deviceKey; };
// Notice what changed since the last save and stamp it with the time, so the newest change wins everywhere
let syncSigs = null;
const trackSig = (t) => `${t.favorite ? 1 : 0}|${t.goal || 0}|${t.alias || ''}`;
const plSig = (p) => JSON.stringify([p.name, p.description || '', p.items || [], p.secs || {}, p.smart || null]);
function syncStamp(reset) {
  if (!S.syncDel || typeof S.syncDel !== 'object') S.syncDel = {};
  if (!syncSigs || reset) { syncSigs = { t: new Map(S.tracks.map((t) => [t.id, trackSig(t)])), p: new Map(S.playlists.map((p) => [p.id, plSig(p)])) }; return; }
  const now = Date.now();
  for (const t of S.tracks) { const g = trackSig(t); if (syncSigs.t.get(t.id) !== g) { if (syncSigs.t.has(t.id)) t.syncAt = now; syncSigs.t.set(t.id, g); } }
  const live = new Set();
  for (const p of S.playlists) { live.add(p.id); const g = plSig(p); if (syncSigs.p.get(p.id) !== g) { p.updatedAt = now; syncSigs.p.set(p.id, g); } }
  for (const id of [...syncSigs.p.keys()]) if (!live.has(id)) { S.syncDel[id] = now; syncSigs.p.delete(id); }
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
    v: 1, dev: deviceKey(), name: hooks.syncName(), at: Date.now(), priv, days, th, tr,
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
// devices this one has synced with, newest first
const syncedDevices = () => Object.values(S.remote || {}).sort((a, b) => (b.at || 0) - (a.at || 0));

// something arrived from another device as it is there: not a change made here
const syncSeen = (x) => { if (!syncSigs) return; if (x.items) syncSigs.p.set(x.id, plSig(x)); else syncSigs.t.set(x.id, trackSig(x)); };
export { syncSeen, MOODS, NIGHT_FROM, applySync, dayHours, dayListening, deviceKey, discreetOn, goalTracks, goalsDay, hist, histAdd, histLocal, histPlay, isPrivate, journalSet, lastNight, listensOn, monthCells, nightKeyOf, nightReport, plSig, r1, recentNights, shownTitle, smartMixes, streak, syncPacket, syncStamp, syncedDevices, trackSig };
export const bumpHist = () => { histVer++; };
