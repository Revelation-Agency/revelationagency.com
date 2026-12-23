import { B, T, P, pill, bars, svg, line, tick, hand, scene, pic, hero, film, band, how, get, work, close, chat, phone } from '../lib.mjs';
const S = 'stroke:#fff;stroke-width:6';
const shops = [['Dentist', 5200], ['Bakery', 0], ['Property managers', 1], ['Roof supply', 2], ['Gym', 0], ['Florist', 5200]];
// One steady street. The right doors light up, a note goes to each, and one opens.
const shop = (i) => { const x = 20 + i * 262, on = i === 2 || i === 3 || i === 1, t = 900 + i * 260;
  return `<g>${on ? `<path d="M${x + 14} 330h122v170H${x + 14}zM${x + 156} 300h72v300h-72z" fill="#ffd766" data-a="in ${t} 500 fade"/>` : ''}${line(`M${x} 600V${[150, 176, 158, 170, 140, 180][i]}h242V600`, { st: S, a: `in ${i * 90} 900 draw` })}${line(`M${x - 6} 288h254M${x + 14} 330h122v170H${x + 14}zM${x + 156} 600V300h72v300`, { st: S, a: `in ${200 + i * 90} 900 draw` })}
  ${[...Array(6)].map((_, k) => `<path d="M${x + k * 40.4} 252h40.4v36a20 20 0 0 1-40.4 0z" fill="${k % 2 ? '#fff' : '#8f0f12'}"/>`).join('')}<circle cx="${x + 216}" cy="456" r="5" fill="${on ? '#141313' : '#fff'}"/></g>`; };
