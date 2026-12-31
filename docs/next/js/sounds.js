// Sounds & subliminals: the Sounds tab, loop rules, sleep timer, a sound under your music, daily goals and
// streaks, nights, the private journal, code names (discreet mode) and Sounds stats.
// None of this ever shows up on Home or in the main stats: people who don't use sounds never see it.
import { S, byId, saveTrack, saveKV, saveSettings, putAudio, putCover, reindex } from './store.js';
import { makeSortable } from './extras.js';
import { autoShrink } from './storage.js';
import { goalTracks, listensOn, streak, lastNight, recentNights, nightReport, goalsDay, monthCells, dayListening, journalSet, MOODS, hist, isPrivate, dayHours, shownTitle } from './listen.js';
import * as P from './player.js';
import { esc, ic, plural, fmt, ymd, uid, dotGlyph, RAIN, isSound } from './util.js';
import { openLayer, closeTop, actionSheet, toast, renderAll, renderMain, promptSheet, trackCover, hydrate } from './ui.js';
import { roomFor, protectStorage } from './receive.js';

const hrs = (sec) => (sec >= 3600 ? `${(sec / 3600).toFixed(sec >= 36000 ? 0 : 1)} h` : `${Math.round(sec / 60)} min`);
const clockOf = (ts) => { const d = new Date(ts); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const dayName = (key) => { const [y, m, d] = key.split('-').map(Number); const dt = new Date(y, m - 1, d); const yd = new Date(); yd.setDate(yd.getDate() - 1); return key === ymd(new Date()) ? 'Today' : key === ymd(yd) ? 'Yesterday' : dt.toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' }); };
const gdots = (n, goal) => `<span class="gdots">${Array.from({ length: Math.min(goal, 12) }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
let arranging = false;
// your own order (Arrange), then by title for anything new
const byOrder = (a, b) => { const o = S.settings.soundOrder || []; const x = o.indexOf(a.id), y = o.indexOf(b.id); return (x < 0 ? 1e9 : x) - (y < 0 ? 1e9 : y) || byTitle(a, b); };
export function afterSoundsRender() {
  const l = document.getElementById('snd-arrange');
  if (!l) return;
  makeSortable(l, () => {
    S.settings.soundOrder = [...l.querySelectorAll('.row')].map((r) => r.dataset.id);
    saveSettings();
  });
}
const byTitle = (a, b) => (shownTitle(a) || '').localeCompare(shownTitle(b) || '', undefined, { numeric: true, sensitivity: 'base' });
function dotBars(vals, labels, rows = 7) {
  const mx = Math.max(1, ...vals);
  return `<div class="dot-chart" style="grid-template-columns:repeat(${vals.length},1fr)">${vals.map((v, i) => {
    const lit = v > 0 ? Math.max(1, Math.round((v / mx) * rows)) : 0;
    return `<div class="dc-col">${Array.from({ length: rows }, (_, k) => `<i class="${rows - k <= lit ? (rows - k === lit ? 'top' : 'on') : ''}"></i>`).join('')}<span>${esc(labels[i])}</span></div>`;
  }).join('')}</div>`;
}

// ---------------------------------------------------------------- the Sounds tab
function goalsCard(inner) {
  const gs = goalTracks();
  if (!gs.length) return '';
  const key = ymd(new Date()), st = streak();
  const done = gs.filter((t) => listensOn(key, t.id) >= t.goal).length;
  return `<div class="${inner ? 'goals-inner' : 'day-card goals-card'}">${inner ? '' : `<div class="dc-head"><span class="label">Today's goals · ${done}/${gs.length}</span><span class="streak"><b class="dot">${st.days}</b><span>day${st.days === 1 ? '' : 's'} in a row</span></span></div>`}
    ${gs.map((t) => { const n = listensOn(key, t.id); return `<div class="goal-row ${n >= t.goal ? 'done' : ''}" data-play-id="${t.id}">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${n >= t.goal ? 'done for today' : `${n} of ${t.goal} today`}</div></div>${gdots(n, t.goal)}</div>`; }).join('')}</div>`;
}
function nightCard(ln) {
  if (!ln) return '';
  return `<div class="day-card night-card" data-act="sound-stats"><div class="dc-head"><span class="label">Last night</span><span class="label">${clockOf(ln.from)} – ${clockOf(ln.to)}</span></div>
    <div class="nc-big"><b class="dot">${hrs(ln.sec)}</b><span>${plural(ln.loops, 'loop')}</span></div>
    <div class="nc-top">${ln.top.map(([id, sec]) => `<span class="jr-chip">${esc(shownTitle(byId.get(id)))} · ${hrs(sec)}</span>`).join('')}</div></div>`;
}
function todayRow() {
  const ln = lastNight();
  const fresh = ln && ln.key === ymd(new Date());
  const g = goalsCard();
  return g || fresh ? `<div class="today-row">${g}${fresh ? nightCard(ln) : ''}</div>` : '';
}
export function soundsView() {
  const list = S.tracks.filter(isSound);
  const cur = P.currentTrack(), playingId = cur && !P.audio.paused ? cur.id : null, ambId = P.ambCurrent();
  const sub = `${plural(list.length, 'sound')} · ${S.settings.loopSounds !== false ? 'they loop until you stop them' : 'looping is off'}`;
  let html = `<div class="view-head"><div class="view-kicker"><span class="reddot"></span>Ambience</div><h1 class="view-title">Sounds</h1><div class="view-sub">${sub}</div></div>`;
  html += `<div class="home-acts"><button class="btn primary" data-act="sound-add">${ic.plus} Add sounds</button><button class="btn" data-act="sound-stats">${ic.chart || ic.library} Sounds stats</button>${list.length > 1 ? `<button class="btn ${arranging ? 'primary' : ''}" data-act="sound-arrange">${arranging ? `${ic.check} Done` : 'Arrange'}</button>` : ''}</div>`;
  if (arranging) {
    const ordered = list.slice().sort(byOrder);
    return html + `<p class="hint" style="margin:0 8px 10px">Hold ⋮⋮ and drag to put your sounds in your own order.</p><div class="list" id="snd-arrange">${ordered.map((t, i) => `<div class="row" data-id="${t.id}" data-idx="${i}">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${esc((t.genre || '').trim() || 'Other')}</div></div><span class="drag" data-drag aria-label="Hold and drag to move">⋮⋮</span></div>`).join('')}</div>`;
  }
  if (ambId && byId.get(ambId)) html += `<div class="amb-bar"><span class="label">Under your music</span><b>${esc(shownTitle(byId.get(ambId)))}</b><input type="range" min="0" max="100" value="${Math.round((S.settings.ambVol == null ? 0.45 : S.settings.ambVol) * 100)}" data-amb-vol aria-label="Volume of the sound under your music" /><button class="icon-btn" data-act="amb-stop" aria-label="Stop the sound under your music">${ic.x}</button></div>`;
  html += todayRow();
  if (!list.length) {
    return html + `<div class="empty"><div class="e-icon">${dotGlyph(RAIN, '')}</div><h3>No sounds yet</h3><p>Add rain, ocean, subliminals or any ambience files. They stay apart from your music and loop until you stop them. A song can become a sound too: its ⋯ menu → Move to Sounds.</p></div>`;
  }
  // grouped by category (the genre), the way the old app's Sounds page started out
  const groups = new Map();
  for (const t of list) { const g = (t.genre || '').trim() || 'Other'; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(t); }
  const names = [...groups.keys()].sort((a, b) => (a === 'Other') - (b === 'Other') || a.localeCompare(b));
  for (const g of names) {
    if (names.length > 1) html += `<div class="section-label"><span class="label">${esc(g)}</span></div>`;
    html += `<div class="pgrid">${groups.get(g).sort(byOrder).map((t) => {
      const on = playingId === t.id, under = ambId === t.id;
      return `<div class="pcard scard ${cur && cur.id === t.id ? 'playing' : ''}" data-sound="${t.id}">${trackCover(t)}
        <button class="s-play ${on ? 'on' : ''}" aria-label="${on ? 'Pause' : 'Play'}">${on ? ic.pause : ic.play}</button>
        <div class="p-name">${esc(shownTitle(t))}</div><div class="p-sub">${t.duration ? fmt(t.duration) : ''}${t.goal ? ` · goal ${t.goal}/day` : ''}${under ? ' · under music' : ''}</div>
        <button class="icon-btn s-more" data-smore="${t.id}" aria-label="More">${ic.more}</button></div>`;
    }).join('')}</div>`;
  }
  return html;
}
export function toggleSound(id) {
  const cur = P.currentTrack();
  if (cur && cur.id === id && P.isLoaded()) return P.toggle();
  P.playNow(id);
}
// clicks on the Sounds tab (and the goal rows / night card wherever they show)
export function soundsClick(e) {
  const more = e.target.closest('[data-smore]');
  if (more) { const t = byId.get(more.dataset.smore); if (t) soundMenu(t); return true; }
  const card = e.target.closest('[data-sound]');
  if (card) { toggleSound(card.dataset.sound); return true; }
  const pid = e.target.closest('[data-play-id]');
  if (pid) { P.playNow(pid.dataset.playId); return true; }
  const a = e.target.closest('[data-act]');
  if (!a) return false;
  if (a.dataset.act === 'sound-stats') { soundStatsSheet(); return true; }
  if (a.dataset.act === 'sound-add') { addFromPhone({ asSound: true }); return true; }
  if (a.dataset.act === 'sound-arrange') { arranging = !arranging; renderMain(); return true; }
  if (a.dataset.act === 'amb-stop') { P.ambStop(); renderMain(); return true; }
  return false;
}
export function soundsInput(e) {
  if (e.target.matches('[data-amb-vol]')) { P.ambSetVol(+e.target.value / 100); return true; }
  return false;
}
function soundMenu(t) {
  actionSheet(`${trackCover(t, 'xs')}<div class="t-text" style="min-width:0"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">Sound</div></div>`, [
    { label: 'Play', icon: ic.play, act: () => P.playNow(t.id) },
    ...trackExtras(t),
  ]);
}

