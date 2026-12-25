// The shared frame for the rebuilt pages: head, menu, footer and the pieces every page uses.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import videos from '../service-pages/videos.mjs';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const VER = '20261225r6';
export const esc = s => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const PILLARS = [
  { name: 'Branding', href: '/services/branding', line: 'Look clear and professional.', items: [
    ['Websites', '/services/branding/websites-landing-pages', 'websites'],
    ['Apps', '/services/branding/apps-digital-products', 'apps'],
    ['Brand Identity', '/services/branding/brand-strategy-identity', 'brand'],
    ['Design', '/services/branding/design', 'design'],
    ['Video', '/services/branding/video-visual-content', 'video']] },
  { name: 'Marketing', href: '/services/marketing', line: 'Reach and nurture customers.', items: [
    ['SEO / AI Answers', '/services/marketing/seo-ai-visibility', 'seo'],
    ['Social Media', '/services/marketing/social-media', 'social'],
    ['Digital Advertising', '/services/marketing/digital-ads', 'digital-ads'],
    ['Customer Nurture', '/services/marketing/email-lifecycle-marketing', 'nurture']] },
  { name: 'Sales Systems', href: '/services/sales', line: 'Create and manage opportunities.', items: [
    ['Outreach', '/services/sales/lead-generation-outreach', 'outreach'],
    ['Lead Gen Ads', '/services/sales/lead-gen-ads', 'leadgen'],
    ['CRMs / Sales Tools', '/services/sales/crm-sales-infrastructure', 'crm'],
    ['AI Automation Systems', '/services/sales/ai-automation-systems', 'ai']] },
];

