(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const all = q => [...document.querySelectorAll(q)];
  const buttons = all('.n-select button');
  const panels = all('.n-results article');
  let selected = 0;
  const stopPaths = () => all('.n-path li').forEach(node => node.getAnimations?.().forEach(a => a.cancel()));
  calm.addEventListener('change', stopPaths);
  function choose(index) {
    stopPaths();
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index);
      panels[i].hidden = i !== index;
    });
    // Move each piece from its previous position, then connect the new sequence.
    const path = panels[index].querySelector('.n-path');
    if (path && index !== selected && !calm.matches && path.animate) {
      const nodes = [...path.children];
      const shift = index - selected;
      nodes.forEach((node, i) => {
        const from = nodes[(i + shift + nodes.length) % nodes.length];
        const delta = from.offsetTop - node.offsetTop;
        node.animate([{ transform: `translateY(${delta}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: 650, delay: 80*i, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      });
    }
    selected = index;
  }
  if (buttons.length) {
    buttons.forEach((button, i) => button.addEventListener('click', () => choose(i)));
    choose(0);
    document.querySelector('.n-select').hidden = false;
  }

  const compare = document.querySelector('.n-compare');
  if (compare) {
    const slider = compare.querySelector('input');
    const labels = all('.n-switch button');
    function reveal(value) {
      slider.value = value;
      compare.style.setProperty('--split', value + '%');
      labels.forEach((el, i) => el.setAttribute('aria-pressed', (value >= 50) === !!i));
      slider.setAttribute('aria-valuetext', labels[Number(value >= 50)].textContent);
    }
    labels.forEach((el,i) => el.addEventListener('click', () => reveal(i*100)));
    slider.addEventListener('input', () => reveal(slider.valueAsNumber));
    slider.addEventListener('change', () => reveal(slider.valueAsNumber >= 50 ? 100 : 0));
    slider.addEventListener('keydown', e => {
      if (!/^Arrow|^Page/.test(e.key)) return;
      e.preventDefault();
      reveal(/Right|Up/.test(e.key) ? 100 : 0);
    });
    reveal(0);
    compare.querySelector('.n-switch').hidden = slider.hidden = false;
  }

  const motion = window.svcMotion;
  if (!motion || !window.IntersectionObserver || !Element.prototype.animate) return;
  const wide = matchMedia('(min-width: 901px) and (min-height: 540px)');
  const steps = all('.n-step');
  const visible = new Set();
  const scenes = all('[data-scene]');
  const clip = document.querySelector('.n-art video');
  let active = 0;

  // The site player owns the clocks. Only resume animations paused here.
  const held = new WeakSet();
  function update() {
    const available = el => !calm.matches && !document.hidden && visible.has(el);
    scenes.forEach(scene => {
      const step = scene.closest('.n-step');
      const on = available(scene) && (!step || !wide.matches || step === steps[active]);
      if (on && step && !scene.classList.contains('is-playing') && motion.scenes.has(scene)) motion.play(scene);
      for (const animation of motion.scenes.get(scene) || []) {
        if (!on && animation.playState === 'running') {
          animation.pause();
          held.add(animation);
        } else if (on && held.delete(animation)) animation.play();
      }
    });
    if (clip) {
      const replay = document.querySelector('[data-replay]');
      replay.hidden = calm.matches;
      if (calm.matches) {
        if (clip.hasAttribute('src')) { clip.removeAttribute('src'); clip.load(); }
      } else if (!available(clip)) clip.pause();
      else if (!clip.ended) {
        if (!clip.src) clip.src = clip.dataset.src;
        clip.play().catch(() => {});
      }
    }
  }
  document.querySelector('[data-replay]')?.addEventListener('click', () => { clip.currentTime = 0; update(); });
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) visible.add(e.target);
      else visible.delete(e.target);
    }
    update();
  });
  scenes.forEach(s => observer.observe(s));
  if (clip) observer.observe(clip);
  document.addEventListener('visibilitychange', update);
  calm.addEventListener('change', update);

  // A shared sticky grid cell on desktop. The same drawings stay in reading order on phones.
  let cue;
  function stage() {
    cue?.disconnect();
    document.querySelector('.n-sequence').classList.toggle('is-sticky', wide.matches);
    const show = i => {
      active = i;
      steps.forEach((s, n) => s.classList.toggle('current', n === i));
      update();
    };
    show(active);
    if (!wide.matches) return;
    const inset = Math.floor(innerHeight * .49);
    cue = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) show(steps.indexOf(e.target.parentElement));
    }, { rootMargin: `-${inset}px 0px` });
    steps.forEach(s => cue.observe(s.querySelector('.n-explain')));
  }
  stage();
  addEventListener('resize', stage);
})();
