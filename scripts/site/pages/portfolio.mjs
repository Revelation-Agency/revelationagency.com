// The portfolio: a wall of work that builds itself, eight sites up close, then every project.
import { readFileSync } from 'node:fs';
import { lines, dot, arrow, doors, esc } from '../shell.mjs';
import { job } from './services.mjs';

const all = JSON.parse(readFileSync(new URL('../projects.json', import.meta.url), 'utf8'));
const site = k => `/assets/site/work/${k}-computer-top.webp`, tel = k => `/assets/site/work/${k}-phone-top.webp`;
const piece = k => `/assets/site/wall/${k}.webp`, cover = k => `/assets/site/film/${k}-s.webp`;
const NMS = 'net-metering-systems', EX = 'excel-sign-company', SH = 'shepherd-cleaning', IV = 'ivory-pool-services', RS = 'risen-sun', WV = 'whole-vine', PG = 'plan-grow-lead', RW = 'reservwise';
// Seven columns, thin ones for phones and small pieces. The film opens on the site in the middle.
const wall = [
  [tel(PG), piece('ivory-mark'), tel(EX), piece('trust-brand-guide'), tel(NMS), tel(RW)],
  [cover('ads'), site(RS), piece('hope-trifold'), site(EX), piece('ivory-truck-mockup'), site(RW), cover('social'), site(IV)],
  [tel(SH), tel(IV), piece('ivory-hat'), tel(RW), piece('hvac-ad'), tel(WV)],
  [piece('ivory-brand-guide'), site(PG), cover('websites'), site(NMS), site(WV), piece('ams-card-back'), site(SH), cover('ai')],
  [tel(RS), piece('ivory-business-cards'), tel(WV), tel(PG), piece('ivory-mark'), tel(NMS)],
  [site(SH), piece('ivory-signage'), site(IV), cover('video'), site(RW), piece('infinite-bifold'), site(EX), cover('email')],
  [tel(IV), piece('hvac-ad'), tel(NMS), tel(SH), piece('ivory-apparel'), tel(EX)],
];
const size = src => /computer-top/.test(src) ? 'width="720" height="450"' : /phone-top/.test(src) ? 'width="330" height="680"' : /film/.test(src) ? 'width="640" height="360"' : 'width="560"';

const JOBS = [
  [NMS, 'Net Metering Systems', 'A full growth system for a Clovis solar company: website, video, ads and automation.', 'net-metering-systems', { tone: 'paper', size: '9.4vw' }],
  [IV, 'Ivory Pool Services', 'A full rebrand: identity, website, apparel, signage and bilingual video.', 'ivory-pools', { tone: 'black', side: 1 }],
  [WV, 'The Whole Vine Festival', 'A Fresno State festival. Website, video, paid ads and social.', 'the-whole-vine', { tone: 'red', size: '8.4vw' }],
  [SH, 'Shepherd Cleaning', 'A commercial cleaning brand built from zero: identity, website and AI answer visibility.', 'shepherd-cleaning-solutions', { tone: 'black', phones: 1, size: '10vw' }],
  [EX, 'Excel Sign Company', 'A custom website rebuild for a Clovis sign and graphics company.', 'excel-sign-company', { tone: 'paper', size: '10vw' }],
  [RS, 'Risen Sun Solar & Roofing', 'Full brand identity, custom site and a complete sales system.', 'risen-sun-solar-roofing', { tone: 'red', side: 1 }],
  [PG, 'Plan Grow Lead', 'Logo, brand system and custom website for a coaching brand.', 'plan-grow-lead', { tone: 'black', size: '12vw' }],
  [RW, 'ReservWise', 'Our own app, built in-house. Brand, website, app and sales system shipped together.', 'reservwise', { tone: 'paper', phones: 1, size: '15vw', phone: '20vw' }],
];

const TABS = { branding: ['Branding', [['b1', 'Websites'], ['b2', 'Apps'], ['b3', 'Brand Identity'], ['b4', 'Design'], ['b5', 'Video']]], marketing: ['Marketing', [['m1', 'SEO / AI Answers'], ['m2', 'Social Media'], ['m3', 'Digital Advertising'], ['m4', 'Customer Nurture']]], sales: ['Sales Systems', [['s1', 'Outreach'], ['s2', 'Lead Gen Ads'], ['s3', 'CRMs / Sales Tools'], ['s4', 'AI Automation Systems']]] };
const count = k => all.filter(p => (p.kinds + ' ' + p.disc).split(' ').includes(k)).length;
const tab = (k, n, c, on) => `<button type="button" data-filter="${k}" aria-pressed="${!!on}">${n}<small>${c}</small></button>`;
const OWN = ['ReservWise', 'Revelation Portal', 'Life OS'];
const label = p => p.kinds.split(' ').map(k => TABS[k][0]).join(', ');

const main = `<section class="w-open" data-stop="glide">
  <div class="w-wall" aria-hidden="true">${wall.map((col, c) => `<div>${col.map((src, r) => `<img src="${src}" ${size(src)} alt="" decoding="async"${c === 3 && r === 3 ? ' data-first' : ''}>`).join('')}</div>`).join('')}</div>
  <div class="w-open__shade"></div>
  <div class="w-open__words"><h1>${lines('Proof' + dot)}</h1><p class="r-say r-fade" style="--i:2">Websites, brands, videos and systems we've shipped for operators who refuse to stall.</p></div>
</section>
<section class="r-stack" aria-label="Websites up close">
${JOBS.map(([k, name, say, href, o], n) => job(k, name, say, `/portfolio/case-studies/${href}`, { n, ...o })).join('\n')}
</section>
<section class="w-index on-paper" id="all-work" data-stop="slash">
  <h2 data-in>${lines(['build', `Every <span class="r-cut">project</span>.`])}</h2>
  <div class="w-tabs" role="group" aria-label="Show work by category">${tab('all', 'All work', all.length, 1)}${Object.entries(TABS).map(([k, [n]]) => tab(k, n, count(k))).join('')}</div>
  ${Object.entries(TABS).map(([k, [n, list]]) => `<div class="w-tabs" data-of="${k}" role="group" aria-label="${n} services" hidden>${list.map(([d, t]) => tab(d, t, count(d))).join('')}</div>`).join('\n  ')}
  <div class="w-list">
${all.map(p => `<a href="${p.href}" data-kind="${p.kinds}" data-cat="${p.disc}"><h3>${esc(p.name)}</h3><p><small>${OWN.includes(p.name) ? 'Built in-house' : label(p)}</small>${esc(p.say)}</p><span class="w-list__pic">${p.pic ? `<img src="${p.pic}" alt="" loading="lazy" decoding="async">` : '<img src="/assets/site/mark.webp" alt="" loading="lazy" style="width:38%;height:auto;object-fit:contain">'}</span></a>`).join('\n')}
  </div>
  <div class="w-none" hidden><p>There is no public case study for this one yet. The service is available, and we can show you the most relevant private example.</p><p style="margin-top:1em"><a class="r-link" href="/contact">Ask about this service${arrow}</a></p></div>
</section>
${doors('Your name', 'goes here', { bookLine: 'Bring the real constraint. We’ll tell you what we would fix first and why.' })}`;

export default [{ path: 'portfolio.html', here: '/portfolio', cls: 'is-work', tone: 'dark', steps: true, main }];
