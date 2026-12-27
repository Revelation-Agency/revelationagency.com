// Only animate on entry. Cancelling a timeline uncovers the complete static illustration.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.raArrive || !Element.prototype.animate) return;
  const scenes = [...document.querySelectorAll('.sx')];
  const replay = document.querySelector('[data-sales-replay]');
  const active = new Map();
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
    active.get(el)?.forEach(a => a.cancel());
    active.delete(el);
    if (el === scenes[0]) replay.hidden = calm.matches;
  }
  // Lay a scene out on its first frame. It stays there until start() lets it go.
  function prepare(el) {
    if (calm.matches) return;
    const animations = [];
    active.set(el, animations);
    for (const part of el.querySelectorAll('[data-fx]')) {
      const [name, start, duration] = part.dataset.fx.split(' ');
      animations.push(part.animate(motions[name], {
        delay: 980 + Number(start), duration: Number(duration),
        easing: name === 'type' ? 'steps(20,end)' : 'cubic-bezier(.4,0,.14,1)', fill: 'backwards'
      }));
    }
    animations.forEach(a => a.pause());
  }
  // The delays leave room for the opening words. A scene met later on starts almost at once.
  function start(el, from) {
    const animations = active.get(el);
    if (!animations) return;
    if (el === scenes[0]) replay.hidden = true;
    animations.forEach(a => { a.currentTime = from; a.play(); });
    Promise.all(animations.map(a => a.finished)).then(() => finish(el), () => {});
  }
  if (!calm.matches) for (const el of scenes) raArrive(el, {
    ready: () => prepare(el),
    start: () => start(el, el === scenes[0] && performance.now() < 1800 ? 0 : 780),
    end: () => finish(el),
  });
  replay.addEventListener('click', () => {
    scenes[0].scrollIntoView({ block: 'center', behavior: 'instant' });
    finish(scenes[0]);
    prepare(scenes[0]);
    start(scenes[0], 900);
  });
  calm.addEventListener('change', () => scenes.forEach(finish));
})();
