import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, film, band, how, get, work, mosaic, tour, close, chat, phone, browser, M } from '../lib.mjs';
// Leads drop through the same steady board. Good ones land in calls, forms and bookings. Junk rolls off the side.
const pegs = [...Array(5)].map((_, r) => [...Array(r % 2 ? 6 : 7)].map((_, c) => `<circle cx="${80 + c * 140 + (r % 2) * 70}" cy="${190 + r * 92}" r="9" fill="#141313"/>`).join('')).join('');
const bins = [['Calls', 40], ['Forms', 350], ['Booked', 660]];
const lead = (name, x, y, t, d, path, junk) => pill(x, y, 176, 72, name, { fs: 34, cls: junk ? 'tmp' : 'red', st: junk ? 'background:#b9b0a4;color:#141313' : '', a: junk ? `tmp ${t} ${t + d} fade;path ${t} ${d} ${path}` : `in ${t} 160 fade;path ${t} ${d} ${path}|0,0` });
const drop = (x, y, sx, z) => `${sx - x},${40 - y}|${sx - x + z},${150 - y}|${sx - x - z},${250 - y}|${(sx - x) * .5 + z},${350 - y}|${(sx - x) * .25 - z * .4},${460 - y}|0,${600 - y}`.replace(/(\d+\.\d)\d+/g, '$1');
const open = scene(1000, 900, [
  svg(pegs, 1000, 900),
  ...bins.map(([w, x]) => B(x, 612, 300, 262, { st: 'background:#fff;border-radius:0 0 calc(24*var(--u)) calc(24*var(--u));box-shadow:inset 0 calc(-7*var(--u)) 0 #c91c1d' }, T(150, 176, w, 78, { cls: 'big is-mid' }))),
  lead('Asdf', 420, 60, 300, 1900, '0,0|-60,110|80,210|180,300|420,420|700,560', 1), lead('Maria', 102, 700, 700, 1500, drop(102, 700, 380, 44)), lead('Sam', 412, 700, 1500, 1500, drop(412, 700, 460, -50)), lead('555-000', 400, 60, 2100, 1900, '0,0|70,110|-60,210|-200,300|-420,420|-760,560', 1),
  lead('Luis', 722, 700, 2700, 1500, drop(722, 700, 420, 46)), lead('Priya', 102, 624, 3400, 1400, drop(102, 624, 440, -40)), lead('Tom', 722, 624, 4000, 1400, drop(722, 624, 480, 40)), lead('Dee', 412, 624, 4500, 1300, drop(412, 624, 440, 36)),
  B(330, 0, 340, 118, { cls: 'dark', st: 'border-radius:0 0 calc(26*var(--u)) calc(26*var(--u));z-index:4' }, T(170, 24, 'Your ad', 78, { cls: 'big is-mid' })),
].join(''), { with: '.sm-hero h1', label: 'Leads drop from your ad through a board. Real people land in calls, forms and booked. Junk rolls off the side.' });
const card = (x, y, w, h, t, a, cls = 'card') => B(x, y, w, h, { cls, a, st: 'border-radius:calc(18*var(--u))' }, T(30, h / 2 - 34, t, 66, { cls: 'big' }));
const steps = [
  { t: 'We agree on what a good lead is.', p: 'Who counts, who doesn\'t, and the offer that gets them to raise a hand. We plan the page and the follow-up behind it too.',
    pic: pic('A good lead has a real name, a real need and lives nearby.', [B(250, 40, 500, 620, { cls: 'card', a: 'in 100 700 up' }, [B(180, 40, 140, 140, { cls: 'red', st: 'border-radius:50%' }, svg('<circle cx="20" cy="15" r="7" fill="#fff"/><path d="M7 34c0-17 26-17 26 0z" fill="#fff"/>', 40, 40)), T(250, 206, 'A good lead', 74, { cls: 'big is-mid' }), ...['Real name', 'Real need', 'Close by'].map((w, i) => tick(60, 316 + i * 94, 60, { a: `in ${800 + i * 350} 450 pop`, bg: '#1b8f4d' }) + T(146, 324 + i * 94, w, 42))].join(''))].join('')) },
  { t: 'You see every ad and page first.', p: 'The ad, the form and the page laid out together, so it feels like one path from the first click.',
    pic: pic('A real ad we made leads to a short form.', [B(40, 120, 460, 386, { cls: 'card ph', a: 'in 100 700 left' }, `<img src="${M}/hvac-ad.webp" alt="" loading="lazy" decoding="async">`), svg(line('M520 320h110M596 284l36 36-36 36', { a: 'in 800 600 draw', st: 'stroke:#fff;stroke-width:9' })), B(660, 70, 300, 520, { cls: 'card', a: 'in 1100 700 right' }, [T(26, 28, 'Book a<br>tune-up', 62, { cls: 'big' }), ...['Your name', 'Your phone', 'What\'s wrong?'].map((w, i) => B(26, 180 + i * 78, 248, 62, { st: 'background:#f0ebe3;border-radius:8px' }, T(16, 18, w, 24, { cls: 'mut' }))), pill(26, 430, 248, 62, 'Send', { cls: 'red', fs: 30 })].join(''))].join(''), { cls: 'on-red' }) },
  { t: 'We build it switched off, then test it.', p: 'Tracking, forms and phone numbers all get checked with a pretend lead before your money is on the line.',
    pic: pic('A pretend lead goes through every stop and passes.', [svg(line('M130 350H870', { st: 'stroke-width:8;opacity:.25' }) + line('M130 350H870', { a: 'in 400 2400 draw', st: 'stroke:#c91c1d;stroke-width:10' })), ...['Ad', 'Form', 'List', 'Alert'].map((w, i) => B(40 + i * 246, 262, 180, 176, { cls: 'card', st: 'border-radius:50%' }, T(90, 58, w, 62, { cls: 'big is-mid' })) + tick(150 + i * 246, 244, 66, { a: `in ${700 + i * 700} 450 pop`, bg: '#1b8f4d' })), T(500, 90, 'Pretend lead', 76, { cls: 'big is-mid' }), T(500, 530, 'Money still off', 76, { cls: 'big is-mid tred', a: 'in 3300 500 up' })].join('')) },
  { t: 'It starts when you say go.', p: 'You approve the start date, the daily spend and the account. That yes is what turns it on.',
    pic: pic('You press go.', [B(320, 130, 360, 360, { cls: 'red', a: 'hit 1200', st: 'border-radius:50%;box-shadow:0 0 0 calc(22*var(--u)) #ffffff1c,0 0 0 calc(60*var(--u)) #ffffff0d' }, T(180, 88, 'Go', 210, { cls: 'big is-mid' })), hand({ x: 610, y: 400, a: 'path 200 1000 260,220|0,0' })].join(''), { cls: 'on-ink' }) },
  { t: 'Every lead reaches a person fast.', p: 'An alert goes out right away, a few questions sort the good ones, and each lead lands on your list with an owner.',
    pic: pic('A new lead pops up on a phone and somebody claims it.', [phone(330, 24, 340, 660, [B(16, 90, 288, 170, { a: 'in 400 600 down', st: 'background:#f0ebe3;border-radius:22px' }, T(20, 20, 'New lead', 26, { cls: 'tred' }) + T(20, 60, 'Maria needs a<br>tune-up today', 31)), pill(16, 288, 288, 76, 'I\'ve got it', { cls: 'red', fs: 34, a: 'in 1100 500 up;hit 2100' }), T(160, 420, 'Calling', 90, { cls: 'big is-mid', a: 'in 2600 500 up' })].join('')), hand({ x: 600, y: 330, a: 'path 1300 800 240,220|0,0' })].join('')) },
  { t: 'We watch it daily and wrap it up.', p: 'Cost, lead quality, speed and sales side by side. A plain note tells you what to keep, change or stop.',
    pic: pic('What to keep, what to change and what to stop.', [card(60, 60, 880, 176, 'Keep the tune-up ad', 'in 200 700 left', 'red'), card(60, 262, 880, 176, 'Change the evening hours', 'in 700 700 left', 'dark'), B(60, 464, 880, 176, { a: 'in 1200 700 left', st: 'border:calc(4*var(--u)) solid #b9b0a4;border-radius:calc(18*var(--u));color:#78716b' }, T(30, 50, 'Stop the one bringing Asdf', 66, { cls: 'big' }))].join('')) },
];
export default {
  path: 'sales/lead-gen-ads',
  css: `@media (min-width: 901px) {
  /* Keep replay in the space below the copy, clear of the Booked bin. */
  .sm-hero .sm-again { left: calc(var(--side) - 14px); right: auto; bottom: 2px; }
}
@container (max-width: 410px) {
  .sm-strip .mut { font-size: calc(31 * var(--u)); left: calc(12 * var(--u)); top: calc(14 * var(--u)); }
  .sm-strip .phone .tred, .sm-strip .pill { font-size: calc(34 * var(--u)); }
}`,
  main: [
    hero({ name: 'Lead Gen Ads', tone: 'is-paper', scene: open, h1: '<span data-a="in 200 500 lit">Ads built to bring in</span> <span data-a="in 1900 400 lit" class="tred">calls,</span> <span data-a="in 2800 400 lit" class="tred">forms</span> <span data-a="in 4000 500 lit">and booked appointments.</span>',
      p: 'We connect your ads to a clear offer, a simple form or page, and instant follow-up, so every lead reaches the right person fast and nothing sits.' }),
    film('Lead Gen Ads', 'lead-gen'),
    get(['An offer and campaign plan built to get leads', 'Lead forms and landing pages', 'A few questions that sort good leads from tire-kickers', 'Instant alerts and a CRM connection', 'Reports from first click to closed sale'], 'is-red'),
    how({ kind: 'strip', tone: 'is-white', steps, n: 3 }),
    work({ tone: 'is-ink', body: `<div class="sm-tours is-side">${tour('Net Metering Systems', 'net-metering-systems', { href: '/portfolio/case-studies/net-metering-systems' })}</div><div style="height:clamp(40px,5vw,80px)"></div>` + mosaic([{ c: 6, ar: '940/788', src: `${M}/hvac-ad.webp`, alt: 'Infinite Heating and Cooling ad', cap: 'Infinite Heating &amp; Cooling · Ad' }, { c: 6, ar: '1056/816', src: `${M}/infinite-bifold.webp`, alt: 'Infinite Roofing Solutions brochure', cap: 'Infinite Roofing Solutions · Brochure' }]) + '<p class="sm-house">Case study: <a href="/portfolio/case-studies/trust-energy-marketing">Trust Energy advertising</a></p>' }),
    close,
  ],
};
