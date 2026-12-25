// Contact, Booking and the questions page.
import { lines, dot, arrow, more, doors, cta, band, VER } from '../shell.mjs';
import { form, formScript, faq } from '../parts.mjs';

const MAP = 'https://maps.google.com/maps?q=55+Shaw+Ave+%23201,+Clovis,+CA+93612&output=embed';
const contact = { path: 'contact.html', here: '/contact', tone: 'red', tailExtra: formScript(VER), main: `<section class="on-red c-open" data-in id="form"><div class="r-write">
  <div><h1>${lines("Let's build", 'the machine' + dot)}</h1><p class="r-say r-fade" style="margin-top:1.6em;--i:2">Tell us about the business, the goal and the timeline. We'll tell you honestly whether we're the right fit, and what we'd do first if we were.</p>
  <address class="r-fade" style="--i:3"><a href="mailto:connect@revelationagency.com">connect@revelationagency.com</a><a href="tel:+15592017039">(559) 201-7039</a></address></div>
  ${form}
</div></section>
<section class="on-black s-two" style="background:var(--black)" data-in>
  <div class="on-paper"><h2>${lines('Skip', 'the form' + dot)}</h2><p class="r-say r-fade" style="--i:1">Pick a slot that works. Bring the real constraint and we'll give you a candid read on fit and the next move.</p><div class="r-fade" style="--i:2">${cta('View calendar', { at: 'contact' })}</div></div>
  <div class="on-black"><h2>${lines('Not ready', 'yet?')}</h2><p class="r-say r-fade" style="--i:1">Browse the services or skim the questions. Come back when there's a real one to answer.</p><div class="r-acts r-fade" style="--i:2"><a class="r-btn is-line" href="/services">Services${arrow}</a><a class="r-btn is-line" href="/faq">Questions${arrow}</a></div></div>
</section>
<section class="on-paper c-facts" data-in>
  <h2>${lines('Based in Clovis.', `Building <span class="r-cut">everywhere</span>.`)}</h2>
  ${[['Headquarters', '55 Shaw Ave. #201<br>Clovis, CA 93612'], ['Hours', 'Monday to Friday, 8am to 6pm Pacific'], ['Reply', 'Within one business day'], ['On site', "Remote-first. We'll come on-site for launches, workshops and systems builds."]].map(([t, p], i) => `<div class="r-fade" style="--i:${i + 1}"><h3>${t}</h3><p>${p}</p></div>`).join('')}
  <iframe class="c-map" src="${MAP}" title="Map to Revelation Agency in Clovis" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</section>
<section class="on-black r-pad h-reads" id="request-case-study" data-in>
  <h2 class="r-h">${lines('Want the full', 'case deck?')}</h2>
  <div><p class="r-say r-fade" style="--i:1">Several projects in our portfolio are being rebuilt under Revelation Agency. Tell us which client caught your eye and we'll send you the interim proof deck: stills, scope and outcomes, plus a walkthrough.</p><p class="r-fade" style="margin-top:1.6em;--i:2"><a class="r-link" id="ra-deck-mailto" href="mailto:connect@revelationagency.com?subject=Interim%20Case%20Deck%20Request&amp;body=Hi%20Revelation%20-%20I%27d%20like%20the%20interim%20case%20deck%20for%3A%20%5BProject%20name%5D">Request the interim deck${arrow}</a></p></div>
</section>` };

const booking = { path: 'booking.html', here: '/booking', tone: 'dark', tailExtra: '\n<script src="/assets/ra-booking.js?v=20261223a" defer></script>', main: `<section class="on-black b-open" data-in>
  <div><h1>${lines('Start a', 'growth', `<span class="r-cut">conversation</span>.`)}</h1><p class="r-say r-fade" style="--i:3">Bring the real constraint. We'll read the connected system, name the highest-leverage next move, and be direct about fit.</p></div>
  <div class="r-fade" style="--i:2"><div id="ra-booking"></div></div>
</section>
<section class="on-paper r-pad b-three" data-in>
  <h2>${lines('No theater.', 'A direct read' + dot)}</h2>
  ${[['A real read', "We'll look at where the business actually is: the offer, the funnel, the traffic, the conversion points. Then we flag what's leaking."], ['A clear next move', 'What to launch, what to fix and what to stop. Grounded in the constraint, not a prebuilt package.'], ['An honest fit check', "We'll tell you straight whether we're the right team, and if we're not, who is. No chase, no follow-up sequence."]].map(([t, p], i) => `<div class="r-fade" style="--i:${i + 1}"><h3>${t}</h3><p class="r-say">${p}</p></div>`).join('')}
</section>
<section class="on-red r-pad h-reads" data-in><h2 class="r-h">${lines('Prefer', 'email first?')}</h2><p class="r-say r-fade" style="--i:1">Send a brief and we'll take it from there.<br><br>${more('Send a message', '/contact')}</p></section>` };

