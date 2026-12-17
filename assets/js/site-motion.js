(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // The legacy fade observer forces opacity and transform with !important.
  document.querySelectorAll('.ra-system__col, .ra-work__grid, .ra-process__step')
    .forEach(el => el.classList.remove('fade-up'));

  // Only request media near the viewport. Remember scroll progress while loading.
  function scrub(video, settings) {
    let progress = 0;
    function seek() {
      if (Number.isFinite(video.duration)) {
        video.currentTime = progress * (video.duration - 1 / 24);
      }
    }
    const ready = () => video.classList.add('is-ready');
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      video.addEventListener('loadedmetadata', seek);
      video.addEventListener('loadeddata', ready);
      video.preload = "auto";
      video.src = video.dataset.src;
    }, { rootMargin: '400px' });
    observer.observe(video);
    ScrollTrigger.create({
      ...settings,
      onUpdate(self) {
        progress = self.progress;
        seek();
      }
    });
    return () => {
      observer.disconnect();
      video.removeEventListener('loadedmetadata', seek);
      video.removeEventListener('loadeddata', ready);
      video.classList.remove('is-ready');
      video.preload = "none";
      video.removeAttribute('src');
      video.load();
    };
  }

  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference) and (min-width: 1000px)', () => {
    const lenis = window.Lenis && new Lenis();
    const tick = time => lenis.raf(time * 1000);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
    }
    const hero = {trigger: '.ra-hero', start: 'top top', end: '55% top'};
    const stopHero = scrub(document.querySelector('.ra-hero video'), hero);
    gsap.to('.ra-orbit__core', {
      opacity: 0, scale: 0.65,
      scrollTrigger: {...hero, end: '15% top', scrub: true}
    });

    const cols = document.querySelector('.ra-system__cols');
    // Keep every link reachable on short displays.
    const fits = cols.offsetHeight + 120 <= innerHeight;
    const system = {
      trigger: cols, pin: fits, start: fits ? 'top 110px' : 'top 75%',
      end: fits ? '+=130%' : 'bottom 75%'
    };

    const phases = gsap.timeline({paused: true});
    phases.from('.ra-system__col', {opacity: 0, y: 28, stagger: 1, duration: .65}, 0)
      .to({}, {duration: .4});

    const stopSystem = scrub(cols.querySelector('video'), {
      ...system, animation: phases, scrub: true
    });

    return () => {
      stopHero();
      stopSystem();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  });

  media.add({
    motion: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 1000px)'
  }, ({conditions}) => {
    if (!conditions.motion) return;
    const phone = !conditions.desktop;
    gsap.utils.toArray('.ra-work__item').forEach(card => {
      gsap.from(card, {
        y: phone ? 14 : 64, scale: phone ? .99 : .94,
        scrollTrigger: {trigger: card, start: 'top bottom', end: 'top 66%', scrub: true}
      });
      if (!phone) gsap.fromTo(card, {'--pan': '0%'}, {
        '--pan': '100%', ease: 'none',
        scrollTrigger: {trigger: card, start: 'top bottom', end: 'bottom top', scrub: true}
      });
    });
  });

  media.add('(prefers-reduced-motion: no-preference) and (max-width: 768px)', () => {
    gsap.utils.toArray('.ra-process__step').forEach(step => {
      gsap.fromTo(step, {'--draw': 0}, {
        '--draw': 1, scrollTrigger: {trigger: step, start: 'bottom 95%', end: 'bottom 70%', scrub: true}
      });
    });
  });

  media.add('(prefers-reduced-motion: no-preference) and (min-width: 769px)', () => {
    gsap.timeline({scrollTrigger: {
      trigger: '.ra-process__steps', start: 'top 88%', end: 'top 42%', scrub: true
    }})
      .fromTo('.ra-process__steps', {'--draw': 0}, {'--draw': 1, duration: 3, ease: 'none'})
      .from('.ra-process__step', {y: 22, opacity: 0, duration: .55, stagger: 1}, 0);
  });
})();
