import { B, T, P, pill, svg, line, tick, scene, pic, hero, film, how, get, work, close, local, band, phone, M } from '../lib.mjs';
const im = (n, now = 1) => `<img src="${M}/${n}.webp" alt="" loading="${now ? 'eager' : 'lazy'}" decoding="async">`;
const wave = (x, y, w, h, n, a) => svg(line(Array.from({ length: n }, (_, i) => { const k = (Math.sin(i * 1.7) * .5 + Math.sin(i * .63) * .5 + 1.1) / 2.1; const p = x + i * w / n; return `M${p.toFixed(1)} ${(y - h * k / 2).toFixed(1)}v${(h * k).toFixed(1)}`; }).join(''), { a, st: 'stroke:#ed2a31;stroke-width:6' }), 1600, 720);

// One steady frame. A pencil sketch becomes the real shot, the next shots cut in, then it is trimmed for each screen.
const FX = 420, FY = 90, FW = 760, FH = 428;
const shot = (n, t, fx, inner = '') => B(FX, FY, FW, FH, { cls: 'ph', a: `in ${t} 500 ${fx}` }, `<div class="b" data-a="mv ${t} 2600 0,0,1.09" style="--x:0;--y:0;--bw:${FW};--bh:${FH}">${im(n)}</div>${inner}`);
const cap = (words, t) => T(FW / 2, FH - 88, words, 58, { cls: 'big is-mid', a: `in ${t} 500 up`, st: 'color:#fff;text-shadow:0 2px 14px #000c' });
const clip = (x, w, n, t) => B(x, 574, w, 74, { cls: 'ph', a: `in ${t} 500 wipe`, st: 'border-radius:calc(8*var(--u))' }, im(n));
const open = scene(1600, 720, [
  B(FX, FY, FW, FH, { st: 'background:#fff' }), B(FX, FY, FW, FH, { cls: 'ph', a: 'in 100 1300 wipe' }, im('excel-shop-sketch')),
  shot('excel-shop', 1500, 'fade'), shot('excel-truck', 2700, 'wipe'), shot('excel-jewelers', 3600, 'wipeup'), shot('excel-juju', 4500, 'wipe', cap('Made right here', 4900)),
  svg([line(`M${FX - 18} ${FY + 60}v-78h78M${FX + FW - 60} ${FY - 18}h78v78M${FX + FW + 18} ${FY + FH - 60}v78h-78M${FX + 60} ${FY + FH + 18}h-78v-78`, { a: 'in 0 900 draw', st: 'stroke:#fff;stroke-width:6' })].join(''), 1600, 720),
  B(FX + FW - 128, FY + 20, 104, 44, { st: 'background:#000a;border-radius:99em' }, B(16, 14, 16, 16, { st: 'background:#ed2a31;border-radius:50%' }) + T(42, 9, 'REC', 24, { st: 'color:#fff' })),
  clip(FX, 200, 'excel-shop', 1500), clip(FX + 208, 170, 'excel-truck', 2700), clip(FX + 386, 170, 'excel-jewelers', 3600), clip(FX + 564, 196, 'excel-juju', 4500),
  B(FX + FW, 560, 6, 150, { a: `mv 1500 4300 ${-FW},0 soft`, st: 'background:#fff;z-index:3' }),
  wave(FX, 690, FW, 44, 76, 'in 1500 3600 draw'),
  phone(120, 130, 226, 420, `<div class="ph b" style="--x:0;--y:0;--bw:206;--bh:400">${im('excel-juju')}</div>`, { a: 'in 5300 800 right' }),
  B(1254, 180, 300, 300, { cls: 'ph', a: 'in 5500 800 left', st: 'border:calc(8*var(--u)) solid #fff' }, im('excel-jewelers')),
].join(''), { cls: 'is-band', with: '.sm-hero h1', label: 'A pencil sketch of a sign maker at work turns into the real shot. More shots follow in the same frame, then the video is cut for a phone and a square post.' });

