import { lines, dot, arrow, cta, more, film, filmData, band, monitor, pic, esc, VER } from '../shell.mjs';
import { form, formScript, faq } from '../parts.mjs';
import { B, T, svg, line, bars, scene } from '../../service-pages/lib.mjs';
import websites from '../../service-pages/pages/websites.mjs';
import ads from '../../service-pages/pages/digital-ads.mjs';
import outreach from '../../service-pages/pages/outreach.mjs';

// The big moving picture at the top of a service page, borrowed for its card on this page.
const sceneOf = leaf => {
  const hero = leaf.main[0], from = hero.indexOf('<div class="sm-scene'), to = hero.indexOf('<button type="button" class="sm-again');
  return hero.slice(from, to).replace(' data-with=".sm-hero h1"', '').replaceAll('loading="eager"', 'loading="lazy"');
};

/* ---------- Six ways growth breaks, each drawn as a small moving picture ---------- */
const draw = (label, inner) => scene(1000, 750, inner, { label });
const scattered = draw('Tools and freelancers piled on top of each other, with nothing joining them.', [
  svg([line('M250 220L520 150M560 200L770 330M240 300L330 520M700 470L520 590', { a: 'in 1300 900 draw', st: 'stroke:#0c0c0c;stroke-width:5;stroke-dasharray:.03 .03' })].join(''), 1000, 750),
  ...[['Agency', 90, 170, -9, 'red'], ['Ads', 480, 80, 6, 'dark'], ['Freelancer', 610, 330, 11, 'card'], ['App', 130, 480, 7, 'dark'], ['Another app', 380, 560, -5, 'card']].map(([w, x, y, r, c], i) =>
    `<div class="b" data-a="in ${150 + i * 170} 600 pop" style="--x:${x};--y:${y};--bw:${w.length * 27 + 110};--bh:112"><div class="b ${c}" style="--x:0;--y:0;--bw:${w.length * 27 + 110};--bh:112;rotate:${r}deg;border-radius:calc(12*var(--u))">${T((w.length * 27 + 110) / 2, 28, w, 66, { cls: 'big is-mid' })}</div></div>`)].join(''));
const leaking = draw('Money goes into a pipe and drips out of the cracks. Only a little reaches the end.', [
  svg([line('M40 250H620V560', { a: 'in 100 1300 draw', st: 'stroke:#0c0c0c;stroke-width:92;stroke-linecap:butt;stroke-linejoin:miter' }),
    line('M40 250H620V560', { a: 'in 900 1500 draw', st: 'stroke:#c91c1d;stroke-width:52;stroke-linecap:butt;stroke-linejoin:miter' }),
    ...[[210, 300], [330, 300], [470, 300]].map(([x, y]) => `<path d="M${x} ${y}l16 -36 14 20 14 -26 18 42z" fill="#ebe5db" data-a="in 1500 300 fade"/>`)].join(''), 1000, 750),
  ...[[222, 360], [345, 440], [483, 380], [232, 540], [352, 620], [488, 520]].map(([x, y], i) => B(x, y, 46, 58, { a: `mv ${1700 + i * 230} 900 0,${-(y - 300)},.4 soft;in ${1700 + i * 230} 300 fade`, st: 'background:#c91c1d;border-radius:50% 50% 50% 50%/62% 62% 38% 38%' })),
  T(620, 590, '1 lead', 104, { cls: 'big is-mid', a: 'in 3100 600 pop' })].join(''));
const founder = draw('Every deal waits in line for one person.', [
  svg([line('M60 200H420M60 380H420M60 560H420', { a: 'in 100 800 draw', st: 'stroke:#0c0c0c55;stroke-width:6' }), line('M760 380H960', { a: 'in 2600 700 draw', st: 'stroke:#c91c1d;stroke-width:10' }),
    `<circle cx="600" cy="270" r="72" fill="#c91c1d"/><path d="M460 500c0-190 280-190 280 0z" fill="#c91c1d"/>`].join(''), 1000, 750),
  ...[200, 380, 560].flatMap((y, r) => [0, 1, 2].map(c => B(66 + c * 116, y - 40, 96, 80, { cls: 'card', a: `in ${500 + (r * 3 + c) * 130} 500 left`, st: 'border-radius:calc(10*var(--u))' }, bars(16, 24, [62, 44], { gap: 22, h: 10 })))),
  T(600, 535, 'Just you', 96, { cls: 'big is-mid', a: 'in 1700 600 up' })].join(''));
