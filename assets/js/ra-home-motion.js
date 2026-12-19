/* Revelation Agency homepage motion, Dec 2026.
   One motion per section, tied to what the section says:
   hero lines rise, founder push-in, pillars lock together, client sites pull out
   into device frames and slide across, a red line draws through the process,
   the founder quote lights up word by word. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gsap = window.gsap, ST = window.ScrollTrigger;

  function showAll() { root.classList.remove('rh-js'); }
  if (!gsap || !ST || reduce) { showAll(); window.rhReady = true; return; }
  gsap.registerPlugin(ST);
  window.rhReady = true;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var mm = gsap.matchMedia();

  // Elements this script animates should not also be moved by the page's own fade-up observer.
  function unFade(els) { els.forEach(function (el) { if (!el) return; el.classList.remove('fade-up', 'fade-up-d1', 'fade-up-d2', 'fade-up-d3', 'fade-up-d4'); el.classList.add('visible'); }); }

  /* ---------- 1. Hero ---------- */
  var title = $('.ra-hero__title');
  if (title && !title.querySelector('.rh-line')) {
    var parts = title.innerHTML.split(/<br\s*\/?>/i);
    title.innerHTML = parts.map(function (p) { return '<span class="rh-line"><span class="rh-line__in">' + p.trim() + '</span></span>'; }).join('');
  }
  var intro = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 });
  intro.to('.ra-hero__tagline', { opacity: 1, y: 0, duration: 0.7 })
       .to('.ra-hero__title .rh-line__in', { y: 0, duration: 1.1, stagger: 0.12 }, '-=0.45')
       .to('.ra-hero__desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.7')
       .to('.ra-hero__actions', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
       .to('.ra-hero__trust', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6');

  mm.add('(min-width: 901px)', function () {
    // As you leave the hero, the copy drifts up and the system graphic pushes in.
    gsap.to('.ra-hero__content', { yPercent: -10, opacity: 0.25, ease: 'none',
      scrollTrigger: { trigger: '.ra-hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.ra-orbit', { scale: 1.08, yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: '.ra-hero', start: 'top top', end: 'bottom top', scrub: true } });
  });

  /* ---------- 2. Founder: framed reveal + slow push-in ---------- */
  var fWrap = $('.ra-founder__video-wrap--photo');
  var fImg = $('.ra-founder__video-img');
  if (fWrap && fImg) {
    unFade([$('.ra-founder__media')]);
    gsap.fromTo(fWrap, { clipPath: 'inset(14% 10% 14% 10% round 20px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 20px)', ease: 'none',
        scrollTrigger: { trigger: '.ra-founder', start: 'top 85%', end: 'top 25%', scrub: 0.6 } });
    gsap.fromTo(fImg, { scale: 1.0 }, { scale: 1.16, ease: 'none',
      scrollTrigger: { trigger: '.ra-founder', start: 'top 85%', end: 'bottom top', scrub: 0.6 } });
  }

  /* ---------- 3. Problem cards: rise in a wave ---------- */
  var probCards = $$('.ra-problem__card');
  if (probCards.length) {
    unFade(probCards);
    gsap.from(probCards, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: { each: 0.08, grid: 'auto', from: 'start' },
      scrollTrigger: { trigger: '.ra-problem__grid', start: 'top 82%' } });
  }

  /* ---------- 4. Brand / Demand / Revenue lock together ---------- */
  var cols = $$('.ra-system__col');
  var colsWrap = $('.ra-system__cols');
  if (cols.length === 3 && colsWrap) {
    unFade(cols);
    var line = document.createElement('div'); line.className = 'rh-lock-line'; line.setAttribute('aria-hidden', 'true');
    colsWrap.appendChild(line);
    mm.add('(min-width: 901px)', function () {
      var tl = gsap.timeline({ scrollTrigger: { trigger: colsWrap, start: 'top 88%', end: 'top 38%', scrub: 0.7 } });
      tl.fromTo(cols[0], { xPercent: -18, y: 70, rotate: -4, opacity: 0.2 }, { xPercent: 0, y: 0, rotate: 0, opacity: 1, ease: 'power2.out' }, 0)
        .fromTo(cols[1], { y: 120, opacity: 0.2 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0)
        .fromTo(cols[2], { xPercent: 18, y: 70, rotate: 4, opacity: 0.2 }, { xPercent: 0, y: 0, rotate: 0, opacity: 1, ease: 'power2.out' }, 0)
        .to(line, { scaleX: 1, ease: 'power2.inOut', duration: 0.45 }, 0.62);
    });
    mm.add('(max-width: 900px)', function () {
      cols.forEach(function (c) {
        gsap.from(c, { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 88%' } });
      });
    });
  }

  /* ---------- 5. Selected work: pull out into device frames, then slide across ---------- */
  var show = $('.rh-showcase');
  var track = $('.rh-showcase__track');
  var slides = $$('.rh-slide');
  if (show && track && slides.length) {
    unFade([show]);
    mm.add('(min-width: 901px)', function () {
      var firstScreen = $('.rh-laptop__screen img', slides[0]);
      var distance = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: show, start: 'center 54%', end: function () { return '+=' + (distance() + window.innerHeight * 0.6); },
          pin: show, pinSpacing: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1
        }
      });
      // Pull-out: the first site starts filling the frame, then the camera pulls back to show the devices.
      tl.fromTo(slides[0].querySelector('.rh-laptop'), { scale: 1.32, transformOrigin: '50% 40%' }, { scale: 1, ease: 'power2.out', duration: 0.6 }, 0)
        .fromTo(firstScreen, { scale: 1.12 }, { scale: 1, ease: 'power2.out', duration: 0.6 }, 0)
        .fromTo(slides[0].querySelector('.rh-phone'), { xPercent: 60, yPercent: 20, opacity: 0 }, { xPercent: 0, yPercent: 0, opacity: 1, ease: 'power3.out', duration: 0.45 }, 0.2)
        // Then the row of client sites slides across.
        .to(track, { x: function () { return -distance(); }, ease: 'none', duration: 2.4 }, 0.6)
        .fromTo('.rh-showcase__progress span', { scaleX: 0.08 }, { scaleX: 1, ease: 'none', duration: 2.4 }, 0.6);
      // Each phone trails its laptop slightly, so the pair feels like it is following the motion.
      slides.slice(1).forEach(function (s, i) {
        var ph = s.querySelector('.rh-phone');
        if (ph) tl.fromTo(ph, { xPercent: 45, opacity: 0.2 }, { xPercent: 0, opacity: 1, ease: 'power2.out', duration: 0.5 }, 0.6 + (i * 2.4) / slides.length);
      });
    });
    mm.add('(max-width: 900px)', function () {
      slides.forEach(function (s) {
        var lap = s.querySelector('.rh-laptop'), ph = s.querySelector('.rh-phone');
        gsap.fromTo(lap, { scale: 1.14, opacity: 0.3 }, { scale: 1, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: s, start: 'top 92%', end: 'top 45%', scrub: 0.5 } });
        if (ph) gsap.fromTo(ph, { xPercent: 50, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: s, start: 'top 80%', end: 'top 40%', scrub: 0.5 } });
      });
    });
  }

  /* ---------- 6. Process: red line draws through Diagnose, Build, Operate, Prove ---------- */
  var stepsWrap = $('.ra-process__steps');
  var steps = $$('.ra-process__step');
  if (stepsWrap && steps.length) {
    unFade(steps);
    var pline = document.createElement('div'); pline.className = 'rh-process-line'; pline.setAttribute('aria-hidden', 'true');
    stepsWrap.insertBefore(pline, stepsWrap.firstChild);
    mm.add('(min-width: 901px)', function () {
      var n = steps.length;
      gsap.timeline({ scrollTrigger: { trigger: stepsWrap, start: 'top 80%', end: 'top 30%', scrub: 0.6,
        onUpdate: function (self) {
          var p = self.progress;
          steps.forEach(function (s, i) { s.classList.toggle('rh-on', p >= (n === 1 ? 0 : i / (n - 1)) - 0.02); });
        } } })
        .to(pline, { scaleX: 1, ease: 'none' });
      gsap.from(steps, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: stepsWrap, start: 'top 85%' } });
    });
    mm.add('(max-width: 900px)', function () {
      steps.forEach(function (s) {
        ST.create({ trigger: s, start: 'top 70%', onEnter: function () { s.classList.add('rh-on'); }, onLeaveBack: function () { s.classList.remove('rh-on'); } });
        gsap.from(s, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 90%' } });
      });
    });
  }

  /* ---------- 7. Proof: pillars rise, the founder quote lights up word by word ---------- */
  var pillars = $$('.ra-proof__pillar');
  if (pillars.length) {
    unFade(pillars);
    gsap.from(pillars, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '.ra-proof__pillars', start: 'top 82%' } });
  }
  var quote = $('.ra-proof__testimonial p');
  if (quote) {
    unFade([$('.ra-proof__testimonial')]);
    quote.innerHTML = quote.textContent.split(/(\s+)/).map(function (w) { return /\s+/.test(w) ? w : '<span class="rh-word">' + w + '</span>'; }).join('');
    gsap.to($$('.rh-word', quote), { opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: quote, start: 'top 85%', end: 'bottom 45%', scrub: 0.5 } });
  }

  /* ---------- 8. Call to action band: the headline settles in ---------- */
  var cta = $('.ra-cta h2, .ra-cta .display-2, .ra-cta .display-3');
  if (cta) {
    gsap.from(cta, { scale: 0.92, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.ra-cta', start: 'top 90%', end: 'top 45%', scrub: 0.5 } });
  }

  // Images loading late change heights; keep the pinned section measured right.
  window.addEventListener('load', function () { ST.refresh(); });
})();
