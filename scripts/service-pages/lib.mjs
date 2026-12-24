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

// Steps, the list of what you get, the moving words and the closing are handed over as plain
// facts. scripts/site/pages/leaf.mjs lays them out, so every service shares one structure.
export const how = ({ steps }) => ({ steps });
export const get = items => ({ get: items });
export const band = words => ({ band: words });

// A further film on a page, with its own row in videos.mjs. Nothing shows until that row is filled.
export const extraFilm = (name, key) => ({ filmName: name, key });
export const film = name => ({ filmName: name });

// A client's real site on a laptop and a phone, both slowly scrolling.
const SHOTS = '/assets/site/work';
const shot = (key, kind, h, alt) => `<div class="r-screen"><img src="${SHOTS}/${key}-${kind}.webp" alt="${esc(alt)}" width="${kind === 'phone' ? 440 : 1200}" height="${h}" loading="lazy" decoding="async"></div>`;
export const tour = (name, key, o = {}) => `<figure class="sm-tour" data-in><figcaption class="sm-name">${o.href ? `<a href="${o.href}">${name}</a>` : name}${o.note ? ` <small>${o.note}</small>` : ''}</figcaption>
<div class="r-tour sm-tour__set"><div class="r-laptop">${shot(key, 'computer', 3600, `${name} on a computer`)}</div><div class="r-mobile">${shot(key, 'phone', 3400, `${name} on a phone`)}</div></div></figure>`;

export const work = ({ tone = 'is-paper', h = 'Real clients, real work.', p = 'Every name here is a real client. Example sites we built to show a trade are kept separate and always labelled.', body, more = true }) =>
  `<section id="work" class="sm-work ${tone}" aria-labelledby="work-title"><div class="sm-in"><div class="sm-work__top"><h2 id="work-title">${h}</h2>${p ? `<p>${p}</p>` : ''}</div>${body}${more ? '<a class="r-link" href="/portfolio">See the full portfolio</a>' : ''}</div></section>`;

export const mosaic = items => `<div class="sm-mosaic">${items.map(m => `<figure style="--c:${m.c || 4};--cm:${m.cm || 6};--ar:${m.ar || '16/9'}${m.fit ? `;--fit:${m.fit}` : ''}${m.bg ? `;--bg:${m.bg}` : ''}${m.pos ? `;--pos:${m.pos}` : ''}">${m.href ? `<a class="sm-m" href="${m.href}">` : '<div class="sm-m">'}<img src="${m.src}" alt="${esc(m.alt)}" loading="lazy" decoding="async">${m.href ? '</a>' : '</div>'}<figcaption>${m.cap || m.alt}</figcaption></figure>`).join('\n')}</div>`;

export const hero = ({ name, h1, p, scene: s, tone, shape = '', again = '' }) => `<section class="sm-hero ${tone} ${shape}">
<div class="sm-hero__words"><div class="sm-hero__name">${name}</div>
<h1>${h1}</h1>
<p>${p}</p>
<div class="sm-acts"><a href="/booking" class="btn btn--primary" data-cta="primary" data-cta-placement="leaf-hero" data-booking-open="1">Book a strategy session</a><a href="#work" class="sm-ghost">See the work</a></div></div>
${s}
<button type="button" class="sm-again ${again}" data-again hidden>Play it again</button></section>`;

export const close = '';
export const local = (name, path) => ({ local: { name, path } });

export const M = '/assets/img/services/motion';
export const site = (key, kind = 'computer') => `${M}/sites/${key}-${kind}.webp`;
// A web page inside a browser frame, showing the top of the real page.
export const page = (src, o = {}) => `<div class="b" style="--x:0;--y:${o.y ?? 34};--bw:${o.w};--bh:${o.h}"${''}><div class="ph b${o.cls ? ' ' + o.cls : ''}"${o.a ? ` data-a="${o.a}"` : ''} style="--x:0;--y:0;--bw:${o.w};--bh:${o.h}"><img src="${src}" alt="" loading="${o.now ? 'eager' : 'lazy'}" decoding="async" style="object-position:top;${o.is || ''}"></div></div>`;
export const browser = (x, y, w, h, inner, o = {}) => B(x, y, w, h, { ...o, cls: `browser ${o.cls || ''}` }, inner);
export const phone = (x, y, w, h, inner, o = {}) => B(x, y, w, h, { ...o, cls: `phone ${o.cls || ''}` }, `<div class="glass">${inner}</div>`);
export const chat = (x, y, w, h, words, o = {}) => B(x, y, w, h, { a: o.a, cls: `chat ${o.me ? 'is-me' : ''} ${o.cls || ''}`, st: o.st }, `<div class="t is-wrap" style="position:absolute;inset:0;width:auto;padding:calc(${o.pad || 22}*var(--u));--fs:${o.fs || 32};line-height:1.25;font-weight:500">${words}</div>`);
