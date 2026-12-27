// The parts brought into the homepage. Everything is printed in its finished state,
// so a scene that is missed, skipped or interrupted simply rests there.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.34,.04,.14,1)';
  const work = document.querySelector('.h-work__stage');

  /* ---------- Selected Work: the old site stays on the glass until both new screens are ready ---------- */
  const buttons = [...document.querySelectorAll('.h-work__list button')];
  const screens = [...work.querySelectorAll('.r-screen')];
  let request = 0;
  buttons.forEach((button, index) => button.addEventListener('click', async () => {
    const id = ++request, next = screens.map(screen => screen.children[index + 1]);
    try {
      await Promise.all(next.map(img => {
        if (!img.src) img.src = img.dataset.site;
        img.loading = 'eager';
        return img.decode();
      }));
    } catch { return; }
    if (request !== id) return;
    rest(work);
    work.querySelectorAll('.poster').forEach(img => { img.hidden = true; });
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    next.forEach((img, i) => {
      img.parentElement.querySelector('.is-on').classList.remove('is-on');
      img.classList.add('is-on');
      if (!calm.matches && img.animate) img.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 560, delay: i * 90, easing: EASE, fill: 'backwards' });
    });
    if (!calm.matches) work.classList.add('reading');
  }));
  work.addEventListener('animationend', event => { if (event.animationName === 'read-site') work.classList.remove('reading'); });

  /* ---------- Questions open and close smoothly. The browser's own open and closed state is kept ---------- */
  document.querySelectorAll('.r-faq details').forEach(row => {
    const summary = row.querySelector('summary'), answer = summary.nextElementSibling;
    let closing;
    summary.addEventListener('click', event => {
      if (calm.matches || !answer.animate) return;
      event.preventDefault();
      if (closing) { closing.cancel(); closing = null; return; }
      const below = [...row.parentElement.children].slice([...row.parentElement.children].indexOf(row) + 1);
      const change = () => {
        const before = row.offsetHeight;
        row.open = !row.open;
        const gap = before - row.offsetHeight;
        below.forEach(el => el.animate([{ transform: `translateY(${gap}px)` }, { transform: 'none' }], { duration: 300, easing: EASE }));
      };
      const wipe = [{ clipPath: 'inset(0 0 100%)', opacity: 0 }, { clipPath: 'inset(0)', opacity: 1 }];
      if (row.open) {
        closing = answer.animate(wipe, { duration: 150, direction: 'reverse' });
        closing.onfinish = () => { closing = null; change(); };
      } else { change(); answer.animate(wipe, { duration: 320, easing: 'ease-out' }); }
    });
  });

  /* ---------- The service cards, beat by beat ---------- */
  const scenes = {
    brand(move) {
      move('.j-strip i', 850, 3100, { transform: 'translateX(-54cqw)' });
      move('.j-reel img:last-child', 1600, 500, [{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 0 100%)' }]);
      move('.j-reel img:nth-child(2)', 2600, 500, [{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 0 100%)' }]);
      move('.j-proof', 3000, 1000, { transform: 'translate(-6%,30%) rotateX(72deg)', opacity: 0 });
      move('.j-phone', 3830, 940, { transform: 'translate(25%,8%) rotateY(-32deg)', opacity: 0 });
    },
    find(move) {
      move('.j-query', 740, 850, { clipPath: 'inset(0 88% 0 0)' });
      move('.j-ad', 1510, 670, { opacity: 0, transform: 'translateY(26%)' });
      move('.j-movie img', 2020, 1750, { transform: 'scale(1.2)' });
      move('.j-movie i', 2020, 1750, { transform: 'scaleX(0)' });
      move('.j-mail', 3560, 660, { opacity: 0, transform: 'translateY(-110%)' });
      move('.j-form', 4470, 700, { clipPath: 'inset(0 0 100% 0)' });
      move('.j-form>div', 5060, 680, { clipPath: 'inset(0 100% 0 0)' });
      move('.j-action', 5750, 420, [{ transform: 'none' }, { transform: 'scale(.92)' }, { transform: 'none' }]);
    },
    sales(move) {
      const record = (n, at) => move(`.j-entry:nth-of-type(${n})`, at, 520, { clipPath: 'inset(-4% -4% 102% -4%)' });
      const receive = (what, at) => move('.j-chat ' + what, at, 540, { transform: 'translateY(22px)', opacity: 0 });
      record(2, 850);
      record(3, 1670);
      move('.j-action', 2410, 490, { clipPath: 'inset(0 100% 0 0)' });
      receive('.j-answer', 3010);
      receive('.j-sent:nth-child(3)', 3810);
      receive('.j-call', 4600);
      record(4, 4760);
      record(5, 5400);
      receive('.j-date', 5910);
    },
  };

  /* ---------- Each scene plays once, when it is really on the screen ---------- */
  const running = new Map();
  let watch;
  function rest(el) {
    el.classList.remove('playing', 'reading');
    el.dataset.done = '';
    running.get(el)?.forEach(a => a.cancel());
    running.delete(el);
    watch?.unobserve(el);
  }
  function play(el) {
    const beats = scenes[el.dataset.scene];
    if (!beats) { el.classList.add('playing'); return; }
    if (running.has(el) || !el.animate) return;
    const all = [];
    running.set(el, all);
    beats((what, delay, duration, frames) => el.querySelectorAll(what).forEach(node =>
      all.push(node.animate(Array.isArray(frames) ? frames : [frames, {}], { delay, duration, fill: 'backwards', easing: EASE }))));
    Promise.allSettled(all.map(a => a.finished)).then(() => { if (running.has(el)) rest(el); });
  }
  if (calm.matches || !window.IntersectionObserver) return;
  const all = [...document.querySelectorAll('[data-cue],[data-scene]')];
  watch = new IntersectionObserver(list => list.forEach(({ target, intersectionRatio: seen, boundingClientRect: box }) => {
    if (target.hasAttribute('data-done')) return;
    const started = target.classList.contains('playing') || running.has(target), enough = target.dataset.scene ? .32 : .18;
    if (seen >= enough) play(target);
    else if (seen < .05 && (started || box.top < 0)) rest(target);
  }), { threshold: [0, .05, .18, .32] });
  // A long jump can go straight past a scene. It is then already finished when someone scrolls back up.
  const passed = new IntersectionObserver(list => list.forEach(({ target, boundingClientRect: box }) => {
    if (box.bottom > 0) return;
    rest(target);
    passed.unobserve(target);
  }), { rootMargin: '100000px 0px 0px' });
  all.forEach(el => { watch.observe(el); passed.observe(el); });
  // The first pair of screens is fetched a little early, so it is sharp on arrival.
  const near = new IntersectionObserver(list => {
    if (!list.some(e => e.isIntersecting)) return;
    work.querySelectorAll('img[src]').forEach(img => { img.loading = 'eager'; });
    near.disconnect();
  }, { rootMargin: '900px' });
  near.observe(work);
  calm.addEventListener('change', () => { if (calm.matches) { all.forEach(rest); passed.disconnect(); } });
})();
