// The wide explainers on a service page. No media or player SDK until a click.
// Only one plays at a time: starting one pauses the one before it.
let pauseLast;
document.querySelectorAll('[data-service-video]').forEach(section => {
  const { src, captions, embed, youtube } = section.dataset;
  const box = section.querySelector('.sm-player');
  const poster = box.querySelector('button');
  const toggle = section.querySelector('.sm-toggle');
  const label = toggle.querySelector('span');
  const status = section.querySelector('[role="status"]');
  let started = false, pause;

  function playing(active) {
    if (active && pauseLast !== pause) {
      pauseLast?.();
      pauseLast = pause;
    }
    label.textContent = active ? 'Pause' : 'Play';
    toggle.classList.toggle('is-playing', active);
  }

  function unavailable() {
    const link = document.createElement('a');
    link.href = youtube ? `https://www.youtube.com/watch?v=${youtube}` : src;
    link.textContent = youtube ? 'Open on YouTube' : 'Open video file';
    status.replaceChildren('Video unavailable here. ', link);
    box.replaceChildren(poster.querySelector('img'));
    toggle.remove();
    link.focus({ preventScroll: true });
  }

  function playFile(fromPoster) {
    const video = document.createElement('video');
    video.controls = video.playsInline = true;
    video.tabIndex = 0;
    video.poster = poster.querySelector('img').src;
    video.setAttribute('aria-label', section.getAttribute('aria-label'));
    if ([src, captions].filter(Boolean).some(path => new URL(path, location.href).origin !== location.origin)) {
      video.crossOrigin = 'anonymous';
    }
    video.addEventListener('error', unavailable, { once: true });
    video.addEventListener('play', () => playing(true));
    video.addEventListener('pause', () => playing(false));
    pause = () => video.pause();
    const play = () => video.play().catch(() => playing(false));
    const pauseOrPlay = () => video.paused ? play() : video.pause();
    toggle.addEventListener('click', pauseOrPlay);
    video.addEventListener('keydown', event => {
      if (event.key !== ' ' || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      if (!event.repeat) pauseOrPlay();
    });
    box.replaceChildren(video);
    video.src = src;
    // Our films have their words on the picture already, so a captions file is offered but starts off.
    if (captions) {
      const track = document.createElement('track');
      Object.assign(track, { kind: 'captions', label: 'English', srclang: 'en', src: captions });
      video.append(track);
    }
    video.muted = false;
    play();
    if (fromPoster) video.focus({ preventScroll: true });
  }

  function playYouTube(fromPoster) {
    // Captions stay off by default: our films have their words on the picture already.
    const frame = document.createElement('iframe');
    frame.title = section.getAttribute('aria-label');
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = embed + '?autoplay=1&playsinline=1&controls=1&rel=0&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
    box.replaceChildren(frame);
    toggle.disabled = true;
    label.textContent = 'Loading…';

    // An iframe load event can fire even for a blocked embed. Wait for the player itself.
    const timeout = setTimeout(fail, 12000);
    function fail() {
      if (!frame.isConnected) return;
      clearTimeout(timeout);
      unavailable();
    }
    function connect() {
      if (!frame.isConnected) return;
      new window.YT.Player(frame, { events: {
        onReady({ target }) {
          clearTimeout(timeout);
          pause = () => target.pauseVideo();
          toggle.disabled = false;
          playing(false);
          toggle.addEventListener('click', () => {
            if (target.getPlayerState() === 1) target.pauseVideo();
            else target.playVideo();
          });
          target.unMute();
          target.playVideo();
          (fromPoster ? frame : toggle).focus({ preventScroll: true });
        },
        onStateChange: event => playing(event.data === 1),
        onError: fail,
      } });
    }
    if (window.YT?.Player) return connect();
    const ready = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { ready?.(); connect(); };
    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    api.onerror = fail;
    document.head.append(api);
  }

  function start(event) {
    if (started) return;
    started = true;
    const fromPoster = event.currentTarget === poster;
    if (youtube) playYouTube(fromPoster);
    else playFile(fromPoster);
  }

  poster.addEventListener('click', start, { once: true });
  toggle.addEventListener('click', start, { once: true });
});
