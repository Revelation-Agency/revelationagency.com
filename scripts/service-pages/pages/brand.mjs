import { B, T, P, Pin, pill, bars, svg, line, tick, hand, scene, pic, hero, soon, band, how, get, work, mosaic, close, local } from '../lib.mjs';
const M = '/assets/img/services/motion';
const CARD = [`${M}/ivory-business-cards.webp`, 1376, 768, 346, 379, 1.91];
const SIGN = [`${M}/ivory-signage.webp`, 1376, 768, 693, 277, 1.41];
const SHIRT = [`${M}/ivory-apparel.webp`, 1376, 768, 1013, 293, 1.4];
const HAT = [`${M}/ivory-hat.webp`, 1376, 768, 605, 300, 1.47];
const X = 500, Y = 388, D = 470;

// The mark never leaves the middle. Everything it lives on changes around it.
const open = scene(1000, 900, [
  `<div class="b" style="--x:-600;--y:-400;--bw:2200;--bh:1700;background:#262526"></div>`,
  svg([line(`M${X} ${Y - 226}a226 226 0 1 1-.1 0`, { cls: 'tmp', a: 'tmp 100 1500 draw', st: 'stroke:#e6dfc0;stroke-width:4' }),
    line(`M${X} ${Y - 206}a206 206 0 1 0 .1 0`, { cls: 'tmp', a: 'tmp 220 1500 draw', st: 'stroke:#e6dfc0;stroke-width:3' }),
    line(`M${X} ${Y - 150}a150 150 0 1 1-.1 0`, { cls: 'tmp', a: 'tmp 340 1500 draw', st: 'stroke:#e6dfc0;stroke-width:4' })].join(''), 1000, 900),
  Pin([`${M}/ivory-mark.webp`, 900, 900, 450, 450, D / 882], X, Y, { a: 'in 650 900 iris' }),
  Pin(CARD, X, Y, { a: 'in 1650 620 wipeup' }),
  Pin(SIGN, X, Y, { a: 'in 2500 620 wipe' }),
  Pin(SHIRT, X, Y, { a: 'in 3350 620 wipedown' }),
  Pin(HAT, X, Y, { a: 'in 4200 620 wipeup' }),
  B(-62, 0, 1613, 900, { a: 'in 5150 900 iris' }, `<img src="${M}/ivory-truck-mockup.webp" alt="" loading="eager" decoding="async">`),
].join(''), { cls: 'is-cover', with: '.sm-hero h1', label: 'The Ivory Pool Services mark stays in one place while a business card, a sidewalk sign, a shirt, a hat and a truck appear around it.' });

const guide = (x, y, w, h, sx, sy, sw, o = {}) => { // a window onto the real brand guide (1920 wide)
  const k = w / sw;
  return B(x, y, w, h, { ...o, cls: `ph ${o.cls || ''}` }, `<div class="b" style="--x:${-sx * k};--y:${-sy * k};--bw:${1920 * k};--bh:${1072 * k}"><img src="${M}/ivory-brand-guide.webp" alt="" loading="lazy" decoding="async"></div>`);
};
const mood = (x, t, bg, fg, font, a) => B(x, 330, 270, 290, { cls: 'card', a, st: `background:${bg};color:${fg}` },
  T(135, 80, 'Aa', 110, { cls: 'is-mid', st: font }) + B(30, 236, 64, 26, { st: `background:${fg};border-radius:9em` }) + B(104, 236, 40, 26, { st: 'background:#c9b98a;border-radius:9em' }) + T(28, 26, t, 26));

