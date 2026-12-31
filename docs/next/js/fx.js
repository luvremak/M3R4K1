// Sound and light: the equalizer, Glyph mode (the whole screen dances in dots) and the Glyph border
// (dots all around the edge of the screen that light up with the music, like the lights on a Nothing phone).
// The equalizer is only wired in once you turn it on. Glyph only listens to a copy of the sound.
import { S, saveSettings } from './store.js';
import * as P from './player.js';
import { shownTitle } from './listen.js';
import { esc, ic } from './util.js';
import { openLayer, closeTop, toast, trackCover, hydrate } from './ui.js';

const audio = P.audio;

// ---------------------------------------------------------------- equalizer
const EQ_FREQS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
export const EQ_PRESETS = {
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
export function eqSettings() {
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
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
    } catch (err) { this.ok = false; console.warn('Web Audio unavailable', err); }
  },
  // Glyph only listens: a copy of the sound; the music itself plays exactly as before
  listen() {
    if (this.routed) return true;
    try {
      const ctx = this.context();
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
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
// once the music goes through the equalizer, its engine must never sleep while music plays (screen off too)
const wake = () => { if (snd.ctx && snd.ctx.state !== 'running' && !audio.paused) snd.ctx.resume().catch(() => {}); };
audio.addEventListener('play', () => { if (eqSettings().on) snd.route(); wake(); if (glyphOn()) { snd.listen(); loop(); } });
audio.addEventListener('playing', wake);
audio.addEventListener('timeupdate', () => { if (snd.routed) wake(); });
document.addEventListener('visibilitychange', () => { wake(); if (!document.hidden && glyphOn()) loop(); });
export function initFx() { if (eqSettings().on && !audio.paused) snd.route(); drawBorderSetting(); }
function setEq(patch) { S.settings.eq = { ...eqSettings(), ...patch }; if (S.settings.eq.on) snd.route(); snd.apply(); saveSettings(); }
export function eqLabel() { const e = eqSettings(); return e.on ? (EQ_PRESETS[e.preset] ? EQ_PRESETS[e.preset][0] : 'Custom') : 'Equalizer'; }
export function eqSheet(onDone) {
  const el = openLayer(`<h2 class="sheet-title">Sound</h2><div id="eq-body"></div>
    <div class="foot-btns"><button class="btn" data-x="reset">Reset</button><button class="btn primary" data-x="done">Done</button></div>`, { onClose: () => onDone && onDone() });
  const draw = () => {
    const e = eqSettings();
    el.querySelector('#eq-body').innerHTML = `
      <div class="set-row" style="border:none;padding-top:0"><div class="sl"><b>Equalizer</b><span>Shapes your songs. If music ever stops with the screen off while it's on, turn it off and tell me.</span></div><button class="toggle ${e.on ? 'on' : ''}" data-eq="toggle" aria-label="Equalizer"></button></div>
      <div class="eq-presets">${Object.entries(EQ_PRESETS).map(([k, [l]]) => `<button class="chip ${e.on && e.preset === k ? 'on' : ''}" data-eqp="${k}">${l}</button>`).join('')}${e.preset === 'custom' && e.on ? '<button class="chip on">Custom</button>' : ''}</div>
      <div class="eq-bands ${e.on ? '' : 'off'}">${EQ_FREQS.map((f, i) => `<div class="eq-band"><span class="eq-db">${e.gains[i] > 0 ? '+' : ''}${e.gains[i]}</span><input type="range" class="eq-v" min="-12" max="12" step="1" value="${e.gains[i]}" data-band="${i}" aria-label="${f} Hz" /><span class="eq-f">${f >= 1000 ? f / 1000 + 'k' : f}</span></div>`).join('')}</div>
      <div class="eq-bass ${e.on ? '' : 'off'}"><div class="sl"><b>Bass boost</b><span class="hint">Extra low end on top</span></div><input type="range" min="0" max="12" step="1" value="${e.bass}" data-bass="1" aria-label="Bass boost" /><span class="eq-bass-n">+${e.bass}</span></div>
      ${snd.ok ? '' : '<p class="hint">The equalizer isn\'t available here.</p>'}`;
  };
  draw();
  el.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-eq="toggle"]')) { setEq({ on: !eqSettings().on }); return draw(); }
    const p = ev.target.closest('[data-eqp]');
    if (p) { setEq({ on: true, preset: p.dataset.eqp, gains: EQ_PRESETS[p.dataset.eqp][1].slice() }); return draw(); }
    if (ev.target.closest('[data-x="reset"]')) { setEq({ preset: 'flat', gains: EQ_PRESETS.flat[1].slice(), bass: 0 }); return draw(); }
    if (ev.target.closest('[data-x="done"]')) closeTop();
  });
  el.addEventListener('input', (ev) => {
    const b = ev.target.closest('[data-band]');
    if (b) {
      const g = eqSettings().gains.slice(); g[+b.dataset.band] = +b.value;
      setEq({ on: true, preset: 'custom', gains: g });
      b.parentElement.querySelector('.eq-db').textContent = (+b.value > 0 ? '+' : '') + b.value;
      el.querySelectorAll('.eq-presets .chip').forEach((c) => c.classList.remove('on'));
      el.querySelector('.eq-bands').classList.remove('off');
      return;
    }
    if (ev.target.closest('[data-bass]')) { setEq({ on: true, bass: +ev.target.value }); el.querySelector('.eq-bass-n').textContent = '+' + ev.target.value; el.querySelector('.eq-bass').classList.remove('off'); }
  });
  el.addEventListener('change', () => draw());
}