const confusion = draw('The website, the sales deck and the ads each say something different.', [
  ...[['Website', '“The premium choice”', 70, 60, 'card', 0], ['Sales deck', '“The low price leader”', 210, 280, 'dark', 1], ['Ads', '“We do it all”', 350, 500, 'red', 2]].map(([w, say, x, y, c, i]) =>
    B(x, y, 580, 190, { cls: c, a: `in ${200 + i * 650} 700 ${i % 2 ? 'right' : 'left'}`, st: 'border-radius:calc(16*var(--u))' }, T(36, 34, w, 32) + T(36, 90, say, 58, { cls: 'big' })))].join(''));
const vanity = draw('Likes go up and up. Sales stay flat.', [
  svg([line('M90 90V640H930', { a: 'in 100 700 draw', st: 'stroke:#0c0c0c;stroke-width:7' }), line('M130 590C360 560 520 400 640 280S820 130 900 100', { a: 'in 700 1700 draw', st: 'stroke:#9d958a;stroke-width:16' }), line('M130 604H900', { a: 'in 1700 1500 draw', st: 'stroke:#c91c1d;stroke-width:16' })].join(''), 1000, 750),
  T(560, 150, 'Likes', 100, { cls: 'big is-end', a: 'in 1700 500 up', st: 'color:#7c756b' }), T(900, 490, 'Sales', 100, { cls: 'big is-end', a: 'in 2800 500 up', st: 'color:#c91c1d' })].join(''));
const foundation = draw('Campaigns stacked on a cracked base start to lean.', [
  `<div class="b" data-a="mv 1500 900 0,0,1,4.500 soft" style="--x:250;--y:90;--bw:500;--bh:480;transform-origin:20% 100%"><div class="b" style="--x:0;--y:0;--bw:500;--bh:480;rotate:-4.5deg;transform-origin:20% 100%">${['Campaign 3', 'Campaign 2', 'Campaign 1'].map((w, i) => B(50 + (i % 2) * 14, i * 160, 390, 148, { cls: ['red', 'dark', 'card'][i], a: `in ${900 - i * 350} 600 down`, st: 'border-radius:calc(10*var(--u))' }, T(195, 40, w, 74, { cls: 'big is-mid' }))).join('')}</div></div>`,
  svg([`<path d="M120 590H470L440 640 500 690H120z" fill="#0c0c0c"/><path d="M560 602H880V702H540L520 660z" fill="#0c0c0c"/>`, line('M505 570L470 640 530 690 505 740', { a: 'in 1300 500 draw', st: 'stroke:#c91c1d;stroke-width:9' })].join(''), 1000, 750)].join(''));
const PROBLEMS = [
  [scattered, 'Scattered tactics', 'Agencies, freelancers and point tools stacked on top of each other. None connected, none measured.'],
  [leaking, 'Leaking ad spend', 'Money goes in. Leads trickle out. No one can tell you which channel is actually working.'],
  [founder, 'Founder as pipeline', 'Every deal runs through you. Growth is capped at your personal bandwidth.'],
  [confusion, 'Brand confusion', 'Your website says one thing, your sales deck another, and your ads something else entirely.'],
  [vanity, 'Vanity metrics', 'Likes, impressions, followers. Reporting shows activity, not outcomes.'],
  [foundation, 'No foundation', 'New campaigns get launched on top of broken infrastructure. Each one works harder to deliver less.'],
];

/* ---------- Three pillars ---------- */
const links = list => `<ul>${list.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul>`;
const pillar = (n, { tone, cls = '', size, phone, name, href, say, list, art, key, watch, move }) => `<article class="r-sheet-card h-pillar on-${tone} ${cls}" data-stop="${move}" data-in style="--n:${n};--size:${size};--phone:${phone}">
  <header><h2>${lines(name + dot)}</h2><p class="r-say r-fade" style="--i:1">${say}</p></header>
  ${art}
  <div class="h-pillar__foot">${links(list)}<div class="h-pillar__film">${film(key, { size: 'small', name: watch })}<p>${watch}<br><a class="r-link" href="${href}">Explore ${name}</a></p></div></div>
</article>`;

