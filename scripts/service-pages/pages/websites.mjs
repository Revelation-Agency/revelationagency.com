import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, film, band, how, get, work, tour, close, local, M, site, page, browser, phone } from '../lib.mjs';
const W = 860, H = 610, PW = 236, PH = 500;
const sites = [['net-metering-systems', 1500, 'wipedown'], ['excel-sign-company', 2500, 'wipe'], ['shepherd-cleaning', 3300, 'wipeup'], ['ivory-pool-services', 4100, 'wipe']];
const wire = (w, h, t = 0, gap = 130) => {
  const d = i => `in ${t + i * gap} 620 draw`;
  return svg([line(`M${w * .04} ${h * .1}h${w * .16}`, { a: d(0), st: 'stroke-width:13' }), line(`M${w * .56} ${h * .1}h${w * .09}M${w * .7} ${h * .1}h${w * .09}M${w * .84} ${h * .1}h${w * .11}`, { a: d(1) }),
    line(`M${w * .06} ${h * .32}h${w * .42}`, { a: d(2), st: 'stroke-width:26' }), line(`M${w * .06} ${h * .42}h${w * .34}`, { a: d(3), st: 'stroke-width:26' }), line(`M${w * .06} ${h * .53}h${w * .38}M${w * .06} ${h * .58}h${w * .3}`, { a: d(4) }),
    line(`M${w * .06} ${h * .67}h${w * .2}v${h * .09}h${-w * .2}z`, { a: d(5), st: 'stroke:#c91c1d;stroke-width:6' }), line(`M${w * .56} ${h * .25}h${w * .38}v${h * .5}h${-w * .38}z`, { a: d(3) }), line(`M${w * .56} ${h * .75}l${w * .13}-${h * .24} ${w * .09} ${h * .13} ${w * .06}-${h * .07} ${w * .1} ${h * .18}`, { a: d(6) }),
    line([0, 1, 2].map(i => `M${w * (.06 + i * .305)} ${h * .86}h${w * .27}v${h * .2}h${-w * .27}z`).join(''), { a: d(6) })].join(''), w, h, { st: 'color:#2b2828' });
};

const open = scene(1000, 900, [
  browser(40, 70, W, H + 34, `<div class="b wire" style="--x:0;--y:34;--bw:${W};--bh:${H}">${wire(W, H, 100)}</div>` + sites.map(([k, t, fx]) => page(site(k), { w: W, h: H, a: `in ${t} 700 ${fx}`, now: 1 })).join('')),
  phone(740, 340, PW, PH, `<div class="b wire" style="--x:0;--y:0;--bw:${PW - 20};--bh:${PH - 20}">${svg([line(`M18 34h60M150 34h44`, { a: 'in 700 500 draw', st: 'stroke-width:8' }), line('M18 96h170M18 128h130', { a: 'in 850 500 draw', st: 'stroke-width:16' }), line('M18 170h170M18 190h120', { a: 'in 950 500 draw' }), line('M18 224h180v44h-180z', { a: 'in 1050 500 draw', st: 'stroke:#c91c1d' }), line('M18 296h180v150h-180z', { a: 'in 1150 500 draw' })].join(''), PW - 20, PH - 20, { st: 'color:#2b2828' })}</div>`
    + sites.map(([k, t, fx]) => page(site(k, 'phone'), { y: 0, w: PW - 20, h: PH - 20, a: `in ${t + 120} 700 ${fx}`, now: 1 })).join('')
    + B(0, 0, PW - 20, PH - 20, { a: 'in 5200 700 wipeup', st: 'background:linear-gradient(#2a2727,#111);color:#fff' }, [
      T(108, 66, 'Incoming call', 21, { cls: 'is-mid', st: 'opacity:.75' }), T(108, 98, 'New<br>customer', 54, { cls: 'big is-mid' }),
      B(68, 248, 80, 80, { a: 'in 5700 600 pop', st: 'border-radius:50%;background:#1fae5b' }, svg(line('M26 25c-6 26 24 55 50 49l3-13-15-8-8 7c-7-3-12-9-15-16l7-8-8-14z', { st: 'fill:#fff;stroke:none' }), 100, 100)),
      T(108, 352, 'Answer', 24, { cls: 'is-mid' })].join('')), { st: 'z-index:4' }),
].join(''), { with: '.sm-hero h1', label: 'A sketched page turns into real websites we built, one after another in the same frame. Then the phone rings with a new customer.' });

