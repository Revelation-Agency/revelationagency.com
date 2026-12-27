// A cue never owns the final state. Removing every animation (including a
// partially viewed one) exposes the same finished artwork as a scriptless load.
(() => {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const replay = document.querySelector('[data-replay]');
  const stages = [...document.querySelectorAll('.mk,.sm-tour')];
  if (document.querySelector('.mk-social')) stages.push(...document.querySelectorAll('.sm-mosaic figure'));
  if (!window.raArrive || !Element.prototype.animate || !replay) return;
  const [opening] = stages;
  const running = new Map();
  const ease = 'cubic-bezier(.2,.78,.21,1)';
  const sweep = 'cubic-bezier(.45,0,.19,1)';
  const frames = {
    crop: { clipPath:'inset(0 -1%)' },
    slot: { transform:'translateY(-26%) scale(.65)', opacity:0 },
    lift: { transform:'perspective(1200px) translateY(22%) rotateX(-20deg)', opacity:0 },
    zone: { clipPath:'circle(0% at 50% 50%)' },
    toggle: { transform:'translateX(-100%)' },
    mail: { transform:'translateY(-.82em)', opacity:0, clipPath:'inset(0 0 96%)' },
    dusk: { transform:'translate(-18%,10%) rotate(-9deg)', opacity:.22 },
    dismiss: { opacity:1, transform:'none' },
    rise: { opacity:0, transform:'translateY(1em)' },
    scroll: { opacity:0, transform:'translateY(42%)' },
    wipe: { clipPath:'inset(-8% 100% -8% -4%)' },
    read: { clipPath:'inset(0 0 100%)' },
    scan: { opacity:0, clipPath:'inset(0 95% 0 0)' },
    tilt: { transform:'perspective(1200px) rotateX(-19deg) scale(.92)' },
    lay: { transform:'translateY(-9%) rotate(8deg) scale(1.07)' },
    focus: { transform:'scale(.88) rotate(-5deg)' },
    press: { opacity:0, transform:'scale(1.16)' },
    unfold: { transform:'scaleY(.05)', opacity:0 },
    line: { transform:'skewX(-28deg) scaleX(0)' },
  };
  function finish(stage) {
    const group = running.get(stage);
    if (group) group.forEach(a => a.cancel());
    running.delete(stage);
    if (stage === opening) {
      stage.classList.add('is-done');
      replay.hidden = quiet.matches;
      replay.disabled = false;
    }
  }

  // Measure actual glyph advances so a narrow letter and a wide one each
  // appear whole. Leave a short thinking pause between words.
  function typing(el) {
    const range = new Range(), node = el.firstChild;
    const box = el.getBoundingClientRect();
    let elapsed = 0;
    const keys = [{clipPath:'inset(0 100% 0 0)', offset:0}];
    for (let i=0; i<node.length; i++) {
      range.setStart(node,i);
      range.setEnd(node,i+1);
      const right = (box.right - range.getBoundingClientRect().right) / box.width * 100;
      elapsed += node.data[i] === ' ' ? 2 : [1,.8,1.24,.9][i%4];
      keys.push({clipPath:`inset(-4% ${right}% -4% 0)`, offset:elapsed});
    }
    keys.forEach(k => k.offset /= elapsed);
    return keys;
  }

  // Lay a scene out on its first frame. It stays there until start() lets it go.
  function prepare(stage) {
    if (quiet.matches) return;
    const list = [];
    running.set(stage,list);
    function run(el, key, delay, duration) {
      const type = key === 'type';
      // Interpolate like shapes. Going from an inset to 'none' is
      // discrete on some engines, which would pop the text into place.
      const end = ['wipe','read','scan','mail'].includes(key) ? {clipPath:'inset(-2%)'} : {};
      const keys = type ? typing(el).map(k => ({...k,easing:'steps(1,end)'})) : [frames[key], end];
      const easing = type ? 'linear' : ['read','scan','wipe','line'].includes(key) ? sweep : ease;
      list.push(el.animate(keys, {delay,duration,easing, fill:'backwards'}));
    }
    if (stage.matches('.sm-tour')) {
      // Read partway down the real page once, then settle back on the masthead.
      stage.querySelectorAll('img').forEach((img,i) => list.push(img.animate(
        [{transform:'none'},{transform:'translateY(-28%)', offset:.68},{transform:'none'}],
        {delay:1800+i*380, duration:4600, easing:sweep})));
    } else if (stage.matches('figure')) {
      run(stage,'lay',0,1100);
    } else {
      stage.querySelectorAll('[data-mk]:not([data-mk=""])').forEach(el => {
        const [key,start,length] = el.dataset.mk.split(' ');
        run(el,key,Number(start)+1050,Number(length));
      });
    }
    list.forEach(a => a.pause());
  }
  // The delays leave room for the opening words. A scene met later on starts almost at once.
  function start(stage, from) {
    const list = running.get(stage);
    if (!list) return;
    if (stage === opening) replay.disabled = true;
    list.forEach(a => { a.currentTime = from; a.play(); });
    Promise.allSettled(list.map(a => a.finished)).then(() => {
      if (running.get(stage) === list) finish(stage);
    });
  }
  // Use the existing next-section button and its navigation behavior. Seat
  // it in the opening so it never floats over a proof or an approval.
  document.addEventListener('DOMContentLoaded', () => {
    const down = document.querySelector('.s-down');
    if (down) opening.after(down);
  });
  if (quiet.matches) { finish(opening); return; }
  const words = [...opening.parentElement.querySelectorAll('.sm-hero__name,h1,.sm-hero__words>p,.sm-acts')].map((el,i) =>
    el.animate([frames.rise,{}], {delay:i*115, duration:550, easing:ease, fill:'backwards'}));
  words.push(document.querySelector('.mk-line').animate([frames.line,{}], {delay:580, duration:470, easing:sweep, fill:'backwards'}));
  for (const stage of stages) raArrive(stage, {
    ready: () => prepare(stage),
    start: () => start(stage, stage.matches('.sm-tour') ? 1300 : stage.matches('figure') || (stage === opening && performance.now() < 1800) ? 0 : 750),
    end: () => finish(stage),
  });
  quiet.addEventListener('change',() => {
    if (!quiet.matches) return;
    words.forEach(a => a.cancel());
    stages.forEach(finish);
    replay.hidden = true;
  });
  replay.addEventListener('click', () => {
    opening.scrollIntoView({block:'center',behavior:'instant'});
    finish(opening);
    prepare(opening);
    start(opening, 900);
  });
})();