const fr = (x, y, n, t, k = 1) => B(x, y, 280 * k, 176 * k, { cls: 'card ph', a: `in ${t} 600 pop`, st: 'border-radius:calc(8*var(--u))' }, im(n, 0));
const steps = [
  { t: 'We pick the type of video and the idea.', p: 'What it has to do, who will watch it and where. You get the idea in words and pictures first.',
    pic: pic('One idea is picked from three kinds of video.', [...['Company story', 'Customer story', 'Short ad'].map((w, i) => B(60, 60 + i * 200, 880, 172, { cls: i === 1 ? 'red' : 'dark', a: `in ${100 + i * 200} 700 left`, st: 'border-radius:calc(16*var(--u))' }, T(44, 42, w, 98, { cls: 'big' }))), tick(820, 300, 92, { a: 'in 1200 500 pop', bg: '#fff', color: '#c91c1d' })].join('')) },
  { t: 'You see every scene before we make it.', p: 'A scene-by-scene layout, so changes happen on paper and not after the shoot.',
    pic: pic('A storyboard of six scenes, sketched and filled in.', ['excel-shop-sketch', 'excel-shop', 'excel-truck', 'excel-jewelers', 'excel-daniels', 'excel-juju'].map((n, i) => fr(50 + i % 3 * 310, 90 + (i / 3 | 0) * 270, n, 100 + i * 230) + T(54 + i % 3 * 310, 276 + (i / 3 | 0) * 270, `Scene ${i + 1}`, 28, { a: `in ${250 + i * 230} 400 fade` })).join(''), { cls: 'on-paper' }) },
  { t: 'We check it, then build it scene by scene.', p: 'A second set of eyes goes over the plan. Then clips, voice and music get matched up one scene at a time.',
    pic: pic('Clips and music line up on an editing timeline.', [B(180, 40, 640, 370, { cls: 'ph' }, im('excel-shop', 0)), ...['excel-shop', 'excel-truck', 'excel-jewelers', 'excel-juju'].map((n, i) => B(50 + i * 226, 450, 216, 92, { cls: 'ph', a: `mv ${200 + i * 260} 700 ${[-300, 200, 320, 420][i]},${[-80, 160, -120, 100][i]}`, st: 'border-radius:8px' }, im(n, 0))),
      svg(line(Array.from({ length: 74 }, (_, i) => `M${54 + i * 12.2} ${600 - 34 * Math.abs(Math.sin(i * .9) * Math.cos(i * .31)) - 5}v${68 * Math.abs(Math.sin(i * .9) * Math.cos(i * .31)) + 10}`).join(''), { a: 'in 1300 1500 draw', st: 'color:#ed2a31;stroke-width:6' }))].join(''), { cls: 'on-ink' }) },
  { t: 'You review the cut.', p: 'Watch it, tap where something should change, and we fix it. Nothing is final until you say so.',
    pic: pic('Notes are left on a cut and get checked off.', [B(70, 60, 860, 484, { cls: 'ph', st: 'border-radius:14px' }, im('excel-trucks', 0)), B(70, 590, 860, 14, { cls: 'bar' }), B(70, 590, 520, 14, { cls: 'red', a: 'in 100 1800 grow', st: 'border-radius:9em;transform-origin:left' }),
      ...[[300, 200], [610, 360]].map(([x, y], i) => B(x, y, 78, 78, { cls: 'red', a: `in ${700 + i * 600} 500 pop`, st: 'border-radius:50% 50% 50% 6%;border:calc(5*var(--u)) solid #fff' }, T(34, 9, i + 1, 50, { cls: 'big is-mid' })) + tick(x, y, 78, { a: `in ${2100 + i * 300} 450 pop`, bg: '#1b8f4d', st: 'border:calc(5*var(--u)) solid #fff' }))].join('')) },
  { t: 'You get every size, and we can post it.', p: 'Wide for your website, upright for phones, square for feeds. The files are yours, and we can publish them for you.',
    pic: pic('The same video in wide, upright and square.', [B(40, 150, 520, 293, { cls: 'ph', a: 'in 100 700 up', st: 'border-radius:12px' }, im('excel-juju', 0)), B(590, 60, 262 * .84, 466 * .84, { cls: 'ph', a: 'in 450 700 up', st: 'border-radius:12px' }, im('excel-juju', 0)), B(590, 474, 180, 180, { cls: 'ph', a: 'in 800 700 up', st: 'border-radius:12px' }, im('excel-juju', 0)),
      T(40, 464, 'Website', 34, { a: 'in 900 500 fade' }), T(826, 240, 'Phone', 34, { a: 'in 1100 500 fade' }), T(790, 548, 'Feed', 34, { a: 'in 1300 500 fade' })].join(''), { cls: 'on-red' }) },
];
// Real client films. They open on YouTube.
// The client's own mark fills the box, and the film's still loads over it, so a box is never blank.
const vid = (id, who, what, c, href, logo, bg) => `<figure style="--c:${c};--cm:6;--ar:16/9"><a class="sm-m sm-yt" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" style="background:${bg}!important"><img class="sm-yt__mark" src="/assets/img/portfolio/${logo}" alt="" loading="lazy" decoding="async"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="${who}: ${what}" loading="lazy" decoding="async" onerror="this.remove()"><span>Watch on YouTube</span></a><figcaption><a href="/portfolio/case-studies/${href}">${who}</a> · ${what}</figcaption></figure>`;
export default {
  path: 'branding/video-visual-content',
  css: `.sm-yt{position:relative;background:#262222!important;color:#fff}.sm-yt img{position:absolute;inset:0}.sm-yt img.sm-yt__mark{inset:9% 24% 39%;width:52%;height:52%;object-fit:contain}.sm-yt span{position:absolute;left:16px;bottom:16px;background:#c91c1d;color:#fff;border-radius:99px;padding:10px 18px;font-size:14px;font-weight:700}`,
  main: [
    hero({ name: 'Video', tone: 'is-ink', shape: 'is-wide', scene: open, h1: '<span data-a="in 100 500 lit">Video that</span> <span data-a="in 1500 500 lit" class="tred">shows people</span> <span data-a="in 2700 500 lit">what you</span> <span data-a="in 4500 500 lit">actually do.</span>',
      p: 'We plan, film and edit brand films, customer stories, how-to videos, short ads and drone footage, each made for where it will be watched: your website, social, ads or sales calls.' }),
    film('Video', 'video'),
    how({ kind: 'strip', tone: 'is-paper', steps, n: 6, extra: 'is-five' }),
    work({ tone: 'is-ink', body: `<div class="sm-mosaic">${[vid('QuLm8_c20mc', 'Net Metering Systems', 'Ad', 7, 'net-metering-systems-video', 'net-metering-systems/logo.png', '#fff'), vid('Gad3_XYV46s', 'Trust Energy', 'Brand film', 5, 'trust-energy-video', 'trust-energy/logo.png', '#f4f2ee'), vid('BHHD9jxc0Yc', 'The Whole Vine Festival', 'Festival film', 5, 'the-whole-vine-video', 'the-whole-vine/logo.png', '#4a2545'), vid('6oK3rmfmB70', 'Hope Now For Youth', 'Banquet story', 7, 'hope-now-for-youth-video', 'hope-now-for-youth/logo.png', '#2a2727')].join('')}</div>` }),
    band(['Company stories', 'Customer stories', 'How-to videos', 'Short ads', 'Drone'], 'is-red'),
    get(['Your company story on film', 'Customer stories and reviews on camera', 'How-to and social videos', 'Short ads and quick cuts for every platform', 'Planning, filming, editing and every size you need'], 'is-paper'),
    close, local('Video', 'video-production'),
  ],
};
