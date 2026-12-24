// Small drawing kit for the service page scenes. Everything counts in scene units
// (a scene is usually 1000 units wide) and comes out as plain HTML.
export const esc = s => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
const at = (o = {}) => `${o.cls ? ' ' + o.cls : ''}"${o.a ? ` data-a="${o.a}"` : ''}`;

// box: x, y, width, height, options {cls, a, st}, inside
export const B = (x, y, w, h, o = {}, inner = '') =>
  `<div class="b${at(o)} style="--x:${x};--y:${y};--bw:${w};--bh:${h}${o.st ? ';' + o.st : ''}">${inner}</div>`;
// text: x, y, words, size, options {cls, a, w, st}
export const T = (x, y, words, fs = 30, o = {}) =>
  `<div class="b t${o.w ? ' is-wrap' : ''}${at(o)} style="--x:${x};--y:${y};--fs:${fs}${o.w ? `;--bw:${o.w}` : ''}${o.st ? ';' + o.st : ''}">${words}</div>`;
// photo: cropped to its box
export const P = (x, y, w, h, src, o = {}) =>
  B(x, y, w, h, { ...o, cls: `ph ${o.cls || ''}`.trim() }, `<img src="${src}" alt="" loading="${o.now ? 'eager' : 'lazy'}" decoding="async"${o.is ? ` style="${o.is}"` : ''}>${o.in || ''}`);
// photo placed by its own scale and a point that must land at (tx, ty)
export const Pin = (img, tx, ty, o = {}) => {
  const [src, iw, ih, cx, cy, s] = img;
  return B(tx - cx * s, ty - cy * s, iw * s, ih * s, o, `<img src="${src}" alt="" loading="eager" decoding="async">`);
};
export const pill = (x, y, w, h, words, o = {}) => B(x, y, w, h, { ...o, cls: `pill ${o.cls || ''}`.trim(), st: `--fs:${o.fs || Math.round(h * .46)}${o.st ? ';' + o.st : ''}` }, words);
export const bars = (x, y, widths, o = {}) => widths.map((w, i) => B(x, y + i * (o.gap || 34), w, o.h || 14, { cls: `bar ${o.cls || ''}`.trim(), a: o.t != null ? `in ${o.t + i * 90} 600 grow` : o.a, st: 'transform-origin:left' + (o.st ? ';' + o.st : '') })).join('');
export const svg = (inner, w = 1000, h = 700, o = {}) => `<svg class="${o.cls || ''}" viewBox="0 0 ${w} ${h}" aria-hidden="true"${o.st ? ` style="${o.st}"` : ''}${o.a ? ` data-a="${o.a}"` : ''}>${inner}</svg>`;
export const line = (d, o = {}) => `<path class="ln ${o.cls || ''}" pathLength="1" d="${d}"${o.a ? ` data-a="${o.a}"` : ''}${o.st ? ` style="${o.st}"` : ''}/>`;
export const tick = (x, y, s, o = {}) => B(x, y, s, s, { a: o.a, cls: o.cls, st: `border-radius:50%;background:${o.bg || 'var(--red)'};${o.st || ''}` },
  `<svg viewBox="0 0 40 40" aria-hidden="true"><path class="ln" pathLength="1" d="M11 21l6 6 12-14" style="stroke:${o.color || '#fff'};stroke-width:4.5"/></svg>`);
export const hand = (o = {}) => B(o.x, o.y, 58, 72, { a: o.a, cls: `${o.cls || ''}`, st: 'z-index:9;filter:drop-shadow(0 6px 10px #0005)' },
  `<svg viewBox="0 0 29 36" aria-hidden="true"><path d="M2 2l21 17-9.500 1.300 5.800 11.200-4.600 2.300-5.700-11.300L2 29z" fill="#111" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/></svg>`);

export const scene = (w, h, inner, o = {}) =>
  `<div class="sm-scene ${o.cls || ''}" data-scene${o.with ? ` data-with="${o.with}"` : ''} role="img" aria-label="${esc(o.label || '')}"${o.st ? ` style="${o.st}"` : ''}><div class="sm-cv" style="--w:${w};--h:${h}">${inner}</div></div>`;
export const pic = (label, inner, o = {}) => scene(1000, o.h || 700, inner, { ...o, label, cls: `sm-pic ${o.cls || ''}` });

const step = (s, i) => ({ n: i + 1, ...s });