const steps = [
  { t: 'We learn your business and set the direction.', p: 'We list everything that needs making, agree on one line that says who you are, and look at two or three moods before anything gets drawn.',
    pic: pic('Notes about the business sit above three different moods. One of the moods is picked.', [
      T(60, 52, 'Who you help', 40, { a: 'in 100 700 type' }), T(60, 112, 'What sets you apart', 40, { a: 'in 500 800 type' }), T(60, 172, 'How you sound', 40, { a: 'in 1000 700 type' }),
      T(940, 52, 'One line that<br>says who you are', 54, { cls: 'big is-end tred', a: 'in 1500 700 up', st: 'text-align:right' }), svg(line('M60 270H940', { a: 'in 1500 900 draw', st: 'stroke-width:3' })),
      mood(60, 'Bold', '#c91c1d', '#fff', 'font-family:var(--display);font-weight:400', 'in 2000 700 up'), mood(365, 'Classic', '#262526', '#e6dfc0', 'font-family:Georgia,serif;font-weight:400', 'in 2150 700 up'), mood(670, 'Friendly', '#fff', '#22577a', 'font-weight:800', 'in 2300 700 up'),
      B(350, 315, 300, 320, { a: 'in 3100 500 pop', st: 'border:calc(7*var(--u)) solid var(--bright);border-radius:calc(28*var(--u))' }), tick(610, 296, 64, { a: 'in 3300 500 pop' })].join('')) },
  { t: 'You see the full look in one place.', p: 'Logo, colors and lettering laid out together, with at least two or three versions of every piece so you have something to compare.',
    pic: pic('Four versions of the Ivory Pool Services mark, its two colors and its lettering, from the real brand guide.', [
      guide(57, 62, 225, 225, 839, 110, 182, { cls: 'card', a: 'in 100 700 pop' }), guide(302, 62, 333, 225, 1058, 115, 262, { cls: 'card', a: 'in 300 700 pop' }), guide(655, 62, 288, 225, 1353, 115, 226, { cls: 'card', a: 'in 500 700 pop' }),
      guide(57, 324, 446, 300, 815, 415, 510, { cls: 'card', a: 'in 1100 800 wipe' }), guide(523, 324, 420, 300, 1350, 418, 510, { cls: 'card', a: 'in 1500 800 wipe' })].join(''), { cls: 'on-white' }) },
  { t: 'You get every file and a simple guide.', p: 'Final files for screen and print, plus a guide that shows anyone on your team how to use them.',
    pic: pic('The finished Ivory Pool Services brand guide.', [
      B(50, 46, 900, 502, { cls: 'card ph', a: 'in 100 1100 wipedown' }, `<img src="${M}/ivory-brand-guide.webp" alt="" loading="lazy" decoding="async">`),
      ...['Logo files', 'Colors', 'Lettering', 'Brand guide'].map((w, i) => pill(50 + i * 228, 584, 212, 66, w, { fs: 30, a: `in ${1000 + i * 150} 600 up`, cls: i === 3 ? 'red' : 'dark' }))].join('')) },
  { t: 'You approve it, we hand it over.', p: 'You go through it, ask for changes and give the yes. Then the whole kit is yours to keep.',
    pic: pic('A folder of brand files gets an approved stamp.', [
      B(250, 150, 220, 70, { st: 'background:#a81416;border-radius:calc(16*var(--u)) calc(16*var(--u)) 0 0' }),
      ...[0, 1, 2].map(i => B(300 + i * 26, 120 - i * 26 + 40, 400, 300, { cls: 'card ph', a: `mv ${200 + i * 260} 900 0,-420,1,${i * 5 - 5}`, st: `rotate:${i * 5 - 5}deg` }, `<img src="${M}/${['ivory-signage', 'ivory-apparel', 'ivory-brand-guide'][i]}.webp" alt="" loading="lazy" decoding="async">`)),
      B(250, 270, 500, 330, { cls: 'red', st: 'border-radius:0 calc(20*var(--u)) calc(20*var(--u)) calc(20*var(--u));box-shadow:0 calc(-10*var(--u)) calc(40*var(--u)) #0005' }, T(40, 230, 'Your brand kit', 58, { cls: 'big' })),
      B(560, 330, 340, 130, { a: 'in 1700 420 stamp', st: 'background:#fff;border:calc(9*var(--u)) solid var(--ink);color:var(--ink);rotate:-9deg;border-radius:calc(16*var(--u))' }, T(160, 21, 'Approved', 84, { cls: 'big is-mid' }))].join('')) },
  { t: 'We put it on your site, signs, socials and print.', p: 'Everything rolls out on set dates. We can handle the printing, signs, vehicle graphics and apparel too.',
    pic: pic('Real Ivory Pool Services pieces: truck, sign, shirts and business cards.', [
      P(0, 0, 610, 400, `${M}/ivory-truck-mockup.webp`, { a: 'in 100 800 wipe' }), P(620, 0, 380, 400, `${M}/ivory-signage.webp`, { a: 'in 400 800 wipedown' }),
      P(0, 410, 420, 290, `${M}/ivory-business-cards.webp`, { a: 'in 700 800 wipeup' }), P(430, 410, 570, 290, `${M}/ivory-apparel.webp`, { a: 'in 1000 800 wipe' })].join('')) },
];

