/* Service page motion.
   Every scene is drawn finished in the HTML. This file rewinds it, then plays it
   on its own clock when it comes into view. Nothing here follows the scroll wheel.
   Timing lives in data-a on each piece, e.g. data-a="in 600 700 up" (start, length, style). */
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canMove = 'IntersectionObserver' in window && 'animate' in Element.prototype;
  const OUT = 'cubic-bezier(.16,1,.3,1)', SOFT = 'cubic-bezier(.45,.05,.25,1)', BACK = 'cubic-bezier(.3,1.5,.5,1)';
  const scenes = new Map();

  const from = {
    turn: { transform: 'perspective(900u) rotateX(-90deg)' },
    fade: { opacity: 0 },
    up: { opacity: 0, transform: 'translateY(46u)' },
    down: { opacity: 0, transform: 'translateY(-46u)' },
    left: { opacity: 0, transform: 'translateX(-60u)' },
    right: { opacity: 0, transform: 'translateX(60u)' },
    pop: { opacity: 0, transform: 'scale(.6)' },
    zoom: { opacity: 0, transform: 'scale(1.14)' },
    stamp: { opacity: 0, transform: 'scale(2.1) rotate(-14deg)' },
    wipe: { clipPath: 'inset(-5% 100% -5% 0)' },
    wipeup: { clipPath: 'inset(100% 0 0 0)' },
    wipedown: { clipPath: 'inset(0 0 100% 0)' },
    iris: { clipPath: 'circle(0% at 50% 50%)' },
    grow: { transform: 'scaleX(0)' },
    rise: { transform: 'scaleY(0)' },
    draw: { strokeDashoffset: 1 },
    lit: { opacity: .16 },
    type: { clipPath: 'inset(-10% 100% -10% 0)' },
  };
  const to = { clip: 'inset(-5% 0 -5% 0)' };

  function rest(fx) {
    const start = from[fx], end = {};
    if ('opacity' in start) end.opacity = 1;
    if ('transform' in start) end.transform = 'none';
    if ('clipPath' in start) end.clipPath = fx === 'iris' ? 'circle(75% at 50% 50%)' : start.clipPath.includes('-10%') ? 'inset(-10% -2% -10% 0)' : start.clipPath.includes('-5%') ? to.clip : 'inset(0 0 0 0)';
    if ('strokeDashoffset' in start) end.strokeDashoffset = 0;
    return end;
  }

  function shift(spec) { // "x,y,scale,rotate"
    const [x = 0, y = 0, s = 1, r = 0] = spec.split(',');
    return `translate(${x}u,${y}u) scale(${s}) rotate(${r}deg)`;
  }

  function build(scene) {
    const cv = scene.querySelector('.sm-cv');
    const unit = cv ? cv.offsetWidth / (parseFloat(cv.style.getPropertyValue('--w')) || 1000) : 1;
    // Drawings inside an <svg> already count in scene units.
    const px = (value, k) => typeof value === 'string' ? value.replace(/(-?[\d.]+)u\b/g, (_, n) => `${n * k}px`) : value;
    const made = [];
    const add = (el, frames, options) => {
      const k = el.ownerSVGElement ? 1 : unit;
      const a = el.animate(frames.map(f => Object.fromEntries(Object.entries(f).map(([key, v]) => [key, px(v, k)]))), options);
      a.pause();
      made.push(a);
    };
    const pieces = [...scene.querySelectorAll('[data-a]')];
    if (scene.dataset.with) pieces.push(...document.querySelectorAll(`${scene.dataset.with} [data-a]`));
    for (const el of pieces) {
      // Inline text can't be moved, so scenes only use lit and fade on spans.
      for (const part of el.dataset.a.split(';')) {
        const p = part.trim().split(/\s+/);
        const t = +p[1];
        if (p[0] === 'in') {
          const fx = p[3] || 'up';
          const easing = fx === 'type' ? `steps(${Math.max(2, el.textContent.trim().length)})` : fx === 'draw' ? SOFT : fx === 'pop' ? BACK : OUT;
          add(el, [from[fx], rest(fx)], { delay: t, duration: +p[2] || 700, easing, fill: 'backwards' });
        } else if (p[0] === 'trace') { // reveal a drawn ring clockwise with a rotating clip
          const corners = ['50% 0%', '100% 0%', '100% 100%', '0% 100%', '0% 0%', '50% 0%'];
          const sweep = corners.map((_, i) => ({
            clipPath: `polygon(50% 50%,${corners.map((c,j) => corners[Math.min(i,j)]).join(',')})`,
            offset: [0, .125, .375, .625, .875, 1][i]
          }));
          add(el, sweep, { delay: t, duration: +p[2], fill: 'backwards' });
        } else if (p[0] === 'flip') { // front face turns away, back enters with "turn"
          add(el, [{ transform: 'none', opacity: 1 }, { transform: 'perspective(900u) rotateX(90deg)', opacity: 1 }],
            { delay: t, duration: +p[2], easing: 'cubic-bezier(.6,0,1,1)', fill: 'backwards' });
        } else if (p[0] === 'dim') {
          add(el, [{ opacity: 1 }, { opacity: +p[3] }], { delay: t, duration: +p[2], fill: 'backwards' });
        } else if (p[0] === 'tmp') { // visible from t to end, hidden in the finished picture
          const end = +p[2], fx = p[3] || 'fade', gap = 260, len = end - t + gap;
          add(el, [
            { ...from[fx], opacity: 0, offset: 0, easing: OUT },
            { ...rest(fx), opacity: 1, offset: Math.min(.45, (fx === 'fade' ? 260 : 600) / len) },
            { ...rest(fx), opacity: 1, offset: (end - t) / len },
            { ...rest(fx), opacity: 0, offset: 1 },
          ], { delay: t, duration: len, fill: 'none' });
        } else if (p[0] === 'mv') { // from an offset to where it belongs
          add(el, [{ transform: shift(p[3]) }, { transform: 'none' }], { delay: t, duration: +p[2], easing: p[4] === 'cut' ? 'cubic-bezier(.6,0,.16,1)' : p[4] === 'soft' ? SOFT : OUT, fill: 'backwards' });
        } else if (p[0] === 'go') { // away from where it is; only for pieces that leave
          add(el, [{ transform: 'none' }, { transform: shift(p[3]) }], { delay: t, duration: +p[2], easing: SOFT, fill: 'both' });
        } else if (p[0] === 'path') { // a list of stops: path 0 4000 x,y,s,r|x,y,s,r|...
          add(el, p[3].split('|').map(s => ({ transform: shift(s), easing: SOFT })), { delay: t, duration: +p[2], fill: 'both' });
        } else if (p[0] === 'hit') {
          add(el, [{ transform: 'scale(1)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { delay: t, duration: 380, easing: 'ease' });
        } else if (p[0] === 'tint') { // color swaps: tint 800 400 background from
          const prop = p[3];
          add(el, [{ [prop]: p[4] }, { [prop]: getComputedStyle(el)[prop] }], { delay: t, duration: +p[2], easing: 'ease', fill: 'backwards' });
        }
      }
    }
    return made;
  }

  function rewind(scene) {
    (scenes.get(scene) || []).forEach(a => a.cancel());
    scenes.set(scene, build(scene));
    scene.classList.add('is-set');
    scene.classList.remove('is-done');
  }
  // Scenes nobody has reached yet. Only these are ever set back to their first frame.
  const waiting = new Set();
  function play(scene, fresh) {
    waiting.delete(scene);
    if (reduced.matches || !canMove) return;
    if (fresh || !scenes.has(scene)) rewind(scene);
    const list = scenes.get(scene);
    scene.classList.add('is-playing');
    list.forEach(a => a.play());
    Promise.all(list.map(a => a.finished)).then(() => {
      if (scenes.get(scene) !== list) return;
      list.forEach(a => a.cancel());
      scene.classList.add('is-done');
      scene.dispatchEvent(new CustomEvent('scenedone'));
    }).catch(() => {});
  }
  // Asked for less motion part way through a visit: every scene shows its finished picture.
  reduced.addEventListener('change', () => {
    root.classList.toggle('sm-still', !canMove || reduced.matches);
    document.querySelectorAll('[data-again]').forEach(button => { button.hidden = !canMove || reduced.matches; });
    if (!reduced.matches) return;
    scenes.forEach(list => list.forEach(a => a.cancel()));
    scenes.clear();
  });
  // Used by the camera script to step a scene frame by frame.
  window.svcMotion = { scenes, rewind, play, at: (scene, ms) => scenes.get(scene).forEach(a => { a.pause(); a.currentTime = ms; }) };

  function start() {
    const all = [...document.querySelectorAll('[data-scene]')];
    const moving = canMove && !reduced.matches;
    root.classList.toggle('sm-still', !moving);
    if (moving) {
      const seen = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          seen.unobserve(e.target);
          play(e.target);
        }
      }, { threshold: .3, rootMargin: '0px 0px -6% 0px' });
      for (const scene of all) {
        rewind(scene);
        waiting.add(scene);
        if (!scene.hasAttribute('data-cue') && !scene.closest('[data-steady]')) seen.observe(scene);
      }
    }
    root.classList.remove('sm-wait');

    document.querySelectorAll('[data-again]').forEach(button => {
      button.hidden = !moving;
      button.addEventListener('click', () => {
        const scene = button.closest('section').querySelector('[data-scene]');
        bring(scene);
        play(scene, true);
      });
    });

    document.querySelectorAll('[data-steady]').forEach(box => steady(box, moving));
    document.querySelectorAll('[data-film]').forEach(film);
    document.querySelectorAll('[data-tour]').forEach(tour => {
      if (!moving) return;
      new IntersectionObserver(([e]) => tour.classList.toggle('is-touring', e.isIntersecting), { threshold: .25 }).observe(tour);
    });
    document.querySelectorAll('[data-band]').forEach(band => {
      new IntersectionObserver(([e]) => band.classList.toggle('is-moving', e.isIntersecting && moving)).observe(band);
    });
    document.querySelectorAll('[data-wall]').forEach(wall);
  }

  /* On a short screen the button can sit below a picture that has scrolled away. Bring the picture back first. */
  function bring(scene) {
    const nav = document.getElementById('ra-nav'), top = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
    const box = scene.getBoundingClientRect(), room = innerHeight - top;
    const shown = Math.min(box.bottom, innerHeight) - Math.max(box.top, top);
    if (shown < Math.min(box.height, room) * (innerHeight > 500 ? .75 : .95)) scrollBy({ top: box.top - top - Math.max(0, (room - box.height) / 2), behavior: 'smooth' });
  }

  /* One picture holds still while the steps change inside it (computer size).
     On a phone each step keeps its own picture underneath. */
  function steady(box, moving) {
    const wide = matchMedia('(min-width: 901px) and (min-height: 501px)');
    const steps = [...box.querySelectorAll('.sm-step')];
    let now = -1, timer = 0, visible = false, held = false;
    const phone = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { phone.unobserve(e.target); play(e.target); }
    }), { threshold: .3 });

    function show(i, byHand) {
      clearTimeout(timer);
      if (byHand) held = true;
      if (i !== now) steps.forEach((s, n) => {
        s.classList.toggle('is-on', n === i);
        s.querySelector('button').setAttribute('aria-expanded', String(n === i));
      });
      now = i;
      const scene = steps[i].querySelector('[data-scene]');
      if (moving) play(scene, true);
      box.classList.toggle('is-running', moving && !held && i < steps.length - 1);
      const hold = +steps[i].dataset.hold || 5200;
      steps[i].style.setProperty('--hold', `${hold}ms`);
      if (moving && !held && i < steps.length - 1) timer = setTimeout(() => show(i + 1), hold);
    }
    function mode() {
      clearTimeout(timer);
      box.classList.toggle('is-steady', wide.matches);
      // On a phone every step is already open, so there is nothing to announce as closed.
      steps.forEach((s, n) => {
        const button = s.querySelector('button');
        if (wide.matches) button.setAttribute('aria-expanded', String(n === Math.max(now, 0)));
        else button.removeAttribute('aria-expanded');
      });
      if (wide.matches) {
        if (now < 0 && (visible || !moving)) show(0); else if (now >= 0) show(now);
        else { steps[0].classList.add('is-on'); }
      } else if (moving) steps.forEach(s => phone.observe(s.querySelector('[data-scene]')));
    }
    steps.forEach((s, i) => s.querySelector('button').addEventListener('click', () => {
      const scene = s.querySelector('[data-scene]');
      bring(scene);
      if (wide.matches) show(i, true); else play(scene, true);
    }));
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && wide.matches && now < 0) show(0);
    }, { threshold: .35 }).observe(box);
    wide.addEventListener('change', mode);
    mode();
  }

  /* The explainer. It starts silently if the phone allows it. If not, the picture and button stand on their own. */
  function film(box) {
    const video = box.querySelector('video'), button = box.closest('section').querySelector('button');
    if (!video) return;
    const narrow = matchMedia('(max-width: 640px)');
    const source = () => narrow.matches ? video.dataset.tall : video.dataset.wide;
    const poster = () => { video.poster = narrow.matches ? video.dataset.posterTall : video.dataset.posterWide; };
    let loud = false;
    poster();
    const load = () => { if (!video.src) video.src = source(); };
    // Turning the phone swaps to the other shape and carries on from the same moment.
    narrow.addEventListener('change', () => {
      poster();
      if (!video.src) return;
      const time = video.currentTime, playing = !video.paused;
      video.src = source();
      video.addEventListener('loadedmetadata', () => { video.currentTime = time; }, { once: true });
      if (playing) video.play().catch(() => {});
    });
    const listen = () => {
      if (loud) return;
      load();
      loud = true;
      video.loop = false;
      video.muted = false;
      video.currentTime = 0;
      video.controls = true;
      box.classList.add('is-loud');
      video.play().catch(() => box.classList.remove('is-loud'));
    };
    button.addEventListener('click', listen);
    video.addEventListener('click', listen);
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(([e]) => {
      if (loud) return;
      if (e.isIntersecting) {
        if (!video.src) video.addEventListener('loadedmetadata', () => { if (!loud) video.currentTime = 2.6; }, { once: true });
        load(); video.muted = true; video.play().then(() => box.classList.add('is-rolling')).catch(() => {});
      } else video.pause();
    }, { threshold: .4 }).observe(box);
  }

  /* A wall of real pieces: tap one and it opens in the big frame. */
  function wall(box) {
    const frame = box.querySelector('.sm-wall__big img'), words = box.querySelector('.sm-wall__big figcaption');
    const items = [...box.querySelectorAll('.sm-wall__set a')];
    items.forEach(a => a.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      items.forEach(x => x.toggleAttribute('aria-current', x === a));
      frame.src = a.href;
      frame.alt = a.querySelector('img').alt;
      words.textContent = a.querySelector('img').alt;
      if (!reduced.matches && frame.animate) frame.animate([{ opacity: 0, transform: 'scale(1.04)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: OUT });
    }));
  }

  // Sizes are baked into the motion, so set unplayed scenes again if the window changes.
  let last = innerWidth, wait;
  addEventListener('resize', () => {
    if (innerWidth === last) return;
    last = innerWidth;
    clearTimeout(wait);
    wait = setTimeout(() => {
      if (root.classList.contains('sm-still')) return;
      waiting.forEach(rewind);
    }, 160);
  });

  start();
})();
