// The services overview and the three category pages.
import { lines, dot, arrow, more, doors, film, filmData, band, PILLARS, laptop, mobile, esc } from '../shell.mjs';

const SAY = {
  websites: 'Clear, fast websites that explain what you do and turn visits into action.',
  apps: 'Custom apps, portals and digital tools built around the way your business actually works.',
  brand: 'A clear identity people recognize, remember and trust.',
  design: 'Professional design for the materials your customers and team see every day.',
  video: 'Video that makes the business easier to understand and the brand harder to forget.',
  seo: 'Help customers find you in search results and in AI-generated answers.',
  social: 'Consistent social content that builds familiarity, trust and demand.',
  'digital-ads': 'Paid campaigns with clear creative, targeting, budgets and measurement.',
  nurture: 'Email and text follow-up that helps more prospects and customers take the next step.',
  outreach: 'Focused outbound campaigns that start real conversations with the right prospects.',
  leadgen: 'Advertising built to capture, qualify and route sales leads.',
  crm: 'A practical sales system your team can see, use and manage.',
  ai: 'AI and automation that respond faster, move work forward and keep people in control.',
};
// Brand Identity and Design share one film, so Design shows a piece of real work in these lists. Its film is on its own page.
const work = href => `<a class="r-film is-mid" href="${href}" tabindex="-1" aria-hidden="true"><span class="r-film__pic"><img src="/assets/site/case/ivory-pools-signage.webp" width="1376" height="768" alt="" loading="lazy" decoding="async"></span></a>`;
const films = (items, own = {}) => `<ul class="s-films is-${['', '', '', 'three', 'four', 'five'][items.length]}">${items.map(([n, href, slug], i) => `<li data-in style="--i:${i % 3}">${slug === 'design' ? work(href) : film(slug, { size: items.length < 6 ? 'mid' : 'small', name: `${n} in one minute` })}<a class="s-films__row" href="${href}"><h3>${n}</h3>${arrow}</a><p>${SAY[slug]}</p></li>`).join('\n')}</ul>`;
const TONE = ['black', 'red', 'paper'];

const overview = {
  path: 'services.html', here: '/services', tone: 'dark', steps: true,
  headExtra: PILLARS.flatMap(p => p.items.map(([n, , s]) => filmData(s, `${n} in one minute`))).join('\n'),
  main: `<section class="s-open" data-stop="glide" data-in>
  <div><h1>${lines(['build', 'Start with one.'], ['', 'Connect'], ['lock', `them <span class="r-cut">all</span>.`])}</h1><p class="r-say r-fade" style="--i:3">Thirteen clear services for businesses that need to look professional, reach more customers and turn opportunities into revenue.</p></div>
  <nav class="r-rows" aria-label="Three categories">${PILLARS.map((p, i) => `<a class="r-fade" style="--i:${i + 3}" href="#${p.name.toLowerCase().replace(' ', '-')}"><h3>${p.name}</h3><small>${p.line}</small>${arrow}</a>`).join('')}</nav>
</section>
${PILLARS.map((p, i) => `<section data-stop="${['rise', 'side', 'open'][i]}" class="s-group on-${['paper', 'black', 'red'][i]}${p.name.length > 9 ? ' is-long' : ''}" id="${p.name.toLowerCase().replace(' ', '-')}">
  <div class="s-group__top" data-in><h2>${lines([['stamp', 'grow', 'lock'][i], p.name + dot])}</h2><div class="r-fade" style="--i:1"><p class="r-say" style="margin-bottom:1em">${['Branding shapes what people see.', 'Marketing helps the right people find and remember you.', 'Sales Systems create and manage the path from opportunity to revenue.'][i]}</p>${more(`More about ${p.name}`, p.href)}</div></div>
  ${films(p.items)}
</section>`).join('\n')}
${band(['Diagnose', 'Build', 'Operate', 'Prove'])}
<section class="s-two" data-stop="slash" data-in>
  <div class="on-paper"><h2>${lines('One service', 'you need now' + dot)}</h2><p class="r-say r-fade" style="--i:2">Bring us one clear need, like a website, a brand identity, a CRM or a campaign, and we will scope that work plainly.</p></div>
  <div class="on-black"><h2>${lines('Or one', ['lock', 'connected team' + dot])}</h2><p class="r-say r-fade" style="--i:3">When several needs affect one another, we connect Branding, Marketing and Sales Systems so the handoffs are owned and visible.</p></div>
</section>
${doors('Not sure', 'what you need?', { bookLine: 'Tell us what is not working. We will explain the clearest starting point in plain language.' }).replace('need?<b>.</b>', 'need?')}`,
};

