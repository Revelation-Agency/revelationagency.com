import { existsSync, readFileSync } from 'node:fs';
import { esc, lines, cta, arrow, doors, film, root, VER } from '../shell.mjs';

const version = VER + '-niche2';
const moves = {
  paper: ['slash','push','rise','fold','open','side','rise','glide'],
  black: ['rise','side','open','push','fold','slash','side','rise'],
  red: ['fold','open','push','side','rise','fold','slash','push']
};
const clients = new Map(JSON.parse(readFileSync(new URL('../cases.json', import.meta.url), 'utf8')).map(c => [c.slug, c.client]));
const note = label => label ? `<p class="n-label">${esc(label)}</p>` : '';
const heading = text => `<h2>${lines(esc(text))}</h2>`;
const list = items => `<ul>${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;

function opening({ hero, booking, label }, { open, clip, beats = [] }) {
  const [first, ...rest] = hero.h1.split(/(?<=[.?!]) /);
  // The full headline is readable from frame one. Only its accent follows the drawing.
  const accent = rest.join(' ').split(' ').map((word,i) =>
    `<span class="n-word">${esc(word)}<i aria-hidden="true" data-word="${esc(word)}" data-a="in ${beats[i] ?? 600 + i*380} 600 wipe"></i></span>`
  ).join(' ');
  const title = lines(esc(first), ...(rest.length ? [`<em>${accent}</em>`] : []));
  const picture = clip ? `<video muted playsinline preload="none" poster="${esc(clip.still)}" data-src="${esc(clip.mp4)}" aria-label="${esc(clip.label)}"></video>` : open.replace('data-scene', 'data-scene data-with=".n-intro"');
  return `<section class="n-open" data-in data-travel data-stop="glide">
    <div class="n-intro">
      <p class="n-name">${esc(hero.name)}</p><h1>${title}</h1>${note(label)}
      <p>${esc(hero.p)}</p>
      <div class="n-actions">${cta(esc(hero.button), { href: esc(booking) })}<a href="#how">${esc(hero.second)}${arrow}</a></div>
    </div>
    <div class="n-art">${picture}<button type="button" ${clip ? 'data-replay' : 'data-again'} hidden>Play it again</button></div>
  </section>`;
}

// The wide explainer. A review draft shows its empty frame. A public page leaves it out until there is a film.
function explainer({ h, src, poster }, name, settings) {
  if (!src && settings.public) return '';
  if (src && !(existsSync(root + src) && existsSync(root + poster))) throw Error(`The explainer or its still is missing for ${name}.`);
  const player = src
    ? `<a class="r-film is-big" href="${esc(src)}" target="_blank" rel="noopener" data-film-play data-title="${esc(name)}" data-file="${esc(src)}" aria-label="Play the explainer: ${esc(name)}">
