// Run a scene once, in its own time, when the reader reaches it. The unanimated DOM is the final frame.
// The moves are in motion/hubs.css. Until it starts, a scene waits on its first frame (.is-held in arrive.css).
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !window.raArrive) return;
  for (const el of document.querySelectorAll('[data-scene]')) {
    let timer;
    const finish = () => { clearTimeout(timer); el.classList.remove('hx-run', 'is-held'); };
    raArrive(el, {
      ready: () => el.classList.add('hx-run', 'is-held'),
      start: () => { el.classList.remove('is-held'); timer = setTimeout(finish, 7200); },
      end: finish,
    });
    calm.addEventListener('change', finish);
    addEventListener('pagehide', finish);
  }
})();