const HUB = {
  Branding: { size: '15.4vw', say: 'We make the business clear, recognizable and professional everywhere customers see it.', plain: 'Branding is the visible foundation: the identity, website, app, design and video people use to understand and judge the business.', key: 'brand',
    work: [['ivory-pool-services', 'Ivory Pool Services', 'Brand identity, website, design, signage and bilingual video.', 'ivory-pools'], ['shepherd-cleaning', 'Shepherd Cleaning Solutions', 'Identity, website and the AI answer visibility that gets it named in Clovis.', 'shepherd-cleaning-solutions']] },
  Marketing: { size: '15.4vw', say: 'We help the right people find you, understand you and stay connected.', plain: 'Marketing creates visibility and demand through search, social media, advertising and thoughtful customer nurture.', key: 'digital-ads',
    work: [['net-metering-systems', 'Net Metering Systems', 'Website, content, SEO, paid media, CRM and automation.', 'net-metering-systems'], ['whole-vine', 'The Whole Vine Festival', 'Website, social media, video and campaign delivery.', 'the-whole-vine']] },
  'Sales Systems': { size: '13vw', say: 'We help you create opportunities, organize the pipeline and follow through faster.', plain: 'Sales Systems turn attention into action through outreach, lead generation, practical sales tools and carefully governed automation.', key: 'assistant',
    work: [['net-metering-systems', 'Net Metering Systems', 'Website, content, SEO, paid media, CRM and automation.', 'net-metering-systems'], ['risen-sun', 'Risen Sun Solar & Roofing', 'Brand, website, customer nurture, lead gen ads, CRM and automation.', 'risen-sun-solar-roofing']] },
};
const hub = (p, n) => {
  const h = HUB[p.name];
  return { path: p.href.slice(1) + '/index.html', here: p.href, tone: 'dark', steps: true, headExtra: filmData(h.key),
    main: `<section class="s-open is-hub" data-stop="glide" data-in>
  <div><h1>${p.name === 'Sales Systems' ? lines('Sales', `<span class="r-cut">Systems</span>.`) : lines(`<span class="r-cut">${p.name}</span>.`)}</h1><p class="r-say r-fade" style="--i:2">${h.say}</p></div>
  <nav class="r-rows" aria-label="${p.name} services">${p.items.map(([name, href], i) => `<a class="r-fade" style="--i:${i + 2}" href="${href}"><h3>${name}</h3>${arrow}</a>`).join('')}</nav>
</section>
<section class="s-group on-paper" data-stop="rise"><div class="s-group__top" data-in><h2 style="font-size:min(9.4vw,20svh)">${lines('Explained', ['stamp', 'plainly' + dot])}</h2><p class="r-say r-fade" style="--i:2">${h.plain}</p></div>
  ${films(p.items)}
</section>
${band(p.items.map(([name]) => name))}
<section class="r-stack" aria-label="Selected ${p.name} work">${h.work.map(([k, name, say, href], i) => job(k, name, say, `/portfolio/case-studies/${href}`, { n: i, tone: ['red', 'paper'][i], side: 1 })).join('\n')}</section>
${doors('Need help', 'choosing?', { bookLine: 'Tell us what is not working. We will identify the clearest starting point and explain why.' }).replace('choosing?<b>.</b>', 'choosing?')}` };
};

export const job = (key, name, say, href, { n = 0, tone = 'black', size = '9vw', phone = '14vw', side, phones } = {}) => `<article data-stop="${['push', 'side', 'rise', 'fold'][n % 4]}" class="r-sheet-card w-job on-${tone}${side ? ' is-side' : ''}${phones ? ' is-phones' : ''}" data-in style="--n:${Math.min(n, 3)};--size:${side ? '5.6vw' : size};--phone:${phone}">
  <header><h2>${lines(esc(name))}</h2><div class="r-fade" style="--i:1"><p class="r-say">${say}</p><div class="w-job__links">${href ? more('See the work', href) : ''}</div></div></header>
  <div class="r-tour">${phones ? [0, 1, 2].map(i => mobile(key, esc(name)).replace('class="r-mobile"', `class="r-mobile" style="--i:${i}"`)).join('') : laptop(key, esc(name)) + mobile(key, esc(name))}</div>
</article>`;

export default [overview, ...PILLARS.map(hub)];