// ---------------------------------------------------------------- what the music looks like (32 bands, smoothed)
const gv = { bands: new Float32Array(32), peaks: new Float32Array(32), hist: new Float32Array(48), energy: 0 };
function sample() {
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
    // no sound data (paused, or not shared): a calm breathing pattern
    const t = performance.now() / 1000, playing = !audio.paused;
    for (let i = 0; i < N; i++) {
      const v = playing ? 0.18 + 0.16 * Math.sin(t * 2.2 + i * 0.45) * Math.sin(t * 0.9 + i * 0.13) + 0.08 * Math.sin(t * 5 + i) : 0.02;
      gv.bands[i] += (Math.max(0, v) - gv.bands[i]) * 0.2;
    }
  }
  for (let i = 0; i < N; i++) gv.peaks[i] = Math.max(gv.peaks[i] - 0.01, gv.bands[i]);
  let e = 0; for (let i = 0; i < N; i++) e += gv.bands[i]; e /= N;
  gv.energy = e;
  gv.hist.copyWithin(0, 1); gv.hist[gv.hist.length - 1] = Math.min(1, e * 1.6);
}
const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#d71921';

// dots all around the edge of a w×h area with rounded corners; lit by the music
// (bass at the bottom middle, highs at the top middle, mirrored left and right)
function drawBorder(g, W, H, { inset, gap, r, radius, dim = 'rgba(255,255,255,.07)', on = '#f2f2f2', acc = accent(), strength = 1 }) {
  const x0 = inset, y0 = inset, x1 = W - inset, y1 = H - inset, R = Math.min(radius, (x1 - x0) / 2, (y1 - y0) / 2);
  const straightW = x1 - x0 - 2 * R, straightH = y1 - y0 - 2 * R, arc = (Math.PI / 2) * R;
  const total = 2 * straightW + 2 * straightH + 4 * arc;
  const n = Math.max(40, Math.floor(total / gap));
  // a point at distance d along the edge, starting at the bottom middle going right (counter-clockwise on screen)
  const at = (d) => {
    d = ((d % total) + total) % total;
    const segs = [
      [straightW / 2, (s) => [x0 + R + straightW / 2 + s, y1]],
      [arc, (s) => { const a = Math.PI / 2 - s / R; return [x1 - R + R * Math.cos(a), y1 - R + R * Math.sin(a)]; }],
      [straightH, (s) => [x1, y1 - R - s]],
      [arc, (s) => { const a = -s / R; return [x1 - R + R * Math.cos(a), y0 + R + R * Math.sin(a)]; }],
      [straightW, (s) => [x1 - R - s, y0]],
      [arc, (s) => { const a = -Math.PI / 2 - s / R; return [x0 + R + R * Math.cos(a), y0 + R + R * Math.sin(a)]; }],
      [straightH, (s) => [x0, y0 + R + s]],
      [arc, (s) => { const a = Math.PI - s / R; return [x0 + R + R * Math.cos(a), y1 - R + R * Math.sin(a)]; }],
      [straightW / 2, (s) => [x0 + R + s, y1]],
    ];
    for (const [len, fn] of segs) { if (d <= len) return fn(d); d -= len; }
    return [x0 + R, y1];
  };
  const N = gv.bands.length;
  for (let k = 0; k < n; k++) {
    const pos = k / n; // 0 bottom middle → 0.5 top middle → 1 back
    const mirror = pos <= 0.5 ? pos * 2 : (1 - pos) * 2; // 0 at the bottom, 1 at the top
    const band = Math.min(N - 1, Math.floor(mirror * (N - 1)));
    const v = Math.min(1, gv.bands[band] * 1.25 * strength + gv.energy * 0.25);
    const [x, y] = at(pos * total);
    const lit = v > 0.22;
    g.fillStyle = !lit ? dim : v > 0.72 ? acc : on;
    g.globalAlpha = lit ? Math.min(1, 0.35 + v) : 1;
    g.beginPath(); g.arc(x, y, r * (lit ? 0.85 + v * 0.35 : 0.8), 0, 6.2832); g.fill();
  }
  g.globalAlpha = 1;
}

