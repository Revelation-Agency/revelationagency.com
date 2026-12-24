// Every case study, from scripts/site/cases.json. Change a client's words there, then build.
import { readFileSync } from 'node:fs';
import { lines, dot, arrow, more, doors, laptop, mobile, monitor, esc } from '../shell.mjs';

const read = f => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const CASES = read('../cases.json'), PROJECTS = read('../projects.json');
// The sites we can prove we built play on real devices.
const SITE = { 'shepherd-cleaning-solutions': 'shepherd-cleaning', reservwise: 'reservwise', 'the-whole-vine': 'whole-vine', 'risen-sun-solar-roofing': 'risen-sun', 'plan-grow-lead': 'plan-grow-lead', 'excel-sign-company': 'excel-sign-company', 'net-metering-systems': 'net-metering-systems', 'ivory-pools': 'ivory-pool-services' };
const KIND = { website: 'Website', branding: 'Brand identity', video: 'Video', marketing: 'Advertising', seo: 'Search', social: 'Social media', strategy: 'Automation', app: 'App', 'sales-infra': 'Sales tools' };
const plain = s => s.replace(/<[^>]+>/g, '');
const stop = s => s.replace(/[.]$/, '') + (/[?!]$/.test(s) ? '' : dot);
// Two even lines, so big headlines never leave one word alone.
export const split = s => {
  const w = s.split(' '); if (w.length < 3) return [s];
  let best = 1, gap = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < gap) { gap = d; best = i; } }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
};
const heading = s => { const l = split(s); l[l.length - 1] = stop(l[l.length - 1]); return lines(...l); };

const picture = (m, i) => m.kind === 'logo'
  ? `<figure class="k-pic is-logo${m.dark ? ' is-dark' : ''}" data-in><img src="${m.src}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}" loading="lazy" decoding="async"></figure>`
  : m.kind === 'phone' ? `<figure class="k-pic is-phone" data-in><div class="r-mobile"><div class="r-screen"><img src="${m.src}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}" decoding="async"></div></div></figure>`
  : `<figure class="k-pic${m.w / m.h > 1.9 ? ' is-wide' : ''}" data-in><img src="${m.src}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}" loading="lazy" decoding="async"></figure>`;
