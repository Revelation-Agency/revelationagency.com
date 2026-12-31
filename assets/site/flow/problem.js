// The six drawings under "Growth doesn't fail from lack of effort."
// Each one builds itself when the reader reaches it (svc-motion.js), then keeps moving gently for as long as it is on the screen.
// With Reduce Motion on, the pieces only fade in, in the same order, and then stay still.
(() => {
  const list = [...document.querySelectorAll('.h-problem .sm-scene')];
  if (!list.length || !list[0].animate || !('IntersectionObserver' in window)) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const SVG = 'http://www.w3.org/2000/svg', SWAY = 'ease-in-out';

  /* ---------- What keeps moving. Every loop starts and ends on the finished drawing, so nothing jumps ---------- */
  const loops = [
    // Five tools drifting, each at its own pace, and the lines between them fading out and back
    (scene, move) => {
      [[-14, 12, 4], [12, 16, -4], [-16, -12, 3], [14, -14, -5], [-12, -10, 4]].forEach(([x, y, r], i) =>
        move(pieces(scene)[i], u => [{ transform: 'none' }, { transform: `translate(${x * u}px,${y * u}px) rotate(${r}deg)` }], { duration: 1700 + i * 260, direction: 'alternate', easing: SWAY }));
      move(scene.querySelector('.ln'), () => [{ opacity: 1 }, { opacity: .15 }], { duration: 1500, direction: 'alternate', easing: SWAY });
    },
    // Money runs down the pipe, and it keeps dripping out of the cracks
    (scene, move) => {
      const pipe = scene.querySelectorAll('.ln')[1], money = pipe.cloneNode();
      money.removeAttribute('data-a');
      money.setAttribute('style', 'stroke:#ffffff70;stroke-width:9;stroke-dasharray:.045 .08');
      add(scene, pipe, money);
      move(money, () => [{ strokeDashoffset: 0 }, { strokeDashoffset: -.125 }], { duration: 750 });
      move(money, () => [{ opacity: 0 }, { opacity: 1 }], { duration: 500, iterations: 1 });
      const top = 304;
      pieces(scene).slice(0, 6).forEach((drop, n) => {
        // The drops by the end of the pipe are gone before they reach the words
        const end = n % 3 === 2 ? 590 : 770, y = parseFloat(drop.style.getPropertyValue('--y'));
        drop.style.outline = 'calc(6*var(--u)) solid transparent'; // Safari trims the edge of a small moving shape without room around it
        move(drop, u => Array.from({ length: 13 }, (_, i) => {
          const t = i / 12;
          return { transform: `translateY(${(top + (end - top) * t * t - y) * u}px) scale(${Math.min(1, .2 + t * 2.6)})`, opacity: t ? Math.min(1, (1 - t) * 8) : 0 };
        }), { duration: 1900, delay: -1900 * Math.sqrt((y - top) / (end - top)) });
      });
      move(pieces(scene)[6], () => [{ transform: 'none' }, { transform: 'scale(1.09)', offset: .12 }, { transform: 'none', offset: .3 }, { transform: 'none' }], { duration: 2400, easing: SWAY });
    },
    // Three lines of deals shuffling up to one person, who never gets to the end of them
    (scene, move) => {
      const cards = pieces(scene).slice(0, 9), shift = 116;
      for (let lane = 0; lane < 3; lane++) {
        const row = cards.slice(lane * 3, lane * 3 + 3), next = row[0].cloneNode(true);
        next.removeAttribute('data-a');
        next.style.setProperty('--x', 66 - shift);
        next.style.opacity = 0;
        add(scene, row[0], next);
        [next, ...row].forEach((card, i) => move(card, u => [
          { transform: 'none', opacity: i ? 1 : 0 },
          { transform: 'none', opacity: i ? 1 : 0, offset: .4, easing: 'cubic-bezier(.45,.05,.25,1)' },
          { transform: `translateX(${shift * u}px)`, opacity: i === 3 ? 0 : 1, offset: .85 },
          { transform: `translateX(${shift * u}px)`, opacity: i === 3 ? 0 : 1 },
        ], { duration: 2100, delay: lane * 700 }));
      }
      scene.querySelectorAll('svg > circle, svg > path:not(.ln)').forEach(part => move(part, () => [{ transform: 'none' }, { transform: 'translateY(-9px)' }], { duration: 350, direction: 'alternate', easing: SWAY }));
      move(scene.querySelectorAll('.ln')[1], () => [{ strokeDashoffset: 0 }, { strokeDashoffset: -1, offset: .5 }, { strokeDashoffset: 1, offset: .5 }, { strokeDashoffset: 0 }], { duration: 2100, easing: 'linear' });
    },
    // Three messages, each pushing itself forward in turn
    (scene, move) => pieces(scene).forEach((card, i) => move(card, u => [
      { transform: 'none', easing: SWAY },
      { transform: `translateX(${(i ? -60 : 60) * u}px) scale(1.045)`, offset: .17, easing: SWAY },
      { transform: 'none', offset: .36 },
      { transform: 'none' },
    ], { duration: 3900, delay: i * 1300 })),
    // Likes keep climbing. Sales go along the floor
    (scene, move) => {
      const [, likes, sales] = scene.querySelectorAll('.ln');
      [[likes, '#7c756b', 2300], [sales, '#c91c1d', 4600]].forEach(([line, color, duration]) => {
        const dot = document.createElementNS(SVG, 'circle'), length = line.getTotalLength();
        dot.setAttribute('r', 21);
        dot.setAttribute('style', `fill:${color};stroke:#ebe5db;stroke-width:8;opacity:0`);
        add(scene, line.parentNode.lastElementChild, dot);
        move(dot, () => Array.from({ length: 25 }, (_, i) => {
          const at = line.getPointAtLength(length * i / 24);
          return { transform: `translate(${at.x}px,${at.y}px)`, opacity: i === 0 || i === 24 ? 0 : 1 };
        }), { duration });
      });
      move(pieces(scene)[0], () => [{ transform: 'none' }, { transform: 'none', offset: .74 }, { transform: 'translateY(-7%) scale(1.1)', offset: .88 }, { transform: 'none' }], { duration: 2300, easing: SWAY });
    },
    // The stack rocks on its cracked base
    (scene, move) => {
      move(pieces(scene)[0], () => [{ transform: 'none' }, { transform: 'rotate(-2.6deg)' }], { duration: 1500, direction: 'alternate', easing: SWAY });
      move(scene.querySelector('.ln'), () => [{ strokeWidth: 9 }, { strokeWidth: 17 }], { duration: 1500, direction: 'alternate', easing: SWAY });
    },
  ];

  const pieces = scene => [...scene.querySelectorAll('.sm-cv > .b[data-a]')];
  const going = new Map(), extras = new Map();
  function add(scene, after, node) {
    after.after(node);
    extras.has(scene) || extras.set(scene, []);
    extras.get(scene).push(node);
  }
  function halt(scene) {
    going.get(scene)?.forEach(a => a.cancel());
    going.delete(scene);
    extras.get(scene)?.forEach(node => node.remove());
    extras.delete(scene);
  }
  function loop(scene) {
    if (calm.matches || going.has(scene)) return;
    const unit = scene.querySelector('.sm-cv').offsetWidth / 1000, all = [];
    going.set(scene, all);
    loops[list.indexOf(scene)](scene, (el, frames, timing) => all.push(el.animate(frames(unit), { iterations: Infinity, ...timing })));
  }

  /* ---------- Reduce Motion: a quiet fade, piece by piece, once ---------- */
  const fades = new Map();
  function soften(scene) {
    fades.set(scene, [...scene.querySelectorAll('[data-a]')].map(el => {
      const delay = Math.min(...el.dataset.a.split(';').map(part => +part.trim().split(/\s+/)[1]));
      const fade = el.animate([{ opacity: 0 }, { opacity: 1 }], { delay, duration: 700, easing: 'ease', fill: 'backwards' });
      fade.pause();
      return fade;
    }));
  }

  /* ---------- On the screen it moves, off the screen it waits ---------- */
  const shown = new Set();
  const watch = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
    isIntersecting ? shown.add(target) : shown.delete(target);
    going.get(target)?.forEach(a => { if (a.playState !== 'finished') isIntersecting ? a.play() : a.pause(); });
    if (isIntersecting && target.classList.contains('is-done')) loop(target);
    if (intersectionRatio > .45 && fades.has(target)) { fades.get(target).forEach(a => a.play()); fades.delete(target); }
  }), { threshold: [0, .5] });
  if (calm.matches) list.forEach(soften);
  list.forEach(scene => {
    watch.observe(scene);
    scene.addEventListener('scenedone', () => { if (shown.has(scene)) loop(scene); });
  });
  calm.addEventListener('change', () => {
    if (calm.matches) { list.forEach(halt); return; }
    fades.forEach(all => all.forEach(a => a.cancel())); fades.clear();
  });
  // Turning the phone changes the size of the drawing, so the distances are measured again.
  let wide = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === wide) return;
    wide = innerWidth;
    [...going.keys()].forEach(scene => { halt(scene); if (shown.has(scene)) loop(scene); });
  });
})();