/* ---------- Head ---------- */
// Titles, descriptions, sharing details and search data stay exactly as they were. They are read from
// the page itself, so running the build again never loses them. To change a description, put the new
// one in descriptions.json. Questions added to a page's words are added to its search data too.
const DESCRIPTIONS = JSON.parse(readFileSync(new URL('descriptions.json', import.meta.url), 'utf8'));
const addQuestions = (script, items) => {
  const [open, json, close] = script.match(/^(<script[^>]*>)([\s\S]*)(<\/script>)$/).slice(1), data = JSON.parse(json);
  if (data['@type'] !== 'FAQPage') return script;
  const plain = t => t.replace(/<[^>]+>/g, ''), have = data.mainEntity.map(q => q.name);
  const missing = items.filter(([q]) => !have.includes(plain(q)));
  if (!missing.length) return script;
  data.mainEntity.push(...missing.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: a.map(plain).join(' ') } })));
  return `${open}\n${JSON.stringify(data, null, 2)}\n${close}`;
};
const pick = (html, rx) => [...html.matchAll(rx)].map(m => m[0]);
export function meta(path, questions) {
  let html = readFileSync(root + path, 'utf8');
  html = html.slice(0, html.indexOf('</head>') > 0 ? html.indexOf('</head>') : undefined);
  const keep = [
    ...pick(html, /<title>[\s\S]*?<\/title>/g),
    ...pick(html, /<meta\s+(?:name|property)="(?:description|robots|keywords|author|geo[^"]*|og:[^"]*|twitter:[^"]*|article:[^"]*)"[^>]*>/g),
    ...pick(html, /<link\s+rel="(?:canonical|alternate)"[^>]*>/g),
  ];
  // Films add their own search data below, so older film entries are left behind.
  const data = pick(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/g).filter(s => !/"@type":\s*"VideoObject"/.test(s));
  const say = DESCRIPTIONS[path];
  const tags = say ? keep.map(t => /(?:name|property)="(?:og:|twitter:)?description"/.test(t) ? t.replace(/content="[^"]*"/, () => `content="${say}"`) : t) : keep;
  return [...new Set(tags), ...new Set(questions ? data.map(s => addQuestions(s, questions)) : data)].join('\n');
}

export const head = (path, extra = '', questions, metadata, motionVer = VER) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${metadata ?? meta(path, questions)}
<meta name="theme-color" content="#0c0c0c">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Revelation">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/webfonts/bebas.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/webfonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js','sm-wait');setTimeout(function(){document.documentElement.classList.remove('sm-wait')},2500)</script>
<link rel="stylesheet" href="/assets/css/svc-motion.css?v=${VER}">
<link rel="stylesheet" href="/assets/site/site.css?v=${VER}">
<script src="/assets/js/svc-motion.js?v=${motionVer}" defer></script>
<script src="/assets/site/site.js?v=${VER}" defer onerror="document.documentElement.classList.remove('js')"></script>
${extra}
</head>`;

/* ---------- Small pieces ---------- */
export const arrow = '<svg class="r-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21 21 3M5 3h16v16"/></svg>';
export const dot = '<b>.</b>';
// A headline in lines. Each line rises on its own beat.
// Give a line as [how, words] and its letters act the words out, on pages that load steps.js:
// build, grow, lock, stamp or sag. The moves live in assets/site/steps.css.
export const lines = (...rows) => rows.map((row, i) => {
  const [how, words] = Array.isArray(row) ? row : ['', row];
  return `<span class="r-rise"${how ? ` data-letters="${how}"` : ''} style="--i:${i}${how && !i ? ';--wait:.2s' : ''}">${words}</span>`;
}).join(' ');
export const cta = (words = 'Start a growth conversation', o = {}) => `<a class="r-btn ${o.cls || ''}" href="${o.href || '/booking'}"${(o.href || '/booking') === '/booking' ? ` data-cta="primary" data-cta-placement="${o.at || 'page'}" data-booking-open="1"` : ''}>${words}${arrow}</a>`;
export const more = (words, href) => `<a class="r-link" href="${href}">${words}${arrow}</a>`;

/* ---------- Films ---------- */
const FILM = {
  brand: { name: 'Revelation Agency', src: 'https://www.youtube.com/watch?v=PyXmqZVwYMA', file: '/assets/video/services/story-whole-v3.mp4', cover: 'brand', date: '2026-12-24',
    description: 'Why a business needs its brand, its marketing and its sales to work as one system, told in one minute.' },
};
const COVER = { websites: 'websites', apps: 'apps', brand: 'branding', design: 'branding', video: 'video', seo: 'search', social: 'social', 'digital-ads': 'ads', nurture: 'email', outreach: 'outreach', leadgen: 'leads', crm: 'crm', ai: 'ai', assistant: 'sales' };
export function filmOf(key) {
  if (key === 'whole') return FILM.brand;
  const v = videos[key];
  return { ...v, cover: COVER[key], date: v.uploadDate };
}
const NAME = { websites: 'Websites', apps: 'Apps', brand: 'Brand identity', design: 'Design', video: 'Video', seo: 'Search', social: 'Social media', 'digital-ads': 'Digital advertising', nurture: 'Customer nurture', outreach: 'Outreach', leadgen: 'Lead gen ads', crm: 'CRM', ai: 'AI automation', assistant: 'The sales assistant' };
const youtube = src => src.match(/[?&]v=([\w-]{11})/)?.[1];
// A film is a plain link first, so it still opens if the player can't run. site.js turns it into a player.
export function film(key, { name, size = 'big', eager = false, words = '' } = {}) {
  const f = filmOf(key), id = youtube(f.src), title = name || f.name || `${NAME[key]} in one minute`;
  return `<a class="r-film is-${size}" href="${id ? `https://www.youtube.com/watch?v=${id}` : f.src}" target="_blank" rel="noopener" data-film-play data-title="${esc(title)}"${id ? ` data-youtube="${id}"` : ''} data-file="${f.file || f.src}" aria-label="Play the film: ${esc(title)}">
<span class="r-film__pic"><img src="/assets/site/film/${f.cover}${size === 'big' ? '' : '-s'}.webp" width="${size === 'big' ? 1280 : 640}" height="${size === 'big' ? 720 : 360}" alt="" ${eager ? '' : 'loading="lazy" '}decoding="async"><i class="r-play" aria-hidden="true"></i></span>${words ? `<span class="r-film__words">${words}</span>` : ''}</a>`;
}
export function filmData(key, name) {
  const f = filmOf(key), id = youtube(f.src), url = p => p.startsWith('http') ? p : 'https://www.revelationagency.com' + p;
  if (!f.date) return '';
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'VideoObject', name: name || f.name || `${NAME[key]} in one minute`, description: f.description,
    thumbnailUrl: url(`/assets/site/film/${f.cover}.webp`), uploadDate: f.date, ...(id ? { embedUrl: `https://www.youtube-nocookie.com/embed/${id}` } : { contentUrl: url(f.src) }) }).replaceAll('<', '\\u003c')}</script>`;
}

