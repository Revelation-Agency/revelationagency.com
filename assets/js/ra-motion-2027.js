/* Revelation Agency · Premium motion layer (2027)
   Works with /assets/css/ra-motion-2027.css. No dependencies besides the
   optional Lenis smooth scroll (/assets/js/vendor/lenis-1.3.min.js). */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, win = window;
  var reduce = win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = win.matchMedia && win.matchMedia('(hover: hover) and (pointer: fine)').matches;
  root.classList.add('rm', 'rm-js');

  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  function startLenis() {
    if (reduce || !win.Lenis || !finePointer) return;
    try {
      lenis = new win.Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false, anchors: { offset: -80 } });
      var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
      win.raLenis = lenis;
    } catch (e) { lenis = null; }
  }

  /* ---------- Reveals ---------- */
  function reveal() {
    var els = $$('.rm-reveal, .rm-wipe, .rm-lines, .rm-hero, [data-rm-reveal]');
    if (reduce || !('IntersectionObserver' in win)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    // A clipped element has no visible area, so wipes are watched through their parent.
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target, list = t.__rmTargets || [t];
        list.forEach(function (el) { el.classList.add('is-in'); });
        io.unobserve(t);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach(function (el) {
      var watch = el.classList.contains('rm-wipe') && el.parentElement ? el.parentElement : el;
      (watch.__rmTargets = watch.__rmTargets || []).push(el);
      io.observe(watch);
    });
  }

  /* ---------- Kinetic headline helper: wrap <br>-separated lines ---------- */
  function splitLines() {
    $$('[data-rm-split]').forEach(function (h) {
      if (h.classList.contains('rm-lines')) return;
      var parts = h.innerHTML.split(/<br\s*\/?>/i);
      h.innerHTML = parts.map(function (p) { return '<span class="rm-line"><span>' + p.trim() + '</span></span>'; }).join('');
      h.classList.add('rm-lines');
    });
  }

  /* ---------- Scroll-driven bits (progress bar + parallax) ---------- */
  function scrollFx() {
    var bar = doc.createElement('div');
    bar.className = 'rm-progress'; bar.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(bar);
    var par = $$('[data-rm-parallax]');
    var ticking = false;
    function update() {
      ticking = false;
      var y = win.scrollY || root.scrollTop, max = root.scrollHeight - win.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      if (reduce) return;
      var vh = win.innerHeight;
      par.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var speed = parseFloat(el.getAttribute('data-rm-parallax')) || 0.15;
        var off = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0)';
      });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    win.addEventListener('scroll', onScroll, { passive: true });
    win.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- Hero reel with chapters ---------- */
  function heroReel() {
    $$('.rm-hero').forEach(function (hero) {
      var slides = $$('.rm-hero__slide', hero), chips = $$('.rm-chapter', hero);
      if (slides.length < 2) return;
      var i = 0, timer = null, dur = 6000;
      hero.style.setProperty('--rm-slide', dur / 1000 + 's');
      function go(n) {
        slides[i].classList.remove('is-on'); if (chips[i]) { chips[i].classList.remove('is-on'); chips[i].setAttribute('aria-pressed', 'false'); }
        i = (n + slides.length) % slides.length;
        slides[i].classList.add('is-on');
        if (chips[i]) { void chips[i].offsetWidth; chips[i].classList.add('is-on'); chips[i].setAttribute('aria-pressed', 'true'); }
      }
      function play() { stop(); if (!reduce && !hero.classList.contains('is-held')) timer = setInterval(function () { go(i + 1); }, dur); }
      function stop() { if (timer) clearInterval(timer); timer = null; }
      chips.forEach(function (c, k) { c.addEventListener('click', function () { go(k); play(); }); });
      hero.addEventListener('mouseenter', function () { hero.classList.add('is-paused'); stop(); });
      hero.addEventListener('mouseleave', function () { if (!hero.classList.contains('is-held')) { hero.classList.remove('is-paused'); play(); } });
      doc.addEventListener('visibilitychange', function () { doc.hidden ? stop() : play(); });
      hero.addEventListener('rm:hold', function () { hero.classList.add('is-paused'); stop(); });
      hero.addEventListener('rm:release', function () { hero.classList.remove('is-paused'); play(); });
      play();
    });
  }

  /* ---------- Choose-your-system sweep ---------- */
  function sweep() {
    $$('.rm-sweep').forEach(function (s) {
      var layers = $$('.rm-sweep__layer', s), caps = $$('.rm-sweep__cap', s), tabs = $$('.rm-tab', s);
      var edge = s.querySelector('.rm-sweep__edge'), cur = 0, auto = null, seen = false;
      function show(n) {
        if (n === cur) return;
        layers.forEach(function (l) { l.classList.remove('is-leaving'); });
        layers[cur].classList.remove('is-on'); layers[cur].classList.add('is-leaving');
        caps[cur].classList.remove('is-on'); tabs[cur].classList.remove('is-on'); tabs[cur].setAttribute('aria-selected', 'false'); tabs[cur].tabIndex = -1;
        cur = n;
        layers[cur].classList.add('is-on'); caps[cur].classList.add('is-on');
        tabs[cur].classList.add('is-on'); tabs[cur].setAttribute('aria-selected', 'true'); tabs[cur].tabIndex = 0;
        if (edge && !reduce) { edge.classList.remove('is-run'); void edge.offsetWidth; edge.classList.add('is-run'); }
      }
      tabs.forEach(function (t, k) {
        t.addEventListener('click', function () { stopAuto(); show(k); });
        t.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault(); stopAuto();
            var n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; show(n); tabs[n].focus();
          }
        });
      });
      function stopAuto() { if (auto) clearInterval(auto); auto = null; }
      if (!reduce && 'IntersectionObserver' in win) {
        new IntersectionObserver(function (en) {
          en.forEach(function (e) {
            if (e.isIntersecting && !seen) { seen = true; auto = setInterval(function () { show((cur + 1) % layers.length); }, 5200); }
            if (!e.isIntersecting) stopAuto();
          });
        }, { threshold: 0.4 }).observe(s);
      }
    });
  }

  /* ---------- Count-up numbers ---------- */
  function counters() {
    var els = $$('[data-rm-count]');
    if (!els.length) return;
    function run(el) {
      var to = parseFloat(el.getAttribute('data-rm-count')), dec = (String(to).split('.')[1] || '').length, t0 = null;
      if (reduce) { el.textContent = to.toFixed(dec); return; }
      function step(t) {
        if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - p, 4);
        el.textContent = (to * e).toFixed(dec); if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in win)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Magnetic buttons + card tilt (mouse only) ---------- */
  function pointerFx() {
    if (reduce || !finePointer) return;
    $$('.rm-magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        var cx = Math.max(-4, Math.min(4, x * 0.08)), cy = Math.max(-4, Math.min(4, y * 0.15));
        b.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
    $$('.rm-tilt').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty('--ry', (px * 6).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-py * 6).toFixed(2) + 'deg');
      });
      c.addEventListener('mouseleave', function () { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
    });
  }

  /* ---------- Auto-enhance: tag common inner-page pieces ---------- */
  function autoEnhance() {
    // Cards across the site get the tilt on desktop.
    $$('.ra-work .pf-card, .portfolio-card, .pf-card, .ra-system__col, .service-card, .svc-card').forEach(function (c) { c.classList.add('rm-tilt'); });
    // Primary buttons become magnetic.
    $$('.btn--primary').forEach(function (b) { b.classList.add('rm-magnetic'); });
  }

  /* ---------- Moving bands: pause button, stop offscreen ---------- */
  function bands() {
    $$('.rm-band').forEach(function (band) {
      if (reduce) return;
      var btn = doc.createElement('button');
      btn.type = 'button'; btn.className = 'rm-pause'; btn.setAttribute('aria-label', 'Pause moving text'); btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<span aria-hidden="true"></span>';
      btn.addEventListener('click', function () {
        var on = band.classList.toggle('is-paused');
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.setAttribute('aria-label', on ? 'Play moving text' : 'Pause moving text');
      });
      band.removeAttribute('aria-hidden');
      var track = band.querySelector('.rm-band__track'); if (track) track.setAttribute('aria-hidden', 'true');
      band.appendChild(btn);
      if ('IntersectionObserver' in win) new IntersectionObserver(function (en) { en.forEach(function (e) { band.classList.toggle('is-off', !e.isIntersecting); }); }).observe(band);
    });
    $$('.rm-hero').forEach(function (hero) {
      if (reduce || !hero.querySelector('.rm-chapter')) return;
      var btn = doc.createElement('button');
      btn.type = 'button'; btn.className = 'rm-pause rm-pause--hero'; btn.setAttribute('aria-label', 'Pause the slideshow'); btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<span aria-hidden="true"></span>';
      btn.addEventListener('click', function () {
        var on = !hero.classList.contains('is-held');
        hero.classList.toggle('is-held', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.setAttribute('aria-label', on ? 'Play the slideshow' : 'Pause the slideshow');
        hero.dispatchEvent(new CustomEvent(on ? 'rm:hold' : 'rm:release'));
      });
      hero.querySelector('.rm-hero__chapters').appendChild(btn);
    });
  }

  /* ---------- Work rail arrows ---------- */
  function rails() {
    $$('[data-rm-rail]').forEach(function (b) {
      var sec = b.closest('section'), rail = sec && sec.querySelector('.rm-rail');
      if (!rail) return;
      b.addEventListener('click', function () {
        var card = rail.querySelector('.rm-card'), step = card ? card.getBoundingClientRect().width + 22 : 400;
        rail.scrollBy({ left: b.getAttribute('data-rm-rail') === 'next' ? step : -step, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  function init() {
    rails();
    bands();
    splitLines();
    autoEnhance();
    reveal();
    scrollFx();
    heroReel();
    sweep();
    counters();
    pointerFx();
    startLenis();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
