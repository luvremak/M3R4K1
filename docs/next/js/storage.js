// Storage: what takes space, phone-size copies (re-encoded here as Opus, nothing leaves the phone), removing songs.
import { S, byId, has, saveTrack, saveSettings, putAudio, deleteTracks } from './store.js';
import { db } from './db.js';
import { NATIVE, files } from './native.js';
import { hist, shownTitle } from './listen.js';
import * as P from './player.js';
import { esc, ic, plural, fmtBytes, ymd } from './util.js';
import { openLayer, closeTop, toast, confirmSheet, renderAll, trackCover, hydrate } from './ui.js';
import { roomFor } from './receive.js';

// ---------------------------------------------------------------- Opus encoder (WebCodecs) + a small Ogg writer
const Shrink = (() => {
  const RATE = 48000;
  const CRC = new Uint32Array(256);
  for (let i = 0; i < 256; i++) { let r = i << 24; for (let j = 0; j < 8; j++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1; CRC[i] = r >>> 0; }
  const crc32 = (b) => { let c = 0; for (let i = 0; i < b.length; i++) c = ((c << 8) ^ CRC[((c >>> 24) ^ b[i]) & 0xff]) >>> 0; return c >>> 0; };
  function oggPage(packets, granule, serial, seq, flags) {
    const lace = [];
    for (const p of packets) { let n = p.length; while (n >= 255) { lace.push(255); n -= 255; } lace.push(n); }
    const bodyLen = packets.reduce((a, p) => a + p.length, 0);
    const out = new Uint8Array(27 + lace.length + bodyLen);
    const dv = new DataView(out.buffer);
    out.set([0x4f, 0x67, 0x67, 0x53], 0); out[4] = 0; out[5] = flags;
    dv.setUint32(6, granule % 0x100000000, true); dv.setUint32(10, Math.floor(granule / 0x100000000), true);
    dv.setUint32(14, serial, true); dv.setUint32(18, seq, true); out[26] = lace.length;
    out.set(lace, 27);
    let o = 27 + lace.length;
    for (const p of packets) { out.set(p, o); o += p.length; }
    dv.setUint32(22, crc32(out), true);
    return out;
  }
  const ascii = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
  function opusHead(ch, preskip, inRate) {
    const b = new Uint8Array(19), dv = new DataView(b.buffer);
    b.set(ascii('OpusHead')); b[8] = 1; b[9] = ch; dv.setUint16(10, preskip, true); dv.setUint32(12, inRate, true); dv.setInt16(16, 0, true); b[18] = 0;
    return b;
  }
  function opusTags() {
    const v = ascii('M3R4K1');
    const b = new Uint8Array(8 + 4 + v.length + 4), dv = new DataView(b.buffer);
    b.set(ascii('OpusTags')); dv.setUint32(8, v.length, true); b.set(v, 12); dv.setUint32(12 + v.length, 0, true);
    return b;
  }
  let support = null;
  async function supported(kbps = 128) {
    if (support !== null) return support;
    try {
      support = typeof AudioEncoder !== 'undefined' && typeof AudioData !== 'undefined' && typeof OfflineAudioContext !== 'undefined'
        && !!(await AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: RATE, numberOfChannels: 2, bitrate: kbps * 1000 })).supported;
    } catch { support = false; }
    return support;
  }
  async function toOpus(blob, { kbps = 128, onProgress, signal } = {}) {
    const ctx = new OfflineAudioContext(2, 1, RATE);
    const ab = await ctx.decodeAudioData(await blob.arrayBuffer());
    const ch = Math.min(2, ab.numberOfChannels), len = ab.length;
    const packets = [];
    let preskip = 312, failure = null;
    const enc = new AudioEncoder({
      output: (chunk, meta) => {
        const d = new Uint8Array(chunk.byteLength); chunk.copyTo(d);
        packets.push({ d, n: chunk.duration ? Math.round((chunk.duration * RATE) / 1e6) : 960 });
        const desc = meta && meta.decoderConfig && meta.decoderConfig.description;
        if (desc) { const u = new Uint8Array(desc.buffer ? desc.buffer.slice(desc.byteOffset || 0, (desc.byteOffset || 0) + desc.byteLength) : desc); if (u.length >= 12 && String.fromCharCode(...u.slice(0, 8)) === 'OpusHead') preskip = u[10] | (u[11] << 8); }
      },
      error: (e) => { failure = e; },
    });
    enc.configure({ codec: 'opus', sampleRate: RATE, numberOfChannels: ch, bitrate: kbps * 1000 });
    const chans = Array.from({ length: ch }, (_, c) => ab.getChannelData(c));
    const BLOCK = RATE;
    for (let off = 0; off < len; off += BLOCK) {
      if (failure) throw failure;
      if (signal && signal.stop) { enc.close(); throw Object.assign(new Error('stopped'), { stopped: true }); }
      const n = Math.min(BLOCK, len - off);
      const data = new Float32Array(n * ch);
      for (let c = 0; c < ch; c++) data.set(chans[c].subarray(off, off + n), c * n);
      enc.encode(new AudioData({ format: 'f32-planar', sampleRate: RATE, numberOfFrames: n, numberOfChannels: ch, timestamp: Math.round((off / RATE) * 1e6), data }));
      while (enc.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 4));
      if (onProgress && (off / BLOCK) % 10 === 0) { onProgress(off / len); await new Promise((r) => setTimeout(r, 0)); }
    }
    await enc.flush();
    enc.close();
    if (failure) throw failure;
    const serial = (Math.random() * 0xffffffff) >>> 0;
    const pages = [oggPage([opusHead(ch, preskip, ab.sampleRate)], 0, serial, 0, 0x02), oggPage([opusTags()], 0, serial, 1, 0)];
    let seq = 2, gran = preskip, group = [], laces = 0;
    const end = preskip + len;
    for (const p of packets) {
      const need = Math.floor(p.d.length / 255) + 1;
      if (group.length && laces + need > 250) { pages.push(oggPage(group, Math.min(gran, end), serial, seq++, 0)); group = []; laces = 0; }
      group.push(p.d); laces += need; gran += p.n;
    }
    pages.push(oggPage(group.length ? group : [new Uint8Array(0)], end, serial, seq, 0x04));
    if (onProgress) onProgress(1);
    return { blob: new Blob(pages, { type: 'audio/ogg; codecs=opus' }), seconds: len / RATE };
  }
  const estimate = (seconds, kbps) => Math.round(((seconds || 0) * kbps * 1000) / 8 * 1.02 + 4000);
  return { supported, toOpus, estimate };
})();

