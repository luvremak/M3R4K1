// M3R4K1 · Friends & devices: device codes, contacts and direct transfers with no server of our own.
// Shared by the computer app and the phone app (same file in renderer/ and docs/).
// Devices find each other through public Nostr relays (via Trystero); the music itself goes straight
// from device to device over an encrypted WebRTC connection.
/* global Trystero */
const P2P = (() => {
  const APP = 'm3r4k1.p2p.v1';
  const ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // no 0/1/I/O: easy to read out loud
  const CHUNK = 1 << 20; // 1 MB per request
  const PIPE = 3; // requests in flight
  const PAIR_WAIT = 25000;
  const REPLY_WAIT = 10 * 60000; // the other person has 10 minutes to tap Accept

  let H = null; // host app adapter
  let ident = null; // Trystero identity (keypair)
  let data = null; // { identity, contacts: [] }
  let myCode = '';
  let invite = null; // my invite room (people add me by my code)
  const rooms = new Map(); // contact code -> { room, actions, peerId }
  const outgoing = new Map(); // oid -> pending send
  const shares = new Map(); // oid -> { code, keys:Set }
  const incoming = new Map(); // oid -> { cancel }
  const logs = [];
  const log = (...a) => { logs.push(`${new Date().toTimeString().slice(0, 8)} ${a.join(' ')}`); if (logs.length > 120) logs.shift(); };
  const watchErrors = (room, label) => { try { room.onError((e) => log('!', label, e && e.code, e && e.turnConfigured !== undefined ? `relay:${e.turnConfigured ? 'yes' : 'none'}` : '', e && e.message ? String(e.message).slice(0, 80) : '')); } catch { /* older lib */ } };

  const enc = new TextEncoder();
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const sha = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)));
  const rid = (n = 12) => { const u = crypto.getRandomValues(new Uint8Array(n)); return [...u].map((b) => ALPH[b & 31]).join(''); };
  async function codeOf(userId) {
    const h = await sha('m3r4k1-code:' + userId);
    let bits = 0, v = 0, out = '';
    for (const b of h) { v = (v << 8) | b; bits += 8; while (bits >= 5 && out.length < 8) { out += ALPH[(v >> (bits - 5)) & 31]; bits -= 5; } if (out.length >= 8) break; }
    return out;
  }
  const fmt = (c) => (c && c.length === 8 ? c.slice(0, 4) + '-' + c.slice(4) : c || '');
  const norm = (s) => String(s || '').toUpperCase().replace(/[^2-9A-HJ-NP-Z]/g, '').slice(0, 8);
  const err = (kind, message) => { const e = new Error(message || kind); e.kind = kind; return e; };
  const save = () => H.save(data);
  const contact = (code) => data.contacts.find((c) => c.code === code);
  const config = (password) => {
    const c = { appId: APP, identity: ident, password };
    const urls = H.relayUrls && H.relayUrls();
    if (urls && urls.length) c.relayConfig = { urls, redundancy: Math.min(urls.length, 4) };
    else c.relayConfig = { redundancy: 8 };
    const turn = H.turn && H.turn();
    if (turn) c.turnConfig = turn;
    return c;
  };
  const emit = (type, d) => { try { H.emit(type, d); } catch (e) { console.error(e); } };
  const toBytes = async (x) => {
    if (x instanceof Uint8Array) return x;
    if (x instanceof ArrayBuffer) return new Uint8Array(x);
    if (x && typeof x.arrayBuffer === 'function') return new Uint8Array(await x.arrayBuffer());
    if (ArrayBuffer.isView(x)) return new Uint8Array(x.buffer, x.byteOffset, x.byteLength);
    throw new Error('unexpected data');
  };

  // ------------------------------------------------------------------ start
  async function init(host) {
    H = host;
    if (typeof Trystero === 'undefined') throw err('nolib', 'P2P library missing');
    data = (await H.load()) || {};
    if (!Array.isArray(data.contacts)) data.contacts = [];
    if (data.identity) { try { ident = await Trystero.importUserIdentity(data.identity); } catch { ident = null; } }
    if (!ident) { ident = await Trystero.createUserIdentity(); data.identity = Trystero.exportUserIdentity(ident); await save(); }
    myCode = await codeOf(ident.userId);
    log('start', fmt(myCode), `${data.contacts.length} contacts`);
    openInvite();
    for (const c of data.contacts) openContact(c);
    emit('contacts');
    // keep looking for contacts that seem offline: when the app comes back to the screen, and every so often
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(() => wake(true), 1200); });
      setInterval(() => { if (document.visibilityState === 'visible') wake(); }, 75000);
    }
    return myCode;
  }
  async function stop() {
    if (invite) { try { await invite.room.leave(); } catch { /* gone */ } invite = null; }
    for (const [code] of rooms) await closeContact(code);
  }
  async function restart() { await stop(); openInvite(); for (const c of data.contacts) openContact(c); emit('contacts'); }

  // ------------------------------------------------------------------ my invite room: people add me by typing my code
  function openInvite() {
    const room = Trystero.joinRoom(config('m3r4k1-invite-' + myCode), 'inv-' + myCode);
    watchErrors(room, 'my-code');
    const pair = room.makeAction('pair');
    const answer = room.makeAction('pairok');
    const who = room.makeAction('whoami');
    room.onPeerJoin(({ peerId }) => who.send({ code: myCode, name: H.deviceName() }, { target: peerId }).catch(() => {}));
    pair.onMessage(async (m, { peerId, userId }) => {
      if (!m || typeof m !== 'object') return;
      const theirCode = await codeOf(userId);
      if (theirCode === myCode) return;
      const name = String(m.name || 'Someone').slice(0, 60);
      const existing = data.contacts.find((c) => c.userId === userId);
      const reply = (c) => answer.send({ ok: true, secret: c.secret, name: H.deviceName(), mine: !!c.mine }, { target: peerId }).catch(() => {});
      if (existing) { existing.name = name; save(); reply(existing); emit('contacts'); return; }
      emit('pair-request', {
        code: theirCode, codeText: fmt(theirCode), name, mine: !!m.mine,
        accept: async (mine) => {
          const c = { code: theirCode, userId, name, mine: !!mine, secret: rid(32), added: Date.now(), seen: Date.now() };
          data.contacts.push(c); await save();
          await reply(c);
          openContact(c);
          emit('contacts');
          emit('paired', { contact: c });
          return c;
        },
        decline: () => answer.send({ ok: false }, { target: peerId }).catch(() => {}),
      });
    });
    invite = { room };
  }

  // I add someone by their code: join their invite room and ask
  async function add(codeInput, { mine = false, signal } = {}) {
    const code = norm(codeInput);
    if (code.length !== 8) throw err('badcode', 'A code has 8 letters and numbers');
    if (code === myCode) throw err('self', "That's this device's own code");
    const have = contact(code);
    if (have) return { contact: have, existed: true };
    const room = Trystero.joinRoom(config('m3r4k1-invite-' + code), 'inv-' + code);
    watchErrors(room, 'adding');
    log('adding', fmt(code));
    const pair = room.makeAction('pair');
    const answer = room.makeAction('pairok');
    try {
      return await new Promise((resolve, reject) => {
        let target = null, asked = false;
        const timer = setTimeout(() => reject(err(asked ? 'noanswer' : 'offline')), asked ? REPLY_WAIT : PAIR_WAIT);
        const onAbort = () => { clearTimeout(timer); reject(err('cancel')); };
        if (signal) signal.addEventListener('abort', onAbort, { once: true });
        room.onPeerJoin(async ({ peerId, userId }) => {
          if (target) return;
          if ((await codeOf(userId)) !== code) return; // someone else waiting in the same room
          target = { peerId, userId };
          asked = true;
          clearTimeout(timer);
          setTimeout(() => reject(err('noanswer')), REPLY_WAIT);
          emit('pair-waiting', { code });
          pair.send({ name: H.deviceName(), mine: !!mine, code: myCode }, { target: peerId }).catch(() => {});
        });
        answer.onMessage(async (m, { userId }) => {
          if (!target || userId !== target.userId) return;
          clearTimeout(timer);
          if (!m || !m.ok) return reject(err('declined'));
          const c = { code, userId, name: String(m.name || fmt(code)).slice(0, 60), mine: !!m.mine, secret: String(m.secret), added: Date.now(), seen: Date.now() };
          const old = contact(code);
          if (old) Object.assign(old, c); else data.contacts.push(c);
          await save();
          openContact(old || c);
          emit('contacts');
          resolve({ contact: old || c });
        });
      });
    } finally { room.leave().catch(() => {}); }
  }

  async function remove(code) {
    data.contacts = data.contacts.filter((c) => c.code !== code);
    await save();
    await closeContact(code);
    emit('contacts');
  }
  async function update(code, patch) {
    const c = contact(code); if (!c) return;
    if (patch.name != null) { c.name = String(patch.name).slice(0, 60); c.renamed = true; }
    if (patch.mine != null) c.mine = !!patch.mine;
    await save(); emit('contacts');
  }

  // ------------------------------------------------------------------ one private room per contact
  async function roomIdFor(c) { return 'c-' + hex(await sha('m3r4k1-pair:' + c.secret)).slice(0, 32); }
  function openContact(c) {
    if (rooms.has(c.code)) return;
    const slot = { room: null, a: null, peerId: null, ready: null };
    rooms.set(c.code, slot);
    slot.ready = (async () => {
      const room = Trystero.joinRoom(config(c.secret), await roomIdFor(c));
      if (rooms.get(c.code) !== slot) { room.leave().catch(() => {}); return; }
      slot.room = room;
      slot.since = Date.now();
      watchErrors(room, c.name);
      log('looking for', c.name);
      const a = slot.a = {
        hi: room.makeAction('hi'), offer: room.makeAction('offer'), reply: room.makeAction('reply'),
        prog: room.makeAction('prog'), get: room.makeAction('get', { kind: 'request' }), browse: room.makeAction('browse', { kind: 'request' }),
        bye: room.makeAction('bye'), sync: room.makeAction('sync', { kind: 'request' }),
      };
      const isThem = (userId) => userId === c.userId;
      room.onPeerJoin(({ peerId, userId }) => {
        if (!isThem(userId)) { log('someone else in', c.name + "'s room"); return; }
        log('online:', c.name, `(${Math.round((Date.now() - slot.since) / 100) / 10}s)`);
        slot.peerId = peerId; c.seen = Date.now(); save();
        a.hi.send({ name: H.deviceName(), code: myCode, turn: c.mine && H.turn ? H.turn() || undefined : undefined }, { target: peerId }).catch(() => {});
        emit('contacts');
        // my own other device: swap plays, favourites, playlists and stats (the one with the larger code asks, so it happens once)
        if (c.mine && H.syncPacket && myCode > c.code) setTimeout(() => syncWith(c.code).catch((e) => log('sync failed:', e.kind || e.message || '')), 1500);
      });
      room.onPeerLeave(({ peerId }) => {
        if (slot.peerId !== peerId) return;
        log('offline:', c.name);
        slot.peerId = null; emit('contacts');
        for (const [oid, o] of outgoing) if (o.code === c.code) o.fail(err('gone', 'Connection lost'));
        for (const [, x] of incoming) if (x.code === c.code) x.lost && x.lost();
      });
      a.hi.onMessage((m, { userId }) => {
        if (!isThem(userId) || !m) return;
        const name = String(m.name || '').slice(0, 60);
        if (name && name !== c.name && !c.renamed) { c.name = name; save(); }
        // my own device has a relay set up and I don't: take it
        if (c.mine && Array.isArray(m.turn) && m.turn.length && H.setTurn && !(H.turn && H.turn())) { log('got relay settings from', c.name); H.setTurn(m.turn); setTimeout(restart, 500); }
        emit('contacts');
      });
      a.bye.onMessage(async (m, { userId }) => { if (isThem(userId)) { await remove(c.code); emit('removed-by', { contact: c }); } });
      // someone offers me music
      a.offer.onMessage((m, { userId }) => { if (isThem(userId) && m && m.oid) onOffer(c, m); });
      // my offer was answered
      a.reply.onMessage((m, { userId }) => { if (!isThem(userId) || !m) return; const o = outgoing.get(m.oid); if (o) o.onReply(m); });
      a.prog.onMessage((m, { userId }) => { if (!isThem(userId) || !m) return; const o = outgoing.get(m.oid); if (o) o.onProg(m); });
      // the other side pulls file chunks from me
      a.get.onRequest(async (m, { userId }) => {
        if (!isThem(userId) || !m) throw new Error('denied');
        const sh = shares.get(m.oid);
        if (!sh || sh.code !== c.code || !sh.keys.has(m.key)) throw new Error('denied');
        sh.touched = Date.now();
        const off = Math.max(0, +m.off || 0), len = Math.min(CHUNK, Math.max(0, +m.len || 0));
        return toBytes(await H.readChunk(m.key, off, len));
      });
      // my own other device sends its changes and asks for mine
      a.sync.onRequest(async (m, { userId }) => {
        if (!isThem(userId) || !c.mine || !H.syncPacket) throw new Error('denied');
        const back = await H.syncPacket(c);
        if (m && m.v) { await H.applySync(m, c); log('synced with', c.name); }
        return back;
      });
      // my own other device asks what I have
      a.browse.onRequest(async (_m, { userId }) => {
        if (!isThem(userId) || !c.mine) throw new Error('denied');
        const { index, keys } = await H.makeIndex({ all: true });
        const oid = rid(10);
        shares.set(oid, { code: c.code, keys: new Set(keys.keys()), touched: Date.now(), browse: true });
        return { oid, index };
      });
    })().catch((e) => console.error('p2p room', e));
  }
  async function closeContact(code) {
    const slot = rooms.get(code); rooms.delete(code);
    if (!slot) return;
    try { await slot.ready; } catch { /* ignore */ }
    if (slot.room) { try { await slot.room.leave(); } catch { /* gone */ } }
  }
  const isOnline = (code) => !!(rooms.get(code) && rooms.get(code).peerId);
  // leave and join a contact's room again: a fresh "I'm here" reaches them right away
  const kicked = new Map();
  async function kick(code, force) {
    const c = contact(code);
    if (!c || isOnline(code)) return;
    if (!force && Date.now() - (kicked.get(code) || 0) < 20000) return;
    kicked.set(code, Date.now());
    log('rejoin', c.name);
    await closeContact(code);
    if (contact(code)) openContact(c);
  }
  function wake(force) { if (data) for (const c of data.contacts) kick(c.code, force); }
  async function waitOnline(code, ms) {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) { if (isOnline(code)) return true; await new Promise((r) => setTimeout(r, 250)); }
    return isOnline(code);
  }

  // ------------------------------------------------------------------ sending
  async function send(code, selection, { signal, onState } = {}) {
    const c = contact(code); if (!c) throw err('nocontact');
    const state0 = (s) => { try { onState && onState(s); } catch { /* ui */ } };
    if (!isOnline(code)) {
      state0({ state: 'looking' });
      await kick(code, true);
      if (!(await waitOnline(code, 20000))) { log('send: not found', c.name); throw err('offline'); }
    }
    const slot = rooms.get(code);
    log('send to', c.name);
    const { index, keys, summary } = await H.makeIndex(selection);
    if (!index.tracks.length && !index.playlists.length && !index.albums.length) throw err('empty', 'Nothing to send');
    const oid = rid(10);
    shares.set(oid, { code, keys: new Set(keys.keys()), touched: Date.now() });
    const state = (s) => { try { onState && onState(s); } catch { /* ui */ } };
    return new Promise((resolve, reject) => {
      let replied = false;
      const timer = setTimeout(() => o.fail(err('noanswer')), REPLY_WAIT);
      const o = {
        code,
        fail: (e) => { clearTimeout(timer); outgoing.delete(oid); shares.delete(oid); log('send failed:', e.kind || '', e.message || ''); reject(e); },
        onReply: (m) => {
          if (replied) return; replied = true; clearTimeout(timer);
          if (!m.ok) return o.fail(err('declined'));
          state({ state: 'accepted', auto: !!m.auto });
        },
        onProg: (m) => {
          if (m.state === 'done') { clearTimeout(timer); outgoing.delete(oid); setTimeout(() => shares.delete(oid), 5000); state({ state: 'done', added: m.added || 0 }); resolve({ added: m.added || 0, summary }); }
          else if (m.state === 'error' || m.state === 'cancel') o.fail(err(m.state === 'cancel' ? 'theycancelled' : 'theirerror', m.message || ''));
          else state({ state: 'sending', done: m.done || 0, total: m.total || 0, bytes: m.bytes || 0, totalBytes: m.totalBytes || 0, title: m.title || '' });
        },
      };
      outgoing.set(oid, o);
      if (signal) signal.addEventListener('abort', () => { slot.a && slot.peerId && slot.a.prog.send({ oid, state: 'cancel' }, { target: slot.peerId }).catch(() => {}); o.fail(err('cancel')); }, { once: true });
      state({ state: 'offered', summary });
      slot.a.offer.send({ oid, summary, index, from: H.deviceName() }, { target: slot.peerId }).catch((e) => o.fail(err('gone', String(e && e.message || e))));
    });
  }

  // ------------------------------------------------------------------ receiving
  function onOffer(c, m) {
    const slot = rooms.get(c.code);
    const index = m.index || {};
    if (!Array.isArray(index.tracks)) return;
    const reply = (ok, auto) => slot.a.reply.send({ oid: m.oid, ok, auto }, { target: slot.peerId }).catch(() => {});
    const offer = {
      contact: c, oid: m.oid, summary: m.summary || {}, index, auto: !!c.mine,
      accept: () => { reply(true, !!c.mine); return receive(c, m.oid, index); },
      decline: () => reply(false),
    };
    emit('incoming', offer);
  }
  // Pull the files of an offer (or a browse) and hand them to the host app to import
  async function receive(c, oid, index, { signal } = {}) {
    const slot = rooms.get(c.code);
    let cancelled = false, lostConn = false;
    const x = { code: c.code, lost: () => { lostConn = true; } };
    incoming.set(oid, x);
    if (signal) signal.addEventListener('abort', () => { cancelled = true; }, { once: true });
    const peer = () => { if (!slot.peerId) throw err('gone', 'Connection lost'); return slot.peerId; };
    let bytesDone = 0;
    const prog = (p) => { if (slot.peerId) slot.a.prog.send({ oid, ...p }, { target: slot.peerId }).catch(() => {}); };
    // fetch one file in 1 MB pieces, a few in flight; onPiece(bytes, offset) is awaited in order
    const pull = async (key, size, onPiece) => {
      const n = Math.max(1, Math.ceil(size / CHUNK));
      const results = new Map();
      let next = 0, written = 0;
      const flush = async () => { while (results.has(written)) { const b = results.get(written); results.delete(written); await onPiece(b, written * CHUNK); written++; } };
      const worker = async () => {
        while (next < n) {
          if (cancelled) throw err('cancel');
          if (lostConn) throw err('gone', 'Connection lost');
          const i = next++;
          const len = Math.min(CHUNK, size - i * CHUNK);
          let got = null, tries = 0;
          while (!got) {
            try { got = await toBytes(await slot.a.get.request({ oid, key, off: i * CHUNK, len: Math.max(0, len) }, { target: peer(), timeoutMs: 60000 })); }
            catch (e) { if (cancelled) throw err('cancel'); if (++tries >= 3 || lostConn || (e && /denied/.test(String(e.message)))) throw err('gone', String(e && e.message || e)); }
          }
          bytesDone += got.length;
          results.set(i, got);
          await flush();
        }
      };
      await Promise.all(Array.from({ length: Math.min(PIPE, n) }, worker));
      await flush();
    };
    const report = (p) => prog(p);
    try {
      const res = await H.receive({ contact: c, index, pull, report, isCancelled: () => cancelled, bytes: () => bytesDone });
      prog({ state: 'done', added: (res && res.added) || 0 });
      return res;
    } catch (e) {
      prog({ state: e && e.kind === 'cancel' ? 'cancel' : 'error', message: String(e && e.message || e) });
      throw e;
    } finally { incoming.delete(oid); }
  }
  // my own other device: see what it has (then receive() the part you want)
  async function browse(code) {
    const c = contact(code); if (!c) throw err('nocontact');
    if (!c.mine) throw err('notmine');
    if (!isOnline(code)) { await kick(code, true); if (!(await waitOnline(code, 20000))) throw err('offline'); }
    const slot = rooms.get(code);
    const r = await slot.a.browse.request({}, { target: slot.peerId, timeoutMs: 120000 });
    return r;
  }
  // pair with one of my own devices without codes, when we already trust each other (Send to phone over Wi-Fi)
  function me() { return ident && myCode ? { userId: ident.userId, code: myCode, name: H.deviceName() } : null; }
  async function pairDirect({ userId, name, secret }) {
    if (!data || !ident || !userId || typeof userId !== 'string') return null;
    const code = await codeOf(userId);
    if (code === myCode) return null;
    let c = contact(code);
    const nm = String(name || (c && c.name) || fmt(code)).slice(0, 60);
    if (!secret) secret = (c && c.secret) || rid(32);
    if (c) {
      const reopen = c.secret !== secret || c.userId !== userId;
      Object.assign(c, { userId, secret: String(secret), mine: true, name: nm, seen: Date.now() });
      await save();
      if (reopen) { await closeContact(code); openContact(c); }
    } else {
      c = { code, userId, name: nm, mine: true, secret: String(secret), added: Date.now(), seen: Date.now() };
      data.contacts.push(c); await save(); openContact(c);
      log('paired over Wi-Fi with', nm);
    }
    emit('contacts');
    return c;
  }
  // swap changes with one of my own devices: I send mine, they answer with theirs
  async function syncWith(code) {
    const c = contact(code);
    if (!c || !c.mine || !H.syncPacket) return null;
    if (!isOnline(code)) { await kick(code, true); if (!(await waitOnline(code, 15000))) throw err('offline'); }
    const slot = rooms.get(code);
    const theirs = await slot.a.sync.request(await H.syncPacket(c), { target: slot.peerId, timeoutMs: 60000 });
    if (theirs && theirs.v) { await H.applySync(theirs, c); log('synced with', c.name); }
    return theirs;
  }
  async function syncAll() {
    if (!data) return 0;
    let n = 0;
    // also wake the ones that look offline: syncWith knocks and waits a little for them
    await Promise.all(data.contacts.filter((c) => c.mine).map(async (c) => { try { if (await syncWith(c.code)) n++; } catch (e) { log('sync failed with', c.name, e.kind || e.message || ''); } }));
    return n;
  }
  // tell the other side I removed them, then forget them
  async function forget(code) {
    const slot = rooms.get(code);
    if (slot && slot.peerId && slot.a) { try { await slot.a.bye.send({}, { target: slot.peerId }); } catch { /* offline */ } }
    await remove(code);
  }
  function rename(name) {
    for (const [, slot] of rooms) if (slot.peerId && slot.a) slot.a.hi.send({ name, code: myCode }, { target: slot.peerId }).catch(() => {});
  }
  // forget stale shares
  setInterval(() => { const now = Date.now(); for (const [oid, s] of shares) if (now - s.touched > 30 * 60000 && !outgoing.has(oid)) shares.delete(oid); }, 60000);

  function status() {
    let relays = [];
    try { relays = Object.entries(Trystero.getRelaySockets ? Trystero.getRelaySockets() : {}).map(([url, ws]) => ({ url: url.replace(/^wss?:\/\//, ''), open: !!ws && ws.readyState === 1 })); } catch { /* none */ }
    const turn = H.turn && H.turn();
    return { code: fmt(myCode), relays, turn: turn ? turn.length : 0, contacts: data ? data.contacts.map((c) => ({ name: c.name, online: isOnline(c.code), seen: c.seen })) : [], log: logs.slice() };
  }

  return {
    init, stop, restart, wake, status, add, remove: forget, update, send, browse, receive, rename, syncWith, syncAll, me, pairDirect,
    code: () => myCode, codeText: () => fmt(myCode), fmt, norm,
    contacts: () => (data ? data.contacts.map((c) => ({ ...c, secret: undefined, online: isOnline(c.code) })) : []),
    isOnline, ready: () => !!myCode,
  };
})();
if (typeof module !== 'undefined') module.exports = P2P;
