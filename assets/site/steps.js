/* The page scrolls freely. Motion starts when a part comes into view and plays at its own pace.
   The small down button, and links inside the page, travel with a full-screen move instead of a plain jump.
   Mark a part with data-stop="slash | open | push | rise | side | fold | glide". */
(() => {
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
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
      all.push({ y, i, move: el.dataset.stop, top: true });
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

  /* Resolves true on arrival, false as soon as the reader takes over or the screen turns. */
  const glide = (y, stop) => new Promise(done => {
    const a = scrollY, d = y - a, ms = Math.min(1100, 520 + Math.abs(d) * .55), t0 = performance.now();
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    stop.addEventListener('abort', () => done(false));
    const tick = now => {
      if (stop.aborted) return;
      const t = Math.min(1, (now - t0) / ms);
      scrollTo({ top: a + d * ease(t), behavior: 'instant' });
      t < 1 ? requestAnimationFrame(tick) : done(true);
    };
    requestAnimationFrame(tick);
  });

  /* Travel to one of the spots. Resolves true if the reader ended up there. */
  async function land(spot, name, back) {
    if (busy) return false;
    busy = true;
    const stop = new AbortController(), wide = innerWidth, { signal } = stop;
    let turn, arrived = true;
    const take = () => { stop.abort(); turn?.skipTransition(); };
    ['wheel', 'touchstart', 'pointerdown'].forEach(type => addEventListener(type, take, { passive: true, signal }));
    addEventListener('keydown', e => { if (/^(Arrow(Up|Down)|Page(Up|Down)|Home|End| )$/.test(e.key)) take(); }, { signal });
    /* Only a real change of shape counts. A phone's address bar sliding away does not. */
    addEventListener('resize', () => { if (innerWidth !== wide) take(); }, { signal });
    const jump = () => scrollTo({ top: spot.y, behavior: 'instant' });
    try {
      /* On a phone the page only ever travels up and down. */
      if (name === 'side' && innerWidth <= 760) name = 'rise';
      const move = MOVES[name];
      if (calm.matches) jump();
      else if (!move || !document.startViewTransition) arrived = await glide(spot.y, signal);
      else {
        /* The screen's own cut has already happened, so the part doesn't repeat it. */
        if (!back) stops[spot.i].classList.add('s-went');
        root.classList.add('is-moving'); root.dataset.move = name;
        /* Whichever screen is drawn on top going down is also on top coming back up. */
        root.classList.toggle('from-front', back);
        turn = document.startViewTransition(jump);
        turn.finished.catch(() => {});
        await turn.ready;
        const play = (which, frames) => root.animate(frames, { duration: move.ms, easing: back ? 'cubic-bezier(.84,0,.3,1)' : CUT, fill: 'both', direction: back ? 'reverse' : 'normal', pseudoElement: `::view-transition-${which}(root)` });
        running = [play(back ? 'new' : 'old', move.from), play(back ? 'old' : 'new', move.to)];
        await turn.finished;
      }
    } catch { await turn?.updateCallbackDone.catch(jump); }
    /* A finished move would otherwise still be holding the next one. */
    running.forEach(a => a.cancel()); running = [];
    root.classList.remove('is-moving', 'from-front'); delete root.dataset.move;
    /* The screen was turned on the way: go to where that part starts now. */
    if (innerWidth !== wide && spot.top) { const now = spots().find(s => s.top && s.i === spot.i); if (now) { spot = now; jump(); arrived = true; } }
    stop.abort();
    busy = false;
    mark();
    return arrived;
  }
  /* The keyboard carries on from the part that was reached, not from the button that was pressed. */
  const TAPS = 'a[href],button,input,select,textarea,summary,label,[tabindex]:not([tabindex="-1"])';
  const carry = spot => {
    const part = stops[spot.i];
    const next = !spot.top && [...part.querySelectorAll(TAPS)].find(el => { const r = el.getBoundingClientRect(); return r.width && r.top >= 0 && r.bottom <= innerHeight && el.checkVisibility?.({ visibilityProperty: true }) !== false; });
    if (!next) part.tabIndex = -1;
    (next || part).focus({ preventScroll: true });
  };
  /* ---------- One small button that carries people down the page ---------- */
  const down = document.createElement('button');
  down.type = 'button';
  down.className = 's-down';
  down.setAttribute('aria-label', 'Go to the next part');
  down.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5.500 12.500 12 19l6.500-6.500"/></svg>';
  down.addEventListener('click', async event => {
    const to = busy ? null : spots().find(s => s.y > scrollY + 8);
    if (to && await land(to, to.move, false) && !event.detail) carry(to);
  });
  document.body.append(down);
  let asked = 0, still = 0;
  /* It never covers a small link or button. It waits in the middle, or in the left corner if the middle is taken.
     A wide card or row can still be pressed on either side of it, so it stays for those. */
  const covers = () => {
    const { left, top, right, bottom } = down.getBoundingClientRect();
    return [[left, top], [right, top], [(left + right) / 2, (top + bottom) / 2], [left, bottom], [right, bottom]].some(([x, y]) => document.elementsFromPoint(x, y).some(el => !down.contains(el) && el.closest(TAPS)?.getBoundingClientRect().width < 240));
  };
  const sheets = [...document.querySelectorAll('.r-sheet-card')];
  /* It steps aside for the opening, the footer's own links, and anyone filling in a form. */
  function mark() {
    asked = 0;
    /* A sheet steps back while the next one covers it, however the reader got there. */
    const tops = sheets.map(el => el.getBoundingClientRect().top);
    sheets.forEach((el, i) => el.classList.toggle('is-under', tops[i + 1] < innerHeight * .55));
    const wanted = scrollY > innerHeight * .5 && scrollY < root.scrollHeight - innerHeight * 2.1 && !document.activeElement?.matches('input,textarea,select');
    down.classList.toggle('is-on', wanted && !covers());
    clearTimeout(still);
    if (wanted) still = setTimeout(place, 160);
  }
  function place() {
    if (busy) return;
    down.classList.remove('is-left');
    if (covers()) down.classList.add('is-left');
    down.classList.toggle('is-on', !covers());
  }
  addEventListener('scroll', () => { if (!busy) asked ||= requestAnimationFrame(mark); }, { passive: true });
  addEventListener('resize', mark);
  /* Something may slide in under it after the page has come to rest. */
  document.addEventListener('transitionend', () => { if (!busy && down.classList.contains('is-on') && covers()) place(); });
  addEventListener('focusin', mark);
  addEventListener('focusout', () => setTimeout(mark));
  mark();

  /* ---------- The brand's red blade crosses a part once, as it takes the screen ---------- */
  if (!calm.matches && 'IntersectionObserver' in window) {
    const blade = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      blade.unobserve(target);
      target.classList.add('s-go');
    }), { rootMargin: '-45% 0px -45% 0px' });
    stops.filter(el => /^(slash|open)$/.test(el.dataset.stop)).forEach(el => blade.observe(el));
  }

  /* Links inside the page, and the opening's own arrow, use the same moves. */
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]'), i = link ? stops.findIndex(s => '#' + s.id === link.hash) : -1;
    if (i < 0 || event.metaKey || event.ctrlKey) return;
    event.preventDefault(); event.stopPropagation();
    const to = spots().find(s => s.i === i);
    if (to) land(to, to.y > scrollY ? to.move : 'glide', false).then(there => {
      if (!there) return;
      carry(to);
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    });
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
      if (calm.matches || work.classList.contains('is-waiting') || work.classList.contains('gone') || !list.some(m => m.target.getAttribute('aria-pressed') === 'true' && m.oldValue === 'false')) return;
      frames.forEach((f, i) => f.animate([{ transform: 'perspective(1600px) rotateY(-78deg)', filter: 'brightness(.35)' }, { transform: 'none', filter: 'none' }], { duration: 900 + i * 180, easing: OUT }));
    }).observe(work.querySelector('.h-work__list'), { subtree: true, attributeFilter: ['aria-pressed'], attributeOldValue: true });
  }

  /* ---------- Silent moving pictures: play once on arrival, hold the last frame, start again next time ---------- */
  if (!calm.matches && 'IntersectionObserver' in window) {
    const reel = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
      if (calm.matches || !isIntersecting) { target.pause(); return; }
      if (target.ended) target.currentTime = 0;
      target.play().catch(() => {});
    }), { threshold: .3 });
    document.querySelectorAll('[data-clip]').forEach(film => reel.observe(film));
    calm.addEventListener('change', () => { if (calm.matches) document.querySelectorAll('[data-clip]').forEach(film => film.pause()); });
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
