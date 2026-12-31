// M3R4K1 — main process
const { app, BrowserWindow, ipcMain, dialog, shell, Menu, clipboard, net, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');
const fsp = fs.promises;
const crypto = require('crypto');
// loaded on first use, so the window opens sooner
let mmMod = null, shareMod = null;
const mm = { parseFile: (...a) => (mmMod || (mmMod = require('music-metadata'))).parseFile(...a) };
const shareLib = () => shareMod || (shareMod = require('./share'));

const AUDIO_EXT = ['.mp3', '.wav', '.flac', '.m4a', '.aac', '.ogg', '.oga', '.opus'];
const AUDIO_FILTER = { name: 'Audio (MP3, WAV, FLAC, M4A, AAC, OGG, Opus)', extensions: AUDIO_EXT.map((e) => e.slice(1)) };

// size + hash of the first 256 KB: cheap, and the same file always gets the same fingerprint
async function fingerprint(file) {
  const fh = await fsp.open(file, 'r');
  try {
    const st = await fh.stat();
    const buf = Buffer.alloc(Math.min(262144, st.size));
    await fh.read(buf, 0, buf.length, 0);
    return `${st.size}-${crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16)}`;
  } finally { await fh.close(); }
}
const IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'];

let win = null;
let pendingOpen = [];

const dataDir = () => app.getPath('userData');
// where songs and covers live: M3R4K1's own folder by default, or a folder you pick (Settings → Storage)
const locationFile = () => path.join(dataDir(), 'location.json');
let mediaRootCache = null;
function mediaDir() {
  if (mediaRootCache) return mediaRootCache;
  try { const j = JSON.parse(fs.readFileSync(locationFile(), 'utf8')); if (j && j.mediaDir && fs.existsSync(j.mediaDir)) return (mediaRootCache = j.mediaDir); } catch { /* default */ }
  return (mediaRootCache = dataDir());
}
const libDir = () => path.join(mediaDir(), 'library');
const coverDir = () => path.join(mediaDir(), 'covers');
const stateFile = () => path.join(dataDir(), 'm3r4k1.json');
const newId = () => crypto.randomBytes(8).toString('hex');

async function ensureDirs() {
  await fsp.mkdir(libDir(), { recursive: true });
  await fsp.mkdir(coverDir(), { recursive: true });
}

// One-time import of a library made with the earlier "Tunebox" build (copies, never moves)
async function migrateFromTunebox() {
  const oldDir = path.join(app.getPath('appData'), 'Tunebox');
  const oldState = path.join(oldDir, 'tunebox.json');
  if (fs.existsSync(stateFile()) || !fs.existsSync(oldState)) return;
  try {
    await ensureDirs();
    for (const sub of ['library', 'covers']) {
      const src = path.join(oldDir, sub);
      if (fs.existsSync(src)) await fsp.cp(src, path.join(dataDir(), sub), { recursive: true, force: false });
    }
    const data = JSON.parse(await fsp.readFile(oldState, 'utf8'));
    const fix = (p) => (typeof p === 'string' && p.startsWith(oldDir + path.sep) ? path.join(dataDir(), path.relative(oldDir, p)) : p);
    (data.tracks || []).forEach((t) => { t.file = fix(t.file); t.cover = fix(t.cover); });
    (data.playlists || []).forEach((pl) => { pl.cover = fix(pl.cover); });
    await fsp.writeFile(stateFile(), JSON.stringify(data), 'utf8');
  } catch { /* start fresh if anything goes wrong */ }
}

// ---------------------------------------------------------------- import from a link (Internet Archive items, direct audio links)
const IA_BASE = (process.env.M3R4K1_IA_BASE || 'https://archive.org').replace(/\/$/, '');
const IA_PREF = { mp3: ['VBR MP3', '320Kbps MP3', '256Kbps MP3', '192Kbps MP3', '128Kbps MP3', '64Kbps MP3', 'Ogg Vorbis', 'Flac', '24bit Flac', 'Apple Lossless Audio', 'WAVE'], lossless: ['Flac', '24bit Flac', 'WAVE', 'Apple Lossless Audio', 'VBR MP3', '320Kbps MP3', '256Kbps MP3', '192Kbps MP3', '128Kbps MP3', 'Ogg Vorbis'] };
const safeName = (n) => String(n || 'file').replace(/[\\/:*?"<>|\x00-\x1f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'file';
function parseLink(raw) {
  let u;
  try { u = new URL(String(raw || '').trim()); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const base = new URL(IA_BASE);
  const isIA = /(^|\.)archive\.org$/i.test(u.hostname) || u.host === base.host;
  if (isIA) {
    const m = u.pathname.match(/^\/(?:details|download|embed|metadata)\/([^/?#]+)(?:\/(.+))?/);
    if (m) return { kind: 'ia', id: decodeURIComponent(m[1]), file: m[2] ? decodeURIComponent(m[2]) : null };
  }
  const ext = path.extname(decodeURIComponent(u.pathname)).toLowerCase();
  if (AUDIO_EXT.includes(ext)) return { kind: 'direct', url: u.href, name: safeName(path.basename(decodeURIComponent(u.pathname))) };
  return { kind: 'other' };
}
async function fetchT(url, ms = 20000) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), ms);
  try { return await net.fetch(url, { signal: ac.signal, redirect: 'follow' }); } finally { clearTimeout(t); }
}
async function downloadTo(url, dest, onBytes, cancel) {
  const r = await net.fetch(url, { redirect: 'follow' });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const out = fs.createWriteStream(dest);
  const reader = r.body.getReader();
  try {
    for (;;) {
      if (cancel && cancel.stop) throw new Error('cancelled');
      const { done, value } = await reader.read();
      if (done) break;
      if (!out.write(Buffer.from(value))) await new Promise((res) => out.once('drain', res));
      onBytes(value.length);
    }
  } finally { await new Promise((res) => out.end(res)); }
}
let linkJob = null;

function insideDir(root, p) {
  const rel = path.relative(root, path.resolve(p));
  return !!rel && !rel.startsWith('..') && !path.isAbsolute(rel);
}
function insideDataDir(p) { return insideDir(dataDir(), p) || insideDir(mediaDir(), p); }
async function dirSize(dir) {
  let n = 0, files = 0;
  try {
    for (const e of await fsp.readdir(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) { const r = await dirSize(f); n += r.n; files += r.files; } else if (e.isFile()) { n += (await fsp.stat(f)).size; files++; }
    }
  } catch { /* missing */ }
  return { n, files };
}

// ---------- audio import ----------
async function expandPaths(paths) {
  const out = [];
  for (const p of paths) {
    try {
      const st = await fsp.stat(p);
      if (st.isDirectory()) {
        const entries = await fsp.readdir(p);
        out.push(...(await expandPaths(entries.map((e) => path.join(p, e)))));
      } else if (AUDIO_EXT.includes(path.extname(p).toLowerCase())) {
        out.push(p);
      }
    } catch { /* unreadable: skip */ }
  }
  return out;
}

async function readTags(file) {
  const info = { duration: 0 };
  try {
    const md = await mm.parseFile(file, { duration: true });
    const c = md.common || {};
    info.duration = md.format.duration || 0;
    if (c.title) info.title = c.title;
    if (c.artist) info.artist = c.artist;
    if (c.album) info.album = c.album;
    if (c.year) info.year = String(c.year);
    if (c.genre && c.genre.length) info.genre = c.genre.join(', ');
    if (c.albumartist) info.albumArtist = c.albumartist;
    if (c.track && c.track.no) info.trackNo = c.track.no;
    if (c.disk && c.disk.no) info.discNo = c.disk.no;
    if (c.comment && c.comment.length) {
      const cm = c.comment[0];
      info.description = typeof cm === 'string' ? cm : (cm && cm.text) || '';
    }
    if (Array.isArray(c.lyrics) && c.lyrics.length) { const l = c.lyrics[0]; const txt = typeof l === 'string' ? l : (l && l.text) || ''; if (txt.trim()) info.lyrics = txt; }
    const pic = c.picture && c.picture[0];
    if (pic && pic.data && pic.data.length) info.picture = pic;
  } catch { /* untagged or unreadable */ }
  return info;
}

async function writeCoverBuffer(ownerId, buf, ext) {
  await ensureDirs();
  const p = path.join(coverDir(), `${ownerId}-${Date.now()}${ext}`);
  await fsp.writeFile(p, buf);
  return p;
}

async function importOne(src, copy, known) {
  const ext = path.extname(src).toLowerCase();
  if (!AUDIO_EXT.includes(ext)) return null;
  let fp = null;
  try { fp = await fingerprint(src); } catch { /* unreadable: let the copy below fail properly */ }
  if (fp && known && known.has(fp)) {
    const tags = await readTags(src);
    return { dupOf: known.get(fp), trackNo: tags.trackNo, discNo: tags.discNo, originalName: path.basename(src) };
  }
  const id = newId();
  if (fp && known) known.set(fp, id);
  let file = src;
  if (copy) {
    file = path.join(libDir(), id + ext);
    await fsp.copyFile(src, file);
  }
  const base = path.basename(src, path.extname(src));
  const t = {
    id, title: base, artist: '', album: '', year: '', genre: '', description: '',
    file, originalName: path.basename(src), format: ext.slice(1).toUpperCase(),
    duration: 0, cover: null, favorite: false, playCount: 0, addedAt: Date.now(), copied: !!copy, fp,
  };
  // "Artist - Title" filenames as a fallback when there are no tags
  const m = base.match(/^(.+?)\s+[-–]\s+(.+)$/);
  if (m) { t.artist = m[1].trim(); t.title = m[2].trim(); }

  const tags = await readTags(file);
  t.duration = tags.duration;
  for (const k of ['title', 'artist', 'album', 'year', 'genre', 'description', 'albumArtist', 'trackNo', 'discNo', 'lyrics']) {
    if (tags[k]) t[k] = tags[k];
  }
  // song.lrc next to song.mp3 → synced lyrics
  try {
    const lrc = path.join(path.dirname(src), base + '.lrc');
    const st = await fsp.stat(lrc);
    if (st.size < 400000) t.lyrics = await fsp.readFile(lrc, 'utf8');
  } catch { /* no lyrics file */ }
  if (tags.picture) {
    const pext = /png/i.test(tags.picture.format || '') ? '.png' : '.jpg';
    try { t.cover = await writeCoverBuffer(id, tags.picture.data, pext); } catch { /* ignore */ }
  }
  return t;
}

async function importMany(paths, copy, sender, knownObj) {
  await ensureDirs();
  const files = await expandPaths(paths);
  const known = new Map(Object.entries(knownObj || {}));
  const tracks = [];
  let failed = 0, skipped = 0;
  for (let i = 0; i < files.length; i++) {
    try {
      const t = await importOne(files[i], copy, known);
      if (t && t.dupOf) skipped++;
      else if (t) tracks.push(t);
    } catch { failed++; }
    if (sender && !sender.isDestroyed()) sender.send('import:progress', { done: i + 1, total: files.length });
  }
  return { tracks, failed, skipped };
}

// ---------- albums ----------
const COVER_NAMES = /^(cover|folder|front|album|albumart|albumartlarge|artwork|art)\b/i;
async function findFolderCover(dir) {
  try {
    const imgs = (await fsp.readdir(dir)).filter((n) => IMAGE_EXT.includes(path.extname(n).toLowerCase()));
    if (!imgs.length) return null;
    const named = imgs.find((n) => COVER_NAMES.test(n));
    if (named) return path.join(dir, named);
    let best = null, bestSize = 0;
    for (const n of imgs) { const st = await fsp.stat(path.join(dir, n)).catch(() => null); if (st && st.size > bestSize) { best = n; bestSize = st.size; } }
    return best ? path.join(dir, best) : null;
  } catch { return null; }
}
const mostCommon = (vals) => {
  const m = new Map();
  for (const v of vals) if (v) m.set(v, (m.get(v) || 0) + 1);
  let best = '', n = 0;
  for (const [v, c] of m) if (c > n) { best = v; n = c; }
  return best;
};
const natural = (a, b) => String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });

// Each group of paths becomes one album. A group is either one folder (sub-folders like CD1/CD2 included) or a set of files.
async function importAlbums(groups, copy, sender, knownObj) {
  await ensureDirs();
  const known = new Map(Object.entries(knownObj || {}));
  let skipped = 0;
  const expanded = [];
  for (const g of groups) expanded.push({ ...g, files: await expandPaths(g.paths) });
  const total = expanded.reduce((a, g) => a + g.files.length, 0);
  let done = 0, failed = 0;
  const albums = [];
  for (const g of expanded) {
    if (!g.files.length) continue;
    const tracks = [];
    const entries = []; // new songs and songs you already had, in album order
    for (const f of g.files) {
      try {
        const t = await importOne(f, copy, known);
        if (t && t.dupOf) { skipped++; entries.push({ id: t.dupOf, trackNo: t.trackNo, discNo: t.discNo, originalName: t.originalName }); }
        else if (t) { tracks.push(t); entries.push(t); }
      } catch { failed++; }
      done++;
      if (sender && !sender.isDestroyed()) sender.send('import:progress', { done, total });
    }
    if (!entries.length) continue;
    const byOrder = (a, b) => (a.discNo || 1) - (b.discNo || 1) || (a.trackNo || 9999) - (b.trackNo || 9999) || natural(a.originalName, b.originalName);
    tracks.sort(byOrder);
    entries.sort(byOrder);
    const id = newId();
    // cover: an image in the folder, otherwise the first embedded cover
    let cover = null;
    const dirs = g.dir ? [g.dir] : [...new Set(g.files.map((f) => path.dirname(f)))];
    for (const d of dirs) { const c = await findFolderCover(d); if (c) { try { cover = path.join(coverDir(), `${id}-${Date.now()}${path.extname(c).toLowerCase()}`); await fsp.copyFile(c, cover); } catch { cover = null; } break; } }
    if (!cover) {
      const withCover = tracks.find((t) => t.cover);
      if (withCover) { try { cover = path.join(coverDir(), `${id}-${Date.now()}${path.extname(withCover.cover)}`); await fsp.copyFile(withCover.cover, cover); } catch { cover = null; } }
    }
    albums.push({
      id,
      title: mostCommon(tracks.map((t) => t.album)) || (g.dir ? path.basename(g.dir) : '') || 'Untitled album',
      existing: entries.filter((x) => !x.title).map((x) => x.id),
      artist: mostCommon(tracks.map((t) => t.albumArtist)) || mostCommon(tracks.map((t) => t.artist)),
      year: mostCommon(tracks.map((t) => t.year)),
      genre: mostCommon(tracks.map((t) => t.genre)),
      description: '',
      cover,
      items: [...new Set(entries.map((t) => t.id))],
      createdAt: Date.now(),
      tracks,
    });
  }
  return { albums, failed, skipped };
}

// ---------- state ----------
let saveChain = Promise.resolve();
function saveState(json) {
  saveChain = saveChain.then(async () => {
    // never let an empty library replace one that has songs: keep the old one as a backup first
    try {
      const next = JSON.parse(json);
      if (next && Array.isArray(next.tracks) && next.tracks.length === 0 && fs.existsSync(stateFile())) {
        const old = JSON.parse(await fsp.readFile(stateFile(), 'utf8'));
        if (old && Array.isArray(old.tracks) && old.tracks.length > 0) { await fsp.mkdir(backupDir(), { recursive: true }); await fsp.copyFile(stateFile(), path.join(backupDir(), `m3r4k1-${new Date().toISOString().slice(0, 10)}-before.json`)); }
      }
    } catch { /* still save */ }
    const tmp = stateFile() + '.tmp';
    try {
      await fsp.writeFile(tmp, json, 'utf8');
      await fsp.rename(tmp, stateFile());
    } catch {
      await fsp.writeFile(stateFile(), json, 'utf8');
    }
  }).catch(() => {});
  return saveChain;
}

// ---------- automatic backups: a copy of the library settings file once a day, the last 7 kept ----------
// (playlists, albums, tags, sections, lyrics, stats, journal, settings: the file that lists your music, not the music itself)
const backupDir = () => path.join(dataDir(), 'backups');
const BACKUP_KEEP = 7;
async function listBackups() {
  try {
    const names = (await fsp.readdir(backupDir())).filter((n) => /^m3r4k1-\d{4}-\d{2}-\d{2}(-[a-z]+)?\.json$/.test(n)).sort().reverse();
    const out = [];
    for (const n of names) { try { const st = await fsp.stat(path.join(backupDir(), n)); out.push({ name: n, size: st.size, at: st.mtimeMs, date: n.slice(7, 17), kind: (n.match(/-([a-z]+)\.json$/) || [])[1] || 'daily' }); } catch { /* gone */ } }
    return out;
  } catch { return []; }
}
async function makeBackup(kind) {
  await saveChain;
  if (!fs.existsSync(stateFile())) return null;
  await fsp.mkdir(backupDir(), { recursive: true });
  const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const name = `m3r4k1-${day}${kind && kind !== 'daily' ? '-' + kind : ''}.json`;
  const raw = await fsp.readFile(stateFile(), 'utf8');
  try { const j = JSON.parse(raw); if (!j || !Array.isArray(j.tracks)) return null; } catch { return null; } // never back up a broken file
  await fsp.writeFile(path.join(backupDir(), name), raw, 'utf8');
  // keep the newest 7 daily ones, and the newest 3 made before a restore
  const all = await listBackups();
  const daily = all.filter((b) => b.kind === 'daily'), other = all.filter((b) => b.kind !== 'daily');
  for (const b of [...daily.slice(BACKUP_KEEP), ...other.slice(3)]) await fsp.unlink(path.join(backupDir(), b.name)).catch(() => {});
  return name;
}
async function dailyBackup() {
  const today = new Date(); const day = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const have = await listBackups();
  if (have.some((b) => b.kind === 'daily' && b.date === day)) return null;
  return makeBackup('daily');
}

// ---------- IPC ----------
// ---------------------------------------------------------------- one-click updates (only when you ask, or when you turned on "check when M3R4K1 starts")
// The only thing sent is a plain request for the latest release on GitHub. No id, no stats, nothing about your library.
const UPDATE_API = process.env.M3R4K1_UPDATE_URL || 'https://api.github.com/repos/luvremak/M3R4K1/releases/latest';
const RELEASES_PAGE = 'https://github.com/luvremak/M3R4K1/releases/latest';
const verParts = (v) => String(v || '').replace(/^v/i, '').split(/[.+-]/).slice(0, 3).map((x) => parseInt(x, 10) || 0);
const newerThan = (a, b) => { const x = verParts(a), y = verParts(b); for (let i = 0; i < 3; i++) { if (x[i] !== y[i]) return x[i] > y[i]; } return false; };
function installKind() {
  if (process.env.M3R4K1_UPDATE_KIND) return process.env.M3R4K1_UPDATE_KIND; // for tests
  if (process.platform === 'win32' && process.env.PORTABLE_EXECUTABLE_FILE) return 'portable';
  if (process.platform === 'linux' && process.env.APPIMAGE) return 'appimage';
  if (process.platform === 'win32' && app.isPackaged) return 'installer';
  return 'manual';
}
function pickAsset(assets, kind) {
  const by = (re) => (assets || []).find((a) => re.test(a.name || ''));
  if (kind === 'portable') return by(/portable.*\.exe$/i);
  if (kind === 'appimage') return by(/\.appimage$/i);
  if (kind === 'installer') return by(/setup.*\.exe$/i);
  return null;
}
let updateInfo = null, updateJob = null;
async function checkUpdate() {
  const r = await fetchT(UPDATE_API, 15000);
  if (!r.ok) throw new Error(r.status === 404 ? 'No releases published yet' : `GitHub answered ${r.status}`);
  const j = await r.json();
  const version = String(j.tag_name || j.name || '').replace(/^v/i, '');
  const kind = installKind();
  const asset = pickAsset(j.assets, kind);
  updateInfo = { version, newer: newerThan(version, app.getVersion()), current: app.getVersion(), notes: String(j.body || '').slice(0, 4000), kind, page: j.html_url || RELEASES_PAGE,
    asset: asset ? { name: asset.name, size: asset.size, url: asset.browser_download_url } : null };
  return updateInfo;
}
async function installUpdate(send) {
  if (!updateInfo || !updateInfo.newer || !updateInfo.asset) throw new Error('No update to install');
  if (updateJob) throw new Error('Already updating');
  updateJob = { stop: false };
  const os = require('os');
  const { asset, kind } = updateInfo;
  const okHost = /^https:\/\/(github\.com|objects\.githubusercontent\.com|release-assets\.githubusercontent\.com)\//i.test(asset.url) || !!process.env.M3R4K1_UPDATE_URL;
  if (!okHost) throw new Error('Unexpected download address');
  const tmp = path.join(os.tmpdir(), `m3r4k1-update-${process.pid}-${safeName(asset.name)}`);
  try {
    let got = 0, last = 0;
    await downloadTo(asset.url, tmp, (n) => { got += n; if (Date.now() - last > 200) { last = Date.now(); send({ got, total: asset.size }); } }, updateJob);
    const st = await fsp.stat(tmp);
    if (asset.size && st.size !== asset.size) throw new Error('The download was incomplete. Try again.');
    send({ got: st.size, total: st.size, done: true });
    const { spawn } = require('child_process');
    if (kind === 'appimage') {
      const target = process.env.M3R4K1_UPDATE_TARGET || process.env.APPIMAGE;
      await fsp.copyFile(tmp, target + '.new');
      await fsp.chmod(target + '.new', 0o755);
      await fsp.rename(target + '.new', target); // the running copy keeps its old file until it quits
      if (!process.env.M3R4K1_UPDATE_TARGET) spawn(target, [], { detached: true, stdio: 'ignore' }).unref();
    } else if (kind === 'portable') {
      const target = process.env.M3R4K1_UPDATE_TARGET || process.env.PORTABLE_EXECUTABLE_FILE;
      const script = path.join(os.tmpdir(), `m3r4k1-update-${process.pid}.cmd`);
      const q = (x) => `"${String(x).replace(/"/g, '')}"`;
      await fsp.writeFile(script, [
        '@echo off', 'setlocal',
        `set TRIES=0`,
        ':wait', `tasklist /FI "PID eq ${process.pid}" 2>NUL | find "${process.pid}" >NUL`, 'if not errorlevel 1 (', '  timeout /t 1 /nobreak >NUL', '  goto wait', ')',
        ':copy', `copy /Y ${q(tmp)} ${q(target)} >NUL`, 'if errorlevel 1 (', '  set /a TRIES+=1', '  if %TRIES% LSS 20 (', '    timeout /t 1 /nobreak >NUL', '    goto copy', '  )', ')',
        `del ${q(tmp)} >NUL 2>&1`, `start "" ${q(target)}`, '(goto) 2>nul & del "%~f0"', '',
      ].join('\r\n'));
      if (!process.env.M3R4K1_UPDATE_TARGET) spawn('cmd.exe', ['/c', script], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
    } else if (kind === 'installer') {
      // installs quietly into the same folder, keeps your library (it lives in your user folder, not the app's), then opens M3R4K1 again
      spawn(tmp, ['/S', '--updated', '--force-run'], { detached: true, stdio: 'ignore' }).unref();
    } else throw new Error('This copy of M3R4K1 can\'t update itself');
    updateJob = null;
    if (!process.env.M3R4K1_UPDATE_TARGET) setTimeout(() => app.quit(), 400);
    return true;
  } catch (e) {
    updateJob = null;
    if (kind !== 'installer') fsp.unlink(tmp).catch(() => {});
    throw e;
  }
}

// ---------------------------------------------------------------- mini player: a small always-on-top window that mirrors the player
let miniWin = null, miniBounds = null;
const miniFile = () => path.join(dataDir(), 'mini.json');
function openMini() {
  if (miniWin && !miniWin.isDestroyed()) { miniWin.show(); miniWin.focus(); return; }
  try { miniBounds = miniBounds || JSON.parse(fs.readFileSync(miniFile(), 'utf8')); } catch { miniBounds = null; }
  const { screen } = require('electron');
  const wa = screen.getPrimaryDisplay().workArea;
  const W = 360, H = 112;
  let x = wa.x + wa.width - W - 24, y = wa.y + wa.height - H - 24;
  if (miniBounds && screen.getAllDisplays().some((d) => { const a = d.workArea; return miniBounds.x >= a.x - 40 && miniBounds.y >= a.y - 40 && miniBounds.x < a.x + a.width - 40 && miniBounds.y < a.y + a.height - 40; })) ({ x, y } = miniBounds);
  miniWin = new BrowserWindow({
    width: W, height: H, x, y, frame: false, resizable: false, maximizable: false, minimizable: false, fullscreenable: false,
    alwaysOnTop: true, skipTaskbar: true, backgroundColor: '#000000', title: 'M3R4K1 mini', show: false, roundedCorners: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload-mini.js'), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  miniWin.setAlwaysOnTop(true, 'floating');
  miniWin.once('ready-to-show', () => miniWin.showInactive());
  miniWin.webContents.on('will-navigate', (e) => e.preventDefault());
  miniWin.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  const keep = () => { if (miniWin && !miniWin.isDestroyed()) { miniBounds = miniWin.getBounds(); fs.promises.writeFile(miniFile(), JSON.stringify({ x: miniBounds.x, y: miniBounds.y })).catch(() => {}); } };
  miniWin.on('moved', keep);
  miniWin.on('closed', () => { miniWin = null; if (win && !win.isDestroyed()) win.webContents.send('mini:closed'); });
  miniWin.loadFile(path.join(__dirname, 'renderer', 'mini.html'));
}
function closeMini() { if (miniWin && !miniWin.isDestroyed()) miniWin.close(); }

function registerIpc() {
  ipcMain.handle('update:check', async () => { try { return { ok: true, ...(await checkUpdate()) }; } catch (e) { return { ok: false, error: e.message }; } });
  ipcMain.handle('update:install', async (e) => { try { await installUpdate((p) => { if (!e.sender.isDestroyed()) e.sender.send('update:progress', p); }); return { ok: true }; } catch (err) { return { ok: false, error: err.message }; } });
  ipcMain.handle('update:page', () => shell.openExternal(updateInfo && updateInfo.page ? updateInfo.page : RELEASES_PAGE));
  ipcMain.handle('mini:toggle', (_e, on) => { if (on === false || (on == null && miniWin)) closeMini(); else openMini(); return !!miniWin; });
  ipcMain.on('mini:state', (_e, st) => { if (miniWin && !miniWin.isDestroyed()) miniWin.webContents.send('mini:state', st); });
  ipcMain.on('mini:cmd', (_e, cmd, arg) => {
    if (!win || win.isDestroyed()) return;
    if (cmd === 'expand') { if (win.isMinimized()) win.restore(); win.show(); win.focus(); if (arg) closeMini(); return; }
    if (cmd === 'close') return closeMini();
    win.webContents.send('mini:cmd', cmd, arg);
  });
  ipcMain.handle('state:load', async () => {
    // a file that exists but can't be read is NOT an empty library: try again, then the newest backup, and say so
    if (!fs.existsSync(stateFile())) return null;
    for (let i = 0; i < 4; i++) {
      try { const j = JSON.parse(await fsp.readFile(stateFile(), 'utf8')); if (j && typeof j === 'object') return j; } catch { /* retry */ }
      await new Promise((r) => setTimeout(r, 400));
    }
    for (const b of await listBackups()) {
      try { const j = JSON.parse(await fsp.readFile(path.join(backupDir(), b.name), 'utf8')); if (j && Array.isArray(j.tracks)) { j.__restoredFrom = b.date; return j; } } catch { /* next */ }
    }
    return { __unreadable: true };
  });
  ipcMain.handle('state:save', async (_e, json) => { await saveState(json); return true; });
  ipcMain.handle('backup:list', async () => ({ list: await listBackups(), dir: backupDir() }));
  ipcMain.handle('backup:now', async () => { try { return { ok: true, name: await makeBackup('daily') }; } catch (e) { return { ok: false, error: e.message }; } });
  ipcMain.handle('backup:open', async () => { await fsp.mkdir(backupDir(), { recursive: true }); return shell.openPath(backupDir()); });
  ipcMain.handle('backup:restore', async (e, name) => {
    const file = path.join(backupDir(), path.basename(String(name || '')));
    try {
      const raw = await fsp.readFile(file, 'utf8');
      const j = JSON.parse(raw);
      if (!j || !Array.isArray(j.tracks)) throw new Error('That backup looks damaged');
      await makeBackup('before'); // so the restore itself can be undone
      await saveChain;
      await fsp.writeFile(stateFile() + '.tmp', raw, 'utf8');
      await fsp.rename(stateFile() + '.tmp', stateFile());
      setTimeout(() => { if (!e.sender.isDestroyed()) e.sender.reload(); }, 300);
      return { ok: true };
    } catch (err) { return { ok: false, error: err.message }; }
  });

  ipcMain.handle('tracks:importDialog', async (e, copy, known) => {
    const r = await dialog.showOpenDialog(win, {
      title: 'Add music', properties: ['openFile', 'multiSelections'],
      filters: [AUDIO_FILTER],
    });
    if (r.canceled) return { tracks: [], failed: 0 };
    return importMany(r.filePaths, copy, e.sender, known);
  });
  ipcMain.handle('tracks:importFolderDialog', async (e, copy, known) => {
    const r = await dialog.showOpenDialog(win, { title: 'Add a folder of music', properties: ['openDirectory', 'multiSelections'] });
    if (r.canceled) return { tracks: [], failed: 0 };
    return importMany(r.filePaths, copy, e.sender, known);
  });
  ipcMain.handle('tracks:importPaths', (e, paths, copy, known) => importMany(paths || [], copy, e.sender, known));
  ipcMain.handle('tracks:fingerprints', async (_e, paths) => Promise.all((paths || []).map((p) => fingerprint(p).catch(() => null))));
  ipcMain.handle('albums:import', async (e, mode, paths, copy, known) => {
    let groups;
    if (mode === 'folder') {
      const r = await dialog.showOpenDialog(win, { title: 'Choose an album folder (or several)', properties: ['openDirectory', 'multiSelections'] });
      if (r.canceled || !r.filePaths.length) return null;
      groups = r.filePaths.map((d) => ({ dir: d, paths: [d] }));
    } else if (mode === 'files') {
      const r = await dialog.showOpenDialog(win, { title: "Choose the album's songs", properties: ['openFile', 'multiSelections'], filters: [AUDIO_FILTER] });
      if (r.canceled || !r.filePaths.length) return null;
      groups = [{ dir: null, paths: r.filePaths }];
    } else {
      groups = (paths || []).map((d) => ({ dir: d, paths: [d] }));
    }
    return importAlbums(groups, copy, e.sender, known);
  });
  ipcMain.handle('files:dirs', async (_e, paths) =>
    Promise.all((paths || []).map((p) => fsp.stat(p).then((s) => s.isDirectory(), () => false))));

  ipcMain.handle('tracks:replaceAudio', async (_e, trackId, copy) => {
    const r = await dialog.showOpenDialog(win, {
      title: 'Choose the audio file', properties: ['openFile'],
      filters: [AUDIO_FILTER],
    });
    if (r.canceled || !r.filePaths[0]) return null;
    const src = r.filePaths[0];
    const ext = path.extname(src).toLowerCase();
    let file = src;
    if (copy) {
      await ensureDirs();
      file = path.join(libDir(), `${trackId}-${Date.now()}${ext}`);
      await fsp.copyFile(src, file);
    }
    const tags = await readTags(file);
    return { file, format: ext.slice(1).toUpperCase(), duration: tags.duration, originalName: path.basename(src), copied: !!copy };
  });

  ipcMain.handle('cover:pick', async (_e, ownerId) => {
    const r = await dialog.showOpenDialog(win, {
      title: 'Choose a cover image', properties: ['openFile'],
      filters: [{ name: 'Images', extensions: IMAGE_EXT.map((x) => x.slice(1)) }],
    });
    if (r.canceled || !r.filePaths[0]) return null;
    const src = r.filePaths[0];
    return writeCoverBuffer(ownerId, await fsp.readFile(src), path.extname(src).toLowerCase());
  });
  ipcMain.handle('cover:fromPath', async (_e, ownerId, src) => {
    const ext = path.extname(src || '').toLowerCase();
    if (!IMAGE_EXT.includes(ext)) return null;
    return writeCoverBuffer(ownerId, await fsp.readFile(src), ext);
  });
  ipcMain.handle('cover:dataUrl', async (_e, p) => {
    if (!p || !insideDataDir(p)) return null;
    try {
      const ext = path.extname(p).toLowerCase();
      const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
      return `data:${mime};base64,${(await fsp.readFile(p)).toString('base64')}`;
    } catch { return null; }
  });
  ipcMain.handle('cover:writeData', async (_e, ownerId, b64) => {
    const buf = Buffer.from(String(b64 || ''), 'base64');
    if (!buf.length || buf.length > 12e6) return null;
    return writeCoverBuffer(ownerId, buf, '.jpg');
  });
  ipcMain.handle('cover:fromClipboard', async (_e, ownerId) => {
    const img = clipboard.readImage();
    if (img.isEmpty()) return null;
    return writeCoverBuffer(ownerId, img.toPNG(), '.png');
  });

  ipcMain.handle('files:delete', async (_e, paths) => {
    for (const p of paths || []) {
      if (p && insideDataDir(p)) { try { await fsp.unlink(p); } catch { /* already gone */ } }
    }
    return true;
  });
  ipcMain.handle('files:exists', async (_e, paths) =>
    Promise.all((paths || []).map((p) => fsp.access(p).then(() => true, () => false))));

  ipcMain.handle('shell:show', (_e, p) => { if (p) shell.showItemInFolder(p); });
  ipcMain.handle('shell:openDataDir', () => shell.openPath(mediaDir()));
  ipcMain.handle('lyrics:pick', async () => {
    const r = await dialog.showOpenDialog(win, { title: 'Choose a lyrics file', filters: [{ name: 'Lyrics', extensions: ['lrc', 'txt'] }], properties: ['openFile'] });
    if (r.canceled || !r.filePaths[0]) return null;
    try { const st = await fsp.stat(r.filePaths[0]); if (st.size > 400000) return null; return await fsp.readFile(r.filePaths[0], 'utf8'); } catch { return null; }
  });
  // ---- import from a link
  ipcMain.handle('link:inspect', async (_e, raw, quality) => {
    const L = parseLink(raw);
    if (!L) return { error: 'badurl' };
    if (L.kind === 'other') return { error: 'unsupported' };
    if (L.kind === 'direct') return { kind: 'direct', url: L.url, title: L.name, files: [{ name: L.name, title: path.basename(L.name, path.extname(L.name)) }] };
    let meta;
    try {
      const r = await fetchT(`${IA_BASE}/metadata/${encodeURIComponent(L.id)}`);
      if (!r.ok) return { error: 'http', status: r.status };
      meta = await r.json();
    } catch (err) { return { error: 'network', message: String(err.message || err) }; }
    if (!meta || !Array.isArray(meta.files) || !meta.files.length) return { error: 'notfound' };
    const md = meta.metadata || {};
    const one = (v) => (Array.isArray(v) ? v[0] : v) || '';
    const pref = IA_PREF[quality === 'lossless' ? 'lossless' : 'mp3'];
    const rank = (f) => { const i = pref.indexOf(f.format); return i < 0 ? 99 : i; };
    const audio = meta.files.filter((f) => AUDIO_EXT.includes(path.extname(f.name || '').toLowerCase()) && !/_sample\.|_64kb\.mp3$/i.test(f.name));
    const byStem = new Map();
    for (const f of audio) {
      const stem = (f.original || f.name).replace(/\.[^.]+$/, '').replace(/_vbr$|_64kb$/i, '');
      const cur = byStem.get(stem);
      if (!cur || rank(f) < rank(cur)) byStem.set(stem, f);
    }
    let files = [...byStem.values()];
    if (L.file) { const hit = audio.find((f) => f.name === L.file) || files.find((f) => (f.original || '') === L.file); files = hit ? [hit] : files; }
    const num = (v) => parseInt(String(v || '').split('/')[0], 10) || 0;
    // order like the release: folder (CD1/, CD2/…), then disc, then track. Collections often restart track numbers per disc,
    // so if the same number still repeats, the file names (which usually carry the real order) decide instead.
    const nat = (a, b) => String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
    const dirOf = (f) => (String(f.name).includes('/') ? String(f.name).replace(/\/[^/]*$/, '') : '');
    const discOf = (f) => num(f.disc) || (/(?:^|[^a-z])(?:cd|dis[ck])\s*0*(\d+)/i.exec(f.name) || [])[1] * 1 || 0;
    const seen = new Set();
    const dup = files.some((f) => { const k = `${dirOf(f)}|${discOf(f)}|${num(f.track)}`; if (!num(f.track)) return false; if (seen.has(k)) return true; seen.add(k); return false; });
    files.sort((a, b) => nat(dirOf(a), dirOf(b)) || discOf(a) - discOf(b) || (dup ? 0 : num(a.track) - num(b.track)) || nat(a.name, b.name));
    return {
      kind: 'ia', id: L.id, title: one(md.title) || L.id, creator: one(md.creator), year: String(one(md.date) || one(md.year) || '').slice(0, 4),
      description: String(one(md.description) || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 600), license: one(md.licenseurl),
      cover: `${IA_BASE}/services/img/${encodeURIComponent(L.id)}`,
      files: files.map((f) => ({ name: f.name, title: f.title || '', artist: f.creator || f.artist || '', album: f.album || '', track: num(f.track), size: +f.size || 0, length: parseFloat(f.length) || 0, format: f.format || '' })),
    };
  });
  ipcMain.handle('link:download', async (e, job) => {
    const tmp = path.join(app.getPath('temp'), `m3r4k1-link-${newId()}`);
    const folder = path.join(tmp, safeName(job.albumTitle || job.title || 'Download'));
    await fsp.mkdir(folder, { recursive: true });
    linkJob = { stop: false };
    const files = job.files || [];
    const total = files.reduce((n, f) => n + (f.size || 0), 0);
    let done = 0;
    const paths = [];
    try {
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        // numbered in the order you saw, so two discs' "01 …" files can't overwrite each other and the album keeps that order
        const dest = path.join(folder, files.length > 1 ? `${String(i + 1).padStart(String(files.length).length, '0')} ${safeName(path.basename(f.name))}` : safeName(path.basename(f.name)));
        const url = job.kind === 'ia' ? `${IA_BASE}/download/${encodeURIComponent(job.id)}/${f.name.split('/').map(encodeURIComponent).join('/')}` : job.url;
        await downloadTo(url, dest, (n) => { done += n; e.sender.send('link:progress', { i, n: files.length, done, total, name: f.title || f.name }); }, linkJob);
        paths.push(dest);
      }
      if (job.kind === 'ia' && job.asAlbum) {
        try { const r = await fetchT(`${IA_BASE}/services/img/${encodeURIComponent(job.id)}`); if (r.ok) await fsp.writeFile(path.join(folder, 'cover.jpg'), Buffer.from(await r.arrayBuffer())); } catch { /* no cover */ }
      }
      const known = job.known || {};
      const res = job.asAlbum ? await importAlbums([{ dir: folder, paths: [folder] }], true, e.sender, known) : await importMany(paths, true, e.sender, known);
      return { ok: true, ...res };
    } catch (err) {
      return { error: err.message === 'cancelled' ? 'cancelled' : 'download', message: String(err.message || err) };
    } finally {
      linkJob = null;
      fsp.rm(tmp, { recursive: true, force: true }).catch(() => {});
    }
  });
  // taskbar visualizer: a small badge on Windows, the whole window icon elsewhere
  let vizIconOn = false;
  ipcMain.on('win:vizIcon', (_e, dataUrl) => {
    if (!win || win.isDestroyed()) return;
    try {
      if (!dataUrl) {
        if (!vizIconOn) return;
        vizIconOn = false;
        if (process.platform === 'win32') win.setOverlayIcon(null, '');
        else win.setIcon(path.join(__dirname, 'build', 'icon.png'));
        return;
      }
      vizIconOn = true;
      const img = nativeImage.createFromDataURL(dataUrl);
      if (process.platform === 'win32') win.setOverlayIcon(img, 'Playing');
      else win.setIcon(img);
    } catch { /* ignore */ }
  });
  ipcMain.handle('win:fullscreen', (_e, mode) => { if (!win) return false; win.setFullScreen(mode === 'leave' ? false : !win.isFullScreen()); return win.isFullScreen(); });
  ipcMain.handle('link:cancel', () => { if (linkJob) linkJob.stop = true; return true; });
  // ---- storage folder
  ipcMain.handle('storage:info', async () => {
    const a = await dirSize(libDir()), b = await dirSize(coverDir());
    let free = null;
    try { const st = await fsp.statfs(mediaDir()); free = st.bavail * st.bsize; } catch { /* unknown */ }
    return { dir: mediaDir(), isDefault: path.resolve(mediaDir()) === path.resolve(dataDir()), defaultDir: dataDir(), size: a.n + b.n, files: a.files + b.files, free };
  });
  ipcMain.handle('storage:pick', async () => {
    const r = await dialog.showOpenDialog(win, { title: 'Choose where M3R4K1 keeps your music', properties: ['openDirectory', 'createDirectory'] });
    if (r.canceled || !r.filePaths[0]) return null;
    const pick = r.filePaths[0];
    const target = path.basename(pick).toLowerCase() === 'm3r4k1' ? pick : path.join(pick, 'M3R4K1');
    let free = null;
    try { const st = await fsp.statfs(pick); free = st.bavail * st.bsize; } catch { /* unknown */ }
    return { target, free };
  });
  // copy everything to the new folder, check every file, then switch. The old copies are removed only after the app has saved the new paths.
  ipcMain.handle('storage:move', async (e, target) => {
    const from = mediaDir();
    if (target === 'default') target = dataDir();
    target = path.resolve(String(target || ''));
    if (!target || path.resolve(from) === target) return { error: 'same' };
    if (insideDir(from, target) && path.resolve(dataDir()) !== target) return { error: 'inside' };
    const subs = ['library', 'covers'];
    const list = [];
    for (const sub of subs) {
      const walk = async (d, rel) => {
        let ents = [];
        try { ents = await fsp.readdir(d, { withFileTypes: true }); } catch { return; }
        for (const en of ents) {
          const f = path.join(d, en.name), r = path.join(rel, en.name);
          if (en.isDirectory()) await walk(f, r); else if (en.isFile()) list.push({ src: f, rel: r, size: (await fsp.stat(f)).size });
        }
      };
      await walk(path.join(from, sub), sub);
    }
    const total = list.reduce((n, f) => n + f.size, 0);
    try { const st = await fsp.statfs(fs.existsSync(target) ? target : path.dirname(target)); if (st.bavail * st.bsize < total + 50e6) return { error: 'space', need: total, free: st.bavail * st.bsize }; } catch { /* unknown, try anyway */ }
    let done = 0;
    try {
      for (const sub of subs) await fsp.mkdir(path.join(target, sub), { recursive: true });
      for (const f of list) {
        const dst = path.join(target, f.rel);
        await fsp.mkdir(path.dirname(dst), { recursive: true });
        await fsp.copyFile(f.src, dst);
        if ((await fsp.stat(dst)).size !== f.size) throw new Error(`copy check failed: ${f.rel}`);
        done += f.size;
        e.sender.send('storage:progress', { done, total, file: path.basename(f.src) });
      }
    } catch (err) { return { error: 'copy', message: String(err.message || err) }; }
    if (path.resolve(target) === path.resolve(dataDir())) { try { await fsp.unlink(locationFile()); } catch { /* none */ } }
    else await fsp.writeFile(locationFile(), JSON.stringify({ mediaDir: target }), 'utf8');
    mediaRootCache = null;
    return { ok: true, from, to: mediaDir(), total, files: list.length };
  });
  ipcMain.handle('storage:cleanup', async (_e, from) => {
    from = path.resolve(String(from || ''));
    if (!from || from === path.resolve(mediaDir())) return false;
    for (const sub of ['library', 'covers']) { try { await fsp.rm(path.join(from, sub), { recursive: true, force: true }); } catch { /* leave it */ } }
    if (path.resolve(from) !== path.resolve(dataDir())) { try { await fsp.rmdir(from); } catch { /* not empty: keep */ } }
    return true;
  });
  ipcMain.handle('app:info', () => ({
    version: app.getVersion(), dataDir: mediaDir(), platform: process.platform, hostname: require('os').hostname(),
    relays: process.env.M3R4K1_RELAYS ? process.env.M3R4K1_RELAYS.split(',').map((x) => x.trim()).filter(Boolean) : null,
  }));
  ipcMain.handle('qr:make', (_e, text) => { try { return shareLib().qrModules(text); } catch { return null; } });
  // ---- friends & devices: direct transfers (the connection itself lives in the window)
  const p2pFiles = new Map(); // key -> path, only for files this computer has offered
  const p2pWrites = new Map(); // handle -> { fh, path }
  let p2pHandle = 0;
  ipcMain.handle('p2p:index', async (_e, libJson) => {
    const idx = await shareLib().buildIndex(JSON.parse(libJson));
    const files = [];
    for (const [k, f] of idx.files) { p2pFiles.set(k, f.path); files.push({ name: k, size: f.size, type: shareLib().mimeOf(f.path) }); }
    return { tracks: idx.tracks, playlists: idx.playlists, albums: idx.albums, tags: idx.tags, soundBoard: idx.soundBoard, musicBoard: idx.musicBoard, computer: require('os').hostname(), files };
  });
  ipcMain.handle('p2p:read', async (_e, key, off, len) => {
    const p = p2pFiles.get(String(key));
    if (!p) throw new Error('denied');
    const fh = await fsp.open(p, 'r');
    try {
      const buf = Buffer.alloc(Math.max(0, Math.min(len | 0, 4 << 20)));
      const { bytesRead } = await fh.read(buf, 0, buf.length, Math.max(0, off || 0));
      return buf.subarray(0, bytesRead);
    } finally { await fh.close(); }
  });
  ipcMain.handle('p2p:open', async (_e, kind, name) => {
    await ensureDirs();
    const dir = kind === 'cover' ? coverDir() : libDir();
    const safe = path.basename(String(name || 'file')).replace(/[^\w.\-]/g, '_').slice(0, 120) || 'file';
    let p = path.join(dir, safe);
    if (fs.existsSync(p)) p = path.join(dir, `${Date.now()}-${safe}`);
    const fh = await fsp.open(p, 'w');
    const h = ++p2pHandle;
    p2pWrites.set(h, { fh, path: p });
    return h;
  });
  ipcMain.handle('p2p:write', async (_e, h, bytes) => {
    const w = p2pWrites.get(h);
    if (!w) throw new Error('closed');
    await w.fh.write(Buffer.from(bytes));
    return true;
  });
  ipcMain.handle('p2p:close', async (_e, h, ok) => {
    const w = p2pWrites.get(h);
    if (!w) return null;
    p2pWrites.delete(h);
    try { await w.fh.close(); } catch { /* already closed */ }
    if (!ok) { try { await fsp.unlink(w.path); } catch { /* gone */ } return null; }
    return w.path;
  });
  ipcMain.handle('p2p:exportSel', async (_e, libJson, name) => {
    const stamp = new Date().toISOString().slice(0, 10);
    const safe = String(name || 'M3R4K1 music').replace(/[\\/:*?"<>|]/g, ' ').slice(0, 80).trim() || 'M3R4K1 music';
    const r = await dialog.showSaveDialog(win, {
      title: 'Save as a file', defaultPath: path.join(app.getPath('documents'), `${safe} ${stamp}.m3r4k1`),
      filters: [{ name: 'M3R4K1 library', extensions: ['m3r4k1'] }],
    });
    if (r.canceled || !r.filePath) return null;
    try { const res = await shareLib().exportBundle(JSON.parse(libJson), r.filePath, app.getVersion()); return { ...res, path: r.filePath }; }
    catch (err) { return { error: String(err && err.message || err) }; }
  });
  // Windows: allow the Send-to-phone ports through the firewall (asks for admin rights once)
  ipcMain.handle('share:firewall', () => new Promise((resolve) => {
    if (process.platform !== 'win32') return resolve({ ok: false, error: 'not windows' });
    const rule = 'M3R4K1-Send-to-phone';
    const cmd = `netsh advfirewall firewall delete rule name=${rule} >nul 2>&1 & netsh advfirewall firewall add rule name=${rule} dir=in action=allow protocol=TCP localport=47321-47330 profile=any`;
    const ps = `$p = Start-Process -FilePath 'cmd.exe' -ArgumentList '/c','${cmd}' -Verb RunAs -WindowStyle Hidden -Wait -PassThru; exit $p.ExitCode`;
    const enc = Buffer.from(ps, 'utf16le').toString('base64');
    require('child_process').execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand', enc], { windowsHide: true }, (err) => {
      resolve(err ? { ok: false, error: /cancel/i.test(String(err.message)) ? 'cancelled' : String(err.message).slice(0, 200) } : { ok: true });
    });
  }));
  // ---- send to phone
  let share = null;
  const sendShare = (ev) => { if (win && !win.isDestroyed()) win.webContents.send('share:event', ev); };
  // the phone's sync packet goes to the window (which owns the library) and its answer comes back
  const syncWaits = new Map(); let syncSeq = 0;
  const onShareSync = (packet) => new Promise((resolve) => {
    if (!win || win.isDestroyed()) return resolve(null);
    const id = ++syncSeq; syncWaits.set(id, resolve);
    win.webContents.send('share:sync', id, packet);
    setTimeout(() => { if (syncWaits.has(id)) { syncWaits.delete(id); resolve(null); } }, 20000);
  });
  ipcMain.handle('share:syncReply', (_e, id, packet) => { const r = syncWaits.get(id); if (r) { syncWaits.delete(id); r(packet); } return true; });
  // a phone-only song arriving as a safety copy: the window decides if it's new, then adds it with the phone's id
  const askWin = (payload) => new Promise((resolve) => {
    if (!win || win.isDestroyed()) return resolve(null);
    const id = ++syncSeq; syncWaits.set(id, resolve);
    win.webContents.send('share:backup', id, payload);
    setTimeout(() => { if (syncWaits.has(id)) { syncWaits.delete(id); resolve(null); } }, 30000);
  });
  const onShareBackup = async (o) => {
    if (o.phase === 'open') {
      const st = await askWin({ phase: 'check', id: o.id, cover: o.cover });
      if (!st || !st.want) return null;
      await ensureDirs();
      const ext = o.cover ? '.jpg' : '.' + (String((o.meta && o.meta.format) || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '') || 'mp3');
      let p = path.join(o.cover ? coverDir() : libDir(), `${o.id}-phone${ext}`);
      if (fs.existsSync(p)) p = path.join(o.cover ? coverDir() : libDir(), `${o.id}-phone-${Date.now()}${ext}`);
      return p;
    }
    if (!o.ok) { await fsp.unlink(o.path).catch(() => {}); return { ok: false }; }
    const r = await askWin({ phase: 'add', id: o.id, cover: o.cover, meta: o.meta, path: o.path, size: o.size });
    if (!r || !r.ok) await fsp.unlink(o.path).catch(() => {});
    return r;
  };
  ipcMain.handle('share:start', async (_e, libJson, phoneUrl) => {
    if (share) share.stop();
    share = new (shareLib().ShareSession)(sendShare, onShareSync, onShareBackup);
    try { return await share.start(JSON.parse(libJson), phoneUrl); } catch (e) { share = null; return { error: String(e && e.message || e) }; }
  });
  ipcMain.handle('share:stop', () => { if (share) share.stop(); share = null; return true; });
  ipcMain.handle('share:export', async (e, libJson) => {
    const stamp = new Date().toISOString().slice(0, 10);
    const r = await dialog.showSaveDialog(win, {
      title: 'Export library', defaultPath: path.join(app.getPath('documents'), `M3R4K1 library ${stamp}.m3r4k1`),
      filters: [{ name: 'M3R4K1 library', extensions: ['m3r4k1'] }],
    });
    if (r.canceled || !r.filePath) return null;
    let last = 0;
    try {
      const res = await shareLib().exportBundle(JSON.parse(libJson), r.filePath, app.getVersion(), (done, total) => {
        const now = Date.now();
        if (now - last > 150 || done === total) { last = now; if (!e.sender.isDestroyed()) e.sender.send('export:progress', { done, total }); }
      });
      return { ...res, path: r.filePath };
    } catch (err) { return { error: String(err && err.message || err) }; }
  });

  ipcMain.handle('bundle:import', async (e, file, trackIds, playlistIds, albumIds) => {
    if (!file) {
      const r = await dialog.showOpenDialog(win, { title: 'Import library file', properties: ['openFile'], filters: [{ name: 'M3R4K1 library', extensions: ['m3r4k1'] }, { name: 'All files', extensions: ['*'] }] });
      if (r.canceled || !r.filePaths[0]) return null;
      file = r.filePaths[0];
    }
    await ensureDirs();
    try {
      return await shareLib().importBundle(file, { libDir: libDir(), coverDir: coverDir(), trackIds, playlistIds, albumIds }, (done, total) => {
        if (!e.sender.isDestroyed()) e.sender.send('import:progress', { done, total });
      });
    } catch (err) { return { error: String((err && err.message) || err) }; }
  });

  ipcMain.handle('app:takePendingOpen', () => { const p = pendingOpen; pendingOpen = []; return p; });
}

function audioArgs(argv) {
  return argv.slice(1).filter((a) => [...AUDIO_EXT, '.m3r4k1'].includes(path.extname(a).toLowerCase()) && fs.existsSync(a));
}

function createWindow() {
  win = new BrowserWindow({
    width: 1320, height: 840, minWidth: 940, minHeight: 600,
    backgroundColor: '#000000', title: 'M3R4K1', show: false,
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true,
      backgroundThrottling: false, // the taskbar visualizer keeps moving while minimised
    },
  });
  win.once('ready-to-show', () => win.show());
  win.on('closed', () => { closeMini(); win = null; });
  // mouse side buttons on Windows arrive as app commands
  win.on('app-command', (_e, cmd) => {
    if (cmd === 'browser-backward') win.webContents.send('nav:go', 'back');
    if (cmd === 'browser-forward') win.webContents.send('nav:go', 'forward');
  });
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  pendingOpen = audioArgs(process.argv);
  app.on('second-instance', (_e, argv) => {
    const files = audioArgs(argv);
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
      if (files.length) win.webContents.send('app:openFiles', files);
    }
  });
  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
    await ensureDirs();
    await migrateFromTunebox();
    registerIpc();
    createWindow();
    setTimeout(() => dailyBackup().catch(() => {}), 20000);
    setInterval(() => dailyBackup().catch(() => {}), 3 * 3600e3);
  });
  app.on('window-all-closed', () => app.quit());
}