// ---------------------------------------------------------------- the Glyph border (on top of the app, while music plays)
let borderCv = null;
const glyphOn = () => !!glyph || !!S.settings.glyphBorder;
function drawBorderSetting() {
  if (S.settings.glyphBorder && !borderCv) {
    borderCv = document.createElement('canvas');
    borderCv.id = 'glyph-border';
    document.body.appendChild(borderCv);
    snd.listen();
    loop();
  }
  if (!S.settings.glyphBorder && borderCv) { borderCv.remove(); borderCv = null; }
}
export function setGlyphBorder(on) {
  S.settings.glyphBorder = !!on; saveSettings(); drawBorderSetting();
  if (on) toast('Glyph border on: the edge of the screen lights up while music plays', 3200);
}
function paintBorder() {
  if (!borderCv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(window.innerWidth * dpr), H = Math.round(window.innerHeight * dpr);
  if (borderCv.width !== W || borderCv.height !== H) { borderCv.width = W; borderCv.height = H; }
  const g = borderCv.getContext('2d');
  g.clearRect(0, 0, W, H);
  if (audio.paused && !glyph) return; // only while music plays
  drawBorder(g, W, H, { inset: 4 * dpr, gap: 9 * dpr, r: 2.1 * dpr, radius: 38 * dpr, dim: 'rgba(0,0,0,0)' });
}

// ---------------------------------------------------------------- Glyph mode: the whole screen dances
const STYLES = [['bars', 'Bars'], ['ring', 'Ring'], ['wave', 'Wave'], ['border', 'Border']];
let glyph = null; // { el, wake }
let raf = 0, running = false;
function loop() {
  if (running) return;
  running = true;
  const frame = () => {
    if (!glyphOn() || document.hidden) { running = false; if (borderCv) paintBorder(); return; }
    sample();
    if (glyph) drawGlyph();
    paintBorder();
    // when nothing plays and Glyph mode is closed, stop drawing (saves battery)
    if (audio.paused && !glyph) { running = false; return; }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
}
async function keepScreenOn() { try { if ('wakeLock' in navigator && glyph && !glyph.wake && !document.hidden) glyph.wake = await navigator.wakeLock.request('screen'); } catch { /* not allowed */ } }
export function openGlyphMode() {
  if (glyph) return;
  const el = openLayer(`<div class="gly"><canvas id="gly-cv"></canvas><div class="gly-cover" id="gly-cover"></div>
      <div class="gly-clock" id="gly-clock"></div>
      <div class="gly-info"><div class="gly-title" id="gly-title"></div><div class="gly-sub" id="gly-sub"></div></div>
      <div class="gly-bar"><div class="gly-styles">${STYLES.map(([k, l]) => `<button data-gs="${k}">${l}</button>`).join('')}</div>
        <div class="gly-ctl"><button class="circ-btn" data-gx="prev" aria-label="Previous">${ic.prev}</button><button class="play-btn" data-gx="play" id="gly-play" aria-label="Play or pause"></button><button class="circ-btn" data-gx="next" aria-label="Next">${ic.next}</button><button class="circ-btn" data-gx="close" aria-label="Close">${ic.x}</button></div></div></div>`,
  { type: 'full glyph-layer', onClose: () => { if (glyph && glyph.wake) glyph.wake.release().catch(() => {}); glyph = null; } });
  glyph = { el, wake: null };
  snd.listen();
  el.addEventListener('click', (e) => {
    const s = e.target.closest('[data-gs]');
    if (s) { S.settings.glyphStyle = s.dataset.gs; saveSettings(); return glyphInfo(); }
    const b = e.target.closest('[data-gx]');
    if (b) {
      if (b.dataset.gx === 'close') return closeTop();
      if (b.dataset.gx === 'play') { P.toggle(); return setTimeout(glyphInfo, 60); }
      if (b.dataset.gx === 'next') return P.next();
      if (b.dataset.gx === 'prev') return P.prev();
    }
    el.querySelector('.gly').classList.toggle('idle'); // tap anywhere: show or hide the buttons
  });
  glyphInfo();
  keepScreenOn();
  setTimeout(() => glyph && glyph.el.querySelector('.gly').classList.add('idle'), 3500);
  loop();
}
document.addEventListener('visibilitychange', () => { if (glyph && !document.hidden) { glyph.wake = null; keepScreenOn(); } });
P.onPlayer((w) => { if (w === 'track' || w === 'state') glyphInfo(); if (w === 'state' && !audio.paused && glyphOn()) { snd.listen(); loop(); } });
function glyphInfo() {
  if (!glyph) return;
  const t = P.currentTrack(), st = S.settings.glyphStyle || 'bars', $ = (s) => glyph.el.querySelector(s);
  glyph.el.querySelectorAll('[data-gs]').forEach((b) => b.classList.toggle('on', b.dataset.gs === st));
  $('.gly').dataset.style = st;
  $('#gly-title').textContent = t ? shownTitle(t) : 'Nothing playing';
  $('#gly-sub').textContent = t ? `${t.artist || ''}${t.album ? ' · ' + t.album : ''}` : '';
  $('#gly-play').innerHTML = audio.paused ? ic.play : ic.pause;
  $('#gly-cover').innerHTML = (st === 'ring' || st === 'border') && t ? trackCover(t) : '';
  hydrate(glyph.el);
}
function drawGlyph() {
  const cv = glyph.el.querySelector('#gly-cv');
  if (!cv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
  if (!W || !H) return;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'), acc = accent();
  g.clearRect(0, 0, W, H);
  const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); };
  const d = new Date(); const ck = glyph.el.querySelector('#gly-clock'); if (ck) ck.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  const st = S.settings.glyphStyle || 'bars', N = gv.bands.length, OFF = '#1c1c1c', ON = '#f2f2f2';
  if (st === 'bars') {
    const cols = 16, rows = Math.max(10, Math.floor((H * 0.5) / (W / 18)));
    const gx = W / (cols + 2), gy = (H * 0.5) / rows, r = Math.min(gx, gy) * 0.32, base = H * 0.62;
    for (let i = 0; i < cols; i++) {
      const j = Math.min(N - 1, Math.floor((i / cols) * N)), lit = Math.round(gv.bands[j] * rows), pk = Math.round(gv.peaks[j] * rows);
      for (let k = 0; k < rows; k++) dot(gx * (i + 1.5), base - gy * k, r, k < lit ? (k >= rows * 0.75 ? acc : ON) : k === pk && pk > 0 ? acc : OFF);
    }
  } else if (st === 'wave') {
    const cols = 20, rows = 15, gx = W / cols, gy = (H * 0.46) / rows, r = Math.min(gx, gy) * 0.34, mid = (rows - 1) / 2, top = H * 0.14;
    for (let i = 0; i < cols; i++) {
      const v = gv.hist[Math.floor((i / cols) * gv.hist.length)], h = Math.round(v * mid * 1.2);
      for (let k = 0; k < rows; k++) { const dd = Math.abs(k - mid); dot(gx * (i + 0.5), top + gy * (k + 0.5), r, dd <= h ? (dd === h && h >= 2 ? acc : ON) : OFF); }
    }
  } else if (st === 'border') {
    // the phone's own edge lights up: two rings of dots
    drawBorder(g, W, H, { inset: 10 * dpr, gap: 13 * dpr, r: 3.4 * dpr, radius: 44 * dpr, dim: OFF, strength: 1.1 });
    drawBorder(g, W, H, { inset: 26 * dpr, gap: 15 * dpr, r: 2.4 * dpr, radius: 34 * dpr, dim: 'rgba(255,255,255,.04)', strength: 0.7 });
  } else {
    const cx = W / 2, cy = H * 0.38, R0 = W * 0.2, step = W * 0.032, spokes = 64, r = step * 0.3;
    for (let s = 0; s < spokes; s++) {
      const i = Math.floor(((s < spokes / 2 ? s : spokes - 1 - s) / (spokes / 2)) * N * 0.85), n = Math.round(gv.bands[i] * 8), a = (s / spokes) * Math.PI * 2 - Math.PI / 2;
      for (let k = 0; k < 8; k++) { const rr = R0 + k * step; dot(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r, k < n ? (k === n - 1 && n >= 5 ? acc : ON) : OFF); }
    }
  }
}
export { esc };