<span class="r-film__pic"><img src="${esc(poster)}" width="1280" height="720" alt="" loading="lazy" decoding="async"><i class="r-play" aria-hidden="true"></i></span></a>`
    : '<div class="n-empty"><p>Explainer goes here</p></div>';
  return `<section id="explainer" class="n-explainer" data-stop="glide" data-in>${heading(h)}${player}</section>`;
}

function how({ h, steps }, art) {
  return `${heading(h)}<div class="n-sequence">${steps.map(([title, p], i) =>
    `<div class="n-step">
      <div class="n-stage">${art.steps[i].replace('data-scene', 'data-scene data-cue')}</div>
      <div class="n-explain" data-rest style="--step:${i+1}"><span aria-hidden="true">0${i+1}</span><h3>${esc(title)}</h3><p>${esc(p)}</p></div>
    </div>`).join('')}</div>`;
}

function play({ type, h, p, choices, ask, before, after }, label) {
  if (type === 'compare') {
    const results = [before, after];
    return `<div>${heading(h)}<p>${esc(p)}</p>${note(label)}<blockquote>${esc(ask)}</blockquote></div>
      <div class="n-compare">
        <div class="n-switch" hidden>${results.map(r => `<button>${esc(r.label)}</button>`).join('')}</div>
        <div class="n-samples">${results.map(r => `<article><h3>${esc(r.label)}</h3><p>${esc(r.text)}</p></article>`).join('')}</div>
        <input type="range" min="0" max="100" value="0" aria-label="${esc(h)}" hidden>
      </div>`;
  }
  const buttons = choices.map(({label}, i) => `<button aria-pressed="${!i}" aria-controls="choice-${i}">${esc(label)}${arrow}</button>`).join('');
  const panels = choices.map(({label, know, draft, path}, i) => {
    const result = type === 'path'
      ? `<ol class="n-path">${path.map(piece => `<li>${esc(piece)}</li>`).join('')}</ol>`
      : list(know) + `<p>${esc(draft)}</p>`;
    return `<article id="choice-${i}"><h3>${esc(label)}</h3>${result}</article>`;
  }).join('');
  return `<div>${heading(h)}<p>${esc(p)}</p>${note(label)}<div class="n-select" hidden>${buttons}</div></div>
    <div class="n-results" aria-live="polite">${panels}</div>`;
}

// Derive the picture from the supplied case link. Keep a text link even without a picture.
function proof({ h, p, href, href2, example }) {
  const links = [href, href2].filter(Boolean).map(link => {
    const key = link.split('/').pop();
    const name = clients.get(key);
    if (!name) throw Error(`No portfolio page called ${key}.`);
    const src = ['desktop','ads-campaign','logo'].map(k => `/assets/site/case/${key}-${k}.webp`).find(f => existsSync(root + f));
    return `<a href="${esc(link)}">${src ? `<img src="${src}" loading="lazy" alt="">` : ''}<span>${esc(name)}${arrow}</span></a>`;
  });
  if (!links.length && !example) throw Error(`Add a case link, or mark the business as an example: ${h}`);
  return `<div>${heading(h)}<p>${esc(p)}</p></div>${links.length ? `<div class="n-links">${links.join('')}</div>` : ''}`;
}

export default function template(w, art, settings) {
  const section = (id, i, body) => `<section id="${id}" class="n-${id}" data-stop="${moves[w.tone][i]}" data-in>${body}</section>`;
  const pair = x => `<div>${heading(x.h)}${list(x.items)}</div>`;
  const close = esc(w.close.h).replace(/\.$/, '').split(' ');
  const split = Math.ceil(close.length / 2);
  const main = [
    opening(w, art),
    explainer(w.explainer, w.hero.name, settings),
    section('moments', 0, heading(w.moments.h) + w.moments.items.map(([name, p]) =>
      `<div><h3>${esc(name)}</h3><p>${esc(p)}</p></div>`).join('')),
    section('how', 1, how(w.how, art)),
    section('play', 2, play(w.play, w.label)),
    section('lists', 3, pair(w.get) + pair(w.never)),
    w.explainer.src ? '' : section('film', 4, `<div>${heading(w.film.h)}<p>${esc(w.film.name)}</p></div>${film(w.film.key, { name: w.film.name })}`),
    section('start', 5, heading(w.start.h) + `<ol>${w.start.items.map(item => `<li>${esc(item)}</li>`).join('')}</ol>`),
    section('proof', 6, proof(w.proof)),
    section('ask', 7, heading(w.ask.h) + `<div>${w.ask.items.map(([q,a]) =>
      `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`),
    doors(close.slice(0,split).join(' '), close.slice(split).join(' '), {
      book: esc(w.close.button), bookLine: esc(w.close.p), href: esc(w.booking)
    })
  ].filter(Boolean).join('\n');
  return {
    path: w.path + '.html', here: '/' + w.path, cls: 'niche n-' + w.tone, steps: true, main, motionVer: version, stepsVer: version,
    tone: { paper: 'light', black: 'dark', red: 'red' }[w.tone],
    metadata: `<title>${esc(w.title)}</title>\n<meta name="description" content="${esc(w.description)}">${settings.public && !w.hold ? '' : '\n<meta name="robots" content="noindex, nofollow">'}`,
    headExtra: `<link rel="stylesheet" href="/assets/site/niche.css?v=${version}">`,
    tailExtra: `<script src="/assets/site/niche.js?v=${version}" defer></script>`
  };
}