const STEPS = [
  ['Diagnose', 'Read the brand, demand, pipeline and operating reality together. Find the constraint before prescribing the work.'],
  ['Build', 'Align the position, identity and conversion surfaces so every touchpoint tells the same clear story.'],
  ['Operate', 'Run the search, social, ads, nurture, outreach and CRM as one system, with one owner for every handoff.'],
  ['Prove', 'Measure the handoffs, then improve them from real evidence. Decisions come with receipts.'],
];
const WORK = [['net-metering-systems', 'Net Metering Systems'], ['ivory-pool-services', 'Ivory Pool Services'], ['whole-vine', 'The Whole Vine Festival'], ['excel-sign-company', 'Excel Sign Company'], ['risen-sun', 'Risen Sun Solar & Roofing'], ['shepherd-cleaning', 'Shepherd Cleaning Solutions'], ['reservwise', 'ReservWise', 'Our own app']];

// A silent moving picture. It plays once each time it comes into view, then holds its last frame.
const clip = (name, h, cls) => `<div class="s-clip ${cls}" aria-hidden="true"><video data-clip src="/assets/video/home/${name}.mp4" poster="/assets/video/home/${name}.webp" width="1280" height="${h}" muted playsinline preload="none" tabindex="-1"></video></div>`;

const main = `<section class="ra-open" id="ra-open" data-stop="glide" aria-label="Revelation Agency: idea, plan, done">
  <iframe class="ra-open__stage" src="/assets/motion/brand-open/index.html?v=20261226" title="An idea sketched at a table becomes a plan, then the Revelation Agency mark" aria-hidden="true" tabindex="-1" loading="eager"></iframe>
  <div class="ra-open__text"><p>Idea. Plan. Done.</p><p>Revelation Agency. We help with marketing &amp; sales. Websites, video, ads, social and AI systems.</p></div>
  <a class="ra-open__down" href="#ra-next" aria-label="Scroll down"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></svg></a>
</section>
<script>(function(){var f=document.getElementById('ra-open');function m(){f.classList.toggle('ra-open--tall',f.clientWidth/f.clientHeight<.9)}m();addEventListener('resize',m)})();</script>

<section class="on-paper h-next" id="ra-next" data-stop="slash" data-in>
  <h1>${lines(['build', 'Build the brand.'], ['grow', 'Create demand.'], ['lock', `Convert the <span class="r-cut">opportunity</span>.`])}</h1>
  <div class="h-next__row">
    <p class="r-say r-fade" style="--i:3">Revelation Agency helps you run your Branding, Marketing and Sales as one connected growth system.</p>
    <div class="r-acts r-fade" style="--i:4">${cta('Start a growth conversation', { at: 'hero' })}<a class="r-btn is-line" href="/portfolio">Explore the proof${arrow}</a></div>
  </div>
  <div class="h-trio" data-in>
    <a href="/services/branding" style="--i:0"><img src="/assets/site/trio-brand.webp" width="1200" height="900" alt="Ivory Pool Services truck with the logo we designed" decoding="async"><b>Branding${arrow}</b></a>
    <a href="/services/marketing" style="--i:1"><img src="/assets/site/trio-demand.webp" width="1200" height="900" alt="The Whole Vine Festival website we built" decoding="async"><b>Marketing${arrow}</b></a>
    <a href="/services/sales" class="is-red" style="--i:2"><span class="h-trio__steps" aria-hidden="true"><i>New lead</i><i>Called back</i><i>Booked<svg viewBox="0 0 24 24"><path d="M2 13l7 7L22 4"/></svg></i></span><b>Sales Systems${arrow}</b></a>
  </div>
</section>

<section class="r-theater" data-in data-stop="open" id="growth-machine">
  ${clip('assemble', 576, 'is-engine')}
  <div class="r-theater__words"><h2>${lines("Growth isn't a mystery.", "It's an engineering", `<span class="r-cut">problem</span>.`)}</h2><p class="r-say r-fade" style="--i:3">Great businesses stall. Not from bad products or lack of hustle, but because the infrastructure was never there.</p></div>
  <div class="r-open" data-rest>${film('whole', { name: 'Revelation Agency in one minute' })}</div>
</section>

<section class="on-paper h-problem" id="problem" data-stop="fold">
  <h2 data-in>${lines(['', `<span class="r-dim">Growth doesn't fail from lack of effort.</span>`], ['sag', 'It fails from lack of infrastructure' + dot])}</h2>
  <div class="h-problem__clip" data-in>${clip('seized', 612, 'is-seized')}</div>
  <ul>${PROBLEMS.map(([art, t, p], i) => `<li${i ? '' : ' data-rest'} data-in style="--i:${i % 3}">${art}<h3>${t}</h3><p>${p}</p></li>`).join('\n')}</ul>
</section>