const QUALITY = [[96, 'Small', 'about 0.7 MB a minute'], [128, 'Phone size', 'about 1 MB a minute'], [160, 'Rich', 'about 1.2 MB a minute']];
const kbpsNow = () => S.settings.shrinkKbps || 128;
// worth it: not already Opus or shrunk, and saves at least a fifth
function saving(t, size, kbps = kbpsNow()) {
  if (!t || t.shrunk || t.noShrink || !size || !t.duration) return 0;
  if (/^(opus|ogg|oga)$/i.test(t.format || '')) return 0;
  const est = Shrink.estimate(t.duration, kbps);
  return size - est > size * 0.2 ? size - est : 0;
}
async function sizesOf() {
  if (NATIVE) return files.sizes('audio');
  const m = new Map();
  for (const id of has.audio) { try { const b = await db.get('audio', id); if (b) m.set(id, b.size); } catch { /* skip */ } }
  return m;
}
let job = null; // { stop, done, total, saved, title, part }
export async function shrinkTracks(ids, { quiet = false, onTick } = {}) {
  if (job) { if (!quiet) toast('Already making phone-size copies, give it a moment'); return null; }
  if (!(await Shrink.supported())) { if (!quiet) toast("This phone can't make phone-size copies", 3200); return null; }
  const kbps = kbpsNow();
  const j = job = { stop: false, done: 0, total: ids.length, saved: 0, skipped: 0, title: '', part: 0 };
  let lock = null;
  if (!quiet) { try { lock = await navigator.wakeLock.request('screen'); } catch { /* fine */ } }
  try {
    for (const id of ids) {
      if (j.stop) break;
      const t = byId.get(id);
      j.title = t ? shownTitle(t) : ''; j.part = 0;
      if (onTick) onTick(j);
      const cur = P.currentTrack();
      if (!t || (cur && cur.id === id && !P.audio.paused) || P.ambCurrent() === id) { j.skipped++; j.done++; continue; } // never swap a song that's playing
      try {
        const orig = await db.get('audio', id);
        if (!orig || !saving(t, orig.size, kbps)) { j.done++; continue; }
        if (!(await roomFor(Shrink.estimate(t.duration, kbps) * 2))) { if (!quiet) toast('Your phone is almost full: stopped.', 5000); break; }
        const { blob } = await Shrink.toOpus(orig, { kbps, signal: j, onProgress: (f) => { j.part = f; if (onTick) onTick(j); } });
        if (blob.size >= orig.size * 0.85) { t.noShrink = true; await saveTrack(t).catch(() => {}); j.done++; continue; }
        await putAudio(id, blob); // written whole and checked before it replaces the original
        t.shrunk = { kbps, from: t.format || '', size: orig.size, at: Date.now() };
        t.format = 'OPUS';
        await saveTrack(t).catch(() => {});
        j.saved += orig.size - blob.size;
      } catch (err) {
        if (err && err.stopped) break;
        const tt = byId.get(id); if (tt) { tt.noShrink = true; await saveTrack(tt).catch(() => {}); } // couldn't decode it: left as it is
        j.skipped++;
      }
      j.done++;
      if (onTick) onTick(j);
    }
  } finally {
    if (lock) lock.release().catch(() => {});
    job = null;
  }
  if (j.done && (j.saved || !quiet)) toast(j.saved ? `Phone-size copies made · ${fmtBytes(j.saved)} freed` : 'Nothing needed shrinking', 3200);
  return j;
}
// "Make new songs phone size automatically"
export async function autoShrink() {
  if (!S.settings.shrinkNew || job) return;
  const sizes = await sizesOf().catch(() => new Map());
  const ids = S.tracks.filter((t) => saving(t, sizes.get(t.id))).map((t) => t.id);
  if (ids.length) shrinkTracks(ids, { quiet: true });
}