/* ---------- Devices ---------- */
const W = '/assets/site/work';
export const pic = (key, kind, alt = '', o = {}) => `<img src="${W}/${key}-${kind}${o.top ? '-top' : ''}.webp" alt="${esc(alt)}" ${o.eager ? '' : 'loading="lazy" '}decoding="async" width="${kind === 'computer' ? (o.top ? 720 : 1200) : (o.top ? 330 : 440)}" height="${kind === 'computer' ? (o.top ? 450 : 3600) : (o.top ? 680 : 3400)}">`;
export const laptop = (key, name) => `<div class="r-laptop"><div class="r-screen">${pic(key, 'computer', `${name} website on a computer`)}</div></div>`;
export const mobile = (key, name) => `<div class="r-mobile"><div class="r-screen">${pic(key, 'phone', `${name} website on a phone`)}</div></div>`;
export const monitor = inner => `<div class="r-monitor"><div class="r-screen">${inner}</div></div>`;

export const band = (a, b) => `<section class="r-band" data-in aria-hidden="true">${[a, b].filter(Boolean).map((row, n) => { const run = row.map(w => `<span>${w}</span>`).join('') ; const even = row.length % 2 ? run + run : run; const more = run => run.replaceAll('<span>', '<span class="is-more">'); return `<div class="${n ? 'is-back' : ''}"><p>${run}${more(even.slice(run.length) + even)}</p><p>${even}${even}</p></div>`; }).join('')}</section>`;

/* ---------- Menu ---------- */
export function header(here = '') {
  const cur = p => here === p || (p !== '/' && here.startsWith(p + '/')) ? ' aria-current="page"' : '';
  return `<a class="r-skip" href="#main">Skip to content</a>
<header class="r-mast" id="ra-nav">
  <a class="r-mark" href="/" aria-label="Revelation Agency home"><img src="/assets/site/mark.webp" width="400" height="297" alt=""></a>
  <nav id="r-nav" aria-label="Main">
    <div class="r-has"><a href="/services"${cur('/services')}>Services</a><button type="button" aria-label="Show all services" aria-expanded="false" aria-controls="r-sheet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button></div>
    <div class="r-sheet" id="r-sheet"><div>
${PILLARS.map(p => `      <section><a class="r-sheet__top" href="${p.href}">${p.name}</a><p>${p.line}</p><ul>${p.items.map(([n, h]) => `<li><a href="${h}"${cur(h)}>${n}</a></li>`).join('')}</ul></section>`).join('\n')}
    </div></div>
    <a href="/portfolio"${cur('/portfolio')}>Portfolio</a>
    <a href="/about"${cur('/about')}>About</a>
    <a href="/the-reveal"${cur('/the-reveal')}>The Reveal</a>
    <a href="/contact"${cur('/contact')}>Contact</a>
  </nav>
  <a class="r-talk" href="/booking" data-cta="primary" data-cta-placement="menu" data-booking-open="1"><span>Start a growth conversation</span><span>Start here</span></a>
  <button class="r-menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="r-nav"><i></i><i></i></button>
</header>`;
}