const F = (inner) => browser(70, 50, 860, 600, inner);
const steps = [
  { t: 'We plan every page first', p: 'A map of the whole site and a short written brief for each page: who it is for, what it says and what someone should do next.',
    pic: pic('A map of the pages, with a short brief for each one.', [
      svg([line('M500 170v90M170 330v-70h660v70M500 260v70', { a: 'in 500 900 draw', st: 'color:#c91c1d' })].join('')),
      B(370, 60, 260, 110, { cls: 'red', a: 'in 100 600 pop', st: 'border-radius:calc(14*var(--u))' }, T(130, 32, 'Home', 54, { cls: 'big is-mid' })),
      ...['Services', 'Our work', 'Contact'].map((w, i) => B(50 + i * 330, 330, 240, 300, { cls: 'card', a: `in ${1100 + i * 220} 700 up` }, T(26, 26, w, 48, { cls: 'big' }) + T(26, 92, ['What do you do?', 'Is it any good?', 'How do I call?'][i], 24, { cls: 'tred', a: `in ${1700 + i * 300} 600 fade` }) + bars(26, 148, [188, 170, 188, 120], { t: 1900 + i * 300, gap: 32, h: 13 })))].join('')) },
  { t: 'You see the real thing early', p: 'Not a flat picture. A working page you can open on your phone and your computer, with the motion in and the buttons working.',
    pic: pic('A sketch of a page turns into the real Net Metering Systems page.', [
      F(`<div class="b wire" style="--x:0;--y:34;--bw:860;--bh:566">${wire(860, 566, 0, 90)}</div>` + page(site('net-metering-systems'), { w: 860, h: 566, a: 'in 1400 1000 wipe' })),
      phone(745, 210, 200, 420, page(site('net-metering-systems', 'phone'), { y: 0, w: 180, h: 400 }), { a: 'in 2300 800 up' }), hand({ x: 300, y: 470, a: 'path 2600 1500 380,170|0,0|0,0' })].join(''), { cls: 'on-red' }) },
  { t: 'We hook everything up', p: 'Forms, chat, booking and call tracking each get connected, then tested one at a time so nothing goes missing.',
    pic: pic('A form, a chat, a booking calendar and call tracking each get checked.', ['Contact form', 'Chat', 'Booking calendar', 'Call tracking'].map((w, i) => B(90, 60 + i * 150, 820, 128, { cls: 'card', a: `in ${100 + i * 160} 600 right` }, T(40, 34, w, 60, { cls: 'big' }) + T(610, 48, 'Works', 30, { cls: 'mut', a: `in ${1500 + i * 480} 400 fade` }) + tick(720, 30, 68, { a: `in ${1400 + i * 480} 500 pop`, bg: '#1b8f4d' }))).join('')) },
  { t: 'We set up search and sharing', p: 'The title people see in search, the picture that shows when someone texts your link, and the little icon in the tab.',
    pic: pic('How the site looks when a link is texted, using the real Excel Sign Company site.', [
      phone(300, 30, 400, 780, [T(190, 40, 'Messages', 26, { cls: 'is-mid mut' }), B(24, 100, 270, 70, { cls: 'chat', a: 'in 200 600 left', st: 'background:#ece8e2;box-shadow:none' }, T(22, 20, 'Who did your sign?', 26, { st: 'font-weight:500' })),
        B(56, 196, 304, 296, { cls: 'card', a: 'in 1000 800 up', st: 'overflow:hidden' }, page(site('excel-sign-company'), { y: 0, w: 304, h: 190 }) + T(20, 208, 'Excel Sign Company', 27) + T(20, 246, 'excelsigncompany.com', 21, { cls: 'mut' })),
        B(24, 516, 210, 70, { cls: 'chat', a: 'in 2000 600 left', st: 'background:#ece8e2;box-shadow:none' }, T(22, 20, 'Calling now', 26, { st: 'font-weight:500' }))].join(''))].join(''), { cls: 'on-ink' }) },
  { t: 'You check it in private', p: 'You get a link nobody else sees. Leave notes right on the page. When it is close, a coming soon page holds your address.',
    pic: pic('Notes are left on a private copy of the page and get checked off.', [F(page(site('shepherd-cleaning'), { w: 860, h: 566 })), pill(330, 24, 340, 58, 'Only you can see this', { cls: 'dark', a: 'in 200 600 down', fs: 27 }),
      ...[[180, 250], [640, 180], [420, 470]].map(([x, y], i) => B(x, y, 74, 74, { cls: 'red', a: `in ${900 + i * 500} 500 pop`, st: 'border-radius:50% 50% 50% 6%;border:calc(5*var(--u)) solid #fff' }, T(32, 8, i + 1, 48, { cls: 'big is-mid' })) + tick(x, y, 74, { a: `in ${2700 + i * 300} 450 pop`, bg: '#1b8f4d', st: 'border:calc(5*var(--u)) solid #fff' }))].join('')) },
  { t: 'You say yes, it goes live', p: 'Nothing goes up without your yes. We check every button on the real address that day, then again about a week later.',
    pic: pic('A switch moves to live and the site goes up.', [F(page(site('risen-sun'), { w: 860, h: 566 }) + B(0, 34, 860, 566, { cls: 'tmp', a: 'tmp 0 1500 fade', st: 'background:#141313' }, T(430, 210, 'Coming soon', 130, { cls: 'big is-mid', st: 'color:#fff' }))),
      B(370, 560, 260, 116, { cls: 'red', st: 'border-radius:99em;border:calc(8*var(--u)) solid #fff;box-shadow:0 calc(14*var(--u)) calc(40*var(--u)) #0006' }, T(38, 26, 'Live', 60, { cls: 'big' }) + B(152, 8, 84, 84, { a: 'mv 900 600 -144,0', st: 'border-radius:50%;background:#fff' }))].join(''), { cls: 'on-ink' }) },
  { t: 'We keep it up to date', p: 'Regular upkeep and care after launch, so it stays fast, safe and correct. You own the site, and we tell you where it lives.',
    pic: pic('Regular upkeep: updates, backups, new words and photos.', [svg([line('M500 110a240 240 0 1 1-206 118', { a: 'in 100 1600 draw', st: 'color:#c91c1d;stroke-width:16' }), line('M262 196l30 38 46-20', { a: 'in 1500 400 draw', st: 'color:#c91c1d;stroke-width:16' })].join('')),
      ...[['Updates', 690, 130], ['Backups', 690, 500], ['New photos', 60, 500], ['Fixes', 90, 130]].map(([w, x, y], i) => pill(x, y, 250, 84, w, { fs: 36, cls: 'dark', a: `in ${500 + i * 350} 600 pop` })), T(500, 290, 'You<br>own it.', 104, { cls: 'big is-mid', a: 'in 1700 700 up' })].join('')) },
];

