import { B, T, P, pill, bars, svg, line, tick, scene, pic, hero, soon, band, how, get, work, mosaic, close, M } from '../lib.mjs';
const AW = 700, AH = 587, AX = 60, AY = 110;
const plate = (n, x, y, t) => `<div class="b multiply" data-a="in 0 300 fade;mv 0 ${t} ${x},${y}" style="--x:${AX};--y:${AY};--bw:${AW};--bh:${AH}"><img src="${M}/plate-${n}.webp" alt="" loading="eager" decoding="async"></div>`;
const crop = line('M60 60v34M26 110h-34M760 60v34M794 110h34M60 713v34M26 697h-34M760 713v34M794 697h34', { a: 'in 200 900 draw', st: 'stroke-width:3' });

// Four inks slide into line and become one finished piece, the way it happens on a press.
const open = scene(1000, 900, [
  B(AX, AY, AW, AH, { st: 'background:#fff;box-shadow:0 0 0 1px #0002' }),
  plate('y', -150, 44, 1500), plate('m', 130, -60, 1750), plate('c', -80, -70, 2000), plate('k', 90, 80, 2250),
  B(AX, AY, AW, AH, { a: 'in 2150 260 fade' }, `<img src="${M}/hvac-ad.webp" alt="" loading="eager" decoding="async">`),
  svg(crop, 1000, 900),
  ...[['#00a0e1', 0], ['#e10078', 1], ['#ffde00', 2], ['#191818', 3]].map(([c, i]) => B(AX + 230 + i * 62, 734, 48, 48, { a: `in ${300 + i * 120} 400 pop`, st: `background:${c};border-radius:50%` })),
  B(620, 60, 350, 270, { cls: 'card ph', a: 'in 2700 800 right', st: 'rotate:5deg;border-radius:4px' }, `<img src="${M}/infinite-bifold.webp" alt="" loading="eager" decoding="async">`),
  B(560, 560, 420, 272, { cls: 'card ph', a: 'in 3300 800 right', st: 'rotate:-4deg;border-radius:4px' }, `<img src="${M}/hope-trifold.webp" alt="" loading="eager" decoding="async">`),
  B(690, 350, 290, 166, { cls: 'card ph', a: 'in 3900 800 right', st: 'rotate:3deg;border-radius:6px' }, `<img src="${M}/ams-card-back.webp" alt="" loading="eager" decoding="async">`),
  B(30, 640, 330, 189, { cls: 'card ph', a: 'in 4400 800 left', st: 'rotate:-6deg;border-radius:6px' }, `<img src="${M}/ams-card-front.webp" alt="" loading="eager" decoding="async">`),
].join(''), { with: '.sm-hero h1', label: 'Four ink colors slide into line and become a real printed ad, then brochures and business cards land around it.' });