<section class="r-stack" id="services" aria-label="What we do">
${pillar(0, { move: 'rise', tone: 'paper', name: 'Branding', size: '11.6vw', phone: '24vw', href: '/services/branding', say: 'The things customers see and use to understand your business.', art: sceneOf(websites), key: 'websites', watch: 'Websites in one minute',
    list: [['Websites', '/services/branding/websites-landing-pages'], ['Apps', '/services/branding/apps-digital-products'], ['Brand Identity', '/services/branding/brand-strategy-identity'], ['Design', '/services/branding/design'], ['Video', '/services/branding/video-visual-content']] })}
${pillar(1, { move: 'side', tone: 'black', cls: 'is-flip', name: 'Marketing', size: '10.5vw', phone: '21.5vw', href: '/services/marketing', say: 'The work that helps the right people find you, remember you and come back.', art: sceneOf(ads).replace('is-cover', ''), key: 'seo', watch: 'Search in one minute',
    list: [['SEO / AI Answers', '/services/marketing/seo-ai-visibility'], ['Social Media', '/services/marketing/social-media'], ['Digital Advertising', '/services/marketing/digital-ads'], ['Customer Nurture', '/services/marketing/email-lifecycle-marketing']] })}
${pillar(2, { move: 'push', tone: 'red', cls: 'is-wide', name: 'Sales Systems', size: '8.8vw', phone: '16.2vw', href: '/services/sales', say: 'The work that creates opportunities and helps your team move them forward.', art: sceneOf(outreach), key: 'ai', watch: 'AI automation in one minute',
    list: [['Outreach', '/services/sales/lead-generation-outreach'], ['Lead Gen Ads', '/services/sales/lead-gen-ads'], ['CRMs / Sales Tools', '/services/sales/crm-sales-infrastructure'], ['AI Automation Systems', '/services/sales/ai-automation-systems']] })}
</section>