const Q = [
  ['Engagements and pricing', [
    ['How long does a typical engagement run?', ['Engagements are scoped around the diagnosed constraint and the connected disciplines required to solve it. Before work begins, you get a clear sequence, ownership model, investment and definition of done. Not an arbitrary term or bundle.']],
    ['How is pricing structured?', ['We scope the system your business actually needs. After diagnosis, you receive a clear scope, sequence, investment and decision gates. We do not sell fixed packages or hours disconnected from an outcome.', 'Ad spend and third-party platform costs (hosting, GHL, software licenses) sit outside the retainer and pass through at cost.']],
    ['Can we start with one project before committing to a retainer?', ['Yes, when a bounded first scope is the right diagnosed move. We define the deliverable and its relationship to the wider system rather than forcing a preset starter package.', 'A brand, site or production scope can stand alone when it solves the actual constraint and has a clear definition of done.']],
    ['Do you sign NDAs?', ["Yes. Mutual NDAs are standard before any deep strategic work begins. Our MSA includes confidentiality provisions by default, and we're happy to sign your paper if your legal team prefers it."]]]],
  ["What we do (and don't)", [
    ['What actually makes Revelation different?', ['Most agencies sell a service. We connect a system. Branding, Marketing and Sales are operated together so the position matches the content, the content matches the conversion surface, and the sales process can act on the demand.', "The other piece: we're honest about fit. We'll tell you when a campaign is the wrong investment, when a rebrand isn't the fix, and when the real problem lives inside the offer, not the marketing."]],
    ['What industries do you work with?', ["We're industry-agnostic by design, but the pattern is consistent: businesses doing $1M–$50M in revenue that have stalled, plateaued, or never built their growth infrastructure properly. Professional services, B2B SaaS, home services, health and wellness, and DTC brands make up most of the roster.", "Regulated industries (finance, healthcare, legal) are welcome. We've built compliant funnels before."]],
    ['Do you replace an in-house marketing team?', ['We can work alongside an internal team or own the connected disciplines they cannot cover. Responsibilities are diagnosed and scoped explicitly so there is one accountable operating model, not overlapping vendors.', 'Often we augment a capable in-house team. We keep what already works, connect what is missing, and scope responsibilities to the real gap.']],
    ["What's the difference between SEO and AEO?", ["SEO ranks your site inside Google, Bing and YouTube, the traditional search stack. AEO (Answer Engine Optimization) optimizes for the surfaces where AI generates answers: ChatGPT, Perplexity, Claude, Gemini and Google's AI Overviews.", 'Search now includes both ranked links and generated answers. Our <a href="/services/marketing/seo-ai-visibility">SEO / AI Answers</a> work helps a brand become technically discoverable, useful and citable across both.']],
    ['Do you do AI automation and workflow work?', ['Yes. Our <a href="/services/sales/ai-automation-systems">AI Automation Systems</a> service covers governed CRM automation, lead routing, follow-up, internal workflows and evidence capture. It sits inside Sales Systems and connects to the rest of the system when needed.']],
    ['Do you work with clients outside North America?', ['We work globally, but operate on Pacific Time. Most of our roster sits in North America; we also run engagements in the UK, EU and Australia. Language support is English-first, and localization partners handle multi-language creative when needed.']]]],
  ['Timelines and results', [
    ['How quickly can I expect results?', ['Timing depends on the constraint, baseline, buying cycle and channel. We establish the leading and lagging indicators up front, instrument the handoffs, and report what the evidence supports rather than promising a universal clock.', "If anyone promises overnight results on a tight growth channel, they're selling a lottery ticket. We build the machine so the compounding actually happens."]],
    ['How does reporting work?', ['Reporting follows the scope: the work, the handoffs and the business signals it is meant to change. You see the relevant receipts and the decisions they drive, not a vanity-metric PDF.', 'The review cadence is defined in the scope and built around decisions: what is working, what is not, and what changes next.']]]],
  ['Ownership and process', [
    ['Who owns the deliverables?', ['You do. Every asset we produce (brand files, copy, creative, site code, ad accounts, CRM builds) is yours. We work inside your ad accounts, your GHL instance, your hosting. Nothing is hostage to the relationship.', 'If the engagement ends, you walk away with a functioning system, full documentation, and clean handoff to whoever comes next.']],
    ['What happens after I start a growth conversation?', ['You speak with a principal, not a script-reading sales rep. We read the actual growth constraint, name the highest-leverage next move, and tell you honestly whether we are the right team.', 'If there is a fit, the next step is a deliberate scope. If there is not, we will say so directly. Either way, the conversation should create clarity.']],
    ['What if we already have an agency we partially like?', ['That is common. We can operate the Branding, Marketing or Sales disciplines they cannot cover and connect cleanly to the work they already do well. Our job is to fix the gap, not displace what works.', "If the current agency turns out to be the bottleneck, we'll tell you that too. Straight."]]]],
];
const questions = { path: 'faq.html', here: '/faq', tone: 'dark', main: `<section class="on-black q-open" data-in><h1>${lines('Questions', `worth <span class="r-cut">asking</span>.`)}</h1><p class="r-say r-fade" style="--i:2">How engagements work, what things cost, who owns what, and why we build growth machines instead of selling campaigns.</p></section>
${Q.map(([t, items], i) => faq([t], '', items).replace('id="faq"', '').replace('<p class="r-say r-fade" style="margin-top:1.4em"></p>', '').replace('<h2 class="r-h">', '<h2 class="r-h q-h">').replace('on-paper r-pad r-faq', `on-paper r-pad r-faq q-set${i ? '' : ' is-first'}`).replace(/<details open>/, i ? '<details>' : '<details open>')).join('\n')}
${band(['Straight answers', 'No fine print'])}
${doors('Something', 'missing?', { sendLine: "If something's missing here, ask us directly. We'd rather have the conversation than hide it in a PDF." }).replace('missing?<b>.</b>', 'missing?')}` };

export default [contact, booking, questions];
