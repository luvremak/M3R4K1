// M3R4K1 — "Send to phone": a short-lived Wi-Fi server + library export file
const http = require('http');
const os = require('os');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');
const QRCode = require('qrcode');

const MIME = {
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.flac': 'audio/flac', '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.ogg': 'audio/ogg', '.oga': 'audio/ogg', '.opus': 'audio/ogg',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.bmp': 'image/bmp',
};
const mimeOf = (p) => MIME[path.extname(p || '').toLowerCase()] || 'application/octet-stream';

function lanAddresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const a of list || []) {
      if ((a.family !== 'IPv4' && a.family !== 4) || a.internal || a.address.startsWith('169.254.')) continue;
      let score = /^192\.168\./.test(a.address) ? 0 : /^10\./.test(a.address) ? 1 : /^172\.(1[6-9]|2\d|3[01])\./.test(a.address) ? 2 : 5;
      if (/vEthernet|VirtualBox|VMware|WSL|Hyper-V|docker|Loopback|Tailscale|ZeroTier|Bluetooth/i.test(name)) score += 10;
      out.push({ address: a.address, name, score });
    }
  }
  return out.sort((a, b) => a.score - b.score);
}

const trackFields = ['id', 'title', 'artist', 'album', 'year', 'genre', 'description', 'format', 'duration', 'favorite', 'playCount', 'addedAt', 'albumId', 'albumArtist', 'trackNo', 'discNo', 'fp', 'kind', 'tags', 'lyrics', 'syncAt'];
const isSec = (x) => typeof x === 'string' && x[0] === '\u00a7';
function publicTrack(t) {
  const o = {};
  for (const k of trackFields) o[k] = t[k];
  return o;
}

async function sizeOf(p) {
  try { const st = await fsp.stat(p); return st.isFile() ? st.size : -1; } catch { return -1; }
}

// Build an index of what can be shared (only files referenced by the library, nothing else on disk)
async function buildIndex(lib) {
  const tracks = [];
  const files = new Map(); // key -> { path, size }
  for (const t of lib.tracks || []) {
    const size = await sizeOf(t.file);
    if (size < 0) continue;
    const pt = publicTrack(t);
    pt.audioSize = size;
    files.set(`audio/${t.id}`, { path: t.file, size });
    if (t.cover) {
      const cs = await sizeOf(t.cover);
      if (cs >= 0) { pt.coverKey = path.basename(t.cover); files.set(`cover/${t.id}`, { path: t.cover, size: cs }); }
    }
    tracks.push(pt);
  }
  const ids = new Set(tracks.map((t) => t.id));
  const playlists = [];
  for (const pl of lib.playlists || []) {
    const p = { id: pl.id, name: pl.name, description: pl.description || '', createdAt: pl.createdAt, updatedAt: pl.updatedAt || 0, items: (pl.items || []).filter((id) => isSec(id) || ids.has(id)), secs: pl.secs || {}, smart: pl.smart || null, added: (pl.added || []).filter((id) => ids.has(id)) };
    if (!p.smart) delete p.smart;
    if (pl.cover) {
      const cs = await sizeOf(pl.cover);
      if (cs >= 0) { p.coverKey = path.basename(pl.cover); files.set(`plcover/${pl.id}`, { path: pl.cover, size: cs }); }
    }
    playlists.push(p);
  }
  const albums = [];
  for (const al of lib.albums || []) {
    const a = { id: al.id, title: al.title, artist: al.artist || '', year: al.year || '', genre: al.genre || '', description: al.description || '', createdAt: al.createdAt, items: (al.items || []).filter((id) => ids.has(id)) };
    if (al.cover) {
      const cs = await sizeOf(al.cover);
      if (cs >= 0) { a.coverKey = path.basename(al.cover); files.set(`alcover/${al.id}`, { path: al.cover, size: cs }); }
    }
    albums.push(a);
  }
  const sb = lib.soundBoard && Array.isArray(lib.soundBoard.items) ? { items: lib.soundBoard.items.filter((id) => isSec(id) || ids.has(id)), secs: lib.soundBoard.secs || {} } : null;
  const alIds = new Set(albums.map((a) => a.id));
  const mb = lib.musicBoard && Array.isArray(lib.musicBoard.items) ? { items: lib.musicBoard.items.filter((id) => isSec(id) || ids.has(id) || alIds.has(id)), secs: lib.musicBoard.secs || {} } : null;
  return { tracks, playlists, albums, tags: lib.tags || [], soundBoard: sb, musicBoard: mb, files };
}

