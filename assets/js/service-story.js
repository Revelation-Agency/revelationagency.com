/* Shared service-page story (approved Websites pattern). On .svc-build set
   data-name ("website build") and data-done (the last artwork animation's name). */
(() => {
  if (!('IntersectionObserver' in window)) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const build = document.querySelector('.svc-build');
  const walk = document.querySelector('.svc-walk');
  const steps = [...walk.querySelectorAll('.walk-step')];

  function select(index) {
    steps.forEach((step, i) => {
      step.parentElement.classList.toggle('is-past', i < index);
      step.parentElement.classList.toggle('is-current', i === index);
      if (i === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
  }

  function setState(section, state) {
    const control = section.querySelector('.svc-control');
    const name = section === build ? (build.dataset.name || 'build') : 'walkthrough';
    section.dataset.state = state;
    section.classList.toggle('is-running', state === 'playing' || state === 'paused');
    control.hidden = state === 'ready';
    control.setAttribute('aria-label', state === 'complete' ? 'Play it again' :
      (state === 'paused' ? 'Resume ' : 'Pause ') + name);
  }

  function play(section) {
    if (section === walk && section.dataset.state !== 'paused') select(0);
    setState(section, 'playing');
  }

  // Visibility only starts a visit. Arm again after a full exit, so hovering
  // near the threshold never scrubs, interrupts or restarts the sequence.
  const targets = new Map([
    [build.querySelector('.svc-demo'), build],
    [walk.querySelector('ol'), walk]
  ]);
  const armed = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const section = targets.get(entry.target);
      if (!entry.isIntersecting) armed.add(section);
      if (entry.intersectionRatio < .35 || !armed.delete(section)) continue;
      if (!section.classList.contains('is-running')) play(section);
    }
  }, { threshold: [0, .35] });

  for (const section of targets.values()) {
    section.querySelector('.svc-control').addEventListener('click', () => {
      if (section.dataset.state === 'playing') setState(section, 'paused');
      else play(section);
    });
  }

  // Advance on the actual CSS animation clock, including any time paused.
  build.addEventListener('animationend', event => {
    if (event.animationName === (build.dataset.done || 'build-done')) setState(build, 'complete');
  });
  walk.addEventListener('animationend', event => {
    if (event.animationName !== 'walk-visit') return;
    const index = steps.findIndex(step => step.hasAttribute('aria-current'));
    if (index === steps.length - 1) setState(walk, 'complete');
    else select(index + 1);
  });

  steps.forEach((step, index) => {
    step.addEventListener('click', () => {
      armed.delete(walk);
      setState(walk, 'complete');
      select(index);
    });
  });

  function updateMotion() {
    observer.disconnect();
    armed.clear();
    steps.forEach(step => { step.disabled = reduced.matches; });
    select(reduced.matches ? -1 : 0);
    for (const [target, section] of targets) {
      setState(section, 'ready');
      if (reduced.matches) {
        delete section.dataset.state;
      } else {
        armed.add(section);
        observer.observe(target);
      }
    }
  }
  reduced.addEventListener('change', updateMotion);
  updateMotion();
})();
