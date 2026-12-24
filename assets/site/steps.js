/* One scroll moves one step. Each move plays through at its own pace, then lands exactly on the next part.
   Mark a part with data-stop="slash | open | push | rise | side | fold | glide". Long parts get extra landings by themselves. */
(() => {
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const desk = matchMedia('(hover:hover) and (pointer:fine) and (min-width:1001px) and (min-height:560px)');
  const stops = [...document.querySelectorAll('[data-stop]')];
  if (stops.length < 3) return;
  const CUT = 'cubic-bezier(.7,0,.16,1)', OUT = 'cubic-bezier(.16,1,.3,1)';
  let busy = false, running = [];

  /* ---------- Where each step lands ---------- */
  const topOf = el => {
    const stack = el.matches('.r-sheet-card') && getComputedStyle(el).position === 'sticky' && el.parentElement;
    if (!stack) return el.getBoundingClientRect().top + scrollY - (parseFloat(el.dataset.lead) || 0) * innerHeight;
    let y = stack.getBoundingClientRect().top + scrollY;
    const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
    for (const s of stack.children) { if (s === el) break; y += s.offsetHeight + gap; }
    return y;
  };
  const spots = () => {
    const end = root.scrollHeight - innerHeight, tops = stops.map(el => Math.min(end, Math.max(0, Math.round(topOf(el))))), all = [];
    stops.forEach((el, i) => {
      const y = tops[i], room = (tops[i + 1] ?? root.scrollHeight) - y - innerHeight;
      if (all.length && y - all[all.length - 1].y < 24) return;
      all.push({ y, i, move: el.dataset.stop });
      if (room < innerHeight * .12) return;
      /* A part can name its own resting place, so a row of pictures is never cut in half. */
      const rest = [...el.querySelectorAll('[data-rest]')].map(r => Math.round(r.getBoundingClientRect().top + scrollY - innerHeight * .11)).filter(t => t > y + 24 && t < y + room - 24);
      let from = y;
      [...rest, y + room].forEach(to => {
        const more = Math.ceil((to - from) / (innerHeight * .96));
        for (let n = 1; n <= more; n++) all.push({ y: Math.min(end, Math.round(from + (to - from) * n / more)), i, move: 'glide' });
        from = to;
      });
    });
    return all;
  };

  /* ---------- The moves. "from" is the screen being left, "to" the one arriving ---------- */
  const slant = (l, r, lean = 30) => `polygon(${l}% 0,${r}% 0,${r - lean}% 100%,${l - lean}% 100%)`;
  const MOVES = {
    /* The slanted red cut from the brand crosses the screen. */
    slash: { ms: 1150, from: [{ clipPath: slant(-40, 130), transform: 'none' }, { clipPath: slant(-40, -3), transform: 'translateX(-7%)' }], to: [{ clipPath: slant(132, 180) }, { clipPath: slant(0, 180) }], },
    /* The next screen opens from inside a slanted cut. */
    open: { ms: 1250, from: [{ transform: 'none', filter: 'none' }, { transform: 'scale(1.14)', filter: 'brightness(.35)' }], to: [{ clipPath: slant(65, 65), transform: 'scale(1.16)' }, { clipPath: slant(-10, 140), transform: 'none' }] },
    /* The camera pushes in and the next screen opens out of the middle. */
    push: { ms: 1200, from: [{ transform: 'none', filter: 'none' }, { transform: 'scale(1.5)', filter: 'brightness(.25)' }], to: [{ clipPath: 'inset(50% 50%)', transform: 'scale(.55)' }, { clipPath: 'inset(0% 0%)', transform: 'none' }] },
    /* The old screen steps back into the dark while the next one rises over it. */
    rise: { ms: 1150, from: [{ transform: 'none', filter: 'none' }, { transform: 'scale(.86) translateY(-5%)', filter: 'brightness(.3)' }], to: [{ transform: 'translateY(101%)' }, { transform: 'none' }] },
    /* The camera travels sideways. */
    side: { ms: 1200, from: [{ transform: 'none' }, { transform: 'translateX(-28%) scale(.94)', offset: .4 }, { transform: 'translateX(-104%) scale(1)' }], to: [{ transform: 'translateX(104%)' }, { transform: 'translateX(76%) scale(.94)', offset: .4 }, { transform: 'none' }] },
    /* One face turns away and the next turns up. */
    fold: { ms: 1250, from: [{ transform: 'perspective(150vw) translateZ(-50vh) rotateX(0deg) translateZ(50vh)', filter: 'none' }, { transform: 'perspective(150vw) translateZ(-50vh) rotateX(90deg) translateZ(50vh)', filter: 'brightness(.25)' }], to: [{ transform: 'perspective(150vw) translateZ(-50vh) rotateX(-90deg) translateZ(50vh)', filter: 'brightness(.4)' }, { transform: 'perspective(150vw) translateZ(-50vh) rotateX(0deg) translateZ(50vh)', filter: 'none' }] },
  };

  const glide = y => new Promise(done => {
    const a = scrollY, d = y - a, ms = Math.min(1100, 520 + Math.abs(d) * .55), t0 = performance.now();
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const tick = now => {
      const t = Math.min(1, (now - t0) / ms);
      scrollTo({ top: a + d * ease(t), behavior: 'instant' });
      t < 1 ? requestAnimationFrame(tick) : done();
    };
    requestAnimationFrame(tick);
  });

  async function land(y, name, back) {
    if (busy) return;
    busy = true;
    try {
      const move = MOVES[name];
      if (calm.matches) scrollTo({ top: y, behavior: 'instant' });
      else if (!move || !document.startViewTransition) await glide(y);
      else {
        root.classList.add('is-moving'); root.dataset.move = name;
        /* Whichever screen is drawn on top going down is also on top coming back up. */
        root.classList.toggle('from-front', back);
        const turn = document.startViewTransition(() => scrollTo({ top: y, behavior: 'instant' }));
        await turn.ready;
        const play = (which, frames) => root.animate(frames, { duration: move.ms, easing: back ? 'cubic-bezier(.84,0,.3,1)' : CUT, fill: 'both', direction: back ? 'reverse' : 'normal', pseudoElement: `::view-transition-${which}(root)` });
        running = [play(back ? 'new' : 'old', move.from), play(back ? 'old' : 'new', move.to)];
        await turn.finished;
      }
    } catch { scrollTo({ top: y, behavior: 'instant' }); }
    /* A finished move would otherwise still be holding the next one. */
    running.forEach(a => a.cancel()); running = [];
    root.classList.remove('is-moving', 'from-front'); delete root.dataset.move;
    busy = false;
    mark();
  }
  function step(way) {
    if (busy) return;
    const all = spots(), y = scrollY;
    const at = way > 0 ? all.findIndex(s => s.y > y + 8) : all.findLastIndex(s => s.y < y - 8);
    if (at < 0) return;
    land(all[at].y, way > 0 ? all[at].move : all[at + 1]?.move, way < 0);
  }

  /* ---------- The arrows at the bottom ---------- */
  const bar = document.createElement('nav');
  bar.className = 's-steps';
  bar.setAttribute('aria-label', 'Move through the page');
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  bar.innerHTML = `<button type="button" aria-label="Previous section">${icon('M12 19V5M5.5 11.500 12 5l6.500 6.500')}</button><span aria-hidden="true"><b></b><i></i><em>${stops.length}</em></span><button type="button" aria-label="Next section">${icon('M12 5v14M5.500 12.500 12 19l6.500-6.500')}</button>`;
  const [prev, next] = bar.querySelectorAll('button'), count = bar.querySelector('b');
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  document.body.append(bar);
  let asked = 0;
  function mark() {
    asked = 0;
    const all = spots(), y = scrollY, now = all.findLast(s => s.y <= y + innerHeight * .4) || all[0];
    count.textContent = now.i + 1;
    prev.disabled = y < 8;
    next.disabled = y >= all[all.length - 1].y - 8;
    /* It steps aside for the footer's own links and while someone fills in a form. */
    bar.classList.toggle('is-on', y > innerHeight * .5 && y < root.scrollHeight - innerHeight * 1.25 && !document.activeElement?.matches('input,textarea,select'));
  }
  addEventListener('scroll', () => { if (!busy) asked ||= requestAnimationFrame(mark); }, { passive: true });
  addEventListener('resize', mark);
  addEventListener('focusin', mark);
  addEventListener('focusout', () => setTimeout(mark));
  mark();

  /* ---------- Wheel, trackpad and keys. A phone keeps its own natural swipe ---------- */
  const free = target => root.classList.contains('open-menu') || document.querySelector('dialog[open]') || target?.closest?.('.rac-panel,.r-sheet,textarea,select,dialog,[data-free]');
  let wheel;
  addEventListener('wheel', event => {
    if (!desk.matches || calm.matches || event.ctrlKey || free(event.target) || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    /* One flick counts once, however long its momentum runs. */
    if (!wheel || event.timeStamp - wheel.time > 180) wheel = { sum: 0, used: busy };
    wheel.time = event.timeStamp;
    if (wheel.used || busy) return;
    wheel.sum += event.deltaY * (event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? innerHeight : 1);
    if (Math.abs(wheel.sum) < 16) return;
    wheel.used = true;
    step(Math.sign(wheel.sum));
  }, { passive: false });
  addEventListener('keydown', event => {
    if (!desk.matches || calm.matches || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || free(event.target) || event.target.closest?.('input,button,summary,a,[contenteditable]') && event.key === ' ' || event.target.closest?.('input,[contenteditable]')) return;
    const way = event.key === ' ' ? (event.shiftKey ? -1 : 1) : { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[event.key];
    if (!way) return;
    event.preventDefault();
    if (!event.repeat) step(way);
  });

  /* Links inside the page, and the opening's own arrow, use the same moves. */
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]'), i = link ? stops.findIndex(s => '#' + s.id === link.hash) : -1;
    if (i < 0 || event.metaKey || event.ctrlKey) return;
    event.preventDefault(); event.stopPropagation();
    const y = spots().find(s => s.i === i)?.y;
    if (y != null) land(y, y > scrollY ? stops[i].dataset.stop : 'glide', false);
  }, true);

  /* ---------- Selected work: every site pops up, then they all fly into the screen. Later, the screens turn to change site ---------- */
  const work = document.querySelector('[data-screens]'), pop = work?.querySelector('.s-pop');
  if (pop && !calm.matches && 'IntersectionObserver' in window && pop.animate) {
    const tiles = [...pop.children], frames = [...work.querySelectorAll('.r-monitor,.r-mobile')];
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tiles.forEach(t => { t.loading = 'eager'; }); near.disconnect(); } }, { rootMargin: '150% 0px' });
    near.observe(work);
    work.classList.add('is-waiting');
    const start = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      start.disconnect();
      const tall = innerWidth < innerHeight * .8, places = tall ? [[-26, -34], [26, -34], [-26, 0], [26, 0], [-26, 34], [26, 34], [0, 0]] : [[-31, -30], [0, -35], [27, -30], [-31, 27], [-2, 33], [27, 27], [0, 0]];
      const box = pop.getBoundingClientRect(), to = frames[0].getBoundingClientRect(), W = tiles[0].offsetWidth, k = to.width / W;
      const dx = to.left + to.width / 2 - box.left - box.width / 2, dy = to.top + to.height / 2 - box.top - box.height / 2;
      Promise.race([Promise.all(tiles.map(t => t.decode().catch(() => {}))), new Promise(r => setTimeout(r, 1500))]).then(() => {
        let left = tiles.length;
        tiles.forEach((t, i) => {
          const [x, y] = places[i], at = `translate(-50%,-50%) translate(${x * box.width / 100}px,${y * box.height / 100}px)`, tilt = `rotate(${(i % 3 - 1) * 4}deg)`;
          t.animate([{ opacity: 0, transform: `${at} scale(.2) ${tilt}` }, { opacity: 1, transform: `${at} scale(1.08) ${tilt}`, offset: .6 }, { opacity: 1, transform: `${at} scale(1) ${tilt}` }], { delay: i * 130, duration: 480, easing: OUT, fill: 'both' });
          t.animate([{ opacity: 1, transform: `${at} scale(1) ${tilt}` }, { opacity: 1, transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(${k * .97})` }], { delay: 1650 + (tiles.length - 1 - i) * 55, duration: 720, easing: CUT, fill: 'forwards' }).finished.catch(() => {}).then(() => { if (--left === 0) { work.classList.remove('is-waiting'); pop.remove(); } });
        });
      });
    }, { threshold: .35 });
    start.observe(work.querySelector('.h-work__stage'));
    /* Edge-on is the moment to swap the picture. */
    new MutationObserver(list => {
      if (work.classList.contains('is-waiting') || work.classList.contains('gone') || !list.some(m => m.target.getAttribute('aria-pressed') === 'true' && m.oldValue === 'false')) return;
      frames.forEach((f, i) => f.animate([{ transform: 'perspective(1600px) rotateY(-78deg)', filter: 'brightness(.35)' }, { transform: 'none', filter: 'none' }], { duration: 900 + i * 180, easing: OUT }));
    }).observe(work.querySelector('.h-work__list'), { subtree: true, attributeFilter: ['aria-pressed'], attributeOldValue: true });
  }

  /* ---------- Headlines whose letters act out the words ---------- */
  if (!calm.matches) document.querySelectorAll('[data-letters]').forEach(line => {
    const said = document.createElement('span'), shown = document.createElement('span');
    said.className = 's-said'; said.textContent = line.textContent;
    shown.setAttribute('aria-hidden', 'true');
    let n = 0;
    const cut = (node, into) => node.childNodes.forEach(child => {
      if (child.nodeType !== 3) { const same = child.cloneNode(false); cut(child, same); into.append(same); return; }
      child.textContent.split(/(\s+)/).forEach(word => {
        if (!word.trim()) { into.append(word); return; }
        const w = document.createElement('span'); w.className = 's-word';
        for (const letter of word) { const s = document.createElement('i'); s.textContent = letter; s.style.setProperty('--c', n); s.style.setProperty('--lean', (n * 37) % 11 - 5); n++; w.append(s); }
        into.append(w);
      });
    });
    cut(line, shown);
    shown.style.setProperty('--of', n);
    line.replaceChildren(said, shown);
  });
})();
