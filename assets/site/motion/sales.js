// Only animate on entry. Cancelling a timeline uncovers the complete static illustration.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const scenes = [...document.querySelectorAll('.sx')];
  const replay = document.querySelector('[data-sales-replay]');
  const active = new Map(), visited = new Set();
  const move = transform => [{ opacity: 0, transform }, { opacity: 1, transform: 'none' }];
  const motions = {
    drag: [{transform:"translateX(-100%)"},{transform:"translate(-90%,-12%) rotate(-3deg)",offset:.26},{transform:"translate(0,-6%)",offset:.8},{transform:"none"}],
    pointer: [{opacity:0,transform:"translate(220%,200%)"},{opacity:1,transform:"none",offset:.26},{opacity:1,offset:.86},{opacity:0,transform:"none"}],
    scan: [{ transform: "translateY(0)" }, { transform: "translateY(-38%)" }],
    transfer: move("translate(0,-110%) scale(.82)"),
    lift: move('translateY(24px)'),
    slide: move('translateX(20%)'),
    drop: move('translateY(-60%)'),
    focus: move('scale(.86)'),
    arrive: move('translateY(18%) rotate(6deg)'),
    draw: [{ transform: 'scaleX(0)' }, { transform: 'none' }],
    type: [{ clipPath: 'inset(-5% 100% -5% -5%)' }, { clipPath: 'inset(-5%)' }],
    exit: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-12%)' }],
    shrink: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.68)' }],
    tap: [{ opacity: 0, transform: 'scale(.55)' }, { opacity: 1, offset: .28 }, { opacity: 0, transform: 'scale(1.45)' }],
  };
  function finish(el) {
    visited.add(el);
    active.get(el)?.forEach(a => a.cancel());
    active.delete(el);
    if (el === scenes[0]) replay.hidden = calm.matches;
  }
  function play(el, again = false) {
    if (calm.matches) return;
    const animations = [];
    active.set(el, animations);
    if (el === scenes[0]) replay.hidden = true;
    for (const part of el.querySelectorAll('[data-fx]')) {
      const [name, start, duration] = part.dataset.fx.split(' ');
      animations.push(part.animate(motions[name], {
        delay: (again ? 0 : 980) + Number(start), duration: Number(duration),
        easing: name === 'type' ? 'steps(20,end)' : 'cubic-bezier(.4,0,.14,1)', fill: 'backwards'
      }));
    }
    Promise.all(animations.map(a => a.finished)).then(() => finish(el), () => {});
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target, intersectionRatio, boundingClientRect} of entries) {
      if (visited.has(target)) continue;
      const i = scenes.indexOf(target);
      if (boundingClientRect.bottom <= 0 || calm.matches) finish(target);
      else if (intersectionRatio >= .38) {
        // A sticky sheet can remain technically visible behind the next sheet.
        scenes.slice(0, i).forEach(finish);
        if (!active.has(target)) play(target);
      } else if (active.has(target)) finish(target);
    }
  }, { threshold: [0, .38] });
  scenes.forEach(el => observer.observe(el));
  const end = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) scenes.forEach(finish);
  }, { rootMargin: "0px 0px -120px" });
  document.querySelectorAll(".p-get, .sm-work, .p-more, footer").forEach(el => end.observe(el));
  replay.addEventListener('click', () => {
    scenes[0].scrollIntoView({ block: 'center', behavior: 'instant' });
    visited.delete(scenes[0]);
    play(scenes[0], true);
  });
  calm.addEventListener('change', () => scenes.forEach(finish));
})();
