// Locations, The Reveal, the three portfolio shelves, hosting and the not-found page.
import { readFileSync } from 'node:fs';
import { lines, dot, arrow, cta, more, doors, band, film, esc, PILLARS } from '../shell.mjs';
import { faq } from '../parts.mjs';
import { split } from './cases.mjs';

const read = f => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const LOC = read('../locations.json'), POSTS = read('../posts.json'), PROJECTS = read('../projects.json');
const stop = s => /[?!]$/.test(s) ? s : s.replace(/[.]$/, '') + dot;
const heading = s => { const l = split(s); l[l.length - 1] = stop(l[l.length - 1]); return lines(...l); };
const closing = ([t, p]) => { const l = split(t.replace(/[.]$/, '')); return doors(l[0], l[1] || '', { bookLine: p }).replace(/([?!])<b>\.<\/b>/, '$1'); };
const tile = href => PROJECTS.find(x => x.href === href);
const proof = (list, title = ['Work we', 'can show you' + dot]) => `<section class="on-paper r-pad l-proof"><h2 class="r-h" data-in>${lines(...title)}</h2><div class="l-proof__row">${list.map((x, i) => `<a href="${x.href}" data-in style="--i:${i}"><span class="l-proof__pic"><img src="${tile(x.href)?.pic}" width="560" height="350" alt="" loading="lazy" decoding="async"></span><h3>${x.name}</h3><p>${x.say}</p></a>`).join('')}</div><p class="l-more">${more('See all the work', '/portfolio')}</p></section>`;

/* ---------- Locations ---------- */
const FILM = { branding: 'brand', 'web-design': 'websites', seo: 'seo', 'google-ads': 'digital-ads', 'social-media': 'social', 'video-production': 'video' };
const ABOUT = { branding: 'Would a customer know you in a lineup?', 'web-design': 'Is your website still working, or just still up?', seo: 'The best shop in town is no use if nobody can find it.', 'google-ads': 'More budget is not always the answer.', 'social-media': 'What does your last post say about you?', 'video-production': 'People believe what they can see.' };
const town = path => path.split('/')[1].replace(/-ca.*/, '').replace(/^./, c => c.toUpperCase());
const LL = { Clovis: [62, 41], Fresno: [57, 47], Madera: [40, 24], Visalia: [80, 78] };
// A plain drawing of the four towns down Highway 99, the office marked with the slash.
const map = here => `<svg class="l-map" viewBox="0 0 120 100" role="img" aria-label="Clovis, Fresno, Madera and Visalia down the Central Valley"><path class="l-map__road" pathLength="1" d="M22 4 40 24 57 47 66 58 80 78 92 97"/><path class="l-map__spur" pathLength="1" d="M57 47 62 41"/>${Object.entries(LL).map(([n, [x, y]], i) => `<g class="${n === here ? 'is-here' : ''}" style="--i:${i}"><path d="M${x - 2} ${y + 2.6}h3.4l1.6-5.2h-3.4z"/><text x="${x + (n === 'Fresno' || n === 'Madera' ? -4 : 5)}" y="${y + 2}" text-anchor="${n === 'Fresno' || n === 'Madera' ? 'end' : 'start'}">${n}</text></g>`).join('')}</svg>`;