// ---------------------------------------------------------------- Wi-Fi session
class ShareSession {
  constructor(onEvent, onSync, onBackup) {
    this.onEvent = onEvent;
    this.onSync = onSync;
    this.onBackup = onBackup;
    this.server = null;
    this.badTries = 0;
  }

  async start(lib, phoneUrl) {
    this.index = await buildIndex(lib);
    this.token = String(crypto.randomInt(100000, 1000000));
    this.server = http.createServer((req, res) => this.handle(req, res).catch(() => { try { res.destroy(); } catch { /* gone */ } }));
    this.port = await this.listen();
    const addrs = lanAddresses();
    const host = addrs[0] ? addrs[0].address : null;
    this.phoneUrl = (phoneUrl || '').trim();
    let payload = null, qr = null;
    if (host) {
      // a normal link: the phone's camera opens it in Chrome, and the page there hands the music to the app
      payload = `http://${host}:${this.port}/?k=${this.token}`;
      const q = QRCode.create(payload, { errorCorrectionLevel: 'M' });
      qr = { size: q.modules.size, data: Array.from(q.modules.data) };
    }
    return {
      addresses: addrs.map((a) => a.address), host, port: this.port, token: this.token, payload, qr,
      tracks: this.index.tracks.length, computer: os.hostname(),
    };
  }

  listen() {
    return new Promise((resolve, reject) => {
      let tries = 0;
      // fixed ports first, so a firewall rule and the phone's saved settings keep working
      const attempt = () => {
        const port = tries < 10 ? 47321 + tries : 47000 + crypto.randomInt(0, 1000);
        const onErr = (e) => { this.server.off('listening', onOk); if (++tries < 15) attempt(); else reject(e); };
        const onOk = () => { this.server.off('error', onErr); resolve(port); };
        this.server.once('error', onErr);
        this.server.once('listening', onOk);
        this.server.listen(port, '0.0.0.0');
      };
      attempt();
    });
  }

  stop() {
    if (this.server) { try { this.server.close(); this.server.closeAllConnections && this.server.closeAllConnections(); } catch { /* ignore */ } }
    this.server = null;
  }

