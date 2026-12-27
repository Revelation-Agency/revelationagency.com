/* Plays each part of the page once, when it comes into view. Nothing here is tied to the scroll wheel.
   Without this file, or when less motion is asked for, every part simply shows its finished picture. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), parts = [...document.querySelectorAll('[data-play]')];

  /* Sheets slide over one another. One that is taller than the screen is read to its end before the next one covers it. */
  const sheets = [...document.querySelectorAll('.np-sheet')];
  const fit = () => sheets.forEach(s => s.style.setProperty('--tall', s.offsetHeight + 'px'));
  if (sheets.length) { fit(); new ResizeObserver(fit).observe(sheets[0].parentElement); addEventListener('load', fit); }

  const past = () => document.body.classList.toggle('is-past', scrollY > innerHeight * .35);
  addEventListener('scroll', past, { passive: true }); past();

  /* The explainer: the still gives way to the player, which starts with sound because the visitor pressed it. */
  document.querySelectorAll('[data-film]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const film = document.createElement('video');
    Object.assign(film, { className: 'np-film', controls: true, playsInline: true, preload: 'auto', poster: a.querySelector('img').currentSrc, src: a.href });
    film.setAttribute('aria-label', 'Explainer film');
    a.replaceWith(film); film.focus({ preventScroll: true }); film.play().catch(() => {});
  }));

  if (calm.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const page = document.documentElement, OUT = 'cubic-bezier(.16,1,.3,1)', SET = 'cubic-bezier(.5,.02,.18,1)';
  page.classList.add('np-live');

  /* Short silent clips play only while they are on screen. */
  const clips = new IntersectionObserver(all => all.forEach(({ target, isIntersecting }) => isIntersecting && !calm.matches ? target.play().catch(() => {}) : target.pause()), { threshold: .25 });
  document.querySelectorAll('[data-clip]').forEach(v => clips.observe(v));

  /* The website is put together on the laptop: its own pieces arrive one by one and lock into place. */
  function build(sheet) {
    const box = sheet.querySelector('.is-built .np-display'), img = box && box.querySelector('img');
    if (!img || !img.complete || !img.naturalWidth) return sheet.classList.add('is-going');
    const w = box.clientWidth, h = box.clientHeight, pieces = [[0, 0, 1, .1, 0, -60], [0, .1, .56, .3, -90, 0], [.56, .1, .44, .62, 110, 0], [0, .4, .56, .32, -90, 30], [0, .72, 1, .28, 0, 90]];
    const layer = document.createElement('div'), tiles = []; layer.className = 'np-pieces'; layer.setAttribute('aria-hidden', 'true');
    pieces.forEach(([x, y, a, b, fromX, fromY], n) => {
      const slot = document.createElement('i'), tile = document.createElement('i'), copy = img.cloneNode();
      const place = `left:${x * 100}%;top:${y * 100}%;width:${a * 100}%;height:${b * 100}%`;
      slot.className = 'np-slot'; slot.style.cssText = place; tile.className = 'np-tile'; tile.style.cssText = place;
      copy.alt = ''; copy.loading = 'eager'; copy.style.cssText = `width:${w}px;left:${-x * w}px;top:${-y * h}px`;
      tile.append(copy); layer.append(slot, tile);
      slot.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 600 + n * 90, easing: OUT, fill: 'backwards' });
      tile.style.opacity = 0; tiles.push(() => { tile.style.opacity = ''; tile.animate([{ opacity: 0, transform: `translate(${fromX}px,${fromY}px) scale(1.12)`, boxShadow: '0 30px 50px #0007' }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'none', boxShadow: '0 0 0 #0000' }], { duration: 950, delay: 250 + n * 230, easing: SET, fill: 'backwards' }); });
    });
    box.append(layer);
    /* The plan waits on the screen until most of the laptop is in view, so nobody misses the build. */
    const start = performance.now(), ready = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio < .55) return;
      ready.disconnect();
      setTimeout(() => { tiles.forEach(go => go()); sheet.classList.add('is-going'); setTimeout(done, 2400); }, Math.max(0, 1100 - (performance.now() - start)));
    }, { threshold: [0, .55] });
    ready.observe(box);
    /* Built. Now the page is read down and back up once. */
    const done = () => {
      layer.remove();
      const down = -Math.max(0, img.offsetHeight - h) * .52;
      img.animate([{ transform: 'none' }, { transform: `translateY(${down}px)`, offset: .46, easing: 'ease' }, { transform: `translateY(${down}px)`, offset: .58, easing: SET }, { transform: 'none' }], { duration: 6400, delay: 500, easing: SET });
    };
  }

  /* The photo leaves the camera and lands in the draft post. */
  function send(sheet) {
    const from = sheet.querySelector('.np-camera :is(img,.np-held)'), to = sheet.querySelector('.np-landed');
    if (!from || !to) return;
    setTimeout(() => {
      const s = sheet.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), copy = from.cloneNode(true);
      copy.alt = ''; copy.className = 'np-flying';
      copy.style.cssText = `left:${b.left - s.left}px;top:${b.top - s.top}px;width:${b.width}px;height:${b.height}px`;
      sheet.append(copy);
      copy.animate([
        { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, borderRadius: '0', boxShadow: '0 0 0 #0000' },
        { transform: `translate(${(a.left - b.left) * .5}px,${(a.top - b.top) * .5 - 26}px) scale(${(a.width / b.width + 1) / 2 * 1.06},${(a.height / b.height + 1) / 2 * 1.06})`, borderRadius: '10px', boxShadow: '0 34px 60px #000a', offset: .5 },
        { transform: 'none', borderRadius: '0', boxShadow: '0 0 0 #0000' }
      ], { duration: 1250, easing: SET }).finished.then(() => { to.classList.add('is-in'); copy.remove(); }, () => { to.classList.add('is-in'); copy.remove(); });
    }, 2050);
  }

  const play = el => {
    if (el.classList.contains('show')) return;
    el.classList.add('show');
    if (el.matches('.np-sheet.is-site')) build(el);
    if (el.matches('.np-sheet.is-draft')) send(el);
  };
  const watch = new IntersectionObserver(all => all.forEach(({ target, isIntersecting, boundingClientRect: r }) => {
    if (isIntersecting) { play(target); watch.unobserve(target); }
    /* Already passed, for example after following a link further down: show it finished. */
    else if (r.bottom < 0) { target.classList.add('show', 'done'); target.querySelector('.np-landed')?.classList.add('is-in'); watch.unobserve(target); }
  }), { rootMargin: '0px 0px -30% 0px' });
  requestAnimationFrame(() => requestAnimationFrame(() => parts.forEach(el => watch.observe(el))));
  calm.addEventListener('change', () => { if (calm.matches) { page.classList.remove('np-live'); document.querySelectorAll('.np-pieces,.np-flying').forEach(x => x.remove()); document.getAnimations().forEach(a => a.cancel()); } });
})();
