/* Scrolling only decides when something starts. From there every piece runs on its own clock. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const watchable = 'IntersectionObserver' in window;
  const OUT = 'cubic-bezier(.16,1,.3,1)';

  /* ---------- Start each part when it comes into view, rest it when it leaves ---------- */
  const onView = new Map();
  if (watchable) {
    const watch = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.classList.add('seen');
      target.classList.toggle('gone', !isIntersecting);
      onView.get(target)?.(isIntersecting);
    }), { rootMargin: '0px 0px -14% 0px' });
    requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-in]').forEach(el => watch.observe(el))));
  } else $$('[data-in]').forEach(el => el.classList.add('seen'));

  /* A sheet taller than the screen is read to its end before the next one covers it. */
  const sheets = $$('.r-sheet-card');
  if ('ResizeObserver' in window) {
    const size = new ResizeObserver(list => list.forEach(({ target }) => target.style.setProperty('--tall', target.offsetHeight + 'px')));
    sheets.forEach(s => size.observe(s));
  }
  /* Tabbing back to a covered sheet brings it out from under the others. */
  sheets.forEach(sheet => sheet.addEventListener('focusin', ({ target }) => {
    /* Going to a whole sheet has already put it in place, and sheets that don't stack are never covered. */
    if (target === sheet || !target.matches(':focus-visible') || getComputedStyle(sheet).position !== 'sticky') return;
    const { top, bottom } = target.getBoundingClientRect(), next = sheet.nextElementSibling;
    if (top >= 8 && bottom + 8 <= Math.min(innerHeight, next?.getBoundingClientRect().top ?? Infinity)) return;
    sheet.style.position = 'relative'; sheet.style.top = 'auto';
    target.scrollIntoView({ block: 'center', behavior: 'instant' });
    sheet.style.position = sheet.style.top = '';
  }));
  /* A link to one step finds its place in the stack, not where the sheet happens to be stuck. */
  addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]');
    const sheet = link && link.hash.length > 1 && document.getElementById(link.hash.slice(1));
    if (!sheet?.matches('.r-sheet-card')) return;
    event.preventDefault();
    const stack = sheet.parentElement, gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
    let y = stack.getBoundingClientRect().top + scrollY;
    for (const s of stack.children) { if (s === sheet) break; y += s.offsetHeight + gap; }
    scrollTo({ top: y, behavior: calm.matches ? 'instant' : 'smooth' });
    history.replaceState(null, '', link.hash);
    sheet.tabIndex = -1; sheet.focus({ preventScroll: true });
  });

  /* ---------- Menu ---------- */
  const mast = $('.r-mast'), burger = $('.r-menu'), nav = $('#r-nav'), has = $('.r-has'), sheetButton = has && $('button', has);
  if (mast) {
    const small = matchMedia('(max-width:1000px)');
    const sheet = on => { root.classList.toggle('open-sheet', on); sheetButton.setAttribute('aria-expanded', on); };
    const menu = on => {
      root.classList.toggle('open-menu', on);
      document.body.classList.toggle('ra-mobile-nav-open', on);
      burger.setAttribute('aria-expanded', on);
      burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
      $$('main,.r-foot').forEach(el => { el.inert = on; });
      if (!on) sheet(false);
    };
    burger.addEventListener('click', () => {
      const opening = !root.classList.contains('open-menu');
      menu(opening);
      if (opening) $('a', nav).focus();
      else burger.focus();
    });
    /* A mouse opens it on the way to the arrow, so that first click must not shut it again. */
    let leave, opened = 0;
    sheetButton.addEventListener('click', () => { if (performance.now() - opened > 700) sheet(!root.classList.contains('open-sheet')); });
    if (matchMedia('(hover:hover)').matches) {
      has.addEventListener('pointerenter', () => { if (!small.matches) { clearTimeout(leave); if (!root.classList.contains('open-sheet')) opened = performance.now(); sheet(true); } });
      mast.addEventListener('pointerleave', () => { if (!small.matches) leave = setTimeout(() => sheet(false), 220); });
      mast.addEventListener('pointerenter', () => clearTimeout(leave));
      $$('nav>a', mast).forEach(a => a.addEventListener('pointerenter', () => { if (!small.matches) sheet(false); }));
    }
    mast.addEventListener('focusout', e => { if (!small.matches && !mast.contains(e.relatedTarget)) sheet(false); });
    addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !(root.classList.contains('open-sheet') || root.classList.contains('open-menu'))) return;
      const back = small.matches ? burger : sheetButton;
      menu(false); back.focus();
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
    small.addEventListener('change', () => menu(false));
    /* It steps aside while you read down and comes back when you reach for it. */
    let last = scrollY;
    const place = () => {
      const y = Math.max(0, scrollY), open = root.classList.contains('open-sheet') || root.classList.contains('open-menu');
      mast.classList.toggle('is-solid', y > 90);
      if (Math.abs(y - last) > 6 || y < 90) { mast.classList.toggle('is-away', !open && y > last && y > 300); last = y; }
    };
    addEventListener('scroll', place, { passive: true });
    mast.addEventListener('focusin', () => mast.classList.remove('is-away'));
    place();
  }

  /* ---------- Films. Nothing loads from YouTube until someone asks ---------- */
  let playing;
  const quiet = () => { playing?.(); playing = null; };
  function screen(link) {
    const { youtube, file, title } = link.dataset;
    /* The review tool can't reach YouTube, so it asks for our own copy. */
    if (youtube && !window.RA_LOCAL_FILMS) {
      const frame = document.createElement('iframe');
      frame.title = title;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&playsinline=1&rel=0`;
      return frame;
    }
    const video = document.createElement('video');
    Object.assign(video, { src: file, controls: true, autoplay: true, playsInline: true });
    video.setAttribute('aria-label', title);
    return video;
  }
  const player = document.createElement('dialog');
  $$('[data-film-play]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    quiet();
    const film = screen(link);
    if (link.classList.contains('is-big') || !player.showModal) {
      const pic = $('.r-film__pic', link), box = document.createElement('div');
      box.className = link.className + ' is-playing';
      const stage = pic.cloneNode(false);
      const shut = document.createElement('button');
      Object.assign(shut, { type: 'button', className: 'r-film__close', textContent: 'Close film' });
      stage.append(film); box.append(stage, shut);
      const back = () => { quiet(); link.focus({ preventScroll: true }); };
      shut.addEventListener('click', back);
      box.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.fullscreenElement) back(); });
      link.replaceWith(box);
      shut.focus({ preventScroll: true });
      playing = () => box.replaceWith(link);
      return;
    }
    const bar = document.createElement('div'), out = document.createElement('a'), close = document.createElement('button');
    Object.assign(out, { href: link.href, target: '_blank', rel: 'noopener', textContent: link.dataset.youtube ? 'Open on YouTube' : 'Open the film' });
    Object.assign(close, { type: 'button', textContent: 'Close', autofocus: true });
    close.addEventListener('click', () => player.close());
    bar.append(out, close);
    player.className = 'r-player';
    player.setAttribute('aria-label', link.dataset.title);
    player.replaceChildren(film, bar);
    if (!player.isConnected) document.body.append(player);
    player.showModal();
  }));
  player.addEventListener('close', () => player.replaceChildren());
  player.addEventListener('click', ({ target }) => { if (target === player) player.close(); });

  /* ---------- One at a time: the ring and the work screen ---------- */
  function turns(box, count, show, hold) {
    let now = 0, timer, visible = false, held = false;
    const go = (i, byHand) => {
      clearTimeout(timer);
      if (byHand) held = true;
      now = i; show(i, held);
      if (visible && !held && !calm.matches) timer = setTimeout(() => go((now + 1) % count), hold);
    };
    onView.set(box, on => { if (on === visible) return; visible = on; clearTimeout(timer); if (on) go(now); });
    calm.addEventListener('change', () => { clearTimeout(timer); if (visible) go(now); });
    show(0, true);
    return go;
  }
  $$('[data-ring]').forEach(box => {
    const buttons = $$('.h-ring__dial button', box), copy = $$('.h-ring__copy li', box), numbers = $$('.h-ring__no span', box), films = $$('.h-ring__film video', box);
    let at = 1;
    const go = turns(box, buttons.length, i => {
      const step = ((i + 1) - ((at - 1) % 4 + 1) + 4) % 4; at += step;
      box.style.setProperty('--at', at / 4);
      $('.is-run', box).style.strokeDashoffset = 1 - ((i + 1) / 4);
      [buttons, copy, numbers].forEach((set, n) => set.forEach((el, k) => n ? el.classList.toggle('is-on', k === i) : el.setAttribute('aria-pressed', k === i)));
      /* Each step has its own moving picture. It starts when the step does. */
      films.forEach((film, k) => {
        film.classList.toggle('is-on', k === i);
        if (k !== i || calm.matches || !box.classList.contains('seen')) { film.pause(); return; }
        film.currentTime = 0;
        film.play().catch(() => {});
        films[(i + 1) % films.length].preload = 'auto';
      });
    }, films.length ? 6300 : 4600);
    buttons.forEach((b, i) => b.addEventListener('click', () => go(i, true)));
  });
  $$('[data-screens]').forEach(box => {
    const buttons = $$('.h-work__list button', box), views = $$('.r-screen', box).map(s => $$('img', s));
    const go = turns(box, buttons.length, (i, held) => {
      box.style.setProperty('--hold', held ? '.4s' : '4.8s');
      buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      views.forEach(set => set.forEach((img, k) => {
        img.classList.toggle('is-on', k === i);
        if (box.classList.contains('seen') && (k === i || k === (i + 1) % set.length)) img.loading = 'eager';
      }));
    }, 4800);
    buttons.forEach((b, i) => b.addEventListener('click', () => go(i, true)));
  });

  /* ---------- Portfolio opening: every site pops up, one after another ---------- */
  const wall = $('.w-open');
  if (wall) {
    const board = $('.w-wall', wall), ready = () => { wall.classList.add('is-met', 'seen', 'is-set'); document.body.classList.add('is-ready'); };
    if (calm.matches || !board.animate) ready();
    else {
      const first = $('[data-first]', board);
      const rest = $$('img', board).filter(img => img !== first).map(img => {
        const r = img.getBoundingClientRect(), dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2;
        return { img, d: Math.hypot(dx, dy * 1.5), on: r.bottom > -40 && r.top < innerHeight + 40 && r.right > -40 && r.left < innerWidth + 40 };
      }).sort((a, b) => a.d - b.d);
      const go = () => {
        if (wall.classList.contains('is-set')) return;
        if (calm.matches) { ready(); return; }
        /* Begin close on one site. Then pull back while the others pop in around it, faster and faster. */
        const tall = innerHeight > innerWidth;
        const zoom = Math.min(innerWidth * (tall ? .86 : .62) / first.offsetWidth, innerHeight * .7 / first.offsetHeight);
        const ox = board.offsetWidth / 2 - (first.offsetLeft + first.offsetWidth / 2), oy = board.offsetHeight / 2 - (first.offsetTop + first.offsetHeight / 2);
        wall.classList.add('is-set');
        calm.addEventListener('change', () => { if (!calm.matches) return; ready(); board.getAnimations({ subtree: true }).forEach(a => a instanceof CSSAnimation || a.cancel()); });
        board.animate([
          { transform: `rotate(9deg) scale(${zoom}) translate(${ox}px,${oy}px)`, easing: 'cubic-bezier(.3,0,.2,1)' },
          { transform: `rotate(9deg) scale(${zoom}) translate(${ox}px,${oy}px)`, offset: .2, easing: 'cubic-bezier(.62,0,.12,1)' },
          { transform: 'none' }], { duration: 3600, fill: 'backwards' });
        first.animate([{ clipPath: 'polygon(62% 0,62% 0,38% 100%,38% 100%)' }, { clipPath: 'polygon(-24% 0,124% 0,124% 100%,-24% 100%)' }], { duration: 700, easing: 'cubic-bezier(.6,0,.16,1)' });
        const shown = rest.filter(r => r.on);
        shown.forEach(({ img }, i) => {
          const t = 760 + 1900 * Math.pow(i / Math.max(1, shown.length - 1), .72);
          img.animate([{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.07)', offset: .62 }, { opacity: 1, transform: 'none' }], { delay: t, duration: 520, easing: OUT, fill: 'backwards' });
        });
        setTimeout(() => wall.classList.add('is-met', 'seen'), 2900);
        setTimeout(() => { wall.classList.add('is-live'); document.body.classList.add('is-ready'); }, 3700);
      };
      const wait = [first, ...rest.slice(0, 14).map(r => r.img)].map(img => img.decode().catch(() => {}));
      Promise.race([Promise.all(wait), new Promise(r => setTimeout(r, 1600))]).then(go);
    }
  }

  /* ---------- Portfolio list ---------- */
  const list = $('.w-list');
  if (list) {
    const rows = $$('a[data-kind]', list), tabs = $$('.w-tabs button'), kinds = $$('.w-tabs[data-of]'), none = $('.w-none');
    const go = (key, move) => {
      if (!tabs.some(t => t.dataset.filter === key)) key = 'all';
      const group = { b: 'branding', m: 'marketing', s: 'sales' }[key[0]] && /^[bms]\d$/.test(key) ? { b: 'branding', m: 'marketing', s: 'sales' }[key[0]] : key;
      tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.filter === key || t.dataset.filter === group));
      kinds.forEach(k => { k.hidden = k.dataset.of !== group; });
      let n = 0;
      rows.forEach(row => {
        const yes = key === 'all' || row.dataset.cat.split(' ').includes(key) || row.dataset.kind.toLowerCase().split(' ').includes(key);
        row.hidden = !yes;
        if (yes && move && !calm.matches) row.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: Math.min(n, 9) * 45, easing: OUT, fill: 'backwards' });
        if (yes) n++;
      });
      if (none) none.hidden = n > 0;
    };
    tabs.forEach(t => t.addEventListener('click', () => { go(t.dataset.filter, true); history.replaceState(null, '', t.dataset.filter === 'all' ? location.pathname : '?filter=' + t.dataset.filter); }));
    calm.addEventListener('change', () => { if (calm.matches) rows.forEach(row => row.getAnimations().forEach(a => a instanceof CSSTransition || a.cancel())); });
    const asked = new URLSearchParams(location.search).get('filter');
    go(asked || 'all');
    if (asked) addEventListener('load', () => ($('#all-work') || list).scrollIntoView({ behavior: 'instant' }));
  }

  /* ---------- Footer: name and phone go to the lead line, then on to the calendar ---------- */
  $$('.ra-footer__miniform').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const say = $('.ra-footer__miniform-status', form), name = form.elements.name.value.trim(), phone = form.elements.phone.value.trim();
    if (!name || !phone) { say.textContent = 'Add a name and phone so we can prefill your booking.'; form.elements[name ? 'phone' : 'name'].focus(); return; }
    try { sessionStorage.setItem('ra_lead_name', name); sessionStorage.setItem('ra_lead_phone', phone); sessionStorage.setItem('ra_lead_source', 'footer-miniform'); } catch {}
    const lead = { name, phone, source: 'footer-miniform', page: (location.pathname || '/') + location.search, referrer: document.referrer || '', timestamp: new Date().toISOString(), user_agent: navigator.userAgent || '' };
    try { fetch('https://auto.revelationagency.com/webhook/revelation-lead', { method: 'POST', mode: 'cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), keepalive: true }).catch(() => {}); } catch {}
    say.textContent = 'Got it. Taking you to the calendar…';
    setTimeout(() => { location.href = `${form.dataset.bookingUrl}?name=${encodeURIComponent(name)}&phone=${encodeURIComponent(phone)}&src=footer-miniform`; }, 150);
  }));
  $$('[data-ra-current-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- Homepage opening: plays once by itself, exactly as approved ---------- */
  const open = $('#ra-open');
  if (open) {
    const stage = $('.ra-open__stage', open);
    let started = false;
    const shape = () => open.classList.toggle('ra-open--tall', open.clientWidth / open.clientHeight < .9);
    shape(); addEventListener('resize', shape);
    if (calm.matches) open.classList.add('ra-open--still');
    const on = () => { if (open.classList.contains('ra-open--stuck')) return; started = true; stage.classList.add('is-on'); };
    const already = () => { try { return !!stage.contentWindow?.__render; } catch { return false; } };
    addEventListener('message', e => { if (e.data === 'ra-open-start') on(); });
    if (already()) on(); else stage.addEventListener('load', () => { if (!started && already()) on(); });
    setTimeout(() => { if (!started) open.classList.add('ra-open--stuck'); }, 8000);
    $('.ra-open__down', open).addEventListener('click', e => { e.preventDefault(); $('#ra-next').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' }); });
    if (watchable) new IntersectionObserver(list => list.forEach(e => { try { stage.contentWindow.postMessage(e.intersectionRatio > .05 ? 'ra-open-play' : 'ra-open-pause', '*'); } catch {} }), { threshold: [0, .05, .1] }).observe(open);
  }
})();