  async handle(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', '*');
    res.setHeader('Access-Control-Allow-Private-Network', 'true');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Length');
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const u = new URL(req.url, 'http://local');
    if (req.method !== 'GET' && !(req.method === 'POST' && /^\/api\/(sync|backup|backup-cover)$/.test(u.pathname))) { res.writeHead(405); return res.end(); }

    if (u.pathname.startsWith('/f/')) {
      const fonts = { '/f/doto.woff2': 'doto-latin-full-normal.woff2', '/f/mono.woff2': 'space-mono-latin-400-normal.woff2' };
      const f = fonts[u.pathname];
      if (!f) { res.writeHead(404); return res.end(); }
      try {
        const buf = await fsp.readFile(path.join(__dirname, 'renderer', 'fonts', f));
        res.writeHead(200, { 'Content-Type': 'font/woff2', 'Cache-Control': 'max-age=86400' });
        return res.end(buf);
      } catch { res.writeHead(404); return res.end(); }
    }
    if (u.pathname === '/' || u.pathname === '/index.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      if (u.searchParams.get('k') !== this.token) return res.end(bridgePage(null));
      this.onEvent({ type: 'opened' });
      return res.end(bridgePage({ token: this.token, app: this.phoneUrl, computer: os.hostname(), tracks: this.index.tracks.length, size: [...this.index.files.values()].reduce((n, f) => n + f.size, 0) }));
    }
    if (u.searchParams.get('k') !== this.token) {
      if (++this.badTries > 40) this.stop();
      res.writeHead(403, { 'Content-Type': 'application/json' });
      return res.end('{"error":"bad code"}');
    }
    const json = (obj) => { res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };
    const parts = u.pathname.split('/').filter(Boolean); // api, kind, id

    if (u.pathname === '/api/hello') return json({ app: 'M3R4K1', computer: os.hostname(), tracks: this.index.tracks.length });
    if (u.pathname === '/api/library') {
      this.onEvent({ type: 'connected' });
      return json({ app: 'M3R4K1', computer: os.hostname(), tracks: this.index.tracks, playlists: this.index.playlists, albums: this.index.albums, tags: this.index.tags, soundBoard: this.index.soundBoard, musicBoard: this.index.musicBoard });
    }
    if (u.pathname === '/api/ping') return json({ ok: true });
    // a song that is only on the phone: keep a copy on the computer, so a wiped phone never means a lost song
    if ((u.pathname === '/api/backup' || u.pathname === '/api/backup-cover') && req.method === 'POST') {
      const id = String(u.searchParams.get('id') || '').replace(/[^\w-]/g, '').slice(0, 64);
      let meta = {};
      try { meta = JSON.parse(u.searchParams.get('m') || '{}') || {}; } catch { /* no meta */ }
      if (!id || !this.onBackup) { res.writeHead(400); return res.end(); }
      const cover = u.pathname === '/api/backup-cover';
      const tmp = await this.onBackup({ phase: 'open', id, cover, meta });
      if (!tmp) return json({ ok: true, exists: true }); // already on the computer
      let n = 0, ok = false;
      const fh = await fsp.open(tmp, 'w');
      try {
        for await (const c of req) { n += c.length; if (n > 2e9) throw new Error('too big'); await fh.write(c); }
        ok = n > 0;
      } catch { ok = false; } finally { await fh.close().catch(() => {}); }
      const r = await this.onBackup({ phase: 'done', id, cover, meta, path: tmp, ok, size: n });
      return json({ ok: !!(r && r.ok) });
    }
    // two-way sync: the phone sends its changes (plays, favourites, playlists), gets the computer's back
    if (u.pathname === '/api/sync' && req.method === 'POST') {
      const chunks = []; let n = 0;
      for await (const c of req) { n += c.length; if (n > 30e6) { res.writeHead(413); return res.end(); } chunks.push(c); }
      let packet = null;
      try { packet = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { res.writeHead(400); return res.end(); }
      const back = this.onSync ? await this.onSync(packet) : null;
      return json(back || { v: 0 });
    }
    if (u.pathname === '/library.m3r4k1') return this.sendBundle(res);
    if (u.pathname === '/api/phoneurl') {
      const url = u.searchParams.get('u') || '';
      if (/^https:\/\//i.test(url)) { this.phoneUrl = url; this.onEvent({ type: 'phoneurl', url }); }
      return json({ ok: true });
    }
    if (u.pathname === '/api/status') {
      const q = Object.fromEntries(u.searchParams.entries());
      delete q.k;
      this.onEvent({ type: 'status', ...q });
      return json({ ok: true });
    }
    if (parts[0] === 'api' && ['audio', 'cover', 'plcover', 'alcover'].includes(parts[1]) && parts[2]) {
      const f = this.index.files.get(`${parts[1]}/${parts[2]}`);
      if (!f) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': mimeOf(f.path), 'Content-Length': f.size });
      const stream = fs.createReadStream(f.path);
      stream.on('error', () => res.destroy());
      return stream.pipe(res);
    }
    res.writeHead(404);
    res.end();
  }

  // the whole library as one .m3r4k1 download: the phone saves it like any file, then imports it
  async sendBundle(res) {
    const { head, jsonBuf, files, total } = bundleParts(this.index, 'share');
    const name = `M3R4K1-library-${new Date().toISOString().slice(0, 10)}.m3r4k1`;
    res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': head.length + jsonBuf.length + total, 'Content-Disposition': `attachment; filename="${name}"` });
    const MB = (n) => Math.round(n / 1e6);
    let done = 0, last = 0, gone = false;
    res.on('close', () => { gone = true; });
    const report = (force) => { const now = Date.now(); if (!force && now - last < 500) return; last = now; this.onEvent({ type: 'status', state: 'syncing', done: MB(done), total: MB(total), title: 'MB · phone is downloading the library file' }); };
    this.onEvent({ type: 'connected' });
    res.write(head); res.write(jsonBuf);
    for (const f of files) {
      if (gone) return;
      try {
        for await (const chunk of fs.createReadStream(f.path)) {
          if (gone) return;
          done += chunk.length;
          if (!res.write(chunk)) await new Promise((r) => { res.once('drain', r); res.once('close', r); });
          report(false);
        }
      } catch { res.destroy(); return; }
    }
    res.end();
    report(true);
    this.onEvent({ type: 'status', state: 'done', summary: 'library file downloaded on the phone · now import it in M3R4K1 (Receive → Import library file)' });
  }
}

function bundleParts(idx, appVersion) {
  const files = [];
  let offset = 0;
  for (const [name, f] of idx.files) { files.push({ name, offset, size: f.size, type: mimeOf(f.path), path: f.path }); offset += f.size; }
  const index = {
    format: 'm3r4k1-library', version: 1, app: appVersion, exportedAt: new Date().toISOString(), computer: os.hostname(),
    tracks: idx.tracks, playlists: idx.playlists, albums: idx.albums, tags: idx.tags, soundBoard: idx.soundBoard, musicBoard: idx.musicBoard,
    files: files.map(({ name, offset: o, size, type }) => ({ name, offset: o, size, type })),
  };
  const jsonBuf = Buffer.from(JSON.stringify(index), 'utf8');
  const head = Buffer.alloc(16);
  head.write('M3R4K1LB', 0, 'ascii');
  head.writeUInt32LE(1, 8);
  head.writeUInt32LE(jsonBuf.length, 12);
  return { head, jsonBuf, files, total: offset };
}

// ---------------------------------------------------------------- the page the phone opens
function bridgePage(cfg) {
  const style = `
    @font-face { font-family: Doto; src: url(/f/doto.woff2) format("woff2"); font-weight: 100 900; }
    @font-face { font-family: SM; src: url(/f/mono.woff2) format("woff2"); }
    * { box-sizing: border-box; }
    body { margin: 0; background: #000; color: #f2f2f2; font-family: system-ui, Roboto, sans-serif; padding: 28px 20px 40px; }
    .wrap { max-width: 460px; margin: 0 auto; }
    .brand { font-family: Doto, monospace; font-weight: 900; font-variation-settings: "ROND" 100; font-size: 34px; letter-spacing: .04em; display: flex; gap: 8px; }
    .rd { width: 9px; height: 9px; border-radius: 50%; background: #d71921; display: inline-block; }
    .label { font-family: SM, monospace; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: #777; }
    h1 { font-family: Doto, monospace; font-weight: 900; font-variation-settings: "ROND" 100; font-size: 38px; text-transform: uppercase; line-height: 1.05; margin: 26px 0 8px; }
    .tile { background: #1b1b1b; border-radius: 26px; padding: 18px; margin: 16px 0; line-height: 1.5; }
    .btn { display: flex; align-items: center; justify-content: center; text-decoration: none; width: 100%; height: 58px; border: none; border-radius: 999px; background: #d71921; color: #fff; font-family: SM, monospace; font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; margin-top: 14px; }
    .btn.alt { background: #262626; }
    input { width: 100%; background: #262626; color: #fff; border: 1.5px solid transparent; border-radius: 16px; padding: 14px; font-size: 16px; margin-top: 8px; }
    input:focus { border-color: #d71921; outline: none; }
    #status { margin-top: 18px; background: #1b1b1b; border-radius: 22px; padding: 14px 16px; min-height: 50px; line-height: 1.5; }
    .bar { height: 6px; background: repeating-linear-gradient(90deg, #3a3a3a 0 4px, transparent 4px 9px); margin-top: 10px; position: relative; }
    .bar i { position: absolute; left: 0; top: 0; bottom: 0; background: repeating-linear-gradient(90deg, #fff 0 4px, transparent 4px 9px); width: 0; }
    .pulse { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #d71921; margin-right: 8px; animation: p 1.2s infinite; }
    @keyframes p { 50% { opacity: .2; } }
    .hint { font-family: SM, monospace; font-size: 11px; color: #777; line-height: 1.6; }
    b { color: #fff; }`;
  if (!cfg) {
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>M3R4K1</title><style>${style}</style></head>
      <body><div class="wrap"><div class="brand">M3R4K1<span class="rd"></span></div><h1>Scan again</h1><div class="tile">This link has expired. On your computer, open <b>Send to phone</b> in M3R4K1 and scan the new code.</div></div></body></html>`;
  }
  const CFG = JSON.stringify(cfg).replace(/</g, '\\u003c');
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>M3R4K1 · Receive</title><style>${style}</style></head>
<body><div class="wrap">
  <div class="brand">M3R4K1<span class="rd"></span></div>
  <h1>Send to this phone</h1>
  <div class="label" id="from"></div>
  <a class="btn" id="dl" href="/library.m3r4k1?k=${encodeURIComponent(cfg.token)}">Download my library</a>
  <div class="tile"><b>Most reliable.</b> Your phone downloads everything as one file (<span id="size"></span>). If Chrome says the file can't be downloaded securely, tap <b>Keep</b> or <b>Download anyway</b>: it's coming straight from your own computer.<br><br>
    <b>When it's done:</b> tap the file in the download notification (or in Downloads) → <b>Share</b> → <b>M3R4K1</b>. Or open M3R4K1 → More → Receive from computer → <b>Import library file</b> and pick it from Downloads. You can delete the file afterwards.</div>
  <div class="label" style="text-align:center;margin:26px 0 4px">or · straight into the app</div>
  <div class="tile" id="need-app" hidden>
    <b>One-time setup:</b> paste the link to your M3R4K1 phone app (the address you installed it from, e.g. <i>your-name.github.io/m3r4k1</i>).
    <input id="app-url" placeholder="https://your-name.github.io/m3r4k1/" autocomplete="off" inputmode="url">
    <button class="btn alt" id="save-app">Save</button>
  </div>
  <button class="btn alt" id="go" hidden>Send straight into the app</button>
  <div id="status">M3R4K1 opens in a new tab and your music copies over. Keep both tabs open until it says done. If it stops, use <b>Download my library</b> above instead.</div>
  <div class="bar"><i id="bar"></i></div>
  <p class="hint" style="margin-top:22px">Use the same browser you installed M3R4K1 with (usually Chrome). If this page opened in another browser, copy its address into that one.</p>
</div>
<script>
const CFG = ${CFG};
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let app = CFG.app || localStorage.getItem('m3-app') || '';
const origin = () => { try { return new URL(app).origin; } catch (e) { return null; } };
const status = (h) => { $('#status').innerHTML = h; };
$('#from').textContent = CFG.tracks + ' songs from ' + CFG.computer;
$('#size').textContent = CFG.size > 1e9 ? (CFG.size / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(CFG.size / 1e6)) + ' MB';
function render() { $('#need-app').hidden = !!app; $('#go').hidden = !app; }
render();
$('#save-app').onclick = () => {
  let v = $('#app-url').value.trim();
  if (!v) return;
  if (!/^https:\\/\\//i.test(v)) v = 'https://' + v.replace(/^[a-z]+:\\/\\//i, '');
  try { new URL(v); } catch (e) { return status("That link doesn't look right."); }
  app = v; localStorage.setItem('m3-app', v);
  fetch('/api/phoneurl?k=' + CFG.token + '&u=' + encodeURIComponent(v)).catch(() => {});
  render();
};
$('#go').onclick = () => {
  const url = app.replace(/#.*$/, '') + '#bridge=' + encodeURIComponent(location.origin);
  const w = window.open(url, '_blank');
  if (!w) status('Your browser blocked the new tab. Allow pop-ups for this page, then tap the button again.');
  else status('<span class="pulse"></span>Opening M3R4K1… if nothing happens in a few seconds, come back to this tab.');
};
window.addEventListener('message', async (e) => {
  if (!app || e.origin !== origin()) return;
  const m = e.data || {};
  if (m.type === 'm3-hello') { e.source.postMessage({ type: 'm3-hello-ok', computer: CFG.computer, tracks: CFG.tracks }, e.origin); status('<span class="pulse"></span>Connected. Checking what the phone needs…'); return; }
  if ((m.type !== 'm3-get' && m.type !== 'm3-post') || typeof m.path !== 'string' || m.path.charAt(0) !== '/') return;
  if (m.type === 'm3-post' && ['/api/sync', '/api/backup', '/api/backup-cover'].indexOf(m.path.split('?')[0]) < 0) return;
  const path = m.path + (m.path.indexOf('?') >= 0 ? '&' : '?') + 'k=' + encodeURIComponent(CFG.token);
  try {
    const r = m.type === 'm3-post' ? await fetch(path, { method: 'POST', body: m.body, headers: { 'Content-Type': typeof m.body === 'string' ? 'text/plain' : 'application/octet-stream' }, cache: 'no-store' }) : await fetch(path, { cache: 'no-store' });
    if (!r.ok) { const er = new Error('HTTP ' + r.status); er.status = r.status; throw er; }
    const data = m.as === 'json' ? await r.json() : await r.blob();
    e.source.postMessage({ type: 'm3-res', rid: m.rid, ok: true, data }, e.origin);
  } catch (err) {
    e.source.postMessage({ type: 'm3-res', rid: m.rid, ok: false, status: err.status || 0, error: String(err.message || err) }, e.origin);
  }
  if (m.path.indexOf('/api/status') === 0) {
    const q = new URLSearchParams(m.path.split('?')[1] || '');
    if (q.get('state') === 'syncing') { status('<span class="pulse"></span>Sending <b>' + esc(q.get('done')) + '/' + esc(q.get('total')) + '</b> ' + esc(q.get('title'))); $('#bar').style.width = (100 * q.get('done') / Math.max(1, q.get('total'))) + '%'; }
    if (q.get('state') === 'done') { status('<b>Done</b> · ' + esc(q.get('summary')) + '<br>You can close this tab and open M3R4K1 from your home screen.'); $('#bar').style.width = '100%'; }
    if (q.get('state') === 'error') status('Something went wrong on the phone: ' + esc(q.get('message')));
  }
});
</script></body></html>`;
}

// ---------------------------------------------------------------- export file (.m3r4k1)
// Layout: "M3R4K1LB" | uint32 version | uint32 jsonLength | JSON index | raw files back to back.
async function exportBundle(lib, outPath, appVersion, onProgress) {
  const idx = await buildIndex(lib);
  const { head, jsonBuf, files, total: offset } = bundleParts(idx, appVersion);
  const total = offset;
  let done = 0;
  const out = fs.createWriteStream(outPath);
  const write = (buf) => new Promise((resolve, reject) => { out.write(buf, (e) => (e ? reject(e) : resolve())); });
  try {
    await write(head);
    await write(jsonBuf);
    for (const f of files) {
      await new Promise((resolve, reject) => {
        const rs = fs.createReadStream(f.path);
        rs.on('data', (chunk) => {
          done += chunk.length;
          if (!out.write(chunk)) { rs.pause(); out.once('drain', () => rs.resume()); }
          onProgress && onProgress(done, total);
        });
        rs.on('end', resolve);
        rs.on('error', reject);
      });
    }
    await new Promise((resolve, reject) => out.end((e) => (e ? reject(e) : resolve())));
  } catch (e) {
    out.destroy();
    try { await fsp.unlink(outPath); } catch { /* ignore */ }
    throw e;
  }
  return { tracks: idx.tracks.length, playlists: idx.playlists.length, albums: idx.albums.length, bytes: 16 + jsonBuf.length + total };
}

// ---------------------------------------------------------------- import a .m3r4k1 file
const EXT_OF_TYPE = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif', 'image/bmp': '.bmp' };

async function readBundleIndex(file) {
  const fh = await fsp.open(file, 'r');
  try {
    const head = Buffer.alloc(16);
    await fh.read(head, 0, 16, 0);
    if (head.toString('ascii', 0, 8) !== 'M3R4K1LB') throw new Error("That isn't an M3R4K1 library file.");
    const jsonLen = head.readUInt32LE(12);
    const buf = Buffer.alloc(jsonLen);
    await fh.read(buf, 0, jsonLen, 16);
    return { index: JSON.parse(buf.toString('utf8')), dataStart: 16 + jsonLen };
  } finally { await fh.close(); }
}

function copyRange(src, start, size, dest) {
  return new Promise((resolve, reject) => {
    const out = fs.createWriteStream(dest);
    out.on('error', reject);
    out.on('finish', resolve);
    if (size <= 0) return out.end();
    const rs = fs.createReadStream(src, { start, end: start + size - 1 });
    rs.on('error', (e) => { out.destroy(); reject(e); });
    rs.pipe(out);
  });
}

// Adds the songs and playlists that aren't already in this library. Never overwrites anything.
async function importBundle(file, { libDir, coverDir, trackIds = [], playlistIds = [], albumIds = [] }, onProgress) {
  const { index, dataStart } = await readBundleIndex(file);
  const files = new Map((index.files || []).map((f) => [f.name, f]));
  const haveT = new Set(trackIds), haveP = new Set(playlistIds);
  const todo = (index.tracks || []).filter((t) => !haveT.has(t.id) && files.has(`audio/${t.id}`));
  const tracks = [];
  let failed = 0;
  for (let i = 0; i < todo.length; i++) {
    const t = todo[i];
    const written = [];
    try {
      const af = files.get(`audio/${t.id}`);
      const ext = '.' + String(t.format || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '');
      const audioPath = path.join(libDir, t.id + ext);
      await copyRange(file, dataStart + af.offset, af.size, audioPath);
      written.push(audioPath);
      let cover = null;
      const cf = files.get(`cover/${t.id}`);
      if (cf) {
        cover = path.join(coverDir, `${t.id}-${Date.now()}${EXT_OF_TYPE[cf.type] || '.jpg'}`);
        await copyRange(file, dataStart + cf.offset, cf.size, cover);
        written.push(cover);
      }
      const n = { ...publicTrack(t), file: audioPath, cover, copied: true, originalName: `${t.title || t.id}${ext}` };
      for (const k of ['artist', 'album', 'year', 'genre', 'description']) if (n[k] == null) n[k] = '';
      n.favorite = !!n.favorite; n.playCount = n.playCount || 0; n.addedAt = n.addedAt || Date.now(); n.duration = n.duration || 0;
      tracks.push(n);
    } catch {
      failed++;
      for (const w of written) { try { await fsp.unlink(w); } catch { /* ignore */ } }
    }
    onProgress && onProgress(i + 1, todo.length);
  }
  const known = new Set([...trackIds, ...tracks.map((t) => t.id)]);
  const playlists = [];
  for (const p of index.playlists || []) {
    if (haveP.has(p.id)) continue;
    let cover = null;
    const pf = files.get(`plcover/${p.id}`);
    if (pf) {
      try { cover = path.join(coverDir, `${p.id}-${Date.now()}${EXT_OF_TYPE[pf.type] || '.jpg'}`); await copyRange(file, dataStart + pf.offset, pf.size, cover); } catch { cover = null; }
    }
    const pl = { id: p.id, name: p.name || 'Playlist', description: p.description || '', items: (p.items || []).filter((id) => isSec(id) || known.has(id)), secs: p.secs || {}, added: (p.added || []).filter((id) => known.has(id)), cover, createdAt: p.createdAt || Date.now() };
    if (p.smart) pl.smart = p.smart;
    playlists.push(pl);
  }
  const haveA = new Set(albumIds);
  const albums = [];
  for (const a of index.albums || []) {
    if (haveA.has(a.id)) continue;
    let cover = null;
    const af = files.get(`alcover/${a.id}`);
    if (af) {
      try { cover = path.join(coverDir, `${a.id}-${Date.now()}${EXT_OF_TYPE[af.type] || '.jpg'}`); await copyRange(file, dataStart + af.offset, af.size, cover); } catch { cover = null; }
    }
    albums.push({ id: a.id, title: a.title || 'Album', artist: a.artist || '', year: a.year || '', genre: a.genre || '', description: a.description || '', cover, items: (a.items || []).filter((id) => known.has(id)), createdAt: a.createdAt || Date.now() });
  }
  return { tracks, playlists, albums, tags: index.tags || [], skipped: (index.tracks || []).length - todo.length, failed, from: index.computer || '' };
}

function qrModules(text) {
  const q = QRCode.create(String(text), { errorCorrectionLevel: 'M' });
  return { size: q.modules.size, data: Array.from(q.modules.data) };
}

module.exports = { ShareSession, exportBundle, importBundle, lanAddresses, buildIndex, mimeOf, qrModules };
