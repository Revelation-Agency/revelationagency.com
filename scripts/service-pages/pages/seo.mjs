import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, film, band, how, get, work, tour, close, local, chat, page, site, browser, phone } from '../lib.mjs';
const glass = (x, y, s, st = '') => B(x, y, s, s, {}, svg(line('M17 7a10 10 0 1 1-.1 0M25 25l9 9', { st: `stroke-width:4;${st}` }), 40, 40));
const result = (y, t, wd) => B(60, y, 880, 104, { a: `in ${t} 500 fade` }, B(0, 6, 60, 60, { cls: 'bar', st: 'border-radius:calc(12*var(--u))' }) + B(84, 8, wd, 24, { cls: 'bar' }) + B(84, 50, wd * 1.35, 14, { cls: 'bar', st: 'opacity:.6' }));
// The same steady screen answers twice: once as a search, once as an AI answer.
const open = scene(1000, 900, [
  B(40, 50, 920, 116, { cls: 'card', st: 'border-radius:99em' }, glass(34, 32, 52, 'stroke:#c91c1d') + T(112, 34, 'pool cleaning near me', 46, { cls: 'tmp', a: 'tmp 200 3000 fade' })),
  B(112 + 40, 78, 700, 70, {}, T(0, 8, 'Who should I call to clean my pool?', 42, { a: 'in 3300 1100 type' })),
  B(0, 190, 1000, 700, { cls: 'tmp', a: 'tmp 900 2950 fade' }, [result(40, 950, 420), result(160, 1050, 360), result(480, 1150, 400), result(600, 1250, 330)].join('')),
  B(40, 440, 920, 190, { cls: 'card tmp', a: 'tmp 1700 2950 zoom', st: 'border:calc(7*var(--u)) solid var(--bright)' }, B(28, 30, 116, 116, { cls: 'red', st: 'border-radius:calc(22*var(--u))' }, T(58, 20, 'You', 74, { cls: 'big is-mid' })) + T(176, 30, 'Your business', 76, { cls: 'big' }) + T(178, 112, 'Hours, photos, reviews and a number to call', 31, { cls: 'mut' })),
  B(40, 230, 920, 580, { cls: 'dark', a: 'in 4500 700 up', st: 'border-radius:calc(30*var(--u))' }, [
    B(44, 42, 60, 60, {}, svg('<path d="M20 2l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#ed2a31"/>', 40, 40)), T(122, 52, 'AI answer', 36, { st: 'opacity:.75' }),
    T(46, 136, 'For pool cleaning in your area,<br>you could call', 46, { a: 'in 4900 600 fade', st: 'font-weight:500;line-height:1.35' }),
    T(46, 284, 'Your business.', 128, { cls: 'big tred', a: 'in 5400 700 wipe' }),
    T(46, 432, 'They clean pools near you, answer the<br>questions you asked, and list a number.', 36, { a: 'in 5900 600 fade', st: 'font-weight:500;line-height:1.35;opacity:.85' })].join('')),
].join(''), { with: '.sm-hero h1', label: 'Someone searches for pool cleaning and finds your business. Then they ask an AI the same thing and it names your business.' });

