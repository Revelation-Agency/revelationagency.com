// The 13 service pages. The drawings and wording live in scripts/service-pages/pages, the detail
// behind each step in scripts/site/depth.mjs. This file is the one layout they all share.
import { readdirSync } from 'node:fs';
import { lines, dot, arrow, doors, film, filmData, band, PILLARS } from '../shell.mjs';
import depth from '../depth.mjs';

const dir = new URL('../../service-pages/pages/', import.meta.url);
const all = PILLARS.flatMap(p => p.items.map(([name, href, slug]) => ({ name, href, slug, pillar: p })));
const plain = t => t.replace(/\.$/, '');
// One line beside each film. It says why to watch and never gives the ending away.
const HOOK = {
  websites: 'Is your website still working, or just still up?', apps: 'Every office has one spreadsheet only one person understands.',
  brand: 'Would a customer know you in a lineup?', design: 'Would a customer know you in a lineup?', video: 'People believe what they can see.',
  seo: 'The best shop in town is no use if nobody can find it.', social: 'What does your last post say about you?',
  'digital-ads': 'More budget is not always the answer.', nurture: 'The customer who loved you is the easiest one to lose.',
  outreach: 'Waiting for the phone is not a plan.', leadgen: 'A lead is only worth something if somebody answers it.',
  crm: 'If the system is hard to use, nobody will.', ai: 'Fast is easy. Fast and right takes rules.', assistant: 'Fifty people to call back and only one of you.',
};
const TONES = ['paper', 'black', 'red'];

const MOVE = ['rise', 'side', 'push', 'fold'];

const theater = (key, title, name) => `<section class="r-theater" data-in data-stop="slash">
  <div class="r-theater__words"><h2>${title}</h2><p class="r-say r-fade" style="--i:2">${HOOK[key]}</p></div>
  <div class="r-open">${film(key, { name })}</div>
</section>`;

function leaf(slug, src) {
  const me = all.find(s => s.slug === slug), deep = depth[slug];
  const find = k => src.main.find(p => p?.[k]);
  const { steps } = find('steps'), local = find('local')?.local, films = src.main.filter(p => p?.filmName);
  if (deep.steps.length !== steps.length) throw new Error(`${slug}: ${steps.length} steps but ${deep.steps.length} details`);
  const hero = src.main[0].replaceAll('data-cta-placement="leaf-hero"', 'data-cta-placement="service-top"').replace('<section class="sm-hero', '<section data-stop="glide" class="sm-hero');
  const light = /class="sm-hero is-(paper|white)/.test(hero);
  const work = src.main.find(p => typeof p === 'string' && p.includes('id="work"'));
  const title = f => `${f.filmName} in 60 seconds`;
  const main = [
    hero,
    theater(films[0].key ?? slug, lines('See it in', ['stamp', 'one minute' + dot]), title(films[0])),
    `<section class="p-road on-paper" id="steps" data-stop="push" data-in style="--steps:${steps.length}" aria-labelledby="road-title">
  <div class="p-road__top"><h2 id="road-title">${lines(['lock', 'How it <span class="r-cut">goes</span>.'])}</h2><p class="r-say r-fade" style="--i:1">${deep.road}</p></div>
  <ol>${steps.map((s, i) => `<li style="--n:${i}"><a href="#step-${i + 1}"><i${deep.steps[i].yes ? ' class="is-yes"' : ''} aria-hidden="true"></i><h3>${plain(s.t)}</h3>${deep.steps[i].yes ? '<small>You say yes</small>' : ''}</a></li>`).join('')}</ol>
</section>`,
    `<ol class="r-stack" aria-label="Each step up close">${steps.map((s, i) => `<li class="r-sheet-card p-step on-${TONES[i % 3]}" id="step-${i + 1}" data-stop="${MOVE[i % 4]}" data-in style="--n:${Math.min(i, 3)}">
  <div class="p-step__words"><span class="p-step__no" aria-hidden="true">${i + 1}</span><h3>${plain(s.t)}</h3><p>${s.p}</p>
  <dl><div><dt>You get</dt><dd>${deep.steps[i].get}</dd></div><div><dt>${deep.steps[i].yes ? 'Your yes' : 'Your part'}</dt><dd>${deep.steps[i].you}</dd></div></dl></div>
  ${s.pic}
</li>`).join('\n')}</ol>`,
    films[1] ? theater(films[1].key, lines('Meet your', ['build', 'sales assistant' + dot]), title(films[1])) : '',
    find('band') ? band(find('band').band) : '',
    `<section class="p-get on-paper" data-stop="fold" data-in><h2>${lines(['stamp', 'What'], 'you <span class="r-cut">get</span>.')}</h2><ul>${find('get').get.map((g, i) => `<li class="r-fade" style="--i:${i}">${g}</li>`).join('')}</ul></section>`,
    work.replace(/class="sm-work is-\w+"/, 'data-stop="open" data-in class="sm-work is-ink"').replaceAll('<figure class="sm-tour" data-in>', '<figure class="sm-tour" data-rest data-in>'),
    `<section class="p-more on-red" data-stop="slash" data-in><h2 data-in>${lines(['lock', 'Works well'], ['', 'with' + dot])}</h2><ul class="s-films">${deep.more.map((k, i) => { const o = all.find(s => s.slug === k); return `<li data-in style="--i:${i}">${film(k, { size: 'small', name: `${o.name} in one minute` })}<a class="s-films__row" href="${o.href}"><h3>${o.name}</h3>${arrow}</a></li>`; }).join('')}</ul></section>`,
  ].filter(Boolean).join('\n\n');
  const body = `<div class="sm">\n${main}\n</div>\n${doors()}${local ? `
<!-- RA-LOCAL-SERVICE-LINKS-START -->
<section class="p-local" aria-label="${local.name} by city"><p>${local.name} in Clovis and Fresno. We're based in Clovis and work with owners across the Central Valley and around the country.</p><nav><a href="/locations/clovis-ca/${local.path}">Clovis</a><a href="/locations/fresno-ca/${local.path}">Fresno</a></nav></section>
<!-- RA-LOCAL-SERVICE-LINKS-END -->` : ''}`;
  return { path: `services/${src.path}.html`, here: me.href, cls: 'is-leaf', steps: true, tone: light ? 'light' : /class="sm-hero is-red/.test(hero) ? 'red' : 'dark', main: body,
    headExtra: films.map(f => filmData(f.key ?? slug, title(f))).join('\n') + (src.css ? `\n<style>${src.css.trim()}</style>` : '') };
}

export default await Promise.all(readdirSync(dir).sort().map(async file => leaf(file.replace('.mjs', ''), (await import(new URL(file, dir))).default)));