export function how({ kind, title = 'How it goes', lead, steps, tone = 'is-paper', extra = '', n }) {
  const s = steps.map(step);
  const top = `<div class="sm-how__top${kind === 'rows' ? ' sm-in' : ''}"><h2 id="how-title">${title}</h2>${lead ? `<p>${lead}</p>` : ''}</div>`;
  const words = x => `<h3>${x.t}</h3><p>${x.p}</p>`;
  let body;
  if (kind === 'steady') body = `<div class="sm-steady" data-steady><ol>${s.map(x => `<li class="sm-step"${x.hold ? ` data-hold="${x.hold}"` : ''}><button type="button" aria-expanded="false"><span class="sm-step__n">${x.n}</span><span>${x.t}</span></button><p>${x.p}</p>${x.pic}</li>`).join('\n')}</ol></div>`;
  if (kind === 'stack') body = `<ol class="sm-stack">${s.map((x, i) => `<li class="sm-step" style="--i:${i}"><div><span class="sm-step__n">${x.n}</span>${words(x)}</div>${x.pic}</li>`).join('\n')}</ol>`;
  if (kind === 'rows') body = `<ol class="sm-rows">${s.map(x => `<li class="sm-step ${x.tone || ''}"><div class="sm-in sm-row"><div><span class="sm-step__n">${x.n}</span>${words(x)}</div>${x.pic}</div></li>`).join('\n')}</ol>`;
  if (kind === 'road') body = `<ol class="sm-road">${s.map(x => `<li class="sm-step"><span class="sm-step__n">${x.n}</span>${x.pic}<div>${words(x)}</div></li>`).join('\n')}</ol>`;
  if (kind === 'strip') body = `<div class="sm-strip" style="--n:${n || 3}"><ol>${s.map(x => `<li class="sm-step">${x.pic}<h3><span class="sm-step__n">${x.n}</span><span>${x.t}</span></h3><p>${x.p}</p></li>`).join('\n')}</ol></div>`;
  return kind === 'rows'
    ? `<section class="sm-how is-bare ${tone} ${extra}" aria-labelledby="how-title">${top}${body}</section>`
    : `<section class="sm-how ${tone} ${extra}" aria-labelledby="how-title"><div class="sm-in">${top}${body}</div></section>`;
}

export const get = (items, tone = 'is-ink', shape = '') =>
  `<section class="sm-get ${tone} ${shape}" aria-labelledby="get-title"><div class="sm-in"><h2 id="get-title">What you get</h2><ul>${items.map(x => `<li><span>${x}</span></li>`).join('')}</ul></div></section>`;

export const band = (words, tone = 'is-red', back) => {
  const run = words.map(w => `<span>${w}</span>`).join('');
  const half = run + (words.length % 2 ? run : '');
  return `<div class="sm-band ${tone}${back ? ' is-back' : ''}" data-band aria-hidden="true"><div>${half}${half}${half}${half}</div></div>`;
};

// Both kinds of film slot carry their original markup for an unconfigured page.
const filmSlot = (name, fallback) => ({ filmName: name, fallback });
// A further film on a page, with its own row in videos.mjs. Nothing shows until that row is filled.
export const extraFilm = (name, key) => ({ filmName: name, key, fallback: '' });
export const film = (name, slug) => filmSlot(name, `<section class="sm-film" aria-label="${esc(name)} in 60 seconds"><div class="sm-film__box" data-film>
<video playsinline muted loop preload="none" data-wide="/assets/video/services/${slug}-wide.mp4" data-tall="/assets/video/services/${slug}-wide.mp4" data-poster-wide="/assets/video/services/${slug}-wide.jpg" data-poster-tall="/assets/video/services/${slug}-wide.jpg" poster="/assets/video/services/${slug}-wide.jpg"></video>
</div><div class="sm-in sm-film__row"><h2>${name} in 60 seconds.</h2><button type="button"><i aria-hidden="true"></i>Watch with sound</button></div></section>`);

const DEV = '/assets/img/services/motion/sites';
export const tour = (name, key, o = {}) => `<figure class="sm-tour" data-tour style="--sec:${o.sec || 26}s"><figcaption class="sm-name">${o.href ? `<a href="${o.href}">${name}</a>` : name}${o.note ? ` <small>${o.note}</small>` : ''}</figcaption>
<div class="sm-tour__set"><div class="sm-lap"><img src="${o.wide || `${DEV}/${key}-computer.webp`}" alt="${esc(name)} on a computer" loading="lazy" decoding="async"></div><div class="sm-cell"><img src="${o.tall || `${DEV}/${key}-phone.webp`}" alt="${esc(name)} on a phone" loading="lazy" decoding="async"></div></div></figure>`;

