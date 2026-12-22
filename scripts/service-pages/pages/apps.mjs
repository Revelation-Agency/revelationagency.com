import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, soon, band, how, get, work, tour, close, M, page, browser, phone } from '../lib.mjs';
const W = 900, H = 600, CW = 180, CH = 60;
const mess = [['Paid?', '#ffd9d9'], ['', ''], ['ask Mike', '#fff3b0'], ['', ''], ['???', '#ffd9d9'], ['', ''], ['see text', '#d8ecff'], ['', ''], ['OLD', '#e2e2e2'], ['', ''], ['call back', '#fff3b0'], ['', ''], ['', ''], ['due Fri', '#ffd9d9'], ['', ''], ['', ''], ['copy 2', '#e2e2e2'], ['', ''], ['new one', '#d8f5dd'], ['', ''], ['', ''], ['Paid?', '#ffd9d9'], ['', ''], ['which?', '#fff3b0'], ['', ''], ['see text', '#d8ecff'], ['', ''], ['lost', '#ffd9d9'], ['', ''], ['', ''], ['', ''], ['ask Mike', '#fff3b0'], ['', ''], ['FINAL 3', '#e2e2e2'], ['', ''], ['', ''], ['call back', '#d8ecff'], ['', ''], ['', ''], ['due Fri', '#ffd9d9']];
const grid = svg(line([...Array(6)].map((_, i) => `M${i * CW} 0V${H}`).join('') + [...Array(11)].map((_, i) => `M0 ${i * CH}H${W}`).join(''), { st: 'stroke:#d3cec6;stroke-width:2' }), W, H);
const land = [[60, 90, 320, 54], [60, 156, 300, 54], [60, 222, 330, 54], [60, 288, 260, 54], [560, 90, 300, 60], [560, 170, 60, 200], [630, 200, 60, 170], [700, 150, 60, 220], [770, 260, 60, 110], [60, 420, 150, 52]];
let n = -1;
// A messy spreadsheet sorts itself into the app we built, inside the same window.
const open = scene(1000, 900, [
  browser(50, 80, W, H + 34, [
    B(0, 34, W, H, { st: 'background:#fff' }, grid),
    ...mess.map(([w, c], i) => { if (!w) return ''; n++; const cx = i % 5 * CW, cy = 34 + (i / 5 | 0) * CH, l = land[n % land.length], k = n;
      return B(cx, cy, CW, CH, { cls: 'tmp', a: `tmp ${100 + k * 55} 2600 pop;go 1750 750 ${l[0] - cx},${l[1] - cy},.8`, st: `background:${c}` }, T(14, 14, w, 28, { st: 'color:#2a2727' })); }),
    page(`${M}/reservwise-page.webp`, { w: W, h: H, a: 'in 2350 900 iris', now: 1 }), page(`${M}/reservwise-split.webp`, { w: W, h: H, a: 'in 3500 800 fade', now: 1 }),
  ].join('')),
  phone(740, 360, 226, 480, page(`${M}/reservwise-phone.webp`, { y: 0, w: 206, h: 460, now: 1 }), { a: 'in 4200 800 up' }),
  ...[['Your customers', 40, 4900], ['Your team', 348, 5100], ['You', 578, 5300]].map(([w, x, t], i) => pill(x, 762, [292, 214, 128][i], 72, w, { fs: 32, a: `in ${t} 500 pop`, st: 'background:#fff;color:#141313' })),
].join(''), { with: '.sm-hero h1', label: 'A messy spreadsheet sorts itself into ReservWise, an app we built, on a computer and a phone.' });