export default {
  path: 'branding/websites-landing-pages',
  main: [
    hero({ name: 'Websites', tone: 'is-ink', scene: open, h1: '<span data-a="in 100 500 lit">A website that</span> <span data-a="in 1500 500 lit">tells people what you do</span> <span data-a="in 3300 500 lit">and gets them</span> <span data-a="in 5200 400 lit" class="tred">to call.</span>',
      p: 'We plan, write, design and build your site around the questions your customers actually ask. It\'s fast, easy to use on a phone, and built so you own it.' }),
    film('Websites', 'websites'),
    how({ kind: 'steady', tone: 'is-paper', steps }),
    band(['Planned', 'Written', 'Designed', 'Built', 'Yours'], 'is-red'),
    work({ tone: 'is-ink', body: `<div class="sm-tours is-side">${tour('Net Metering Systems', 'net-metering-systems', { href: '/portfolio/case-studies/net-metering-systems' })}${tour('Excel Sign Company', 'excel-sign-company', { sec: 22 })}${tour('Shepherd Cleaning Solutions', 'shepherd-cleaning')}${tour('Ivory Pool Services', 'ivory-pool-services', { href: '/portfolio/case-studies/ivory-pools' })}</div>` }),
    get(['A plan for every page before anything is designed', 'The words written for you, in plain language', 'A custom design that works on any phone', 'Landing pages for ads and special offers', 'Forms, tracking and search basics set up at launch'], 'is-paper', 'is-tiles'),
    close, local('Websites', 'web-design'),
  ],
};