<section class="on-black h-ring" id="process" data-stop="push" data-in data-ring>
  <div><h2>${lines('Diagnose. Build.', `Operate. <span class="r-cut">Prove</span>.`)}</h2>
  <ol class="h-ring__copy">${STEPS.map(([t, p], i) => `<li${i ? '' : ' class="is-on"'}><h3>${t}</h3><p class="r-say">${p}</p></li>`).join('')}</ol></div>
  <div class="h-ring__dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="82"/><circle class="is-run" cx="100" cy="100" r="82" pathLength="1"/></svg><div class="h-ring__hand"></div>
  <div class="h-ring__film" aria-hidden="true">${['scan', 'build', 'operate', 'gauge'].map((name, i) => `<video${i ? '' : ' class="is-on"'} src="/assets/video/home/${name}.mp4" poster="/assets/video/home/${name}.webp" width="640" height="640" muted playsinline preload="none" tabindex="-1"></video>`).join('')}</div>
  <div class="h-ring__no" aria-hidden="true">${STEPS.map((_, i) => `<span${i ? '' : ' class="is-on"'}>${i + 1}</span>`).join('')}</div>
  ${STEPS.map(([t], i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('')}</div>
</section>

${band(['Websites', 'Apps', 'Brand', 'Design', 'Video', 'Search'], ['Social', 'Ads', 'Nurture', 'Outreach', 'CRM', 'AI'])}

<section class="on-black h-work" id="work" data-stop="glide" data-in data-screens>
  <div><h2>${lines('Selected', 'work' + dot)}</h2>
  <ul class="h-work__list">${WORK.map(([, n, note], i) => `<li><button type="button" aria-pressed="${!i}">${esc(n)}${note ? `<small>${note}</small>` : ''}</button></li>`).join('')}</ul>${more('View the full portfolio', '/portfolio')}</div>
  <div class="h-work__stage"><div class="s-pop" aria-hidden="true">${WORK.map(([k]) => pic(k, 'computer', '', { top: 1 })).join('')}</div>${monitor(WORK.map(([k, n], i) => pic(k, 'computer', `${n} website on a computer`, { eager: 0 }).replace('<img ', `<img ${i ? '' : 'class="is-on" '}`)).join(''))}<div class="r-mobile"><div class="r-screen">${WORK.map(([k, n], i) => pic(k, 'phone', `${n} website on a phone`).replace('<img ', `<img ${i ? '' : 'class="is-on" '}`)).join('')}</div></div></div>
</section>

<section class="on-red r-pad h-why" id="proof" data-stop="slash" data-in>
  <h2>${lines(['stamp', 'Built different.'], ['', `By <span class="r-cut">design</span>.`])}</h2>
  ${clip('forge', 572, 'is-forge')}
  <ul>${[['Diagnosis first, always', 'We find the constraint before prescribing the work, then scope only what the evidence requires.'], ['Integrated by default', 'Branding, Marketing and Sales are one system. Built together, they compound. Separated, they cancel.'], ['Measured in revenue', "Every number we track connects back to pipeline, revenue or margin. If it doesn't move money, we don't measure it."]].map(([t, p], i) => `<li class="r-fade" style="--i:${i + 1}"><h3>${t}</h3><p>${p}</p></li>`).join('')}</ul>
  <blockquote class="r-fade" style="--i:4">“We built the operating system on ourselves first, then carried the discipline into every client engagement.”<cite>Blaine McKenzie, Founder</cite></blockquote>
</section>

<section class="on-black r-pad h-reads" id="the-reveal" data-stop="rise" data-in>
  <div><h2 class="r-h">${lines('The', 'Reveal' + dot)}</h2><p class="r-say r-fade" style="margin:1.4em 0">We do the work, show the receipts and explain how it operates.</p>${more('Explore The Reveal', '/the-reveal')}</div>
  <div class="r-rows">${[['Announcements', "Revelation Agency is now live, and we're not here to play small", 'revelation-agency-is-now-live'], ['Marketing', 'Why AI answer engines are rewriting the SEO playbook', 'why-ai-answer-engines-are-rewriting-the-seo-playbook'], ['Branding', "Video is no longer optional. It's infrastructure", 'video-is-no-longer-optional-its-infrastructure']].map(([k, t, s], i) => `<a class="r-fade" style="--i:${i}" href="/the-reveal/${s}"><small>${k}</small><h3>${t}</h3>${arrow}</a>`).join('')}</div>
</section>

${faq(['Real questions.', 'Direct answers' + dot], 'No agency speak.', [
  ['What does Revelation Agency actually do?', ["We connect the Branding, Marketing and Sales work growing businesses need but rarely operate as one. That means auditing what's broken, rebuilding the foundation, and activating growth on top of something real. Brand, web, ads, automation and sales systems, run as one connected machine."]],
  ['How does a connected engagement work?', ['Every engagement starts with diagnosis. We identify the constraint, choose the exact Branding, Marketing and Sales services required, define ownership and evidence, then operate the handoffs.']],
  ['How long does it take to see results?', ['Timing depends on the constraint, baseline, buying cycle and channel. The scope defines the sequence, leading indicators, decision gates and definition of done. We report what the evidence supports rather than promising a universal clock.']],
  ['Do you work with businesses outside of Fresno or California?', ["Yes. We're remote-first by design and work with founders and operators across the US. Most of our best work happens over video calls and shared docs."]],
  ["What's the first step to working with Revelation Agency?", ["Bring the real constraint. We'll read the connected system, name the highest-leverage next move, and be direct about whether Revelation is the right operator."]],
], `<p style="margin-top:1.6em">${more('More questions', '/faq')}</p>`).replace('<section ', '<section data-stop="side" ')}

<section class="on-red r-pad r-write" id="contact" data-stop="open" data-in>
  ${clip('orchards', 560, 'is-land')}
  <div><h2 class="r-h">${lines('Based in Clovis.', 'Building everywhere.')}</h2>
  <p class="r-say r-fade" style="margin-top:1.4em">Bring the real constraint. We'll give you a direct read and tell you whether Revelation is the right operator. Closer to home, we provide <a href="/locations/fresno-ca" style="border-bottom:2px solid">digital marketing for Fresno businesses</a> and companies across the Central Valley.</p>
  <address class="r-fade"><a href="mailto:connect@revelationagency.com">connect@revelationagency.com</a><a href="tel:+15592017039">(559) 201-7039</a><span>55 Shaw Ave. #201, Clovis, CA 93612</span></address></div>
  ${form}
</section>`;

export default [{ path: 'index.html', here: '/', cls: 'is-home', tone: 'dark', steps: true, stepsVer: '20261226', main, headExtra: `<noscript><style>.ra-open{background-color:#070707;background-image:url(/assets/motion/brand-open/poster-end-wide.webp)}.ra-open--tall{background-image:url(/assets/motion/brand-open/poster-end-tall.webp)}</style></noscript>\n${filmData('whole', 'Revelation Agency in one minute')}`, tailExtra: `${formScript(VER)}` }];
