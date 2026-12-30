const { contextBridge, ipcRenderer, webUtils } = require('electron');

// Build a file:// URL from a Windows or POSIX path (url.pathToFileURL isn't available in sandboxed preloads)
function fileUrl(p) {
  if (!p) return '';
  const s = String(p).replace(/\\/g, '/');
  if (s.startsWith('//')) return 'file:' + s.split('/').map((seg) => (seg ? encodeURIComponent(seg) : seg)).join('/');
  const withRoot = /^[A-Za-z]:/.test(s) ? '/' + s : s;
  return 'file://' + withRoot.split('/').map((seg, i) => (i === 1 && /^[A-Za-z]:$/.test(seg) ? seg : encodeURIComponent(seg))).join('/');
}

contextBridge.exposeInMainWorld('api', {
  loadState: () => ipcRenderer.invoke('state:load'),
  saveState: (json) => ipcRenderer.invoke('state:save', json),

  importDialog: (copy, known) => ipcRenderer.invoke('tracks:importDialog', copy, known),
  importFolderDialog: (copy, known) => ipcRenderer.invoke('tracks:importFolderDialog', copy, known),
  importPaths: (paths, copy, known) => ipcRenderer.invoke('tracks:importPaths', paths, copy, known),
  fingerprints: (paths) => ipcRenderer.invoke('tracks:fingerprints', paths),
  importAlbums: (mode, paths, copy, known) => ipcRenderer.invoke('albums:import', mode, paths, copy, known),
  areDirs: (paths) => ipcRenderer.invoke('files:dirs', paths),
  replaceAudio: (id, copy) => ipcRenderer.invoke('tracks:replaceAudio', id, copy),
  onImportProgress: (cb) => ipcRenderer.on('import:progress', (_e, p) => cb(p)),

  pickCover: (ownerId) => ipcRenderer.invoke('cover:pick', ownerId),
  coverFromPath: (ownerId, p) => ipcRenderer.invoke('cover:fromPath', ownerId, p),
  coverFromClipboard: (ownerId) => ipcRenderer.invoke('cover:fromClipboard', ownerId),
  coverDataUrl: (p) => ipcRenderer.invoke('cover:dataUrl', p),
  coverWriteData: (ownerId, b64) => ipcRenderer.invoke('cover:writeData', ownerId, b64),
  pickLyrics: () => ipcRenderer.invoke('lyrics:pick'),
  setVizIcon: (dataUrl) => ipcRenderer.send('win:vizIcon', dataUrl),
  toggleFullScreen: () => ipcRenderer.invoke('win:fullscreen', 'toggle'),
  leaveFullScreen: () => ipcRenderer.invoke('win:fullscreen', 'leave'),
  linkInspect: (url, quality) => ipcRenderer.invoke('link:inspect', url, quality),
  linkDownload: (job) => ipcRenderer.invoke('link:download', job),
  linkCancel: () => ipcRenderer.invoke('link:cancel'),
  onLinkProgress: (fn) => { ipcRenderer.removeAllListeners('link:progress'); ipcRenderer.on('link:progress', (_e, d) => fn(d)); },
  storageInfo: () => ipcRenderer.invoke('storage:info'),
  storagePick: () => ipcRenderer.invoke('storage:pick'),
  storageMove: (target) => ipcRenderer.invoke('storage:move', target),
  storageCleanup: (from) => ipcRenderer.invoke('storage:cleanup', from),
  onStorageProgress: (fn) => { ipcRenderer.removeAllListeners('storage:progress'); ipcRenderer.on('storage:progress', (_e, d) => fn(d)); },

  deleteFiles: (paths) => ipcRenderer.invoke('files:delete', paths),
  filesExist: (paths) => ipcRenderer.invoke('files:exists', paths),
  showInFolder: (p) => ipcRenderer.invoke('shell:show', p),
  openDataDir: () => ipcRenderer.invoke('shell:openDataDir'),
  appInfo: () => ipcRenderer.invoke('app:info'),
  takePendingOpen: () => ipcRenderer.invoke('app:takePendingOpen'),
  shareStart: (libJson, phoneUrl) => ipcRenderer.invoke('share:start', libJson, phoneUrl),
  shareStop: () => ipcRenderer.invoke('share:stop'),
  fixFirewall: () => ipcRenderer.invoke('share:firewall'),
  exportLibrary: (libJson) => ipcRenderer.invoke('share:export', libJson),
  importLibrary: (file, trackIds, playlistIds, albumIds) => ipcRenderer.invoke('bundle:import', file, trackIds, playlistIds, albumIds),
  onShareEvent: (cb) => ipcRenderer.on('share:event', (_e, ev) => cb(ev)),
  onExportProgress: (cb) => ipcRenderer.on('export:progress', (_e, p) => cb(p)),
  onOpenFiles: (cb) => ipcRenderer.on('app:openFiles', (_e, files) => cb(files)),

  makeQR: (text) => ipcRenderer.invoke('qr:make', text),
  p2pIndex: (libJson) => ipcRenderer.invoke('p2p:index', libJson),
  p2pRead: (key, off, len) => ipcRenderer.invoke('p2p:read', key, off, len),
  p2pOpen: (kind, name) => ipcRenderer.invoke('p2p:open', kind, name),
  p2pWrite: (h, bytes) => ipcRenderer.invoke('p2p:write', h, bytes),
  p2pClose: (h, ok) => ipcRenderer.invoke('p2p:close', h, ok),
  p2pExportFile: (libJson, name) => ipcRenderer.invoke('p2p:exportSel', libJson, name),

  onNavigate: (cb) => ipcRenderer.on('nav:go', (_e, dir) => cb(dir)),
  miniToggle: (on) => ipcRenderer.invoke('mini:toggle', on),
  updateCheck: () => ipcRenderer.invoke('update:check'),
  backupList: () => ipcRenderer.invoke('backup:list'),
  backupNow: () => ipcRenderer.invoke('backup:now'),
  backupOpen: () => ipcRenderer.invoke('backup:open'),
  backupRestore: (name) => ipcRenderer.invoke('backup:restore', name),
  onShareSync: (cb) => ipcRenderer.on('share:sync', (_e, id, packet) => cb(id, packet)),
  onShareBackup: (cb) => ipcRenderer.on('share:backup', (_e, id, payload) => cb(id, payload)),
  shareSyncReply: (id, packet) => ipcRenderer.invoke('share:syncReply', id, packet),
  updateInstall: () => ipcRenderer.invoke('update:install'),
  updatePage: () => ipcRenderer.invoke('update:page'),
  onUpdateProgress: (cb) => ipcRenderer.on('update:progress', (_e, p) => cb(p)),
  miniState: (st) => ipcRenderer.send('mini:state', st),
  onMiniCmd: (cb) => ipcRenderer.on('mini:cmd', (_e, c, arg) => cb(c, arg)),
  onMiniClosed: (cb) => ipcRenderer.on('mini:closed', () => cb()),
  pathForFile: (file) => { try { return webUtils.getPathForFile(file); } catch { return ''; } },
  fileUrl,
});
