// M3R4K1 mini player: mirrors the big window's player and sends button presses back. No data of its own.
(() => {
  const $ = (id) => document.getElementById(id);
  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/></svg>';
  const N = 28;
  $('mp').innerHTML = '<i></i>'.repeat(N);
  let st = { d: 0, t: 0 }, coverKey = null;
  const paintProgress = () => {
    const f = st.d > 0 ? Math.min(1, st.t / st.d) : 0, at = Math.min(N - 1, Math.floor(f * N));
    [...$('mp').children].forEach((el, i) => { el.className = st.d > 0 && i < at ? 'on' : st.d > 0 && i === at ? 'at' : ''; });
  };
  window.mini.onState((s) => {
    st = s || st;
    const root = document.documentElement;
    if (s.theme) root.dataset.theme = s.theme;
    for (const k of ['--accent', '--accent-ink', '--dot-wght', '--dot-rond']) if (s.vars && s.vars[k] != null) root.style.setProperty(k, s.vars[k]);
    $('mt').textContent = s.title || 'Nothing playing';
    $('ma').innerHTML = '';
    $('ma').textContent = s.sub || 'M3R4K1';
    if (s.loop) { const l = document.createElement('span'); l.className = 'loop'; l.style.display = 'inline'; l.textContent = ' · ' + s.loop; $('ma').appendChild(l); }
    $('pp').innerHTML = s.playing ? PAUSE : PLAY;
    const ck = (s.cover || '') + '|' + (s.glyph || '');
    if (ck !== coverKey) {
      coverKey = ck;
      $('mc').innerHTML = (s.glyph || '') + (s.cover ? `<img alt="" src="${s.cover.replace(/"/g, '%22')}">` : '');
    }
    document.title = 'M3R4K1 mini';
    paintProgress();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]');
    if (b) window.mini.cmd(b.dataset.c, b.dataset.c === 'expand');
  });
  $('mp').addEventListener('click', (e) => {
    const r = $('mp').getBoundingClientRect();
    window.mini.cmd('seek', Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
  });
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); window.mini.cmd('play'); }
    if (e.key === 'Escape') window.mini.cmd('expand', true);
  });
  window.mini.cmd('hello');
})();