// ---------------------------------------------------------------- menu items for any song or sound
export function trackExtras(t) {
  const items = [];
  items.push({ label: 'Loop, then stop…', icon: ic.repeat1, act: () => loopSheet(t.id) });
  if (isSound(t)) {
    const under = P.ambCurrent() === t.id;
    items.push({ label: under ? 'Stop playing it under your music' : 'Play under your music', icon: ic.rain || ic.play, act: () => { if (under) P.ambStop(); else P.ambPlay(t.id).then(() => toast('Playing under your music · volume on the Sounds tab', 3000)); renderMain(); } });
  }
  items.push({ label: t.goal ? `Daily goal · ${t.goal} a day` : 'Daily goal…', icon: ic.target || ic.check, act: () => goalSheet([t.id]) });
  items.push({ label: (t.alias || '').trim() ? `Code name · ${t.alias.trim()}` : 'Code name…', icon: ic.eyeOff || ic.edit, act: () => aliasSheet(t) });
  items.push({ label: isSound(t) ? 'Move to Music' : 'Move to Sounds', icon: isSound(t) ? ic.library : ic.rain || ic.library, act: () => setKind([t.id], isSound(t) ? 'music' : 'sound') });
  return items;
}
export function setKind(ids, kind) {
  for (const id of ids) { const t = byId.get(id); if (!t) continue; if (kind === 'sound') t.kind = 'sound'; else delete t.kind; t.syncAt = Date.now(); saveTrack(t).catch(() => {}); }
  P.refreshLoop();
  renderAll();
  toast(`${ids.length === 1 ? 'Moved' : `${ids.length} moved`} to ${kind === 'sound' ? 'Sounds' : 'Music'}`);
}
export function goalSheet(ids) {
  const t = byId.get(ids[0]), cur = t && t.goal;
  const set = (n) => {
    for (const id of ids) { const x = byId.get(id); if (!x) continue; if (n) x.goal = n; else delete x.goal; x.syncAt = Date.now(); saveTrack(x).catch(() => {}); }
    renderMain(); toast(n ? `Daily goal: ${n} listen${n === 1 ? '' : 's'} a day` : 'Daily goal off');
  };
  actionSheet('<span class="label">Listens a day · counts on the Sounds tab</span>', [...[1, 2, 3, 5, 7, 10].map((n) => ({ label: `${cur === n ? '● ' : ''}${n} a day`, icon: ic.check, act: () => set(n) })), ...(cur ? ['-', { label: 'No daily goal', icon: ic.x, act: () => set(0) }] : [])]);
}
export async function aliasSheet(t) {
  const v = await promptSheet('Code name', t.alias || '', 'Shown instead of the title in discreet mode', 'Save');
  if (v === null) return;
  if (v) t.alias = v; else delete t.alias;
  t.syncAt = Date.now();
  await saveTrack(t).catch(() => {});
  renderAll();
  toast(v ? (S.settings.discreet && S.settings.discreet !== 'off' ? `Shown as “${v}”` : `Code name saved. Turn on discreet mode in More to use it`) : 'Code name removed', 3200);
}

