/* Start on arrival, never scrub. Cancelling a cue exposes the finished HTML. */
(() => {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.sm-hero .bm');
  if (!hero || !Element.prototype.animate || !window.IntersectionObserver) return;
  const replay = document.querySelector('[data-bm-replay]');
  const list = [...document.querySelectorAll('.bm,.sm-tour,.sm-mosaic figure')];
  const live = new Map();
  const reveal = (side) => [{ clipPath: 'inset(' + side + ')' }, { clipPath: 'inset(0%)' }];
  const enter = transform => [{ transform, opacity:0 }, { transform:'none', opacity:1 }];
  const exit = transform => [{ transform:'none', opacity:1 }, { transform, opacity:0 }];
  const effects = {
    reframe: [{transform:"translate(26%,5%) scale(1.33)"},{transform:"none"}],
    square: [{opacity:0,transform:"translate(-75%,-66%)",clipPath:"inset(22% 0)"},{opacity:1,transform:"none",clipPath:"inset(0)"}],
    vertical: [{opacity:0,transform:"translateX(-105%)",clipPath:"inset(20% 0)"},{opacity:1,transform:"none",clipPath:"inset(0)"}],
    cut: [{transform:"translateX(-19cqw)"},{transform:"translateX(30cqw)",offset:.72},{transform:"none"}],
    unpack: [{opacity:0,transform:"translateX(65%) scaleX(2.1)",clipPath:"inset(45% 0 38%)"},{opacity:1,offset:.28},{opacity:1,transform:"none",clipPath:"inset(0)"}],
    select: [{transform:"scale(.97)"},{transform:"scale(1.02)",offset:.5},{transform:"none"}],
    retract: [{opacity:1,clipPath:"inset(0)"},{opacity:1,clipPath:"inset(50% 0 33% 0)",offset:.55},{opacity:0,clipPath:"inset(50% 100% 33% 0)"}],
    touch: [{opacity:0,transform:"scale(1.5)"},{opacity:1,transform:"scale(.78)",offset:.38},{opacity:0,transform:"scale(1.24)"}],
    fan: enter("translateX(115%) rotate(12deg)"),
    foldIn: [{transform:"rotateY(0deg)"},{transform:"rotateY(-51deg)"}],
    foldBack: [{transform:"rotateY(0deg)"},{transform:"rotateY(54deg)"}],
    pressRun: [{transform:"rotate(3deg)"},{transform:"none"}],
    proof: [{opacity:1},{opacity:1,offset:.91},{opacity:0}],
    inspect: [{opacity:0,transform:"translate(-95%, -46%) scale(1.3)"},{opacity:1,offset:.24},{transform:"none",opacity:1}],
    develop: reveal("0 0 0 100%"),
    hinge: enter("perspective(850px) rotateX(-64deg)"),
    insert: enter("translateY(-38%) rotate(6deg)"),
    transfer: [{opacity:1,transform:"none"},{opacity:1,transform:"translate(-54%, -13%) scale(.21)",offset:.76},{opacity:0,transform:"translate(-54%,-13%) scale(.21)"}],
    rise: enter('translateY(13%)'), lay: enter('translateY(-10%) scale(1.16) rotate(-7deg)'),
    left: enter('translateX(-32%)'), right: enter('translateX(32%)'),
    pull: [{transform:'scale(1.12)'},{transform:'none'}],
    ink: reveal('0 100% 0 0'), down: reveal('0 0 100%'), wipe: reveal('0 100% 0 0'),
    write: reveal('0 100% 0 0'), lift: exit('translateY(-100%)'),
    peel: [{opacity:1,clipPath:'inset(0)'},{opacity:1,clipPath:'inset(0 0 0 100%)'}],
    press: [{transform:'none'},{transform:'scale(.94)'},{transform:'none'}],
    tap: enter('translate(210%,160%) scale(1.5)'),
    frame: [{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.84},{opacity:0}],
    read: [{transform:'none'},{transform:'translateY(-24%)',offset:.62},{transform:'none'}],
  };
  function finish(item) {
    live.get(item)?.forEach(a => a.cancel());
    live.delete(item);
  }
  function play(item, again = false) {
    finish(item);
    if (quiet.matches) return;
    const active = [];
    const run = (node, effect, delay, duration) => {
      const easing = effect === 'write' ? 'steps(12,end)' : ['proof','frame','transfer','read'].includes(effect) ? 'ease-in-out' : 'cubic-bezier(.22,.76,.18,1)';
      active.push(node.animate(effects[effect], {duration, delay, easing, fill:'backwards'}));
    };
    if (item === hero && !again) {
      document.querySelectorAll('.sm-hero__name,.sm-hero h1,.sm-hero__words>p,.sm-acts').forEach((el,i) => run(el,'rise',90*i,510));
      run(document.querySelector('.bm-mark i'),'ink',590,430);
    }
    if (item.matches('.sm-tour')) {
      item.querySelectorAll('img').forEach(el => run(el,'read',350,4700));
    } else if (item.matches('figure')) {
      run(item.querySelector('.sm-m'),'rise',0,950);
    } else {
      for (const el of item.querySelectorAll('[data-bm]')) {
        const [effect, start, ms] = el.dataset.bm.split(' ');
        run(el, effect, +start + (again ? 0 : item === hero ? 960 : 450), +ms);
      }
    }
    live.set(item, active);
    Promise.allSettled(active.map(a => a.finished)).then(() => {
      if (live.get(item) === active) live.delete(item);
    });
  }
  // Sticky sheets may still intersect behind their successor. Finish those too.
  let through = -1;
  // A jump straight to the footer can skip every threshold in the stack.
  // Track section boundaries as well so going back always shows the final art.
  const boundaries = new Map();
  for (const section of document.querySelectorAll('.p-get,.sm-work,.p-more,.r-doors,.r-foot')) {
    boundaries.set(section, list.filter(item => item.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).length - 1);
  }
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) {
      const item = e.target;
      if (boundaries.has(item)) {
        if (e.isIntersecting && e.boundingClientRect.top < innerHeight * .63) {
          const last = boundaries.get(item);
          through = Math.max(through, last);
          for (const prior of live.keys()) if (list.indexOf(prior) <= last) finish(prior);
        }
        continue;
      }
      const index = list.indexOf(item);
      if (!e.isIntersecting) { finish(item); continue; }
      if (index <= through || e.intersectionRatio < .22) continue;
      if (item.closest('.p-step')) {
        for (const prior of live.keys()) if (list.indexOf(prior) < index) finish(prior);
      }
      through = index;
      if (e.boundingClientRect.top >= -innerHeight * .3) play(item);
    }
  }, {threshold:[0,.22,.5]});
  [...list, ...boundaries.keys()].forEach(item => observer.observe(item));
  replay.hidden = quiet.matches;
  replay.addEventListener('click', () => play(hero,true));
  quiet.addEventListener('change', () => {
    replay.hidden = quiet.matches;
    for (const item of live.keys()) finish(item);
  });
})();
