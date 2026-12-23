import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, film, band, how, get, work, mosaic, close, local, chat, phone, M } from '../lib.mjs';
const im = (n, lazy = 1) => `<img src="${M}/${n}.webp" alt="" loading="${lazy ? 'lazy' : 'eager'}" decoding="async">`;
const says = (words, cls = 'red') => ({ words, cls });
const month = ['excel-shop', says('Did you<br>know?'), 'ivory-signage', 'excel-truck', 'ivory-hat', says('Meet<br>the crew', 'dark'), 'excel-jewelers', 'ivory-truck-mockup', 'excel-daniels', says('Before<br>&amp; after'), 'ivory-apparel', 'excel-trucks', 'excel-storefront', says('Ask us', 'dark'), 'ivory-business-cards', 'excel-juju'];
const cell = (i, x0, y0, w, h, gap, cols) => [x0 + i % cols * (w + gap), y0 + (i / cols | 0) * (h + gap)];
const order = [0, 5, 10, 15, 1, 6, 11, 4, 9, 14, 2, 7, 8, 13, 3, 12];
const tile = (m, x, y, w, h, o, fs = 50) => typeof m === 'string' ? B(x, y, w, h, { cls: 'ph', ...o }, im(m, o.lazy ?? 0)) : B(x, y, w, h, { cls: m.cls, ...o }, T(18, h / 2 - fs * .95, m.words, fs, { cls: 'big' }));
// An empty month fills up with real client photos. The calendar itself never moves.
const open = scene(1000, 900, [
  ...'Mon Tue Wed Thu'.split(' ').map((d, i) => T(40 + i * 234, 22, d, 30, { cls: 'mut' })),
  ...month.map((_, i) => { const [x, y] = cell(i, 40, 70, 220, 188, 14, 4); return B(x, y, 220, 188, { st: 'background:#ebe5db;border-radius:calc(10*var(--u))' }); }),
  ...month.map((m, i) => { const [x, y] = cell(i, 40, 70, 220, 188, 14, 4); const n = order.indexOf(i); return tile(m, x, y, 220, 188, { a: `in ${n < 1 ? 300 : 1100 + n * 170} 620 ${['wipeup', 'wipe', 'wipedown'][n % 3]}`, st: 'border-radius:calc(10*var(--u))' }); }),
  phone(330, 110, 340, 690, [B(16, 28, 50, 50, { cls: 'ph', st: 'border-radius:50%' }, im('excel-truck', 0)), T(78, 38, 'Excel Sign Company', 23), B(0, 94, 320, 320, { cls: 'ph' }, `<div class="b" data-a="mv 4300 2600 0,0,1.12" style="--x:0;--y:0;--bw:320;--bh:320">${im('excel-juju', 0)}</div>`),
    svg(line('M34 452c-22-16-10-40 6-32 16-8 28 16 6 32l-6 6z', { a: 'in 5300 400 draw', st: 'stroke:#c91c1d;stroke-width:4;fill:#c91c1d' }), 320, 670), T(18, 484, 'Lit up and ready<br>for opening night.', 32, { a: 'in 4900 500 fade' }), B(18, 588, 284, 54, { a: 'in 5600 500 up', st: 'background:#f0ebe3;border-radius:99em' }, T(18, 13, 'Who made this sign?', 23))].join(''), { a: 'in 4200 800 up' }),
].join(''), { with: '.sm-hero h1', label: 'An empty month fills with posts made from real client photos, then one opens on a phone.' });
const cal = (o = {}) => [...Array(20)].map((_, i) => { const [x, y] = cell(i, 60, 80, 164, 122, 14, 5); return o.f(i, x, y); }).join('');
const steps = [
  { t: 'We set your goals and what to post', p: 'Who you want to reach, which channels, a few kinds of post you can repeat, and the first words written out.',
    pic: pic('Three kinds of post are picked: show the work, answer a question and meet the people.', ['Show the work', 'Answer a question', 'Meet the people'].map((w, i) => B(60, 50 + i * 205, 880, 184, { cls: ['red', 'dark', 'red'][i], a: `in ${100 + i * 350} 800 wipe` }, T(44, 44, w, 104, { cls: 'big' }))).join('')) },
  { t: 'You approve how your posts look', p: 'The style, the templates and your profile pages, worked out before a month of posts gets made.',
    pic: pic('Three post templates in the same style, made with real Excel Sign Company photos.', ['excel-truck', 'excel-jewelers', 'excel-shop'].map((n, i) => B(50 + i * 310, 120, 280, 400, { cls: 'ph', a: `in ${100 + i * 250} 700 up`, st: 'border-radius:14px' }, im(n) + B(0, 0, 280, 400, { st: 'background:linear-gradient(#0000 40%,#000d)' }) + B(20, 24, 56, 8, { cls: 'red' }) + T(20, 278, ['On the<br>road', 'After<br>dark', 'In the<br>shop'][i], 60, { cls: 'big', st: 'color:#fff' })) + tick(290 + i * 310, 96, 64, { a: `in ${1400 + i * 260} 450 pop`, bg: '#1b8f4d' })).join('') + T(500, 570, 'One look, every time', 64, { cls: 'big is-mid', a: 'in 2300 600 up' })) },
  { t: 'You see the whole month at once', p: 'Every post, picture and caption laid out on a calendar, so you can see how it reads together.',
    pic: pic('A month of posts drops into the calendar.', cal({ f: (i, x, y) => B(x, y, 164, 122, { st: 'background:#353030;border-radius:8px' }) + ([1, 4, 7, 8, 11, 13, 14, 17, 19].includes(i) ? tile(month[(i * 3) % 16], x, y, 164, 122, { lazy: 1, a: `in ${150 + i * 110} 600 pop`, st: 'border-radius:8px' }, 36) : '') }) + T(60, 24, 'January', 44, { st: 'color:#fff' }), { cls: 'on-ink' }) },
  { t: 'You say yes before anything posts', p: 'Swipe through on your phone. Yes, no or change this. Nothing goes out without your okay.',
    pic: pic('A post gets a yes.', [phone(330, 24, 340, 660, [B(0, 60, 320, 360, { cls: 'ph' }, im('ivory-truck-mockup')), T(20, 440, 'Fresh wrap,<br>same crew.', 34), B(30, 540, 116, 74, { st: 'background:#eee8df;border-radius:99em' }, T(58, 19, 'Change', 26, { cls: 'is-mid' })), B(160, 540, 130, 74, { cls: 'red', a: 'hit 1900', st: 'border-radius:99em' }, T(65, 17, 'Yes', 30, { cls: 'is-mid' }))].join('')), hand({ x: 580, y: 610, a: 'path 700 1200 260,60|0,0' }), B(120, 210, 360, 150, { a: 'in 2300 420 stamp', st: 'background:#fff;color:#1b8f4d;border:calc(9*var(--u)) solid #1b8f4d;border-radius:calc(14*var(--u));rotate:-9deg' }, T(170, 28, 'Approved', 88, { cls: 'big is-mid' }))].join('')) },
  { t: 'It posts on schedule, and we answer people', p: 'Posts go out on the days we set. We check comments and messages a couple of times a day, and you okay the replies.',
    pic: pic('A customer asks a question under a post and gets an answer.', [B(60, 60, 380, 580, { cls: 'ph', st: 'border-radius:20px' }, im('excel-truck')), chat(490, 90, 420, 120, 'Do you do trucks this big?', { a: 'in 500 600 left', fs: 38, st: 'color:#141313' }), chat(540, 250, 400, 170, 'We do. Send a photo and we\'ll get you a price.', { me: 1, a: 'in 1500 600 right', fs: 38, st: 'background:#141313' }), chat(490, 460, 320, 90, 'Sent!', { a: 'in 2700 600 left', fs: 38 })].join(''), { cls: 'on-red' }) },
  { t: 'You see what worked', p: 'A plain report at the end of the month. What people liked and asked about shapes the next one.',
    pic: pic('The posts that did best are kept and made into next month\'s posts.', [T(60, 40, 'More of this', 80, { cls: 'big', a: 'in 100 600 up' }), ...['excel-juju', 'excel-shop', 'ivory-truck-mockup'].map((n, i) => B(60 + i * 300, 160, 280, 260, { cls: 'ph', a: `in ${300 + i * 200} 600 pop`, st: 'border-radius:14px' }, im(n))), svg(line('M200 440v60h300v40M500 440v100M800 440v60H500', { a: 'in 1300 800 draw', st: 'stroke:#c91c1d;stroke-width:7' })), pill(290, 556, 420, 90, 'Next month', { cls: 'red', fs: 44, a: 'in 2000 600 pop' })].join('')) },
];
export default {
  path: 'marketing/social-media',
  main: [
    hero({ name: 'Social Media', tone: 'is-white', again: 'is-chip', scene: open, h1: '<span data-a="in 1100 500 lit">A steady social presence</span> <span data-a="in 2600 500 lit">that looks like your business</span> <span data-a="in 4200 500 lit" class="tred">on its best day.</span>',
      p: 'We plan the posts, capture the photos and video, make the content and keep it going out on schedule, aimed at the customers you want and not just posting to stay busy.' }),
    film('Social Media', 'social'),
    band(['Plan it', 'Shoot it', 'Post it', 'Answer it'], 'is-red'),
    how({ kind: 'steady', tone: 'is-ink', steps }),
    work({ tone: 'is-paper', p: 'Real photos and pieces from clients we work with.', body: mosaic([
      { c: 5, cm: 6, ar: '1/1', src: `${M}/excel-juju.webp`, alt: 'Lit sign made by Excel Sign Company', cap: 'Excel Sign Company' }, { c: 7, ar: '1.418/1', src: `${M}/excel-shop.webp`, alt: 'Excel Sign Company shop', cap: 'Excel Sign Company' },
      { c: 4, cm: 3, ar: '1/1', src: `${M}/excel-truck.webp`, alt: 'Excel Sign Company truck', cap: 'Excel Sign Company' }, { c: 4, cm: 3, ar: '1/1', src: `${M}/ivory-signage.webp`, alt: 'Ivory Pool Services sign', cap: 'Ivory Pool Services' }, { c: 4, cm: 6, ar: '1/1', src: `${M}/ivory-hat.webp`, alt: 'Ivory Pool Services hat', cap: 'Ivory Pool Services' }]) + '<p class="sm-house">Case studies: <a href="/portfolio/case-studies/net-metering-systems">Net Metering Systems</a>, <a href="/portfolio/case-studies/trust-energy">Trust Energy</a> and <a href="/portfolio/case-studies/the-whole-vine-marketing">The Whole Vine Festival</a></p>' }),
    get(['A plan for which channels and what to post', 'Photos, video, writing, design and editing', 'Posting and replying to comments', 'Short videos and campaign content', 'Reports tied to calls, messages and leads'], 'is-white', 'is-side'),
    close, local('Social Media', 'social-media'),
  ],
};