// ---------------------------------------------------------------- loop rules and the sleep timer
const LOOP_CHOICES = [
  ['Forever', { kind: 'forever' }], ['3 times', { kind: 'times', n: 3 }], ['5 times', { kind: 'times', n: 5 }], ['10 times', { kind: 'times', n: 10 }], ['21 times', { kind: 'times', n: 21 }],
  ['30 minutes', { kind: 'time', ms: 1800000 }], ['1 hour', { kind: 'time', ms: 3600000 }], ['3 hours', { kind: 'time', ms: 10800000 }], ['8 hours (all night)', { kind: 'time', ms: 28800000 }],
];
export function loopLabel() { const s = P.loopStatus(); return s ? `Loop · ${s}` : 'Loop'; }
export function loopSheet(trackId) {
  const cur = P.currentTrack();
  const active = cur && P.wantsLoop(cur);
  const same = (r) => JSON.stringify(P.loopRule()) === JSON.stringify(r);
  actionSheet('<span class="label">Loop, then stop · works with the screen off</span>', [
    ...LOOP_CHOICES.map(([label, r]) => ({ label: `${active && same(r) ? '● ' : ''}${label}`, icon: ic.repeat1, act: async () => {
      if (trackId && (!cur || cur.id !== trackId)) await P.playNow(trackId);
      P.setLoopRule(r);
      toast(`Looping ${label.toLowerCase()}${r.kind !== 'forever' ? ', then it stops' : ''}`, 2600);
    } })),
    ...(S.settings.repeat === 'one' ? ['-', { label: 'Stop looping', icon: ic.x, act: () => { P.stopLooping(); toast('Looping off'); } }] : []),
  ]);
}
export function sleepLabel() {
  const s = P.sleepInfo();
  if (!s) return 'Sleep timer';
  if (s.end === 'track') return 'Stops after this';
  const sec = Math.ceil(P.sleepLeft() / 1000);
  return `Sleep ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}
export function sleepSheet() {
  const s = P.sleepInfo();
  actionSheet(`<span class="label">${s ? esc(sleepLabel()) : 'Stop playing in…'}</span>`, [
    ...[15, 30, 45, 60, 90].map((m) => ({ label: `${m} minutes`, icon: ic.moon || ic.pause, act: () => { P.setSleep(m); toast(`Sleep timer: ${m} min`, 1600); } })),
    { label: 'At the end of this song or sound', icon: ic.moon || ic.pause, act: () => { P.setSleep('track'); toast('Stopping after this one', 1600); } },
    ...(s ? ['-', { label: 'Turn the timer off', icon: ic.x, act: () => { P.clearSleep(); toast('Sleep timer off', 1200); } }] : []),
  ]);
}

// ---------------------------------------------------------------- Sounds stats: goals, streaks, nights, journal, time with sounds
function statsRange(period) {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth();
  if (period === 'month') return [ymd(new Date(y, m, 1)), ymd(d), d.toLocaleString('en', { month: 'long' })];
  if (period === 'lastmonth') return [ymd(new Date(y, m - 1, 1)), ymd(new Date(y, m, 0)), new Date(y, m - 1, 1).toLocaleString('en', { month: 'long' })];
  if (period === 'year') return [`${y}-01-01`, ymd(d), String(y)];
  if (/^\d{4}$/.test(period)) return [`${period}-01-01`, `${period}-12-31`, period];
  return [null, null, 'All time'];
}
function soundTime(fromKey, toKey) {
  const r = { sec: 0, tracks: new Map(), hours: new Array(24).fill(0), activeDays: 0 };
  for (const [key, day] of Object.entries(hist().days)) {
    if ((fromKey && key < fromKey) || (toKey && key > toKey)) continue;
    let daySec = 0;
    for (const [id, sec] of Object.entries(day.s || {})) {
      if (!isPrivate(byId.get(id))) continue;
      r.sec += sec; daySec += sec;
      r.tracks.set(id, (r.tracks.get(id) || 0) + sec);
    }
    dayHours(day, 'sub').forEach((v, i) => { r.hours[i] += v; });
    if (daySec > 30) r.activeDays++;
  }
  r.top = [...r.tracks.entries()].sort((a, b) => b[1] - a[1]).filter(([id]) => byId.has(id)).slice(0, 10);
  return r;
}
let calYM = null, period = 'month', jrTimer = 0;
function calendar() {
  const now = new Date();
  if (!calYM) calYM = [now.getFullYear(), now.getMonth()];
  const [y, m] = calYM;
  const label = new Date(y, m, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' });
  const atNow = y === now.getFullYear() && m === now.getMonth();
  return `<div class="day-card cal-card"><div class="dc-head"><span class="label">${esc(label)}</span><span class="cal-nav"><button class="icon-btn" data-cal="-1" aria-label="Previous month">${ic.back}</button><button class="icon-btn" data-cal="1" aria-label="Next month" ${atNow ? 'disabled' : ''}>${ic.next}</button></span></div>
    <div class="cal-grid">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="cal-dow">${d}</span>`).join('')}
      ${monthCells(y, m).map((c) => (c ? `<button class="cal-cell ${c.state} ${c.today ? 'today' : ''}" ${c.future ? 'disabled' : `data-day="${c.key}"`}>${c.d}${c.night ? '<i class="cn"></i>' : ''}${c.journal ? '<i class="cj"></i>' : ''}</button>` : '<span></span>')).join('')}</div>
    <div class="cal-key"><span><i class="k full"></i>all goals</span><span><i class="k part"></i>some</span><span><i class="k heard"></i>listened</span><span><i class="k cn"></i>night</span><span><i class="k cj"></i>journal</span></div></div>`;
}
function daily() {
  const gs = goalTracks(), st = streak(), key = ymd(new Date());
  const j = (S.journal || {})[key] || {};
  const ns = recentNights(14), vals = ns.map((n) => (n.r ? n.r.sec : 0)), ln = lastNight();
  const past = Object.entries(S.journal || {}).filter(([k]) => k !== key).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 10);
  return `<div class="day-card"><div class="dc-head"><span class="label">${gs.length ? 'Streak' : 'Daily goals'}</span></div>
      ${gs.length ? `<div class="nc-big"><b class="dot">${st.days}</b><span>day${st.days === 1 ? '' : 's'} in a row${st.today ? ' · today done' : ''} · best ${st.best}</span></div>${goalsCard(true)}`
        : '<p class="hint" style="margin:0">Give a subliminal, a sound or a song a daily goal (its ⋯ menu → Daily goal), like 3 listens a day. Your streak counts here.</p>'}</div>
    ${calendar()}
    <div class="day-card"><div class="dc-head"><span class="label">Last 14 nights</span>${vals.some((v) => v) ? `<span class="label">${hrs(vals.reduce((a, b) => a + b, 0))}</span>` : ''}</div>
      ${vals.some((v) => v) ? dotBars(vals, ns.map((n, i) => (i % 3 === 1 ? n.key.slice(8) : ''))) + (ln ? `<div class="nc-big small"><b class="dot">${hrs(ln.sec)}</b><span>${ln.key === key ? 'last night' : 'night before ' + dayName(ln.key).toLowerCase()} · ${plural(ln.loops, 'loop')}</span></div>` : '')
        : '<p class="hint" style="margin:0">When something plays between 22:00 and 07:00, the night shows up here.</p>'}</div>
    <div class="section-label"><span class="label">Journal · on your devices only</span></div>
    <div class="day-card"><div class="dc-head"><span class="label">Today · how do you feel?</span></div>
      <div class="moods">${[1, 2, 3, 4, 5].map((n) => `<button class="mood ${j.mood === n ? 'on' : ''}" data-mood="${n}"><b class="dot">${n}</b><span>${MOODS[n]}</span></button>`).join('')}</div>
      <textarea class="jr-note" data-jr="${key}" placeholder="Anything you noticed today: changes, dreams, mood, energy…">${esc(j.note || '')}</textarea></div>
    ${past.map(([k, e]) => `<div class="jr-entry" data-day="${k}"><div class="jr-date"><b>${esc(dayName(k))}</b>${e.mood ? `<span class="jr-mood">${e.mood} · ${MOODS[e.mood]}</span>` : ''}</div>${e.note ? `<p>${esc(e.note.length > 200 ? e.note.slice(0, 200) + '…' : e.note)}</p>` : ''}</div>`).join('')}`;
}
function timeWithSounds() {
  const y = String(new Date().getFullYear());
  const years = [...new Set(Object.keys(hist().days).map((k) => k.slice(0, 4)))].filter((x) => x !== y).sort().reverse();
  const chips = [['month', 'This month'], ['lastmonth', 'Last month'], ['year', y], ...years.map((x) => [x, x]), ['all', 'All time']];
  const [from, to, label] = statsRange(period);
  const r = soundTime(from, to);
  const head = `<div class="section-label"><span class="label">Time with sounds</span></div><div class="chips st-chips">${chips.map(([k, l]) => `<button class="chip ${period === k ? 'on' : ''}" data-psp="${k}">${l}</button>`).join('')}</div>`;
  if (r.sec < 60) return head + `<p class="hint" style="padding:0 8px 30px">Nothing from sounds or subliminals ${label === 'All time' ? 'yet' : 'in ' + esc(label)}.</p>`;
  return head + `<div class="wr-hero"><span class="label">${esc(label)}</span><div class="wr-big">${hrs(r.sec)}</div><span class="wr-sub">with sounds and subliminals · ${plural(r.tracks.size, 'track')} · ${plural(r.activeDays, 'day')}</span></div>
    <div class="section-label"><span class="label">By hour</span></div><div class="wr-panel">${dotBars(r.hours, r.hours.map((_, h) => (h % 6 === 0 ? String(h) : '')))}</div>
    <div class="section-label"><span class="label">Most played</span></div><div class="list" style="padding-bottom:30px">${r.top.map(([id, sec], i) => { const t = byId.get(id); return `<div class="row" data-play-id="${id}"><span class="wr-n">${i + 1}</span>${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${listensTotal(id)} listens</div></div><span class="wr-t">${hrs(sec)}</span></div>`; }).join('')}</div>`;
}
const listensTotal = (id) => Object.values(hist().days).reduce((n, d) => n + ((d.p && d.p[id]) || 0), 0);
export function soundStatsSheet() {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-ps="close" aria-label="Close">${ic.down}</button><span class="label">Sounds stats</span><span style="width:40px"></span></div><div id="ps-daily" class="daily"></div><div id="ps-sub"></div>`, { type: 'full', onClose: () => { renderMain(); } });
  const drawDaily = () => { el.querySelector('#ps-daily').innerHTML = daily(); hydrate(el); };
  const drawSub = () => { el.querySelector('#ps-sub').innerHTML = timeWithSounds(); hydrate(el); };
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-ps="close"]')) return closeTop();
    const c = e.target.closest('[data-psp]'); if (c) { period = c.dataset.psp; return drawSub(); }
    const cal = e.target.closest('[data-cal]');
    if (cal) { const now = new Date(); let [y, m] = calYM || [now.getFullYear(), now.getMonth()]; m += +cal.dataset.cal; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } calYM = [y, m]; const cc = el.querySelector('.cal-card'); if (cc) cc.outerHTML = calendar(); return; }
    const dd = e.target.closest('[data-day]'); if (dd) return daySheet(dd.dataset.day, drawDaily);
    const md = e.target.closest('[data-mood]');
    if (md) { const key = ymd(new Date()), n = +md.dataset.mood; journalSet(key, { mood: ((S.journal || {})[key] || {}).mood === n ? 0 : n }); saveKV('journal', 200); el.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('on', +b.dataset.mood === ((S.journal || {})[key] || {}).mood)); return; }
    const p = e.target.closest('[data-play-id]'); if (p) return P.playNow(p.dataset.playId);
  });
  el.addEventListener('input', (e) => {
    if (e.target.dataset && e.target.dataset.jr) { journalSet(e.target.dataset.jr, { note: e.target.value }); clearTimeout(jrTimer); jrTimer = setTimeout(() => saveKV('journal', 0), 400); }
  });
  drawDaily(); drawSub();
}
function daySheet(key, redraw) {
  const j = (S.journal || {})[key] || {};
  const heard = dayListening(key), night = nightReport(key), g = goalsDay(key);
  const el = openLayer(`<h2 class="sheet-title">${esc(dayName(key))}</h2>
    ${g.goals ? `<p class="hint" style="margin:0 4px 10px">Goals: ${g.met} of ${g.goals} met</p>` : ''}
    ${heard.length ? `<div class="list">${heard.map((h) => `<div class="row" data-play-id="${h.t.id}">${trackCover(h.t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(h.t))}</div><div class="t-artist">${hrs(h.sec)}${h.plays ? ` · ${h.plays}×` : ''}</div></div></div>`).join('')}</div>` : '<p class="hint" style="margin:0 4px">No sounds or subliminals that day.</p>'}
    ${night ? `<p style="margin:12px 4px 0;color:var(--text-2)">The night before: ${hrs(night.sec)} · ${plural(night.loops, 'loop')} · ${clockOf(night.from)} – ${clockOf(night.to)}</p>` : ''}
    <div class="moods" style="margin-top:16px">${[1, 2, 3, 4, 5].map((n) => `<button class="mood ${j.mood === n ? 'on' : ''}" data-dmood="${n}"><b class="dot">${n}</b><span>${MOODS[n]}</span></button>`).join('')}</div>
    <textarea class="jr-note" data-dnote placeholder="How was this day?">${esc(j.note || '')}</textarea>
    <div class="foot-btns"><button class="btn primary" data-x="done">Done</button></div>`, { onClose: () => redraw && redraw() });
  el.addEventListener('click', (e) => {
    const md = e.target.closest('[data-dmood]');
    if (md) { const n = +md.dataset.dmood; journalSet(key, { mood: ((S.journal || {})[key] || {}).mood === n ? 0 : n }); saveKV('journal', 200); el.querySelectorAll('[data-dmood]').forEach((b) => b.classList.toggle('on', +b.dataset.dmood === ((S.journal || {})[key] || {}).mood)); }
    const p = e.target.closest('[data-play-id]'); if (p) P.playNow(p.dataset.playId);
    if (e.target.closest('[data-x="done"]')) closeTop();
  });
  el.querySelector('[data-dnote]').addEventListener('input', (e) => { journalSet(key, { note: e.target.value }); clearTimeout(jrTimer); jrTimer = setTimeout(() => saveKV('journal', 0), 400); });
}

// ---------------------------------------------------------------- adding files from this phone (sounds or songs)
function probeDuration(blob) {
  return new Promise((resolve) => {
    const a = new Audio(), url = URL.createObjectURL(blob);
    const done = (v) => { clearTimeout(timer); URL.revokeObjectURL(url); a.removeAttribute('src'); resolve(v); };
    const timer = setTimeout(() => done(0), 8000);
    a.preload = 'metadata';
    a.onloadedmetadata = () => done(isFinite(a.duration) ? a.duration : 0);
    a.onerror = () => done(-1);
    a.src = url;
  });
}
let tagLib = null;
function readTags(file) {
  if (!tagLib) tagLib = new Promise((res) => { if (window.jsmediatags) return res(window.jsmediatags); const s = document.createElement('script'); s.src = '../vendor/jsmediatags.min.js'; s.onload = () => res(window.jsmediatags || null); s.onerror = () => res(null); document.head.appendChild(s); });
  return tagLib.then((lib) => (lib ? new Promise((res) => { try { lib.read(file, { onSuccess: (r) => res(r.tags || {}), onError: () => res({}) }); } catch { res({}); } setTimeout(() => res({}), 6000); }) : {}));
}
export function addFromPhone({ asSound = false } = {}) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.multiple = true; inp.accept = 'audio/*,.mp3,.m4a,.flac,.ogg,.opus,.wav,.aac';
  inp.onchange = async () => {
    const files = [...(inp.files || [])];
    if (!files.length) return;
    protectStorage();
    let added = 0;
    const bad = [];
    // a progress sheet, so adding a lot of songs never looks stuck
    const what = asSound ? 'sound' : 'song';
    const el = openLayer(`<h2 class="sheet-title">Adding ${plural(files.length, what)}</h2><div class="rx-count dot" id="ad-count" style="font-size:40px;text-align:center">0/${files.length}</div><div class="dotbar accent storage-bar" id="ad-bar"><div class="db-base"></div><div class="db-fill"></div></div><p class="hint" id="ad-title" style="text-align:center;min-height:1.4em"></p><p class="hint" style="text-align:center">Keep M3R4K1 open until it's done.</p>`);
    let n = 0;
    const step = (name) => { n++; const c = el.querySelector('#ad-count'); if (c) c.textContent = `${n}/${files.length}`; const b = el.querySelector('#ad-bar'); if (b) b.style.setProperty('--fill', `${(n / files.length) * 100}%`); const t = el.querySelector('#ad-title'); if (t) t.textContent = name; };
    for (const f of files) {
      step(f.name);
      if (!(await roomFor(f.size))) { toast("Your phone is almost full. Stopped so Chrome doesn't start deleting saved data.", 5000); break; }
      const dur = await probeDuration(f);
      if (dur < 0) { bad.push(f.name); continue; }
      const id = uid();
      const name = f.name.replace(/\.[^.]+$/, '');
      const ext = (f.name.match(/\.([^.]+)$/) || [, ''])[1].toUpperCase();
      const t = { id, title: name, artist: '', format: ext || 'Audio', duration: dur, audioSize: f.size, source: 'phone', addedAt: Date.now(), playCount: 0 };
      if (asSound) t.kind = 'sound';
      else {
        const tags = await readTags(f);
        if (tags.title) t.title = String(tags.title); if (tags.artist) t.artist = String(tags.artist); if (tags.album) t.album = String(tags.album);
        if (tags.genre) t.genre = String(tags.genre); if (tags.year) t.year = String(tags.year);
        if (tags.picture && tags.picture.data) { try { await putCover(id, new Blob([new Uint8Array(tags.picture.data)], { type: tags.picture.format || 'image/jpeg' })); } catch { /* the song matters more */ } }
      }
      try {
        await putAudio(id, new Blob([f], { type: f.type || 'audio/mpeg' }));
        await saveTrack(t);
        S.tracks.push(t); added++;
      } catch { bad.push(f.name); }
    }
    reindex();
    if (el.isConnected) closeTop();
    renderAll();
    toast(`${added ? `Added ${plural(added, asSound ? 'sound' : 'song')}` : 'Nothing added'}${bad.length ? ` · ${bad.length} couldn't be read` : ''}`, 3500);
    if (added) autoShrink();
  };
  inp.click();
}
