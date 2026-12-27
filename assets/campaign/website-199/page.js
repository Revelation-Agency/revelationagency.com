/* Shared by the sales page and the private concept page. Nothing here depends on video, so it moves in Low Power Mode too. */
(function () {
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.documentElement.classList.add('js');
  function fit(screen, w) {
    var f = screen.querySelector('.fit');
    var set = function () { f.style.width = w + 'px'; f.style.setProperty('--s', screen.clientWidth / w); };
    set(); if (window.ResizeObserver) new ResizeObserver(set).observe(screen);
    return set;
  }
  /* Glide a site down its own page and back to the top, in one continuous move. */
  function glide(screen, o) {
    o = o || {}; var g = screen.querySelector('.glide'); if (still || !g || !g.animate) return { cancel: function () { }, play: function () { } };
    var far = Math.max(0, g.scrollHeight - screen.clientHeight / (parseFloat(getComputedStyle(screen.querySelector('.fit')).getPropertyValue('--s')) || 1));
    if (o.max) far = Math.min(far, o.max);
    return g.animate([{ transform: 'none', easing: 'cubic-bezier(.45,0,.4,1)' }, { transform: 'translateY(-' + far + 'px)', offset: .62, easing: 'cubic-bezier(.45,0,.4,1)' }, { transform: 'none' }], { duration: o.ms || Math.max(9000, far * 5), delay: o.delay || 0, iterations: o.loop ? Infinity : 1 });
  }
  function seen(el, on, off, at) {
    if (!window.IntersectionObserver) return on();
    var was = false;
    new IntersectionObserver(function (e) { var now = e[e.length - 1].isIntersecting; if (now && !was) on(); if (!now && was && off) off(); was = now; }, { threshold: at || .3 }).observe(el);
  }
  document.querySelectorAll('.rise').forEach(function (el) { seen(el, function () { el.classList.add('in'); }, null, .12); });
  window.Page = { still: still, fit: fit, glide: glide, seen: seen };
})();