// No film for this one yet, so the spot is held by a picture and never by a dead play button.
const hold = soon('Brand Identity', P(0, 0, 1600, 900, `${M}/ivory-brand-mockups.webp`, { a: 'mv 0 6000 0,0,1.08' }));

export default {
  path: 'branding/brand-strategy-identity',
  main: [
    hero({ name: 'Brand Identity', tone: 'is-paper', again: 'is-chip', scene: open,
      h1: '<span data-a="in 200 500 lit">A brand people</span> <span data-a="in 1650 400 lit">recognize,</span> <span data-a="in 3350 400 lit">remember</span> <span data-a="in 5150 500 lit" class="tred">and trust.</span>',
      p: 'Your logo, colors, lettering, voice and the simple rules that keep you looking like one company everywhere, from a phone screen to a truck, a sign or a proposal.' }),
    hold,
    how({ kind: 'stack', tone: 'is-paper', steps }),
    band(['Business cards', 'Trucks', 'Signs', 'Shirts', 'Hats', 'Proposals'], 'is-red'),
    get(['Your story and what makes you different, in plain words', 'A logo and the supporting marks', 'Colors, lettering and a clear visual direction', 'How you sound when you write and speak', 'A brand guide you\'ll actually use, and all the source files'], 'is-ink', 'is-side'),
    work({ body: `<h3 class="sm-name" style="margin-bottom:20px"><a href="/portfolio/case-studies/ivory-pools">Ivory Pool Services</a></h3>` + mosaic([
      { c: 8, src: `${M}/ivory-truck-mockup.webp`, alt: 'Ivory Pool Services truck', cap: 'Truck' }, { c: 4, ar: '100/114', src: `${M}/ivory-signage.webp`, alt: 'Ivory Pool Services sidewalk sign', cap: 'Sidewalk sign', cm: 3 },
      { c: 4, ar: '4/3', cm: 3, src: `${M}/ivory-hat.webp`, alt: 'Ivory Pool Services hat', cap: 'Hat' }, { c: 4, ar: '4/3', cm: 3, src: `${M}/ivory-business-cards.webp`, alt: 'Ivory Pool Services business cards', cap: 'Business cards', pos: '20% 50%' }, { c: 4, ar: '4/3', cm: 3, src: `${M}/ivory-apparel.webp`, alt: 'Ivory Pool Services shirts', cap: 'Shirts' },
    ]) + `<div style="height:clamp(40px,5vw,80px)"></div>` + mosaic([
      { c: 7, ar: '1200/896', src: `${M}/ams-brand-guide.webp`, alt: 'AMS Energy Solutions brand guide', cap: '<a href="/portfolio/case-studies/ams-energy-solutions">AMS Energy Solutions</a> · Brand guide' },
      { c: 5, ar: '1000/1060', src: `${M}/trust-brand-guide.webp`, alt: 'Trust Energy brand guide', cap: '<a href="/portfolio/case-studies/trust-energy">Trust Energy</a> · Brand guide', pos: 'top' }]) }),
    close, local('Brand Identity', 'branding'),
  ],
};