export const work = ({ tone = 'is-paper', h = 'Real clients, real work.', p = 'Every name here is a real client. Example sites we built to show a trade are kept separate and always labelled.', body, more = true }) =>
  `<section id="work" class="sm-work ${tone}" aria-labelledby="work-title"><div class="sm-in"><div class="sm-work__top"><h2 id="work-title">${h}</h2>${p ? `<p>${p}</p>` : ''}</div>${body}${more ? '<a class="btn btn--primary" href="/portfolio">See the full portfolio</a>' : ''}</div></section>`;

export const mosaic = items => `<div class="sm-mosaic">${items.map(m => `<figure style="--c:${m.c || 4};--cm:${m.cm || 6};--ar:${m.ar || '16/9'}${m.fit ? `;--fit:${m.fit}` : ''}${m.bg ? `;--bg:${m.bg}` : ''}${m.pos ? `;--pos:${m.pos}` : ''}">${m.href ? `<a class="sm-m" href="${m.href}">` : '<div class="sm-m">'}<img src="${m.src}" alt="${esc(m.alt)}" loading="lazy" decoding="async">${m.href ? '</a>' : '</div>'}<figcaption>${m.cap || m.alt}</figcaption></figure>`).join('\n')}</div>`;

export const hero = ({ name, h1, p, scene: s, tone, shape = '', again = '' }) => `<section class="sm-hero ${tone} ${shape}">
<div class="sm-hero__words"><div class="sm-hero__name">${name}</div>
<h1>${h1}</h1>
<p>${p}</p>
<div class="sm-acts"><a href="/booking" class="btn btn--primary" data-cta="primary" data-cta-placement="leaf-hero" data-booking-open="1">Book a strategy session</a><a href="#work" class="sm-ghost">See the work</a></div></div>
${s}
<button type="button" class="sm-again ${again}" data-again hidden>Play it again</button></section>`;

export const close = `<section class="sm-close"><div class="sm-in"><h2>Tell us what isn't working.</h2><div><p>Book a 30-minute strategy session. We'll look at where things stand and tell you what we would fix first and why. If we're not the right fit, we'll say so.</p><a href="/booking" class="btn btn--white" data-cta="primary" data-cta-placement="leaf-close" data-booking-open="1">Book a strategy session</a><small>Rather call? <a href="tel:+15592017039">(559) 201-7039</a>.</small></div></div></section>`;

export const local = (name, path) => `<!-- RA-LOCAL-SERVICE-LINKS-START -->
<section class="sm-local" aria-labelledby="local-title"><div class="sm-in"><div><h2 id="local-title">${name} in Clovis and Fresno.</h2><p>We're based in Clovis and work with owners across the Central Valley and around the country.</p></div><nav aria-label="${name} by city"><a href="/locations/clovis-ca/${path}">Clovis</a><a href="/locations/fresno-ca/${path}">Fresno</a></nav></div></section>
<!-- RA-LOCAL-SERVICE-LINKS-END -->`;

// Holds the film's place until there is one. No play button, so nobody taps something that isn't there.
export const soon = (name, inside) => filmSlot(name, `<section class="sm-film sm-hold" aria-label="${esc(name)} in 60 seconds, coming soon">${scene(1600, 900, inside, { cls: 'sm-soon is-cover', label: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}<div class="sm-hold__words"><h2>${name}<br>in 60 seconds.</h2><span>Video coming soon</span></div></section>`);

export const M = '/assets/img/services/motion';
export const site = (key, kind = 'computer') => `${M}/sites/${key}-${kind}.webp`;
// A web page inside a browser frame, showing the top of the real page.
export const page = (src, o = {}) => `<div class="b" style="--x:0;--y:${o.y ?? 34};--bw:${o.w};--bh:${o.h}"${''}><div class="ph b${o.cls ? ' ' + o.cls : ''}"${o.a ? ` data-a="${o.a}"` : ''} style="--x:0;--y:0;--bw:${o.w};--bh:${o.h}"><img src="${src}" alt="" loading="${o.now ? 'eager' : 'lazy'}" decoding="async" style="object-position:top;${o.is || ''}"></div></div>`;
export const browser = (x, y, w, h, inner, o = {}) => B(x, y, w, h, { ...o, cls: `browser ${o.cls || ''}` }, inner);
export const phone = (x, y, w, h, inner, o = {}) => B(x, y, w, h, { ...o, cls: `phone ${o.cls || ''}` }, `<div class="glass">${inner}</div>`);
export const chat = (x, y, w, h, words, o = {}) => B(x, y, w, h, { a: o.a, cls: `chat ${o.me ? 'is-me' : ''} ${o.cls || ''}`, st: o.st }, `<div class="t is-wrap" style="position:absolute;inset:0;width:auto;padding:calc(${o.pad || 22}*var(--u));--fs:${o.fs || 32};line-height:1.25;font-weight:500">${words}</div>`);