/* ---------- Footer ---------- */
export const footer = `<footer class="r-foot">
  <div class="r-foot__top">
    <a class="r-foot__mark" href="/" aria-label="Revelation Agency home"><img src="/assets/site/mark.webp" width="400" height="297" alt="" loading="lazy"></a>
    <p>We help with Marketing &amp; Sales.</p>
    <form class="r-mini ra-footer__miniform" data-booking-url="/booking" novalidate>
      <h2>Let's connect${dot}</h2>
      <label><span>Your name</span><input type="text" name="name" autocomplete="name" required maxlength="80"></label>
      <label><span>Phone number</span><input type="tel" name="phone" autocomplete="tel" required maxlength="30"></label>
      <button class="r-btn" type="submit">Start the conversation${arrow}</button>
      <p class="ra-footer__miniform-status" role="status" aria-live="polite"></p>
    </form>
  </div>
  <div class="r-foot__links">
${PILLARS.map(p => `    <section><h2><a href="${p.href}">${p.name}</a></h2><ul>${p.items.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></section>`).join('\n')}
    <section><h2>Connect</h2><ul><li><a href="/portfolio">Portfolio</a></li><li><a href="/about">About</a></li><li><a href="/the-reveal">The Reveal</a></li><li><a href="/faq">Questions</a></li><li><a href="/contact">Contact</a></li></ul></section>
    <section><h2>Clovis, California</h2><ul><li>55 Shaw Ave. #201<br>Clovis, CA 93612</li><li><a href="tel:+15592017039">(559) 201-7039</a></li><li><a href="mailto:connect@revelationagency.com">connect@revelationagency.com</a></li></ul></section>
  </div>
  <div class="r-foot__end"><p>&copy; <span data-ra-current-year>2026</span> Revelation Agency</p><p><a href="/privacy">Privacy</a> <a href="/sms-terms">Text terms</a></p><p><a href="https://www.linkedin.com/company/reviiiagency" target="_blank" rel="noopener">LinkedIn</a> <a href="https://www.instagram.com/revelation.agency/" target="_blank" rel="noopener">Instagram</a> <a href="https://www.facebook.com/revelationagency/" target="_blank" rel="noopener">Facebook</a></p><a href="#top">Back to top <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22V2M3 11l9-9 9 9"/></svg></a></div>
</footer>`;

export const tail = (extra = '') => `<script src="/assets/js/analytics-events.js" defer></script>
<script src="/assets/ra-chat.js?v=20261223a" defer></script>${extra}
</body>
</html>
`;

// The way every page ends: two clear doors.
export const doors = (a = 'Tell us what', b = "isn't working", o = {}) => `<section class="r-doors" data-stop="rise" data-in aria-labelledby="doors-title">
  <h2 id="doors-title">${lines(a, ['lock', b + dot])}</h2>
  <div>
    <a href="${o.href || '/booking'}" class="r-door r-fade" style="--i:2" data-cta="primary" data-cta-placement="doors"${o.href ? '' : ' data-booking-open="1"'}><h3>${o.book || 'Start a growth conversation'}</h3><p>${o.bookLine || 'Book a 30-minute strategy session. We’ll tell you what we would fix first and why.'}</p>${arrow}</a>
    <a href="/contact" class="r-door r-fade" style="--i:3"><h3>Send a message</h3><p>${o.sendLine || 'Tell us where you’re stuck, in your own words.'}</p>${arrow}</a>
  </div>
</section>`;

// Raise this when steps.css or steps.js changes.
const STEPS_VER = '20261225n10';
// steps: this page's parts are marked with data-stop, so it loads the section motion.
export const page = ({ path, here, tone = 'dark', cls = '', headExtra = '', main, tailExtra = '', questions, steps, metadata, motionVer, stepsVer = STEPS_VER }) => `${head(path, headExtra + (steps ? `\n<link rel="stylesheet" href="/assets/site/steps.css?v=${stepsVer}">` : ''), questions, metadata, motionVer)}
<body id="top" class="r ${cls}" data-mast="${tone}">
${header(here)}
<main id="main">
${main}
</main>
${footer}
${tail(tailExtra + (steps ? `\n<script src="/assets/site/steps.js?v=${stepsVer}" defer></script>` : ''))}`;
