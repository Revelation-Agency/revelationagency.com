// The parts brought into the homepage. Everything is printed in its finished state,
// so a scene that is missed, skipped or interrupted simply rests there.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.34,.04,.14,1)';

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

  /* ---------- One customer, start to finish, beat by beat ---------- */
  const scenes = {
    trail(move) {
      const way = document.querySelector('.j-trail__way'), down = way.offsetHeight > way.offsetWidth * .35;
      move('.j-trail__way i', 700, 3300, { transform: down ? 'scaleY(0)' : 'scaleX(0)' });
      for (let n = 0; n < 4; n++) move(`.j-stop:nth-of-type(${n + 1})`, 700 + n * 950, 620, { opacity: 0, transform: 'translateY(16px)' });
      move('.j-job img', 3700, 1500, [{ clipPath: 'inset(0 100% 0 0)', transform: 'scale(1.12)' }, { clipPath: 'inset(0)', transform: 'none' }]);
      move('.j-job span', 4700, 560, { opacity: 0, transform: 'translateY(100%)' });
    },
  };

  /* ---------- Each scene plays once, when the reader reaches it ---------- */
  const running = new Map();
  function rest(el) {
    el.classList.remove('playing', 'is-held');
    running.get(el)?.forEach(a => a.cancel());
    running.delete(el);
  }
  /* On its first frame, waiting. */
  function ready(el) {
    const beats = scenes[el.dataset.beats];
    if (!beats) { el.classList.add('playing', 'is-held'); return; }
    if (!el.animate) return;
    const all = [];
    running.set(el, all);
    beats((what, delay, duration, frames) => el.querySelectorAll(what).forEach(node =>
      all.push(node.animate(Array.isArray(frames) ? frames : [frames, {}], { delay, duration, fill: 'backwards', easing: EASE }))));
    all.forEach(a => a.pause());
  }
  function play(el) {
    el.classList.remove('is-held');
    const all = running.get(el);
    if (!all) return;
    all.forEach(a => a.play());
    Promise.allSettled(all.map(a => a.finished)).then(() => { if (running.get(el) === all) rest(el); });
  }
  const parts = [...document.querySelectorAll('.link-scene,[data-beats]')];
  if (!calm.matches && window.raArrive) parts.forEach(el => raArrive(el, { ready: () => ready(el), start: () => play(el), end: () => rest(el) }));
  calm.addEventListener('change', () => { if (calm.matches) parts.forEach(rest); });
  // The drawings (svc-motion.js) wait for the same signal. One that was jumped past plays when the reader comes back to it.
  if (!calm.matches && window.raArrive && window.svcMotion) document.querySelectorAll('.sm-scene[data-cue]').forEach(el => raArrive(el, {
    start: () => svcMotion.play(el),
    end: () => { if (!el.classList.contains('is-playing')) svcMotion.play(el); },
  }));

  /* ---------- Films: start on arrival, stop when they are off the screen ----------
     A phone saving its battery refuses to start a film by itself. The first touch starts it, and until then the picture drifts. */
  const refused = new Set();
  function roll(film) {
    if (film.ended) film.currentTime = 0;
    film.play().then(() => { refused.delete(film); film.classList.remove('is-still'); }, error => {
      if (error.name === 'AbortError') return;
      refused.add(film); film.classList.add('is-still');
    });
  }
  ['touchend', 'click'].forEach(type => document.addEventListener(type, () => refused.forEach(roll), { passive: true }));
  if (!calm.matches && window.raArrive) document.querySelectorAll('[data-roll]').forEach(film => {
    raArrive(film.parentElement, { again: true, ready: () => { film.preload = 'auto'; }, start: () => roll(film), end: () => { film.pause(); refused.delete(film); } });
    calm.addEventListener('change', () => film.pause());
  });

  /* ---------- Diagnose, Build, Operate, Prove ----------
     It plays through by itself, each step for as long as its picture runs. The arrows and the names pick a step, and it carries on from there. */
  const cycle = document.querySelector('[data-cycle]');
  if (cycle) {
    const STEP = 6200;
    const all = what => [...cycle.querySelectorAll(what)];
    const names = all('.h-cycle__names button'), words = all('.h-cycle__words li'), arcs = all('.h-cycle__run path'), films = all('.h-cycle__film video');
    const hold = cycle.querySelector('.h-cycle__hold');
    let now = 0, past = 0, last = 0, frame = 0, visible = false, held = calm.matches;
    const draw = () => arcs.forEach((arc, i) => { arc.style.strokeDashoffset = i < now ? 0 : i > now ? 1 : 1 - past / STEP; });
    function show(i) {
      now = (i + names.length) % names.length; past = held ? STEP : 0;
      [names, words, films].forEach(set => set.forEach((el, k) => el.classList.toggle('is-on', k === now)));
      names.forEach((el, k) => k === now ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current'));
      films.forEach((film, k) => { if (k !== now) film.pause(); });
      if (!calm.matches && cycle.classList.contains('is-live')) {
        films[now].currentTime = 0; roll(films[now]);
        films[(now + 1) % films.length].preload = 'auto';
      }
      draw();
    }
    function tick(time) {
      past += Math.min(100, time - (last || time)); last = time;
      if (past >= STEP) show(now + 1); else draw();
      frame = requestAnimationFrame(tick);
    }
    function run() {
      cancelAnimationFrame(frame); last = 0;
      if (visible && !held && !calm.matches) frame = requestAnimationFrame(tick);
    }
    function pause(on) {
      held = on;
      hold.setAttribute('aria-label', on ? 'Play' : 'Pause');
      hold.classList.toggle('is-held', on);
      if (on) films[now].pause();
      else { if (past >= STEP) past = 0; if (visible) roll(films[now]); }
      run();
    }
    names.forEach((el, i) => el.addEventListener('click', () => show(i)));
    cycle.querySelector('[data-back]').addEventListener('click', () => show(now - 1));
    cycle.querySelector('[data-next]').addEventListener('click', () => show(now + 1));
    hold.addEventListener('click', () => pause(!held));
    hold.hidden = calm.matches;
    calm.addEventListener('change', () => { hold.hidden = calm.matches; pause(calm.matches); });
    if (window.raArrive) raArrive(cycle.querySelector('.h-cycle__dial'), {
      again: true,
      ready: () => { films[now].preload = 'auto'; },
      start: () => { cycle.classList.add('is-live'); visible = true; if (!held) roll(films[now]); run(); },
      end: () => { visible = false; films[now].pause(); run(); },
    });
    draw();
  }
})();
