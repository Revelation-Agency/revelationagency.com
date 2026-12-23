import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, film, band, how, get, work, tour, close, chat, phone, M } from '../lib.mjs';
const H = 'stroke:#141313;stroke-width:6';
const sky = (c, t, end) => B(-1200, -400, 4000, 1700, end ? { a: `in ${t} 700 fade`, st: `background:${c}` } : { st: `background:${c}` });
const crown = (c, a) => `<g ${a}><path d="M486 330c-54 4-84-40-56-80-26-50 22-94 62-78 26-40 92-26 96 20 46 14 46 78 4 96-16 40-72 60-106 42z" style="fill:${c};stroke:#141313;stroke-width:6"/></g>`;
const dots = (n, c, y, seed, r) => [...Array(n)].map((_, i) => `<circle cx="${(i * 137 + seed) % 2900 - 650}" cy="${y + (i * 71) % 470}" r="${r}" fill="${c}"/>`).join('');
// The house never moves. The seasons go by outside, and a friendly note shows up in each one.
const open = scene(1600, 720, [
  sky('#d9e9d2'), sky('#ffe3a6', 1500, 1), sky('#f3c7a0', 2900, 1), sky('#cfdce6', 4300, 1),
  svg([line('M-900 600H2500', { st: H }), line('M500 600V330', { st: H + ';stroke-width:14' }),
    crown('#7fae6a', 'class="tmp" data-a="tmp 0 1700 fade"'), crown('#3f8a4a', 'class="tmp" data-a="tmp 1500 3100 fade"'), crown('#d9702b', 'class="tmp" data-a="tmp 2900 4500 fade"'),
    `<g data-a="in 4300 600 fade">${line('M500 420l-54-74M500 400l62-90M500 350l-30-80M530 356l44-14M470 380l-40-6', { st: H + ';stroke-width:9' })}${dots(84, '#fff', 40, 60, 7)}<path d="M-900 603c300-14 700 8 1420-6s300 10 520-4 980 6 1460 6v900H-900z" fill="#fff"/></g>`,
    `<path d="M640 600V380L830 240l190 140v220z" fill="#fbf7f0" stroke="#141313" stroke-width="6"/><path d="M610 402L830 238l220 164" fill="none" stroke="#c91c1d" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M790 600V470h84v130z" fill="#c91c1d" stroke="#141313" stroke-width="6"/><circle cx="858" cy="540" r="6" fill="#141313"/>`,
    `<g>${[672, 906].map(x => `<rect x="${x}" y="430" width="84" height="76" fill="#cfe0ea" stroke="#141313" stroke-width="6" data-a="tint 5700 500 fill #cfe0ea" style="fill:#ffd766"/>${line(`M${x + 42} 430v76M${x} 468h84`, { st: H + ';stroke-width:4' })}`).join('')}</g>`,
    line('M1090 600V500h64v36h-64', { st: H }), `<path d="M1090 500h64v38h-64z" fill="#141313"/><path data-a="in 600 500 pop" d="M1146 500v-34h22v16h-22" fill="#c91c1d"/>`].join(''), 1600, 720),
  chat(880, 70, 400, 150, 'Thanks for having us out!', { cls: 'tmp', a: 'tmp 400 1700 up', fs: 42 }),
  chat(880, 70, 400, 150, 'Time for a quick yearly check?', { cls: 'tmp', a: 'tmp 1900 3100 up', fs: 42 }),
  chat(880, 70, 400, 150, 'Know anyone who needs us?', { cls: 'tmp', a: 'tmp 3300 4500 up', fs: 42 }),
  chat(840, 66, 440, 98, 'Ready when you are.', { a: 'in 4700 600 up', fs: 38, pad: 26 }),
  chat(925, 186, 355, 98, 'Yes, let\'s do it.', { me: 1, a: 'in 5700 600 pop', fs: 38, pad: 26 }),
].join(''), { cls: 'is-band', with: '.sm-hero h1', label: 'A house stays put while spring, summer, fall and winter go by. A friendly note arrives in each season, and the customer says yes.' });
const mail = (x, y, w, t, a, img) => B(x, y, w, 440, { cls: 'card', a, st: 'overflow:hidden' }, P(0, 0, w, 170, img) + T(24, 196, t, 46, { cls: 'big' }) + bars(24, 310, [w - 60, w - 100], { gap: 28, h: 12 }) + pill(24, 372, 140, 44, 'Book it', { cls: 'red', fs: 22 }));
const steps = [
  { t: 'We plan who hears from you, and when.', p: 'We start with who is on your list, how they agreed to hear from you, and which group they belong in.',
    pic: pic('A list of people is sorted into new leads, customers and past customers.', [...['New leads', 'Customers', 'Past customers'].map((w, i) => B(40 + i * 312, 60, 296, 580, { cls: i === 2 ? 'red' : 'card', a: `in ${100 + i * 160} 600 up` }, T(24, 28, w, 48, { cls: 'big' }))), ...[...Array(12)].map((_, i) => B(76 + i % 3 * 312 + (i / 3 | 0) % 2 * 118, 170 + (i / 6 | 0) * 230, 96, 96, { a: `mv ${600 + i * 90} 800 ${(i * 173) % 500 - 250},${(i * 91) % 300 - 150},.6`, st: `border-radius:50%;background:${i % 3 === 2 ? '#fff' : '#e3dbcf'}` }, svg('<circle cx="20" cy="15" r="7" fill="#8d8478"/><path d="M7 34c0-17 26-17 26 0z" fill="#8d8478"/>', 40, 40)))].join('')) },
  { t: 'You see every message first.', p: 'The whole program: each email and text, when it goes out, and what makes it stop. A reply, a booking or an opt-out ends it.',
    pic: pic('Three messages laid out in order with a stop rule at the end.', [mail(40, 90, 290, 'Good to<br>meet you', 'in 100 700 up', `${M}/ivory-truck-mockup.webp`), mail(355, 90, 290, 'A quick<br>question', 'in 400 700 up', `${M}/ivory-signage.webp`), mail(670, 90, 290, 'Still<br>here', 'in 700 700 up', `${M}/ivory-hat.webp`), pill(230, 572, 540, 80, 'They reply? It stops.', { cls: 'red', fs: 42, a: 'in 1700 600 pop' })].join('')) },
  { t: 'We test it on real phones and inboxes.', p: 'It goes to our own inboxes and phones first, so the links work and it reads right on a small screen.',
    pic: pic('A test message arrives in an inbox and on a phone.', [B(50, 80, 560, 540, { cls: 'card', a: 'in 100 700 up' }, T(36, 32, 'Inbox', 60, { cls: 'big' }) + B(24, 124, 512, 110, { cls: 'red', a: 'in 900 600 down', st: 'border-radius:calc(14*var(--u))' }, T(24, 32, 'Test: Good to meet you', 36)) + bars(36, 280, [440, 380, 460, 400, 420], { gap: 52, h: 18 })), phone(680, 60, 270, 580, B(16, 80, 218, 120, { cls: 'chat', a: 'in 1500 600 pop', st: 'background:#ece8e2;box-shadow:none' }, T(18, 18, 'Test: Hi! Quick<br>question for you.', 25, { st: 'font-weight:500;line-height:1.3' })) + tick(85, 260, 80, { a: 'in 2200 500 pop', bg: '#1b8f4d' }))].join('')) },
  { t: 'It goes out when you say.', p: 'One clear yes from you: which group, and when. Mailers and flyers get printed once you approve the print and postage.',
    pic: pic('A send button is pressed and messages fly out.', [pill(300, 270, 400, 160, 'Send', { cls: 'red', fs: 84, a: 'hit 1100' }), hand({ x: 580, y: 380, a: 'path 200 900 260,200|0,0' }), ...[[90, 90], [420, 60], [760, 100], [80, 510], [430, 550], [770, 500]].map(([x, y], i) => B(x, y, 150, 100, { cls: 'card', a: `mv ${1300 + i * 90} 900 ${425 - x},${300 - y},.2;in ${1300 + i * 90} 200 fade`, st: 'border-radius:8px' }, svg(line('M6 8l69 48 69-48', { st: 'stroke:#c91c1d;stroke-width:6' }), 150, 100)))].join('')) },
  { t: 'Replies go to a real person.', p: 'Someone with a name answers. We keep track of replies, booked visits and people who come back.',
    pic: pic('A customer replies and a person on your team answers.', [chat(60, 80, 560, 150, 'Hey, can you come look at the back fence too?', { a: 'in 200 600 left', fs: 44 }), B(800, 330, 130, 130, { cls: 'red', a: 'in 1100 600 pop', st: 'border-radius:50%' }, svg('<circle cx="20" cy="15" r="7" fill="#fff"/><path d="M7 34c0-17 26-17 26 0z" fill="#fff"/>', 40, 40)), chat(220, 300, 550, 150, 'This is Ana. Yes, we can. Is Thursday good?', { me: 1, a: 'in 1500 600 right', fs: 44 }), chat(60, 510, 340, 104, 'Thursday it is.', { a: 'in 2700 600 left', fs: 42 })].join('')) },
];
export default {
  path: 'marketing/email-lifecycle-marketing',
  // Leave room for the wrapped text beside the alternating pictures.
  css: `@media (min-width: 901px) and (max-width: 1080px) {
  .sm-road .sm-step + .sm-step { margin-top: -3vw; }
}`,
  main: [
    hero({ name: 'Customer Nurture', tone: 'is-paper', shape: 'is-wide', scene: open, h1: '<span data-a="in 300 500 lit">Follow-up that</span> <span data-a="in 1900 500 lit">brings customers back</span> <span data-a="in 4700 500 lit">and moves leads</span> <span data-a="in 5700 500 lit" class="tred">to yes.</span>',
      p: 'Email, text, mailers and flyers that keep past customers coming back and gently move new leads toward a decision, from the first question to the repeat job and the referral.' }),
    film('Customer Nurture', 'nurture'),
    how({ kind: 'road', tone: 'is-paper', steps }),
    get(['Email and text follow-up sequences', 'Helpful info for new leads, plus appointment reminders', 'Welcome and check-in messages for new customers', 'Win-back and referral campaigns', 'Lists split the right way, tracked and tied to your CRM'], 'is-red'),
    work({ tone: 'is-ink', h: 'Websites we built.', p: 'Follow-up works best when it leads somewhere good. These are real client sites we built.', body: `<div class="sm-tours is-pair">${tour('Risen Sun Solar &amp; Roofing', 'risen-sun')}${tour('Net Metering Systems', 'net-metering-systems', { href: '/portfolio/case-studies/net-metering-systems' })}</div>` }),
    close,
  ],
};