const short = name => { const parts = name.split(': '); return parts[parts.length - 1].replace(/^Net Metering Systems /, '').replace(/ad #/i, 'Ad '); };
const clip = (f, client, i = 0) => `<a class="r-film k-film${/Ad #/.test(f.name) ? ' is-tall' : ''}" href="https://www.youtube.com/watch?v=${f.id}" target="_blank" rel="noopener" data-film-play data-youtube="${f.id}" data-title="${esc(plain(f.name))}" aria-label="Play: ${esc(plain(f.name))}"><span class="r-film__pic"><b>${short(f.name)}</b><img src="https://i.ytimg.com/vi/${f.id}/hqdefault.jpg" alt="" loading="lazy" decoding="async" onerror="this.remove()"><i class="r-play" aria-hidden="true"></i></span></a>`;
const films = (list, c) => list.length ? `<div class="k-films is-${Math.min(list.length, 4)}${list.every(f => /Ad #/.test(f.name)) ? ' is-tall' : ''}">${list.map((f, i) => clip(f, c.client, i)).join('')}</div>` : '';

const FUNNEL = `<ol class="k-funnel">
  <li data-in style="--i:0"><h3>Ad click</h3><p>A Clovis homeowner sees a short ad on Facebook or Instagram.</p></li>
  <li data-in style="--i:1"><h3><a href="https://www.netmeteringsystems.com/ppa" target="_blank" rel="noopener">Landing page</a></h3><p>The offer, social proof and a one-click path to book.</p></li>
  <li data-in style="--i:2"><h3><a href="https://netmeteringsystems.com/ppa/thanks" target="_blank" rel="noopener">Booking</a></h3><p>They pick a time on the calendar, right on the page.</p></li>
  <li data-in style="--i:3"><h3><a href="https://netmeteringsystems.com/ppa/booked" target="_blank" rel="noopener">Confirmed</a></h3><p>The lead enters the back-end system. Nurture campaigns warm them up and the sales rep gets an instant alert.</p></li>
</ol>`;

function extra(e, c, n) {
  if (!e.title) return '';
  const links = e.links.filter(([t]) => !/^Step/.test(t)).map(([t, h]) => [/facebook\.com/.test(h) ? 'Facebook' : /instagram\.com/.test(h) ? 'Instagram' : t.replace(/ ?→| \(.*\)/g, ''), h]);
  const pics = e.imgs.filter(m => m.kind !== 'page');
  return `<section class="${n % 2 ? 'on-black' : 'on-paper'} r-pad k-more" data-in>
  <div class="k-more__top"><h2 class="r-h">${heading(e.title)}</h2><div class="r-fade" style="--i:2">${e.paras.slice(0, 1).map(p => `<p class="r-say">${p}</p>`).join('')}<p class="k-links">${links.map(([t, h]) => more(t, h).replace('<a ', h.startsWith('http') ? '<a target="_blank" rel="noopener" ' : '<a ')).join('')}</p></div></div>
  ${/funnel built/i.test(e.title) ? FUNNEL : ''}${films(e.films, c)}${pics.length ? `<div class="k-wall">${pics.map(picture).join('')}</div>` : ''}
</section>`;
}

const pages = CASES.map(c => {
  const site = SITE[c.base];
  const g = c.gallery || { imgs: [], films: [] };
  const about = `${c.slug}`.endsWith('-website') || c.slug === c.base || /-(app|seo)$/.test(c.slug);
  const pieces = g.imgs.filter(m => m.kind === 'piece'), desk = g.imgs.find(m => m.kind === 'page'), phone = g.imgs.find(m => m.kind === 'phone'), logo = g.imgs.find(m => m.kind === 'logo');
  let stage = '', used = [];
  if (site && about) { stage = `<div class="r-tour">${laptop(site, c.client)}${mobile(site, c.client)}</div>`; used = [desk, phone]; }
  else if (c.slug === 'ivory-pools-video') {
    const brandFilms = CASES.find(project => project.slug === c.base).extra.flatMap(section => section.films);
    stage = `<div class="k-first">${films(brandFilms, c)}</div>`;
  }
  else if (pieces.length > 1) { used = pieces.slice(0, 3); stage = `<div class="k-spread is-${used.length}">${used.map((m, i) => `<img style="--i:${i}" src="${m.src}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}" decoding="async">`).join('')}</div>`; }
  else if (desk) { stage = `<div class="k-desk">${monitor(`<img src="${desk.src}" width="${desk.w}" height="${desk.h}" alt="${esc(desk.alt)}" decoding="async">`)}</div>`; used = [desk]; }
  else if (g.films.length) { stage = `<div class="k-first">${clip(g.films[0], c.client).replace('class="r-film', 'class="r-film is-lead')}</div>`; used = [g.films[0]]; }
  else if (pieces.length || logo) { used = [pieces[0] || logo]; stage = `<div class="k-one${used[0].kind === 'logo' ? ' is-logo' + (used[0].dark ? ' is-dark' : '') : ''}"><img src="${used[0].src}" width="${used[0].w}" height="${used[0].h}" alt="${esc(used[0].alt)}" decoding="async"></div>`; }
  else if (site) stage = `<div class="r-tour">${laptop(site, c.client)}${mobile(site, c.client)}</div>`;
  const pics = g.imgs.filter(m => !used.includes(m) && m.kind !== 'page' && m.kind !== 'phone'), rest = g.films.filter(f => !used.includes(f));
  const name = c.slug === 'four-cs-construction' ? ['4 C’s', 'Trucking &', 'Excavation'] : split(c.client);
  const next = PROJECTS[(PROJECTS.findIndex(p => p.href.endsWith('/' + c.base)) + 1) % PROJECTS.length];
  const siblings = CASES.filter(x => x.base === c.base && x !== c).sort((a, b) => a.slug.length - b.slug.length).map(x => ({ href: '/portfolio/case-studies/' + x.slug, name: x.slug === x.base ? 'The whole project' : KIND[x.slug.slice(x.base.length + 1)] }));
  const [ct, cp] = c.cta || ['Build your own growth machine.', ''];
  const l = split(ct.replace(/[.]$/, ''));
  const size = `--fit:${(100 / Math.max(...name.map(n => n.length)) * 1.62).toFixed(1)}`;
  const main = `<section class="on-black w-job k-open${stage ? '' : ' is-words'}" data-in style="${size}">
  <a class="k-back r-fade" href="/portfolio">${arrow}All work</a>
  <div class="k-open__words"><h1>${lines(...name)}</h1>${c.sub ? `<p class="k-sub r-fade" style="--i:2">${c.sub}</p>` : ''}</div>
  ${stage}
</section>
<section class="on-paper r-pad k-story">
  <div data-in><h2>${c.title === c.client ? lines('The', 'story' + dot) : heading(c.title)}</h2>
    <dl class="k-facts">${c.facts.map(([a, b], i) => `<div class="r-fade" style="--i:${i + 1}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
  <div class="k-body" data-in>${c.body.map((p, i) => `<p class="r-fade" style="--i:${i + 1}">${p}</p>`).join('')}
    <p class="k-tags r-fade" style="--i:${c.body.length + 1}">${c.tags.map(t => `<a href="${t.href}">${t.name}</a>`).join('')}</p></div>
</section>
${c.ships ? `<section class="on-black r-pad k-ships"><h2 class="r-h" data-in>${heading(c.ships.title)}</h2><ol>${c.ships.items.map(([t, p]) => `<li data-in><h3>${lines(t)}</h3><p class="r-fade" style="--i:1">${p}</p></li>`).join('')}</ol></section>` : ''}
${c.proof ? `<section class="on-red r-pad k-proof" data-in><h2>${heading(c.proof.title)}</h2><ul class="is-${c.proof.items.length}">${c.proof.items.map(([v, t], i) => `<li class="r-fade" style="--i:${i + 1}"><b>${v}</b><span>${t}</span></li>`).join('')}</ul></section>` : ''}
${c.extra.map((e, i) => extra(e, c, i)).join('\n')}
${pics.length || rest.length ? `<section class="on-paper r-pad k-gallery"><div class="k-more__top" data-in><h2 class="r-h">${heading(g.title)}</h2>${g.say ? `<p class="r-say r-fade" style="--i:2">${g.say}</p>` : ''}</div>${films(rest, c)}${pics.length ? `<div class="k-wall is-${Math.min(pics.length, 3)}">${pics.map(picture).join('')}</div>` : ''}</section>` : ''}
<section class="on-black r-pad h-reads k-next" data-in>
  <h2 class="r-h">${siblings.length ? lines('The rest', 'of the work' + dot) : lines('Keep', 'looking' + dot)}</h2>
  <div class="r-rows">${siblings.map((t, i) => `<a class="r-fade" style="--i:${i + 1}" href="${t.href}"><h3>${t.name}</h3>${arrow}</a>`).join('')}<a class="r-fade" style="--i:${siblings.length + 1}" href="${next.href}"><small>Next project</small><h3>${next.name}</h3>${arrow}</a></div>
</section>
${doors(l[0], l[1] || '', { bookLine: cp || undefined }).replace(/([?!])<b>\.<\/b>/, '$1')}`;
  return { path: `portfolio/case-studies/${c.slug}.html`, here: '/portfolio/' + c.slug, tone: 'dark', main, after: c.base === 'reservwise' ? html => html.replaceAll('the Revelation-built AI reservation platform', 'the Revelation-built budgeting app for income that moves') : undefined };
});
export default pages;