const env = (x, y, a) => B(x, y, 84, 58, { a, st: 'background:#fff;border-radius:6px;z-index:3' }, svg(line('M5 7l37 27 37-27', { st: 'stroke:#c91c1d;stroke-width:5' }), 84, 58));
const open = scene(1600, 720, [
  svg([line('M-900 603H2500', { st: S }), ...shops.map((_, i) => shop(i))].join(''), 1600, 720),
  ...[1, 2, 3].map(i => T(20 + i * 262 + 121, 204, ['', 'Bakery', 'Property', 'Roof supply'][i], 42, { cls: 'big is-mid', a: `in ${900 + i * 260} 500 fade` })),
  env(334, 560, 'mv 2000 900 -500,40'), env(596, 560, 'mv 2250 900 -600,40'), env(858, 560, 'mv 2500 900 -700,40'),
  // The third door opens and somebody steps out.
  B(962, 303, 72, 297, { a: 'in 3700 400 fade', st: 'background:#141313' }), svg(`<g data-a="in 4000 600 up"><circle cx="998" cy="392" r="26" fill="#ffe2c4"/><path d="M960 600V470c0-52 76-52 76 0v130z" fill="#fff"/></g>`, 1600, 720),
  chat(820, 12, 476, 128, 'Good timing.<br>Can you talk Tuesday?', { a: 'in 4600 600 pop', fs: 36, pad: 22 }),
  chat(470, 38, 330, 88, 'Tuesday works.', { me: 1, a: 'in 5500 600 pop', fs: 36, pad: 22, st: 'background:#141313' }),
].join(''), { cls: 'is-band', with: '.sm-hero h1', label: 'A street of businesses. The right doors light up, a note reaches each one, a door opens and somebody says yes to a talk.' });
const steps = [
  { t: 'We agree who to reach and what to say.', p: 'The kind of customer you want most, why they would care, and a short deck that lays the whole idea out.',
    pic: pic('The right fit is checked off. The wrong fit is crossed out.', [['Property managers', 1], ['Close to your shop', 1], ['Already need this work', 1], ['Everybody with an email', 0]].map(([w, y], i) => B(60, 50 + i * 154, 880, 130, { cls: y ? 'card' : 'flat', a: `in ${100 + i * 180} 600 left`, st: y ? '' : 'background:#0000;color:#78716b;box-shadow:inset 0 0 0 3px #b9b0a4;border-radius:16px' }, T(36, 34, w, 72, { cls: 'big' }) + (y ? tick(778, 30, 70, { a: `in ${1000 + i * 250} 450 pop`, bg: '#1b8f4d' }) : svg(line('M30 68H660', { a: 'in 2000 500 draw', st: 'stroke:#c91c1d;stroke-width:9' }), 880, 130)))).join('')) },
  { t: 'You see the plan and the messages.', p: 'Who is in and who is out, sample messages in your voice, how many go out a day, and where the replies land.',
    pic: pic('A short plain message with a real reason to write.', [B(90, 50, 820, 600, { cls: 'card', a: 'in 100 700 up' }, [T(50, 44, 'Hi Dana,', 50, { a: 'in 500 500 fade' }), T(50, 130, 'I saw you manage the building on Fourth. The back stairwell light is out.', 46, { w: 720, a: 'in 900 700 fade', st: 'font-weight:500;line-height:1.35' }), T(50, 338, 'We fix those. Want me to take a look this week?', 46, { w: 720, a: 'in 1600 700 fade', st: 'font-weight:500;line-height:1.35' }), pill(50, 500, 340, 66, 'A real reason to write', { cls: 'red', fs: 29, a: 'in 2300 500 pop' })].join(''))].join(''), { cls: 'on-paper' }) },
  { t: 'We set up your sending so it lands.', p: 'Outreach gets its own address, separate from your main email. We warm it up slowly and test on made-up prospects first.',
    pic: pic('Sending starts small and grows slowly so messages land.', [svg(line('M60 610H940', { st: 'stroke-width:4' })), ...[60, 90, 130, 180, 240, 310, 390].map((h, i) => B(80 + i * 124, 610 - h, 96, h, { cls: i === 6 ? 'red' : 'dark', a: `in ${200 + i * 200} 700 rise`, st: 'transform-origin:bottom;border-radius:8px 8px 0 0' })), T(60, 60, 'A little more<br>each day', 100, { cls: 'big', a: 'in 100 700 up' })].join('')) },
  { t: 'We send a first small batch together.', p: 'The first messages wait for you. You read them the way your prospects will.',
    pic: pic('Five messages wait in a row for a yes.', [T(500, 56, 'Waiting for you', 90, { cls: 'big is-mid' }), ...[0, 1, 2, 3, 4].map(i => B(60 + i * 180, 270, 160, 110, { cls: 'card', a: `in ${200 + i * 160} 600 up`, st: 'border-radius:8px' }, svg(line('M7 9l73 52 73-52', { st: 'stroke:#c91c1d;stroke-width:6' }), 160, 110)) + tick(104 + i * 180, 424, 72, { a: `in ${1500 + i * 220} 450 pop`, bg: '#1b8f4d' }))].join('')) },
  { t: 'You approve how it sounds.', p: 'If it doesn\'t sound like you, we change it. Nothing runs on its own until you like the voice.',
    pic: pic('A stiff line is crossed out and written the way you would say it.', [T(70, 90, 'We are pleased to offer<br>premier solutions', 72, { cls: 'big', st: 'opacity:.55' }), svg(line('M64 128H640M64 196H560', { a: 'in 500 700 draw', st: 'stroke:#fff;stroke-width:9' })), T(70, 340, 'We fix lights.<br>Fast.', 168, { cls: 'big', a: 'in 1300 800 wipe' })].join(''), { cls: 'on-red' }) },
  { t: 'It runs every day.', p: 'Good replies get sorted and go straight to a person on your team who owns them.',
    pic: pic('A good reply rings through to a person on your team.', [chat(60, 80, 540, 150, 'Yes, come look. Who do I talk to?', { a: 'in 200 600 left', fs: 46, st: 'color:#141313' }), svg(line('M330 250c0 140 120 170 280 170', { a: 'in 900 800 draw', st: 'stroke:#ed2a31;stroke-width:8' })), phone(640, 120, 270, 500, T(125, 110, 'Good<br>reply', 100, { cls: 'big is-mid', a: 'in 1600 600 pop' }) + pill(30, 350, 190, 74, 'Call back', { cls: 'red', fs: 32, a: 'in 2000 500 up' }))].join(''), { cls: 'on-ink' }) },
];
export default {
  path: 'sales/lead-generation-outreach',
  css: `@media (min-width: 901px) {
  /* Offset the road's negative row margin when the copy wraps past the picture. */
  .sm-road .sm-step > div:last-child { padding-block: calc(min(6vw, 110px) + 12px); }
  .sm-hero.is-wide .sm-again { grid-row: 2; top: 6px; bottom: auto; }
}
@container (max-width: 350px) {
  .sm-road .pill { font-size: calc(40 * var(--u)); width: max-content; padding-inline: calc(20 * var(--u)); }
  .sm-road .glass .pill { left: 50%; translate: -50% 0; }
}
.ox-set{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(20px,3vw,48px);align-items:stretch}.ox-plan{background:#141313;color:#fff;border-radius:20px;padding:clamp(26px,3vw,46px)}.ox-tag{display:inline-block;background:#c91c1d;border-radius:99px;padding:8px 16px;font-size:14px}.ox h3{font:400 clamp(27px,2.2vw,34px)/1 var(--display);text-transform:uppercase;margin:28px 0 10px}.ox-plan ul{list-style:none;margin:0;padding:0}.ox-plan li{padding:7px 0 7px 30px;position:relative}.ox-plan li::before{content:'';position:absolute;left:3px;top:11px;width:8px;height:13px;border:solid #3ccb7a;border-width:0 3px 3px 0;rotate:42deg}.ox-plan .is-no li::before{border:0;background:#ed2a31;width:16px;height:3px;top:20px;left:0;rotate:0deg}.ox-notes{list-style:none;margin:0;padding:0;display:grid;gap:18px}.ox-notes li{background:#fff;border-radius:20px;padding:clamp(22px,2.4vw,36px);box-shadow:0 10px 30px #1413131a}.ox-notes li:nth-child(2){margin-left:clamp(0px,3vw,48px)}.ox-notes b{font:400 clamp(30px,2.6vw,40px)/1 var(--display);text-transform:uppercase}.ox-notes i{font-style:normal;color:#c91c1d;margin-left:8px}.ox-notes p{margin-top:12px;font-size:18px;max-width:52ch}@media(max-width:900px){.ox-set{grid-template-columns:1fr}.ox-notes li:nth-child(2){margin-left:0}}`,
  main: [
    hero({ name: 'Outreach', tone: 'is-red', shape: 'is-wide', scene: open, h1: '<span data-a="in 4400 500 lit">Start real conversations</span> <span data-a="in 200 500 lit">with the customers</span> <span data-a="in 1300 500 lit">you want most.</span>',
      p: 'We help you pick the right prospects, build the list, shape the offer and run personal outreach by email, phone and other channels. No spam, just credible conversations.' }).replace('<a href="#work" class="sm-ghost">See the work</a>', '<a href="#work" class="sm-ghost">See an example</a>'),
    film('Outreach', 'outreach'),
    how({ kind: 'road', tone: 'is-white', steps }),
    band(['Right people', 'Real reason', 'Real replies'], 'is-red'),
    get(['A clear picture of who to reach, plus research on each', 'A clean, built list', 'Email, phone and other outreach', 'Messages, call scripts and offers, tested', 'Replies sorted and handed to your team in your CRM'], 'is-ink', 'is-side'),
    `<section id="work" class="sm-work is-paper ox" aria-labelledby="work-title"><div class="sm-in"><div class="sm-work__top"><h2 id="work-title">See one before we send one.</h2><p>This is the kind of plan you read and approve first. It's an example for a made-up lighting repair company.</p></div>
<div class="ox-set"><div class="ox-plan"><b class="ox-tag">Example plan</b>
<h3>Who we write to</h3><ul><li>Property managers nearby</li><li>Buildings with outdoor lights</li></ul>
<h3>Who we leave alone</h3><ul class="is-no"><li>Homeowners</li><li>Anyone who said no thanks</li></ul>
<h3>Why they'd care</h3><p>A dark stairwell is a complaint waiting to happen.</p>
<h3>Where replies go</h3><p>To the owner, the same day.</p></div>
<ol class="ox-notes"><li><b>Day 1 <i>Email</i></b><p>Hi Dana, I saw you manage the building on Fourth. The back stairwell light is out. We fix those. Want me to take a look this week?</p></li>
<li><b>Day 4 <i>Call</i></b><p>Hi Dana, it's Marcus. I sent a note about the stairwell light on Fourth. Is that one yours to handle, or should I ask somebody else?</p></li>
<li><b>Day 9 <i>Email</i></b><p>Last note from me. If the light is handled, great. If it isn't, just reply and I'll come by. If you'd rather not hear from me, say so and I'll stop.</p></li></ol></div></div></section>`,
    close,
  ],
};
