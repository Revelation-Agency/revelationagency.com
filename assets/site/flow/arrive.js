/* Nothing moves until the reader gets to it, and once it starts it plays to the end.
   raArrive(el, steps) tells a scene three things: get ready on your first frame (ready), play (start), you are off the screen (end).
   The same rule holds back the page's own small entrances, which site.js starts for a whole section at once. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const atEnd = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 4;

  /* ---------- Scenes ---------- */
  const scenes = new Set();
  /* How much of a scene can really be seen. A sheet that slides over it hides it, though it is still on the screen. */
  const look = el => {
    const { top, bottom, height } = el.getBoundingClientRect(), sheet = el.closest('.r-sheet-card'), next = sheet?.nextElementSibling;
    const cover = next && getComputedStyle(sheet).position === 'sticky' ? next.getBoundingClientRect().top : Infinity;
    return { top, bottom, shown: Math.min(bottom, innerHeight, cover) - Math.max(top, 0), need: Math.min(height * .62, innerHeight * .56), some: Math.min(height, innerHeight) * .35 };
  };
  let idle = 0, rested = false;
  function check() {
    if (!scenes.size) return;
    const end = atEnd();
    for (const s of scenes) {
      const { top, bottom, shown, need, some } = look(s.el);
      if (s.at === 'playing') {
        if (shown > 0) continue;
        s.at = s.again ? 'new' : 'done';
        s.end?.();
      } else if (bottom <= 0 || (s.at === 'ready' && shown <= 0 && top < 0)) {
        /* Someone jumped straight past it. It is finished when they scroll back up. */
        if (s.again) { s.at = 'new'; continue; }
        s.at = 'done'; s.end?.();
      } else if (top < innerHeight * 1.5 && s.at === 'new') { s.at = 'ready'; s.ready?.(); }
      if (s.at === 'ready' && shown > 0 && ((shown >= need && top < innerHeight * .7) || end || (rested && shown >= some))) { s.at = 'playing'; s.start(); }
      if (s.at === 'done') scenes.delete(s);
    }
  }
  window.raArrive = (el, steps) => { scenes.add({ el, at: 'new', ...steps }); ask(); };

  /* ---------- Small entrances ---------- */
  const held = new Map();
  /* Letters and lines belong to their headline, so a headline always moves as one. */
  const anchorOf = node => node.closest('h1,h2,h3,p') || node;
  const here = node => { const { top, height } = node.getBoundingClientRect(); return top + Math.min(height / 2, innerHeight * .3) < innerHeight * .84; };
  const OWN = '[data-cue],[data-scene],.mk,.bm,.sx,.r-band,.r-mast';
  function hold(section, all) {
    for (const move of section.getAnimations?.({ subtree: true }) || []) {
      const node = move.effect?.target;
      if (!node || !(all || move instanceof CSSTransition || move instanceof CSSAnimation) || !/running|pending/.test(move.playState) || node.closest(OWN)) continue;
      const { delay, iterations } = move.effect.getComputedTiming(), spot = anchorOf(node);
      if (iterations === Infinity || node.matches(':hover') || here(spot)) continue;
      move.pause();
      move.currentTime = Math.max(0, delay);
      held.has(spot) || held.set(spot, []);
      held.get(spot).push([move, delay]);
    }
  }
  function release() {
    if (!held.size) return;
    const end = atEnd(), now = [];
    for (const [spot, moves] of held) {
      if (spot.getBoundingClientRect().bottom < 0) { moves.forEach(([m]) => { try { m.finish(); } catch { m.cancel(); } }); held.delete(spot); }
      else if (end || here(spot)) { now.push(...moves); held.delete(spot); }
    }
    /* Parts that arrive together keep their order, without the wait that was meant for the whole section. */
    const first = Math.min(...now.map(([, delay]) => delay));
    now.forEach(([move, delay]) => { const wait = Math.min(700, delay - first); wait > 16 ? setTimeout(() => move.play(), wait) : move.play(); });
  }

  let asked = 0;
  function run() { asked = 0; release(); check(); }
  function ask() {
    rested = false; clearTimeout(idle);
    /* A reader who stops with a scene partly in view still gets to see it play. */
    idle = setTimeout(() => { rested = true; check(); }, 900);
    asked ||= requestAnimationFrame(run);
  }
  if (!calm.matches && 'MutationObserver' in window && window.CSSTransition) {
    const sections = document.querySelectorAll('[data-in]'), open = new WeakSet();
    const see = el => { if (open.has(el) || !el.classList.contains('seen')) return; open.add(el); hold(el); };
    const watch = new MutationObserver(list => { list.forEach(({ target }) => see(target)); ask(); });
    sections.forEach(el => { see(el); watch.observe(el, { attributes: true, attributeFilter: ['class'] }); });
    /* The opening's words start by themselves. On a phone the last of them can be below the first screen. */
    document.addEventListener('DOMContentLoaded', () => { document.querySelectorAll('.sm-hero').forEach(el => hold(el, true)); ask(); });
  }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  addEventListener('load', ask);
  /* Less motion was asked for along the way: everything goes to its finished state. */
  calm.addEventListener('change', () => {
    if (!calm.matches) return;
    held.forEach(moves => moves.forEach(([m]) => { try { m.finish(); } catch { m.cancel(); } })); held.clear();
    scenes.forEach(s => s.end?.()); scenes.clear();
  });
})();