const sheet = (x, y, w, h, src, o = {}) => B(x, y, w, h, { cls: 'card ph', ...o, st: `border-radius:3px;${o.st || ''}` }, `<img src="${M}/${src}.webp" alt="" loading="lazy" decoding="async"${o.pos ? ` style="object-position:${o.pos}"` : ''}>`);
const steps = [
  { tone: 'is-white', t: 'We learn your business and set the direction.', p: 'We make the list of every piece you need, who will hold it and where they will see it. Then two or three looks to choose from.',
    pic: pic('A list of the pieces needed, written out one by one.', ['Sales deck', 'Proposal', 'Yard signs', 'Shirts', 'Flyer'].map((w, i) => T(90, 50 + i * 122, w, 118, { cls: 'big', a: `in ${150 + i * 330} 800 wipe` }) + svg(line(`M90 ${162 + i * 122}H910`, { a: `in ${250 + i * 330} 800 draw`, st: 'stroke-width:3;opacity:.35' })) + tick(840, 62 + i * 122, 72, { a: `in ${2000 + i * 160} 450 pop`, bg: '#fff', color: '#c91c1d' })).join(''), { cls: 'on-red' }) },
  { tone: 'is-paper', t: 'You see the full look in one place.', p: 'Every piece laid out together, with at least two or three versions of each, so you can tell it is all one company.',
    pic: pic('Three versions of a flyer side by side. One is picked.', [0, 1, 2].map(i => B(50 + i * 310, 90, 280, 440, { cls: 'card', a: `in ${100 + i * 200} 700 up`, st: 'overflow:hidden;border-radius:4px' }, [
      [B(0, 0, 280, 200, { cls: 'red' }) + T(24, 60, 'Your<br>message', 66, { cls: 'big', st: 'color:#fff' }) + bars(24, 240, [220, 180, 200], {}) + pill(24, 360, 150, 48, 'Call today', { cls: 'red', fs: 22 })],
      [P(0, 0, 280, 440, `${M}/excel-shop.webp`) + B(0, 0, 280, 440, { st: 'background:linear-gradient(#0000 30%,#000d)' }) + T(24, 250, 'Your<br>message', 66, { cls: 'big', st: 'color:#fff' }) + pill(24, 372, 150, 48, 'Call today', { cls: 'red', fs: 22 })],
      [B(0, 0, 280, 440, { cls: 'dark' }) + T(140, 90, 'Your', 110, { cls: 'big is-mid', st: 'color:#fff' }) + T(140, 186, 'message', 76, { cls: 'big is-mid tred' }) + pill(50, 340, 180, 52, 'Call today', { fs: 24, st: 'background:#fff;color:#111' })]][i])).join('') + B(346, 76, 308, 468, { a: 'in 1700 500 pop', st: 'border:calc(8*var(--u)) solid var(--bright);border-radius:calc(14*var(--u))' }) + T(500, 580, 'This one', 74, { cls: 'big is-mid tred', a: 'in 1900 500 up' })) },
  { tone: 'is-ink', t: 'You get every file and a simple guide.', p: 'Finished files in the right format and size, plus templates your team can reuse without starting from scratch.',
    pic: pic('A finished brochure with trim lines, checked and ready for the printer.', [sheet(150, 90, 700, 452, 'hope-trifold', { a: 'in 100 900 wipe' }), svg([line('M150 40v34M850 40v34M150 558v34M850 558v34M100 90h34M866 90h34M100 542h34M866 542h34', { a: 'in 900 800 draw', st: 'stroke-width:4;color:#fff' }), line('M383 90v452M617 90v452', { a: 'in 1400 800 draw', st: 'stroke-width:3;color:#fff;opacity:.6' })].join('')),
      pill(290, 612, 420, 68, 'Ready for the printer', { cls: 'red', fs: 33, a: 'in 2200 600 pop' })].join(''), { cls: 'on-ink' }) },
  { tone: 'is-red', t: 'You approve it, we hand it over.', p: 'You see a proof before anything prints. Mark it up, we fix it, and it goes when you say yes.',
    pic: pic('A proof of a real business card gets approved.', [sheet(170, 80, 660, 377, 'ams-card-front', { a: 'in 100 800 up' }), svg(line('M420 100c-190-20-250 120-90 170s330 10 330-90-120-90-240-80z', { cls: 'tmp', a: 'tmp 800 2200 draw', st: 'stroke:#c91c1d;stroke-width:9' })),
      B(330, 470, 400, 150, { a: 'in 2500 420 stamp', st: 'background:#fff;color:var(--red);border:calc(10*var(--u)) solid var(--red);border-radius:calc(16*var(--u));rotate:-6deg' }, T(190, 24, 'Approved', 98, { cls: 'big is-mid' }))].join('')) },
  { tone: 'is-white', t: 'We put it on signs, socials and print.', p: 'We can handle the printing too: paper, signs, vehicle graphics and apparel, delivered on set dates.',
    pic: pic('Real finished pieces: truck graphics, a sidewalk sign, shirts and a printed ad.', [sheet(30, 30, 560, 312, 'ivory-truck-mockup', { a: 'in 100 700 left' }), sheet(610, 30, 360, 312, 'ivory-signage', { a: 'in 350 700 right' }), sheet(30, 362, 360, 308, 'hvac-ad', { a: 'in 600 700 left' }), sheet(410, 362, 560, 308, 'ivory-apparel', { a: 'in 850 700 right' })].join('')) },
];
const hold = soon('Design', P(0, 0, 1600, 900, `${M}/hope-trifold.webp`, { a: 'mv 0 7000 0,0,1.1' }));

export default {
  path: 'branding/design',
  main: [
    hero({ name: 'Design', tone: 'is-white', scene: open, h1: '<span data-a="in 200 500 lit">Professional design</span> <span data-a="in 2200 500 lit">for everything</span> <span data-a="in 3000 500 lit" class="tred">your customers</span> <span data-a="in 4200 500 lit">and team see.</span>',
      p: 'Decks, proposals, signs, print, apparel, ads and social templates, all made from your brand so every piece looks like it came from the same company. We can handle the printing too.' }),
    hold,
    band(['Decks', 'Proposals', 'Signs', 'Print', 'Apparel', 'Ads', 'Templates'], 'is-red', true),
    how({ kind: 'rows', tone: 'is-white', steps }),
    work({ tone: 'is-paper', body: mosaic([
      { c: 7, ar: '1600/1035', src: `${M}/hope-trifold.webp`, alt: 'Hope Now trifold brochure', cap: 'Hope Now For Youth · Trifold brochure' }, { c: 5, ar: '1000/908', src: `${M}/hvac-ad.webp`, alt: 'Infinite Heating and Cooling ad', cap: 'Infinite Heating &amp; Cooling · Ad', fit: 'contain', bg: '#fff' },
      { c: 5, ar: '1056/816', src: `${M}/infinite-bifold.webp`, alt: 'Infinite Roofing Solutions bifold brochure', cap: 'Infinite Roofing Solutions · Bifold brochure' }, { c: 7, ar: '1600/866', src: `${M}/ams-card-back.webp`, alt: 'AMS Energy Solutions business card', cap: 'AMS Energy Solutions · Business card' },
      { c: 6, src: `${M}/ivory-signage.webp`, alt: 'Ivory Pool Services sidewalk sign', cap: 'Ivory Pool Services · Sidewalk sign', cm: 3, ar: '4/3' }, { c: 6, src: `${M}/ivory-apparel.webp`, alt: 'Ivory Pool Services shirts', cap: 'Ivory Pool Services · Shirts', cm: 3, ar: '4/3' }]) }),
    get(['Sales decks, proposals and presentations', 'Print, signs, apparel and event materials', 'Ad and campaign designs', 'Social media templates and graphics', 'Templates you can reuse, and files ready for the printer'], 'is-ink'),
    close,
  ],
};