const places = LOC.map(l => {
  const index = l.path === 'locations/index.html', leaf = l.path.split('/').length > 2, key = leaf ? l.path.split('/').pop().slice(0, -5) : '', t = index ? '' : town(l.path);
  const intro = l.intro && { ...l.intro, link: l.intro.paras.find(p => /^<a /.test(p)), paras: l.intro.paras.filter(p => !/^<a /.test(p)) };
  const main = `<section class="on-black l-open" data-in>
  <div><h1>${heading(l.h1)}</h1><p class="r-say r-fade" style="--i:2">${l.say}</p><div class="r-acts r-fade" style="--i:3">${cta('Start a conversation', { at: 'leaf-hero' })}<a class="r-btn is-line" href="${leaf ? `/locations/${l.path.split('/')[1]}` : index ? '/services' : '/locations'}">${leaf ? `All services in ${t}` : index ? 'See all services' : 'All locations'}${arrow}</a></div></div>
  ${map(t || 'Clovis')}
</section>
${intro ? `<section class="on-paper r-pad k-more" data-in><div class="k-more__top"><h2 class="r-h">${heading(intro.title)}</h2><div class="r-fade" style="--i:2">${intro.paras.map(p => `<p class="r-say">${p}</p>`).join('')}${intro.link ? `<p class="k-links">${intro.link.replace(/ ?→/, arrow).replace('<a ', '<a class="r-link" ')}</p>` : ''}</div></div></section>` : ''}${l.local ? `<section class="on-red r-pad k-ships"><div class="k-more__top" data-in><h2 class="r-h">${heading(l.local.title)}</h2><div class="r-fade" style="--i:2">${l.local.paras.map(p => `<p class="r-say">${p}</p>`).join('')}</div></div><ol>${l.local.items.map(([h, p]) => `<li data-in><h3>${lines(h)}</h3><p class="r-fade" style="--i:1;color:#fff">${p}</p></li>`).join('')}</ol></section>` : ''}
${leaf ? `<section class="r-theater" data-in><div class="r-theater__words"><h2>${heading('One minute, one idea')}</h2><p class="r-say r-fade" style="--i:2">${ABOUT[key]}</p></div><div class="r-open">${film(FILM[key])}</div></section>` : ''}
${index ? `<section class="on-paper r-pad"><div class="l-towns r-rows">${l.cities.map(([name, say, href]) => `<a href="${href}" data-in><h3>${name}</h3><p>${say}</p>${arrow}</a>`).join('')}</div></section>` : ''}
${l.handle ? `<section class="on-black r-pad k-ships"><div class="k-more__top" data-in><h2 class="r-h">${heading(l.handle.title)}</h2><p class="r-say r-fade" style="--i:2">${l.handle.say}</p></div><ol>${l.handle.items.map(([h, p]) => `<li data-in><h3>${lines(h)}</h3><p class="r-fade" style="--i:1">${p}</p></li>`).join('')}</ol></section>` : ''}
${l.process ? `<section class="on-paper r-pad l-steps"><h2 class="r-h" data-in>${heading(l.process.title)}</h2><ol class="k-funnel is-3">${l.process.items.map(([h, p], i) => `<li data-in style="--i:${i}"><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>` : ''}
${l.links ? `<section class="${leaf ? 'on-red' : 'on-black'} r-pad h-reads" data-in><h2 class="r-h">${heading(l.links.title)}</h2><div class="r-rows">${l.links.items.map(([n, p, href], i) => `<a class="r-fade" style="--i:${i + 1}" href="${href}">${p ? `<small>${p}</small>` : ''}<h3>${n.replace(/ in \w+$/, '')}</h3>${arrow}</a>`).join('')}</div></section>` : ''}
${l.proof ? proof(l.proof) : ''}
${leaf || index ? '' : `<section class="r-theater" data-in><div class="r-theater__words"><h2>${heading('Revelation in one minute')}</h2></div><div class="r-open">${film('whole', { name: 'Revelation Agency in one minute' })}</div></section>`}
${l.faq ? faq(split(l.faq.title.replace(/[.]$/, '')).map((x, i, a) => i === a.length - 1 ? x + dot : x), '', l.faq.items).replace('<p class="r-say r-fade" style="margin-top:1.4em"></p>', '<p class="r-say r-fade l-at" style="--i:2">55 Shaw Ave. #201<br>Clovis, CA 93612<br><a href="tel:+15592017039">(559) 201-7039</a></p>') : ''}
${closing(l.cta.map((x, i) => i ? x : x.replace(/\bseo\b/, 'SEO').replace(/google ads/i, 'Google Ads')))}`;
  return { path: l.path, here: '/locations', tone: 'dark', main, questions: l.faq?.items };
});

/* ---------- The Reveal ---------- */
const kind = t => ({ 'Sales Systems': 'sales' })[t] || t.toLowerCase();
const POSTFILM = { 'revelation-agency-is-now-live': 'whole', 'why-ai-answer-engines-are-rewriting-the-seo-playbook': 'seo', 'video-is-no-longer-optional-its-infrastructure': 'video', 'the-paid-ads-playbook-is-dead': 'digital-ads', 'your-brand-isnt-what-you-say-it-is': 'brand', 'the-website-is-still-your-most-important-real-estate': 'websites', 'why-social-media-reach-is-a-vanity-metric': 'social', 'what-gohighlevel-actually-does': 'crm', 'outsourcing-your-marketing-isnt-a-shortcut': 'nurture', 'the-ai-content-trap': 'ai' };
const [first, ...others] = POSTS.filter(p => p.slug !== 'straight-answers').concat(POSTS.filter(p => p.slug === 'straight-answers'));
const TAGS = ['Branding', 'Marketing', 'Sales Systems', 'Announcements', 'FAQ'];
const reveal = { path: 'the-reveal/index.html', here: '/the-reveal', tone: 'dark', main: `<section class="on-black v-open" data-in>
  <h1><span class="r-rise">The</span> <span class="a-word__cover">Reveal${dot}</span></h1><p class="r-say r-fade" style="--i:3">Branding. Marketing. Sales Systems. We do the work, show the receipts and explain the operating logic.</p>
</section>
<section class="on-red v-lead" data-in><a href="/the-reveal/${first.slug}"><small>${first.tag} · ${first.read}</small><h2>${heading(first.title)}</h2><p class="r-say r-fade" style="--i:2">${first.sub}</p><span class="r-link r-fade" style="--i:3">Read it${arrow}</span></a></section>
<section class="on-paper w-index v-list" data-in>
  <div class="w-tabs" role="group" aria-label="Pick a subject"><button type="button" data-filter="all" aria-pressed="true">All</button>${TAGS.map(t => `<button type="button" data-filter="${kind(t)}" aria-pressed="false">${t === 'FAQ' ? 'Questions' : t}</button>`).join('')}</div>
  <div class="w-list">${[first, ...others].map(p => `<a href="/the-reveal/${p.slug}" data-kind="${kind(p.tag)}" data-cat=""><h3>${p.title}</h3><p><small>${p.tag === 'FAQ' ? 'Questions' : p.tag} · ${p.read}</small>${p.sub}</p>${arrow}</a>`).join('')}</div>
</section>
${closing(["Ready to talk strategy? Let's go.", "Bring the real constraint. Get a direct read on what's breaking the connected system and what should move next."])}` };

const posts = POSTS.map((p, n) => {
  const next = POSTS[(n + 1) % POSTS.length], f = POSTFILM[p.slug];
  const body = p.body.map(([tag, html]) => tag === 'ul' || tag === 'ol' ? `<${tag}>${html.map(x => `<li>${x}</li>`).join('')}</${tag}>` : tag === 'blockquote' ? `</div><blockquote class="on-red" data-in><p class="r-fade">${html.replace(/^["“]|["”]$/g, '')}</p></blockquote><div class="v-text">` : tag[0] === 'h' ? `<h2 data-in>${html}</h2>` : `<p>${html}</p>`).join('\n');
  // The film sits after the first part of the article.
  let k = 0; const withFilm = f ? body.replace(/<h2 data-in>/g, m => ++k === 2 ? `</div><div class="v-film" data-in><div class="r-open">${film(f, f === 'whole' ? { name: 'Revelation Agency in one minute' } : {})}</div></div><div class="v-text">${m}` : m) : body;
  return { path: `the-reveal/${p.slug}.html`, here: '/the-reveal/' + p.slug, tone: 'dark', main: `<article class="on-paper v-post">
  <header class="on-black" data-in><a class="k-back r-fade" href="/the-reveal">${arrow}The Reveal</a><h1${p.title.length > 58 ? ' class="is-long"' : ''}>${heading(p.title)}</h1><div class="r-fade" style="--i:2"><p class="r-say">${p.sub}</p><small>${p.tag === 'FAQ' ? 'Questions' : p.tag} · ${p.read}</small></div></header>
  <div class="v-text">${withFilm}</div>
</article>
<section class="on-black r-pad h-reads" data-in><h2 class="r-h">${lines('Keep', 'going' + dot)}</h2><div class="r-rows">${p.service ? `<a class="r-fade" style="--i:1" href="${p.service.href}"><small>${p.service.say}</small><h3>${p.service.name}</h3>${arrow}</a>` : ''}<a class="r-fade" style="--i:2" href="/the-reveal/${next.slug}"><small>Read next</small><h3>${next.title}</h3>${arrow}</a></div></section>
${closing(p.cta)}` };
});

/* ---------- Portfolio shelves ---------- */
const SHELF = {
  branding: ['Branding', 'The brand, built to live.', 'Websites, Apps, Brand Identity, Design and Video. The surfaces where the market meets the business.', 'websites'],
  marketing: ['Marketing', 'Demand, earned with clarity.', 'SEO / AI Answers, Social Media, Digital Advertising and Customer Nurture, connected to a measurable next step.', 'seo'],
  sales: ['Sales Systems', 'Attention, moved toward revenue.', 'Outreach, Lead Gen Ads, CRMs / Sales Tools and AI Automation Systems, built so demand has somewhere disciplined to go.', 'crm'],
};
const shelves = Object.entries(SHELF).map(([k, [name, title, say, f]]) => {
  const list = PROJECTS.filter(p => p.kinds.split(' ').includes(k));
  return { path: `portfolio/${k}.html`, here: '/portfolio/' + k, tone: k === 'marketing' ? 'red' : 'dark', main: `<section class="${k === 'marketing' ? 'on-red' : 'on-black'} l-open is-shelf" data-in><div><h1>${lines(name, 'work' + dot)}</h1><p class="r-say r-fade" style="--i:2">${say}</p><div class="r-acts r-fade" style="--i:3">${cta('Start a growth conversation', { at: 'portfolio-pillar-hero' })}<a class="r-btn is-line" href="/services/${k}">About ${name}${arrow}</a></div></div>
  <div class="l-fan" aria-hidden="true">${list.filter(p => p.pic).slice(0, 6).map((p, i) => `<img style="--i:${i}" src="${p.pic}" width="560" height="350" alt="" decoding="async">`).join('')}</div></section>
<section class="on-paper w-index"><h2 class="r-h" data-in>${heading(title)}</h2><div class="w-list">${list.map(p => `<a href="${p.href}"><h3>${esc(p.name)}</h3><p>${esc(p.say)}</p><span class="w-list__pic"><img src="${p.pic || '/assets/site/mark.webp'}" alt="" loading="lazy" decoding="async"${p.pic ? '' : ' style="width:38%;height:auto;object-fit:contain"'}></span></a>`).join('')}</div></section>
<section class="r-theater" data-in><div class="r-theater__words"><h2>${heading('One minute, one idea')}</h2></div><div class="r-open">${film(f)}</div></section>
<section class="on-black r-pad h-reads" data-in><h2 class="r-h">${lines('The rest', 'of the work' + dot)}</h2><div class="r-rows">${PILLARS.filter(p => !p.href.endsWith('/' + k)).map((p, i) => `<a class="r-fade" style="--i:${i + 1}" href="/portfolio/${p.href.split('/').pop()}"><h3>${p.name} work</h3>${arrow}</a>`).join('')}<a class="r-fade" style="--i:3" href="/portfolio"><h3>Everything</h3>${arrow}</a></div></section>
${doors('Want work', 'like this?').replace('this?<b>.</b>', 'this?')}` };
});

/* ---------- Hosting ---------- */
const PLANS = [
  ['Starter', 25, '', ['Fast and reliable web hosting', 'Free SSL certificate']],
  ['Essential', 50, 'Starter', ['Weekly automated backups', 'One-click site restoration']],
  ['Secured', 75, 'Essential', ['24/7 security monitoring', 'Malware scanning and removal']],
  ['Managed', 100, 'Secured', ['Monthly WordPress and plugin updates', 'Compatibility checks after updates'], 'Most popular'],
  ['ProCare', 150, 'Managed', ['Monthly functionality review', 'Basic troubleshooting and support', 'Content and styling updates'], 'Best value'],
];
const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 13l7 7L22 4"/></svg>';
const hosting = { path: 'web-hosting.html', here: '/services/branding/websites-landing-pages', tone: 'dark', main: `<section class="on-black l-open" data-in><div><h1>${lines('Your site is live.', `Keep it <span class="r-cut">that way</span>.`)}</h1><p class="r-say r-fade" style="--i:2">Hosting isn't a commodity line item. It decides whether your site stays fast, secure and working after launch, or quietly decays into a liability. Five tiers, actively managed.</p><div class="r-acts r-fade" style="--i:3"><a class="r-btn" href="#hosting-plans">See the plans${arrow}</a><a class="r-btn is-line" href="/booking" data-booking-open="1">Not sure which tier?${arrow}</a></div></div>
  <div class="t-up" aria-hidden="true"><i></i><b>Up</b><span></span></div></section>
<section class="on-paper r-pad a-rules"><h2 class="r-h" data-in>${lines('What unmanaged', 'hosting costs you' + dot)}</h2><ol>${[['Unprotected sites are active targets', "A WordPress site without security monitoring gets probed within hours of going live. Unpatched plugins are the most common attack vector, and most breaches are silent. You won't know until the damage is already done."], ['Outdated software breaks quietly', "Plugin and core updates aren't optional maintenance. They're security and compatibility patches. Skipping them creates conflicts that degrade your site, often weeks before anyone notices something is wrong."], ['No backup means no recovery', 'One failed update, one compromised credential, one accidental deletion, and the site is gone. Rebuilding from scratch costs multiples of what a backup plan would have cost.']].map(([t, p]) => `<li data-in><h3>${lines(t)}</h3><p class="r-fade" style="--i:1">${p}</p></li>`).join('')}</ol></section>
<section class="on-black r-pad t-plans" id="hosting-plans"><div class="k-more__top" data-in><h2 class="r-h">${lines('Five tiers.', 'One built for you' + dot)}</h2><p class="r-say r-fade" style="--i:2">Every plan is actively managed infrastructure, not resold shared hosting. Pick the coverage that matches your site's risk and maintenance needs.</p></div>
  <ol data-in>${PLANS.map(([n, price, up, list, note], i) => `<li class="${note === 'Most popular' ? 'is-red' : ''}" style="--i:${i}">${note ? `<small>${note}</small>` : ''}<h3>${n}</h3><p class="t-price">$${price}<span>/ mo</span></p>${up ? `<p>Everything in ${up}, plus</p>` : '<p>The basics, done right</p>'}<ul>${list.map(x => `<li>${tick}${x}</li>`).join('')}</ul><a class="r-btn${note === 'Most popular' ? ' is-white' : ' is-line'}" href="/contact?plan=${n.toLowerCase()}-hosting" aria-label="Choose ${n} Hosting at $${price} per month">Choose ${n}</a></li>`).join('')}</ol>
  <p class="r-say t-note">All plans billed monthly. No contracts. Cancel anytime. Not sure which tier you need? <a href="/booking" data-booking-open="1">Book a free 30-minute session</a> and we'll tell you exactly what fits.</p></section>
${faq(['Quick answers', 'before you commit' + dot], '', [
  ["What's the difference between this and shared hosting?", ['Shared hosting pools thousands of sites on the same server, with generic config and zero active management. Our plans are provisioned specifically for your site. Resources, updates, monitoring and backups are handled by us, not outsourced to a support queue.']],
  ['Do I need my own domain?', ['Yes. You keep full ownership of your domain. We point your DNS to the hosting environment. If you ever leave, the domain stays with you and the site is exported on clean handoff.']],
  ['Can I switch tiers later?', ['Yes. Upgrade or downgrade any month. Most clients start at Starter or Essential and move to Managed once the business relies on the site for lead flow. ProCare is for teams that want us treating the site like an active asset: ongoing content edits, troubleshooting and monthly reviews.']],
  ['What happens if the site breaks?', ['From Essential up, every plan includes automated backups and one-click restoration. From Secured, 24/7 monitoring catches malware and intrusions. From Managed, we handle core and plugin updates and compatibility checks so most "breaks" never happen in the first place.']],
  ['Is this only for sites Revelation built?', ["No. We host sites we've built, migrated or inherited. If your current host is a mess and you want to move, <a href=\"/contact\">send us a brief</a>. We'll quote migration separately and onboard into whichever tier makes sense."]]]).replace('<p class="r-say r-fade" style="margin-top:1.4em"></p>', '')}
${doors('Stop treating hosting', 'like a checkbox', { bookLine: "On the 30-minute call, we'll tell you which tier fits your site, honestly, even if that's Starter. No upsell script." })}` };

const lost = { path: '404.html', here: '', tone: 'dark', main: `<section class="on-black t-lost" data-in><h1><span class="a-word__cover">Page not<br>found${dot}</span></h1><div><p class="r-say r-fade" style="--i:3">It may have moved, been renamed, or never been here at all. No problem.</p><div class="r-acts r-fade" style="--i:4"><a class="r-btn" href="/">Back to home${arrow}</a><a class="r-btn is-line" href="/booking" data-booking-open="1">Book a strategy call${arrow}</a></div>
<nav class="t-links r-fade" style="--i:5" aria-label="Quick links">${[['Services', '/services'], ['Portfolio', '/portfolio'], ['About', '/about'], ['The Reveal', '/the-reveal'], ['Questions', '/faq'], ['Contact', '/contact']].map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}</nav></div></section>` };

export default [...places, reveal, ...posts, ...shelves, hosting, lost];
