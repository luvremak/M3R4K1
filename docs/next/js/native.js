// The Android app (the same code, wrapped as a real app). Here songs and covers are real files in the app's
// own storage, which Chrome and the browser can never clear; only uninstalling the app (or "Clear storage" in
// Android's settings) removes them. The library info also lives in a file (library.json), so even if the
// WebView's database were ever emptied, everything comes back on the next start.
// window.M3Native comes from capnative.js, which only the Android build includes (the plugins' own code, bundled)
const N = window.M3Native || null;
export const NATIVE = !!(N && window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
const FS = NATIVE ? N.Filesystem : null;
const DIR = 'DATA';
const ROOT = 'm3';
const CHUNK = 768 * 1024; // a multiple of 3, so every piece is whole base64

// keys like "al:123" become safe file names (and back)
export const fname = (key) => String(key).replace(/[^A-Za-z0-9-]/g, (c) => '_' + c.charCodeAt(0).toString(16).padStart(4, '0'));
export const unname = (n) => n.replace(/_([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
const notFound = (e) => /not exist|does not exist|not found|no such file|ENOENT/i.test(String((e && e.message) || e));
const b64 = (blob) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => { const s = String(r.result); resolve(s.slice(s.indexOf(',') + 1)); };
  r.onerror = () => reject(r.error || new Error('read failed'));
  r.readAsDataURL(blob);
});

let rootUri = null;
async function base() {
  if (!rootUri) { const r = await FS.getUri({ path: ROOT, directory: DIR }); rootUri = r.uri.replace(/\/$/, ''); }
  return rootUri;
}

export const files = {
  async list(folder) {
    let r;
    try { r = await FS.readdir({ path: `${ROOT}/${folder}`, directory: DIR }); } catch (e) { if (notFound(e)) return []; throw e; }
    const names = (r.files || []).map((f) => (typeof f === 'string' ? f : f.name));
    // half-written files from a transfer that was cut off: never counted, cleaned up
    for (const n of names.filter((x) => x.endsWith('.part'))) FS.deleteFile({ path: `${ROOT}/${folder}/${n}`, directory: DIR }).catch(() => {});
    return names.filter((n) => !n.endsWith('.part')).map(unname);
  },
  async sizes(folder) {
    let r;
    try { r = await FS.readdir({ path: `${ROOT}/${folder}`, directory: DIR }); } catch (e) { if (notFound(e)) return new Map(); throw e; }
    return new Map((r.files || []).filter((f) => typeof f !== 'string' && !f.name.endsWith('.part')).map((f) => [unname(f.name), Number(f.size) || 0]));
  },
  // written in pieces to "name.part", checked, then renamed: a file is either whole or not there
  async write(folder, key, blob) {
    const path = `${ROOT}/${folder}/${fname(key)}`, part = path + '.part';
    for (let off = 0; off < blob.size || off === 0; off += CHUNK) {
      const data = await b64(blob.slice(off, off + CHUNK));
      if (off === 0) await FS.writeFile({ path: part, data, directory: DIR, recursive: true });
      else await FS.appendFile({ path: part, data, directory: DIR });
      if (blob.size === 0) break;
    }
    const st = await FS.stat({ path: part, directory: DIR });
    if (Number(st.size) !== blob.size) { await FS.deleteFile({ path: part, directory: DIR }).catch(() => {}); throw new Error(`saving the file went wrong (${st.size} of ${blob.size} bytes)`); }
    await FS.deleteFile({ path, directory: DIR }).catch(() => {});
    await FS.rename({ from: part, to: path, directory: DIR, toDirectory: DIR });
  },
  async path(folder, key) { return decodeURI(`${await base()}/${folder}/${fname(key)}`.replace(/^file:\/\//, '')); },
  async url(folder, key) { return window.Capacitor.convertFileSrc(`${await base()}/${folder}/${fname(key)}`); },
  async blob(folder, key) {
    const r = await fetch(await this.url(folder, key));
    if (!r.ok) { if (r.status === 404) return null; throw new Error(`reading the file failed (${r.status})`); }
    return r.blob();
  },
  async remove(folder, key) { try { await FS.deleteFile({ path: `${ROOT}/${folder}/${fname(key)}`, directory: DIR }); } catch (e) { if (!notFound(e)) throw e; } },
  async clear(folder) { try { await FS.rmdir({ path: `${ROOT}/${folder}`, directory: DIR, recursive: true }); } catch (e) { if (!notFound(e)) throw e; } },
  // small text files (the library info): written to .tmp, then swapped in
  async writeText(name, text) {
    const path = `${ROOT}/${name}`, tmp = path + '.tmp';
    await FS.writeFile({ path: tmp, data: text, directory: DIR, encoding: 'utf8', recursive: true });
    await FS.deleteFile({ path, directory: DIR }).catch(() => {});
    await FS.rename({ from: tmp, to: path, directory: DIR, toDirectory: DIR });
  },
  async readText(name) {
    try { const r = await FS.readFile({ path: `${ROOT}/${name}`, directory: DIR, encoding: 'utf8' }); return typeof r.data === 'string' ? r.data : await r.data.text(); }
    catch (e) { if (notFound(e)) return null; throw e; }
  },
  async copy(from, to) { try { await FS.copy({ from: `${ROOT}/${from}`, to: `${ROOT}/${to}`, directory: DIR, toDirectory: DIR }); } catch (e) { if (!notFound(e)) throw e; } },
  async removeText(name) { try { await FS.deleteFile({ path: `${ROOT}/${name}`, directory: DIR }); } catch (e) { if (!notFound(e)) throw e; } },
};

// share a file with other apps (Quick Share, Signal, Files, Drive…): written to the app's cache first
export async function shareBlob(name, blob, title = 'M3R4K1') {
  const path = `share/${name}`;
  await FS.rmdir({ path: 'share', directory: 'CACHE', recursive: true }).catch(() => {});
  for (let off = 0; off < blob.size || off === 0; off += CHUNK) {
    const data = await b64(blob.slice(off, off + CHUNK));
    if (off === 0) await FS.writeFile({ path, data, directory: 'CACHE', recursive: true });
    else await FS.appendFile({ path, data, directory: 'CACHE' });
    if (blob.size === 0) break;
  }
  const { uri } = await FS.getUri({ path, directory: 'CACHE' });
  try { await N.Share.share({ title, files: [uri], dialogTitle: title }); }
  catch (e) { if (!/cancel/i.test(String((e && e.message) || e))) throw e; }
}

// lock screen / notification controls, and staying alive with the screen off (a media playback service)
export const nativeSession = NATIVE ? N.MediaSession : null;
export const nativeWidget = NATIVE && N.M3Widget ? N.M3Widget : null;

// the app's own version (from the Android package)
export async function appInfo() {
  if (!NATIVE) return null;
  try { return await N.App.getInfo(); } catch { return null; }
}
