import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, film, band, how, get, work, mosaic, tour, close, local, chat, page, site, phone, browser, M } from '../lib.mjs';
// A crowd that never moves. Your name goes up, and only the right people light up.
const right = new Set([62, 85, 88, 107, 131, 147, 172, 176, 199, 214, 235, 240, 263, 281, 284, 309, 70, 118, 160, 226, 252, 297, 330, 341]);
const person = (x, y, on, t) => `<g transform="translate(${x} ${y})"><g${on ? ` data-a="tint ${t} 500 color #575150"` : ''} style="color:${on ? '#ed2a31' : '#575150'}"><circle cx="0" cy="-9" r="8" fill="currentColor"/><path d="M-13 18c0-24 26-24 26 0z" fill="currentColor"/></g></g>`;
const crowd = [...Array(20 * 18)].map((_, i) => { const c = i % 20, r = i / 20 | 0, x = 26 + c * 50 + (r % 2) * 22, y = 34 + r * 50; const d = Math.hypot(x - 500, y - 440); return x > 262 && x < 742 && y > 262 && y < 616 ? '' : person(x, y, right.has(i), Math.round(2100 + d * 3.2)); }).join('');
const open = scene(1000, 900, [
  svg(crowd, 1000, 900),
  B(280, 280, 440, 320, { a: 'in 500 800 pop', st: 'background:#fff;color:#141313;border-radius:calc(18*var(--u));box-shadow:0 0 0 calc(12*var(--u)) #ed2a31' }, T(220, 34, 'Your<br>name', 140, { cls: 'big is-mid', a: 'in 800 700 up' })),
  ...[0, 1, 2].map(i => svg(`<circle class="ln tmp" cx="500" cy="440" r="${330 + i * 120}" pathLength="1" data-a="tmp ${1900 + i * 260} ${2300 + i * 260} fade" style="stroke:#ed2a31;stroke-width:4"/>`, 1000, 900)),
  chat(560, 650, 400, 116, 'AC just quit.', { a: 'in 4300 600 pop', fs: 50, pad: 28 }), chat(90, 740, 500, 116, 'I know who to call.', { me: 1, a: 'in 5300 600 pop', fs: 48, pad: 28 }),
].join(''), { cls: 'is-cover', with: '.sm-hero h1', label: 'In a big crowd, your name goes up and only the right people light up. Later one of them needs you and already knows who to call.' });
const ad = (x, y, w, o = {}) => B(x, y, w, w * .838, { cls: 'ph card', ...o }, `<img src="${M}/hvac-ad.webp" alt="" loading="lazy" decoding="async">`);
export const board = (x, y, words, o = {}) => B(x, y, o.w || 400, o.h || 90, { cls: o.cls || 'card', a: o.a, st: o.st }, T(26, (o.h || 90) / 2 - (o.fs || 40) * .5, words, o.fs || 40, { cls: 'big' }));
const steps = [
  { t: 'We plan who to reach and where they land.', p: 'What the ad has to do, who should see it, and the page and follow-up behind it. Then a checklist so every click and call gets tracked.',
    pic: pic('The path from the right person, to the ad, to the page, to a call.', [svg(line('M170 350H830', { a: 'in 200 1400 draw', st: 'stroke:#c91c1d;stroke-width:9' })), ...['Right person', 'Your ad', 'Your page', 'A call'].map((w, i) => B(40 + i * 236, 250, 212, 200, { cls: i === 3 ? 'red' : 'card', a: `in ${200 + i * 380} 600 pop`, st: 'border-radius:calc(20*var(--u))' }, T(106, 66, w.replace(' ', '<br>'), 60, { cls: 'big is-mid' })))].join('')) },
  { t: 'You see every ad first.', p: 'Every picture, every line of copy and every size, laid out as the whole campaign before any money moves.',
    pic: pic('A real ad we made, shown in three sizes.', [ad(40, 60, 560, { a: 'in 100 700 up' }), ad(630, 60, 330, { a: 'in 350 700 up' }), B(630, 360, 330, 169, { cls: 'ph card', a: 'in 600 700 up' }, `<img src="${M}/hvac-ad.webp" alt="" loading="lazy" decoding="async" style="object-position:top">`), T(40, 580, 'One idea, every size', 70, { cls: 'big', a: 'in 1100 700 wipe' })].join(''), { cls: 'on-paper' }) },
  { t: 'We build it ready to go, switched off.', p: 'It gets set up in the ad account turned off, and we confirm every connection works before you are asked for a yes.',
    pic: pic('The campaign is set up and switched off while every connection is checked.', [B(60, 50, 880, 150, { cls: 'dark', st: 'border-radius:calc(18*var(--u))' }, T(40, 38, 'Campaign', 80, { cls: 'big' }) + B(640, 34, 190, 84, { st: 'background:#4a4645;border-radius:99em' }, B(10, 9, 66, 66, { st: 'background:#fff;border-radius:50%' }) + T(98, 24, 'Off', 34))), ...['Clicks are counted', 'Calls are tracked', 'Leads arrive'].map((w, i) => T(80, 252 + i * 138, w, 82, { cls: 'big', a: `in ${300 + i * 200} 600 left` }) + tick(840, 246 + i * 138, 88, { a: `in ${1200 + i * 400} 450 pop`, bg: '#1b8f4d' }))].join('')) },
  { t: 'It starts when you say go.', p: 'You give one clear yes to the start date, the daily spend and the account. Nothing spends before that.',
    pic: pic('A hand flips the switch from off to on.', [T(500, 70, 'Your go', 200, { cls: 'big is-mid' }), B(290, 330, 420, 200, { a: 'tint 1300 400 background-color #4a4645', st: 'background-color:#1b8f4d;border-radius:99em' }, B(238, 18, 164, 164, { a: 'mv 1200 500 -220,0', st: 'background:#fff;border-radius:50%' })), hand({ x: 640, y: 440, a: 'path 300 900 240,180|-140,0' })].join(''), { cls: 'on-red' }) },
  { t: 'We watch it every day.', p: 'A daily check, and a plain note on what happened and what we would change next.',
    pic: pic('A check mark for each day and one note about what to change.', [...['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => B(50 + i * 184, 60, 166, 220, { cls: 'card', a: `in ${100 + i * 180} 600 up` }, T(83, 30, d, 50, { cls: 'big is-mid' }) + tick(41, 108, 84, { a: `in ${700 + i * 220} 450 pop` }))), chat(120, 350, 760, 240, 'The second ad is bringing better calls. We\'d like to move the money there. Okay?', { a: 'in 2100 700 up', fs: 48, pad: 36 })].join('')) },
  { t: 'You get a wrap-up.', p: 'When it ends you get the whole story in plain words: what we spent, what came in, and what we would do next.',
    pic: pic('A plain one-page wrap-up.', B(220, 40, 560, 620, { cls: 'card', a: 'in 100 800 up' }, [T(46, 44, 'What happened', 74, { cls: 'big' }), ...['What we spent', 'What came in', 'What we\'d do next'].map((w, i) => T(46, 160 + i * 150, w, 38, { cls: 'tred', a: `in ${700 + i * 350} 500 fade` }) + bars(46, 218 + i * 150, [460, 380], { t: 850 + i * 350, gap: 30 }))].join('')), { cls: 'on-ink' }) },
];
export default {
  path: 'marketing/digital-ads',
  // The crowd can bleed off the sides. Fit the messages to the frame once the crop reaches x=960.
  css: `@container (aspect-ratio < 920/900) {
  .sm-hero .chat {
    --u: calc(100cqw / var(--w));
    left: calc(50% + (var(--x) - 500) * var(--u));
    top: calc(100% * var(--y) / var(--h));
  }
}`,
  main: [
    hero({ name: 'Digital Advertising', tone: 'is-ink', shape: 'is-flip', scene: open, h1: '<span data-a="in 500 500 lit">Ads that put your name</span> <span data-a="in 2000 500 lit">in front of</span> <span data-a="in 2500 500 lit" class="tred">the right people</span> <span data-a="in 4300 500 lit">before they need you.</span>',
      p: 'We plan and run your ads on Google, Facebook, Instagram and other platforms: the creative, the targeting, the budget and the tracking. When the goal is leads, it plugs straight into our Lead Gen Ads work.' }),
    film('Digital Advertising', 'digital-ads'),
    how({ kind: 'stack', tone: 'is-paper', steps }),
    band(['Google', 'Facebook', 'Instagram', 'YouTube'], 'is-ink', true),
    get(['An ad plan and where to spend', 'Google, Facebook, Instagram and other platforms set up and run', 'Testing of audiences, offers and ad designs', 'Budget pacing and tracking of calls and forms', 'Landing pages and tracking set up with the ads'], 'is-paper', 'is-tiles'),
    work({ tone: 'is-white', body: mosaic([{ c: 7, ar: '940/788', src: `${M}/hvac-ad.webp`, alt: 'Infinite Heating and Cooling tune-up ad', cap: 'Infinite Heating &amp; Cooling · Ad' }, { c: 5, ar: '1/1.19', src: `${M}/infinite-bifold.webp`, alt: 'Infinite Roofing Solutions brochure', cap: 'Infinite Roofing Solutions · Leave-behind', pos: 'right' }]) + `<div style="height:clamp(40px,5vw,80px)"></div><div class="sm-tours">${tour('Net Metering Systems', 'net-metering-systems', { href: '/portfolio/case-studies/net-metering-systems', note: 'Where their ads can land' })}</div>` }),
    close, local('Digital Advertising', 'google-ads'),
  ],
};
