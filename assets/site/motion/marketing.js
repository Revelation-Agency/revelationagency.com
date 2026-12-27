// A cue never owns the final state. Removing every animation (including a
// partially viewed one) exposes the same finished artwork as a scriptless load.
(() => {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const replay = document.querySelector('[data-replay]');
  const stages = [...document.querySelectorAll('.mk,.sm-tour')];
  if (document.querySelector('.mk-social')) stages.push(...document.querySelectorAll('.sm-mosaic figure'));
  if (!window.IntersectionObserver || !Element.prototype.animate || !replay) return;
  const [opening] = stages;
  const running = new Map();
  const started = new Set();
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
    started.add(stage);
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

  function play(stage, again = false) {
    if (quiet.matches || (started.has(stage) && !again)) return;
    started.add(stage);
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
      const hero = stage === opening;
      if (hero) {
        replay.disabled = true;
        if (!again) {
          stage.parentElement.querySelectorAll('.sm-hero__name,h1,.sm-hero__words>p,.sm-acts')
            .forEach((el,i) => run(el,'rise',i*115,550));
          run(document.querySelector('.mk-line'),'line',580,470);
        }
      }
      stage.querySelectorAll('[data-mk]:not([data-mk=""])').forEach(el => {
        const [key,start,length] = el.dataset.mk.split(' ');
        run(el,key,Number(start)+(again ? 0 : 1050),Number(length));
      });
    }
    Promise.allSettled(list.map(a => a.finished)).then(() => {
      if (running.get(stage) === list) finish(stage);
    });
  }

  // Sticky panels remain geometrically visible under the next sheet.
  // Retire those too, including ones skipped by an anchor jump.
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) {
      const stage = e.target;
      if (!e.isIntersecting) {
        if (running.has(stage) || e.boundingClientRect.bottom < 0) finish(stage);
        continue;
      }
      if (started.has(stage)) continue;
      for (const prev of stages) {
        if (prev === stage) break;
        if (prev.closest('.p-step') || prev.getBoundingClientRect().bottom < 0) finish(prev);
      }
      play(stage);
    }
  }, {rootMargin:'0px 0px -3% 0px'});
  function mode() {
    observer.disconnect();
    if (quiet.matches) stages.forEach(finish);
    else stages.forEach(stage => observer.observe(stage));
    replay.hidden = quiet.matches;
  }
  quiet.addEventListener('change',mode);
  replay.addEventListener('click', () => {
    opening.scrollIntoView({block:'center',behavior:'instant'});
    play(opening,true);
  });
  // Use the existing next-section button and its navigation behavior. Seat
  // it in the opening so it never floats over a proof or an approval.
  document.addEventListener('DOMContentLoaded', () => {
    const down = document.querySelector('.s-down');
    if (down) opening.after(down);
  });
  // Prepare visible opening cues before the first observer delivery.
  if (opening.getBoundingClientRect().top < innerHeight && scrollY === 0) play(opening);
  mode();
})();