const steps = [
  { t: 'We check where you show up today.', p: 'Google, the map and the AI assistants, written down before we touch anything. That is the starting line we measure against.',
    pic: pic('Google, the map and AI answers are each checked.', ['Google', 'The map', 'AI answers'].map((w, i) => B(60, 50 + i * 205, 880, 180, { cls: 'card', a: `in ${100 + i * 200} 700 up` }, T(44, 42, w, 104, { cls: 'big' }) + svg(line('M640 118h180', { a: `in ${1100 + i * 300} 600 draw`, st: 'stroke-width:10;stroke:#c91c1d' }), 880, 180) + T(640, 58, 'Starting line', 30, { cls: 'mut', a: `in ${1200 + i * 300} 500 fade` }))).join('')) },
  { t: 'You see the whole plan.', p: 'The topics people ask about, the pages to write, the fixes to your site, your listings, links from other sites and reviews.',
    pic: pic('Every part of the plan laid out as one board.', ['Topics', 'Pages', 'Site fixes', 'Listings', 'Links', 'Reviews'].map((w, i) => B(40 + i % 3 * 312, 60 + (i / 3 | 0) * 300, 296, 280, { cls: [0, 4].includes(i) ? 'red' : 'dark', a: `in ${100 + i * 160} 600 pop`, st: 'border-radius:calc(20*var(--u)) 0 calc(20*var(--u)) calc(20*var(--u))' }, T(28, 180, w, 70, { cls: 'big' }) + bars(30, 36, [170, 210, 120], { t: 700 + i * 160, gap: 30, h: 12, st: 'background:#ffffff55' }))).join(''), { cls: 'on-paper' }) },
  { t: 'We write and fix pages in batches.', p: 'Clear, useful answers to what your customers ask, a batch at a time, along with the fixes behind the scenes.',
    pic: pic('A page gets a clear heading and answers added.', [browser(80, 40, 840, 620, [B(0, 34, 840, 586, { cls: 'wire' }), T(50, 80, 'How often should a<br>pool be cleaned?', 84, { cls: 'big', a: 'in 200 900 wipe' }), bars(52, 276, [720, 690, 730, 420], { t: 900, gap: 34 }), T(50, 440, 'More answers', 44, { cls: 'big tred', a: 'in 1600 500 fade' }), ...['What does it cost?', 'Do you fix pumps?'].map((w, i) => B(50, 496 + i * 58, 740, 50, { a: `in ${1800 + i * 260} 600 up`, st: 'background:#eee8df;border-radius:8px' }, T(18, 9, w, 28)))].join(''))].join(''), { cls: 'on-red' }) },
  { t: 'You check the facts.', p: 'You know your work better than we do, so nothing goes up until you say it is right.',
    pic: pic('A wrong word is crossed out and fixed.', [B(80, 70, 840, 560, { cls: 'card' }, [T(60, 60, 'We service', 80, { cls: 'big' }), T(60, 156, 'Fresno only', 110, { cls: 'big', st: 'opacity:.35' }), svg(line('M54 212H470', { a: 'in 700 500 draw', st: 'stroke:#c91c1d;stroke-width:14' }), 840, 560), T(60, 288, 'Fresno, Clovis and Madera', 78, { cls: 'big tred', a: 'in 1200 900 wipe' })].join('')), B(560, 470, 330, 120, { cls: 'red', a: 'in 2400 420 stamp', st: 'rotate:-6deg;border-radius:calc(14*var(--u))' }, T(165, 22, 'That\'s right', 78, { cls: 'big is-mid' }))].join('')) },
  { t: 'It goes live. Then we check again.', p: 'We take the same reading the same way and lay it beside the starting line, so you see what changed and what is next.',
    pic: pic('The same check is done again and laid beside the first one.', [T(70, 60, 'Starting line', 40, { a: 'in 100 500 fade' }), T(930, 60, 'Today', 40, { cls: 'is-end', a: 'in 900 500 fade' }), ...['Google', 'The map', 'AI answers'].map((w, i) => B(60, 140 + i * 180, 400, 156, { a: `in ${200 + i * 140} 600 left`, st: 'border:calc(4*var(--u)) solid #ffffff66;border-radius:calc(16*var(--u))' }, T(30, 48, w, 62, { cls: 'big' })) + B(540, 140 + i * 180, 400, 156, { a: `in ${1000 + i * 300} 600 right`, st: 'background:#fff;color:#141313;border-radius:calc(16*var(--u))' }, T(30, 48, w, 62, { cls: 'big' }) + tick(300, 42, 72, { a: `in ${1500 + i * 300} 450 pop` })))].join(''), { cls: 'on-ink' }) },
];
export default {
  path: 'marketing/seo-ai-visibility',
  main: [
    hero({ name: 'SEO / AI Answers', tone: 'is-paper', shape: 'is-flip', scene: open, h1: '<span data-a="in 1700 500 lit" class="tred">Show up</span> <span data-a="in 200 600 lit">when people search for what you do,</span> <span data-a="in 3300 600 lit">and when they</span> <span data-a="in 5300 500 lit" class="tred">ask AI who to call.</span>',
      p: 'We fix the behind-the-scenes setup, the pages and the content so Google and AI assistants understand your business and point the right people to you.' }),
    film('SEO and AI Answers', 'seo'),
    how({ kind: 'rows', tone: 'is-white', steps: steps.map((s, i) => ({ ...s, tone: ['is-white', 'is-ink', 'is-paper', 'is-red', 'is-white'][i] })) }),
    get(['Technical and page-by-page search fixes', 'Local search, Google profile and service-area pages', 'Content that answers what customers actually ask', 'Setup that helps AI assistants name you', 'Plain reports and a clear list of what\'s next'], 'is-ink'),
    work({ tone: 'is-paper', h: 'Websites we built.', p: 'Two real client sites, built so people can find what they need.', body: `<div class="sm-tours is-pair">${tour('Net Metering Systems', 'net-metering-systems', { href: '/portfolio/case-studies/net-metering-systems' })}${tour('Excel Sign Company', 'excel-sign-company', { sec: 22 })}</div>` }),
    close, local('SEO / AI Answers', 'seo'),
  ],
};