// ---------------------------------------------------------------- the Storage screen
export function storageSheet() {
  const el = openLayer(`<div class="layer-head"><button class="icon-btn" data-st="close" aria-label="Close">${ic.down}</button><span class="label">Storage</span><span style="width:40px"></span></div><div id="sto-body"><p class="hint pad">Measuring…</p></div>`, { type: 'full' });
  el.dataset.filter = 'all';
  const tick = (j) => {
    const box = el.querySelector('#sto-prog'); if (!box) return;
    box.hidden = false;
    const f = j.total ? (j.done + (j.part || 0)) / j.total : 0;
    box.querySelector('.dotbar').style.setProperty('--fill', `${Math.max(2, f * 100)}%`);
    box.querySelector('[data-ptxt]').textContent = `${Math.min(j.done + 1, j.total)} of ${j.total} · ${j.title}${j.saved ? ` · ${fmtBytes(j.saved)} freed` : ''}`;
  };
  const run = async (ids) => {
    el.querySelectorAll('[data-sh],[data-st="shrink-all"]').forEach((b) => { b.disabled = true; });
    await shrinkTracks(ids, { onTick: tick });
    draw(el);
  };
  el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-st="close"]')) return closeTop();
    const fl = e.target.closest('[data-flt]'); if (fl) { el.dataset.filter = fl.dataset.flt; return draw(el); }
    const q = e.target.closest('[data-q]'); if (q) { S.settings.shrinkKbps = +q.dataset.q; saveSettings(); return draw(el); }
    if (e.target.closest('[data-st="auto"]')) { S.settings.shrinkNew = !S.settings.shrinkNew; saveSettings(); draw(el); if (S.settings.shrinkNew) { toast('New songs become phone size as they arrive', 2600); autoShrink(); } return; }
    if (e.target.closest('[data-st="stop"]')) { if (job) job.stop = true; return; }
    if (e.target.closest('[data-st="shrink-all"]')) return run(JSON.parse(el.dataset.shrinkable || '[]'));
    const sh = e.target.closest('[data-sh]'); if (sh) return run([sh.dataset.sh]);
    const rm = e.target.closest('[data-rm]');
    if (rm) {
      const t = byId.get(rm.dataset.rm); if (!t) return;
      if (!(await confirmSheet(`Remove “${shownTitle(t)}”?`, t.source === 'computer' ? 'It stays on your computer and comes back if you get it again.' : 'This song is only on this phone. It will be gone.', 'Remove', true))) return;
      await deleteTracks([t.id]); renderAll(); return draw(el);
    }
  });
  draw(el);
}
async function draw(el) {
  const body = el.querySelector('#sto-body');
  const sizes = await sizesOf().catch(() => new Map());
  const can = await Shrink.supported();
  const kbps = kbpsNow(), f = el.dataset.filter || 'all';
  let total = 0; for (const [, n] of sizes) total += n;
  const cands = S.tracks.map((t) => ({ t, n: sizes.get(t.id) || 0, save: can ? saving(t, sizes.get(t.id) || 0, kbps) : 0 })).filter((x) => x.save > 0);
  const saveAll = cands.reduce((a, x) => a + x.save, 0);
  el.dataset.shrinkable = JSON.stringify(cands.sort((a, b) => b.save - a.save).map((x) => x.t.id));
  const lastDay = new Map();
  for (const k of Object.keys(hist().days).sort()) for (const id of Object.keys(hist().days[k].s || {})) lastDay.set(id, k);
  const oldKey = ymd(new Date(Date.now() - 90 * 864e5)), old = Date.now() - 90 * 864e5;
  const notRecent = (t) => (lastDay.get(t.id) || '') < oldKey && (t.addedAt || 0) < old;
  const list = S.tracks.filter((t) => sizes.has(t.id)).filter((t) => (f === 'phone' ? t.source !== 'computer' : f === 'pc' ? t.source === 'computer' : f === 'old' ? notRecent(t) : true))
    .map((t) => ({ t, n: sizes.get(t.id) || 0 })).sort((a, b) => b.n - a.n);
  const chip = (k, l) => `<button class="chip ${f === k ? 'on' : ''}" data-flt="${k}">${l}</button>`;
  const shrunk = S.tracks.filter((t) => t.shrunk).length;
  body.innerHTML = `
    <div class="wr-hero"><span class="label">Your music on this phone</span><div class="wr-big">${fmtBytes(total)}</div><span class="wr-sub">${plural(sizes.size, 'song')}${shrunk ? ` · ${shrunk} already phone size` : ''}</span></div>
    <div class="set-group"><h4>Phone-size copies</h4>
      ${can ? `<p class="hint" style="margin:4px 4px 10px">Re-made right here as Opus, the format phones play best: about a third of the size and still sounding good. Your computer keeps the full-quality originals.</p>
      <div class="theme-row">${QUALITY.map(([k, l, d]) => `<button class="chip ${kbps === k ? 'on' : ''}" data-q="${k}" title="${esc(d)}">${l} · ${k} kbps</button>`).join('')}</div>
      <div class="set-row"><div class="sl"><b>${cands.length ? `Make ${plural(cands.length, 'song')} phone size` : 'Everything is phone size already'}</b><span>${cands.length ? `Frees about ${fmtBytes(saveAll)}` : ''}</span></div>${cands.length ? '<button class="btn primary" data-st="shrink-all">Make them</button>' : ''}</div>
      <div id="sto-prog" hidden><div class="dotbar accent storage-bar"><div class="db-base"></div><div class="db-fill"></div></div><p class="hint" data-ptxt></p><button class="btn" data-st="stop">Stop</button></div>
      <div class="set-row"><div class="sl"><b>Make new songs phone size automatically</b><span>When music arrives from your computer, a friend or this phone.</span></div><button class="toggle ${S.settings.shrinkNew ? 'on' : ''}" data-st="auto" aria-label="Automatically"></button></div>`
      : '<p class="hint" style="margin:4px">This phone can\'t make phone-size copies.</p>'}
    </div>
    <div class="section-label"><span class="label">Biggest first</span></div>
    <div class="chips st-chips">${chip('all', 'All')}${chip('old', 'Not played in 3 months')}${chip('pc', 'Also on computer')}${chip('phone', 'Only on this phone')}</div>
    <div class="list">${list.slice(0, 80).map(({ t, n }) => { const sv = can ? saving(t, n, kbps) : 0; return `<div class="row">${trackCover(t, 'xs')}<div class="t-text"><div class="t-title">${esc(shownTitle(t))}</div><div class="t-artist">${fmtBytes(n)}${t.shrunk ? ' · phone size' : ''} · ${t.source === 'computer' ? 'on computer' : '<span class="warn">only here</span>'}</div></div>${sv ? `<button class="btn" data-sh="${t.id}" title="Saves ${fmtBytes(sv)}">−${fmtBytes(sv)}</button>` : ''}<button class="icon-btn" data-rm="${t.id}" aria-label="Remove">${ic.trash}</button></div>`; }).join('') || '<p class="hint pad">Nothing here.</p>'}</div>
    <div style="height:60px"></div>`;
  hydrate(el);
}