const scr = (x, w, inner, t, o = {}) => phone(x, 40, w, 620, inner, { a: `in ${t} 700 up`, st: '--pr:40', ...o });
const steps = [
  { t: 'We start with the one job it has to do', p: 'One sentence on what it does, the three to five main screens, and what is in the first version. The rest can wait.',
    pic: pic('One job is picked. The other ideas wait.', [B(70, 60, 860, 230, { cls: 'red', a: 'in 100 700 up', st: 'border-radius:calc(20*var(--u))' }, T(46, 34, 'The one job', 34, { st: 'opacity:.8' }) + T(46, 88, 'Book a service visit', 122, { cls: 'big' })),
      T(74, 330, 'First version', 32, { a: 'in 900 500 fade' }), ...['Pick a day', 'Add photos', 'Get a text'].map((w, i) => pill(70 + i * 290, 382, 272, 92, w, { fs: 38, cls: 'dark', a: `in ${1000 + i * 180} 600 pop` })), T(74, 518, 'Later', 32, { cls: 'mut', a: 'in 1700 500 fade' }), ...['Payments', 'Reports'].map((w, i) => B(70 + i * 290, 566, 272, 84, { cls: 'dash', a: `in ${1800 + i * 160} 600 fade` }, T(136, 22, w, 36, { cls: 'is-mid mut' })))].join('')) },
  { t: 'You click through the whole thing', p: 'Every screen, laid out and tappable, before we build it. We also settle who can open what.',
    pic: pic('Three tappable screens for booking a visit.', [scr(50, 280, [T(24, 36, 'Pick a day', 50, { cls: 'big' }), ...[...Array(20)].map((_, i) => B(20 + i % 5 * 46, 130 + (i / 5 | 0) * 66, 38, 50, { st: `background:${i === 11 ? 'var(--red)' : '#eee8df'};border-radius:calc(8*var(--u))` })), pill(20, 500, 220, 66, 'Next', { cls: 'red', fs: 32 })].join(''), 100),
      scr(360, 280, [T(24, 36, 'Add photos', 50, { cls: 'big' }), P(20, 130, 220, 160, `${M}/ivory-truck-mockup.webp`, { a: 'in 1700 600 pop' }), B(20, 306, 220, 160, { cls: 'dash' }, T(110, 40, '+', 80, { cls: 'big is-mid mut' })), pill(20, 500, 220, 66, 'Next', { cls: 'red', fs: 32 })].join(''), 300),
      scr(670, 280, [tick(80, 130, 96, { a: 'in 3000 600 pop' }), T(130, 260, 'You\'re<br>booked', 84, { cls: 'big is-mid', a: 'in 3200 600 up' })].join(''), 500), hand({ x: 780, y: 420, a: 'path 700 2400 -580,150|-590,150|-280,150|-280,150|0,0' })].join('')) },
  { t: 'We build it in pieces you can try', p: 'Each piece works before the next one starts. You try it as it goes, and a second reviewer checks every piece.',
    pic: pic('Finished pieces stack up one at a time and each gets checked.', ['Booking', 'Photos', 'Text alerts', 'Staff view'].map((w, i) => B(110 + (i % 2) * 400, 90 + (i / 2 | 0) * 270, 380, 250, { cls: i % 3 ? 'dark' : 'red', a: `mv ${100 + i * 700} 700 0,-420;in ${100 + i * 700} 200 fade`, st: 'border-radius:calc(18*var(--u))' }, T(34, 140, w, 76, { cls: 'big' }) + tick(280, 28, 70, { a: `in ${700 + i * 700} 450 pop`, bg: '#fff', color: '#141313' }))).join('')) },
  { t: 'We connect it and test it', p: 'It gets hooked to your other tools and tested with made-up records, never with your real customers.',
    pic: pic('The app connects to your calendar, your CRM and your payments.', [svg(line('M500 350L200 160M500 350L800 160M500 350L200 560M500 350L800 560', { a: 'in 500 900 draw', st: 'color:#fff;stroke-width:6' })), B(380, 250, 240, 200, { a: 'in 100 600 pop', st: 'background:#fff;color:#141313;border-radius:calc(28*var(--u))' }, T(120, 44, 'Your<br>app', 72, { cls: 'big is-mid' })),
      ...[['Calendar', 60, 110], ['Your CRM', 670, 110], ['Text alerts', 60, 510], ['Website', 670, 510]].map(([w, x, y], i) => pill(x, y, 270, 100, w, { fs: 38, cls: 'dark', a: `in ${900 + i * 200} 600 pop` }) + tick(x + 236, y - 22, 58, { a: `in ${2000 + i * 260} 450 pop`, bg: '#1b8f4d' }))].join(''), { cls: 'on-red' }) },
  { t: 'You walk the finished app', p: 'We go through the finished thing together, screen by screen, before anyone else gets in.',
    pic: pic('The finished ReservWise app on a phone, walked screen by screen.', [phone(350, 26, 300, 648, page(`${M}/reservwise-phone.webp`, { y: 0, w: 280, h: 628 })), ...[['Works on a phone', 60, 130], ['Reads clearly', 700, 260], ['Buttons do what they say', 24, 470]].map(([w, x, y], i) => B(x, y, 270, 110, { a: `in ${500 + i * 600} 600 up` }, tick(0, 6, 54, { bg: '#1b8f4d' }) + T(70, 4, w, 33, { w: 210 })))].join(''), { cls: 'on-paper' }) },
  { t: 'It goes live, and we look after it', p: 'It opens when you say yes. After that we keep it fast, safe and up to date, with a written way to undo any change.',
    pic: pic('The app switches on.', [T(500, 110, 'On', 330, { cls: 'big is-mid', a: 'in 900 500 zoom' }), B(330, 440, 340, 160, { cls: 'red', st: 'border-radius:99em' }, B(196, 14, 132, 132, { a: 'mv 400 600 -182,0', st: 'border-radius:50%;background:#fff' }))].join(''), { cls: 'on-ink' }) },
];
export default {
  path: 'branding/apps-digital-products',
  main: [
    hero({ name: 'Apps', tone: 'is-red', shape: 'is-flip', scene: open, h1: '<span data-a="in 2400 500 lit">Custom apps and portals</span> <span data-a="in 3500 500 lit">built around</span> <span data-a="in 200 600 lit">how your business</span> <span data-a="in 4800 500 lit">really runs.</span>',
      p: 'When a website isn\'t enough, we build focused tools for your customers, your staff and your sales team. Simple to use, clear about who can see what, and easy to keep up.' }),
    soon('Apps', B(0, 0, 1600, 900, { st: 'background:#0f3d22' }) + browser(560, 90, 1000, 680, page(`${M}/reservwise-split.webp`, { w: 1000, h: 646 }), { a: 'mv 0 1200 120,0' }) + phone(1300, 300, 250, 540, page(`${M}/reservwise-phone.webp`, { y: 0, w: 230, h: 520 }), { a: 'mv 200 1200 0,160' })),
    how({ kind: 'steady', tone: 'is-paper', extra: 'is-swap', steps }),
    get(['Customer and staff portals', 'Dashboards and in-house tools', 'Web apps that work well on a phone', 'Design, clickable samples and the build', 'Connections to your other tools, access rules, reports and launch help'], 'is-ink', 'is-side'),
    work({ tone: 'is-white', h: 'Apps we run ourselves.', p: 'These are our own products, built in-house. They are not client projects.', body: `<div class="sm-tours">${tour('ReservWise', 'x', { href: '/portfolio/case-studies/reservwise', note: 'Built in-house', wide: `${M}/reservwise-split.webp`, tall: `${M}/reservwise-phone.webp` })}</div><p class="sm-house">Also built in-house: <a href="/portfolio/case-studies/revelation-portal">Revelation Portal</a> and <a href="/portfolio/case-studies/life-os">Life OS</a></p>` }),
    close,
  ],
};
