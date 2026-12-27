// Run a scene once, in its own time. The unanimated DOM is the final frame.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !window.IntersectionObserver) return;
  const scenes = [...document.querySelectorAll('[data-scene]')];
  const playing = new Set();
  function finish(el) {
    observer.unobserve(el);
    passed.unobserve(el);
    playing.delete(el);
    el.classList.remove('hx-run');
  }
  const observer = new IntersectionObserver(entries => {
    for (const { target: el, isIntersecting, boundingClientRect: box } of entries) {
      if (!isIntersecting) {
        if (playing.has(el) || box.top < 0) finish(el);
        continue;
      }
      if (playing.has(el)) continue;
      playing.add(el);
      el.classList.add('hx-run');
      setTimeout(() => finish(el), 7200);
    }
  });
  // An anchor jump can pass a scene without entering the viewport at all.
  // Include the area above it so the return trip starts on the final frame.
  const passed = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.boundingClientRect.bottom <= 0) finish(entry.target);
    }
  }, { rootMargin: '100000px 0px 0px' });
  // A sticky sheet can still intersect while completely covered.
  const covers = new MutationObserver(changes => {
    for (const { target } of changes) {
      if (target.classList.contains('is-under')) finish(target.querySelector('[data-scene]'));
    }
  });
  for (const el of scenes) {
    observer.observe(el);
    passed.observe(el);
    const sheet = el.closest('.r-sheet-card');
    if (sheet) covers.observe(sheet, { attributes: true, attributeFilter: ['class'] });
  }
  function stop() {
    observer.disconnect();
    passed.disconnect();
    covers.disconnect();
    playing.forEach(finish);
  }
  calm.addEventListener('change', stop, { once: true });
  addEventListener('pagehide', stop, { once: true });
})();
