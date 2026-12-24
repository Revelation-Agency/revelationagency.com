import { existsSync } from 'node:fs';
import { root, lines, dot, arrow, cta, more, doors, band, PILLARS, VER } from '../shell.mjs';

// The About film arrives from its own thread. Put the two files here and build again, and the
// holding picture turns into the player.
const FILM = '/assets/video/about/story.mp4', COVER = '/assets/video/about/story.webp', YOUTUBE = '';
const ready = existsSync(root + FILM.slice(1));
const film = ready
  ? `<a class="r-film is-big" href="${YOUTUBE ? `https://www.youtube.com/watch?v=${YOUTUBE}` : FILM}" target="_blank" rel="noopener" data-film-play data-title="The story behind Revelation"${YOUTUBE ? ` data-youtube="${YOUTUBE}"` : ''} data-file="${FILM}" aria-label="Play the film: the story behind Revelation"><span class="r-film__pic"><img src="${COVER}?v=${VER}" width="1600" height="900" alt="" decoding="async"><i class="r-play" aria-hidden="true"></i></span></a>`
  : `<div class="r-film is-big a-hold"><span class="r-film__pic"><span>The story film<br>goes here${dot}</span></span></div>`;
const yes = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 13l7 7L22 4"/></svg>', no = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>';

const main = `<section class="on-black a-open" data-stop="glide" data-in>
  <div class="a-open__him"><img src="/assets/site/blaine-studio.webp" width="1200" height="1453" alt="Blaine McKenzie, founder of Revelation Agency"></div><div class="a-open__line" aria-hidden="true"></div>
  <div class="a-open__words"><h1>${lines(['build', 'Built for'], 'operators.', 'Designed', ['grow', 'for growth' + dot])}</h1>
  <p class="r-say r-fade" style="--i:4">Revelation Agency is the growth partner for businesses done managing disconnected vendors.</p></div>
</section>
<section class="r-theater" id="film" data-stop="slash" data-in>
  <div class="r-theater__words"><h2>${lines('Why it’s called', `<span class="r-cut">Revelation</span>.`)}</h2><p class="r-say r-fade" style="--i:2">Blaine McKenzie, Founder.<br>At this since 2014.</p></div>
  <div class="r-open">${film}</div>
</section>
<section class="on-black r-pad a-word" id="story" data-stop="open" data-in>
  <h2><span class="r-rise">Something hidden,</span> <span class="a-word__cover">revealed${dot}</span></h2>
  <div class="a-word__cols">
    <div class="r-fade" style="--i:3"><h3>The name</h3><p>A revelation is something hidden that gets revealed. That is the work: finding what is holding a business back and bringing it into the light. It also ties to Blaine's Christian faith.</p></div>
    <div class="r-fade" style="--i:4"><h3>The background</h3><p>Blaine comes from a family of entrepreneurs and was raised that way. He has been building since 2014, and helping businesses grow is how he serves the Lord with his work.</p></div>
    <div class="r-fade" style="--i:5"><h3>The reason</h3><p>Most agencies hand you a logo and a list of ad spend, then disappear. We built the opposite: one accountable partner for the brand, the marketing and the sales system.</p></div>
  </div>
</section>
${band(['Agencies sell deliverables', 'We sell outcomes'])}
<section class="on-paper r-pad a-rules" data-stop="fold">
  <h2 class="r-h" data-in>${lines(['build', 'Four principles.'], ['stamp', 'Zero exceptions' + dot])}</h2>
  <ol>${[['Diagnosis before prescription', 'Every engagement starts with a connected read of brand, demand, pipeline and operating reality. We find the constraint before prescribing the work.'], ['Connected over fragmented', 'Every asset, campaign and decision traces back to the larger system. Nothing decorative. Nothing disconnected.'], ['Operators, not decorators', 'Senior execution on every engagement. The people who plan the work do the work.'], ['Results, not retainers', 'Phased engagements with defined deliverables and end states. We build machines that run without us.']].map(([t, p], i) => `<li data-in data-rest><h3>${lines([['grow', 'lock', 'build', 'stamp'][i], t])}</h3><p class="r-fade" style="--i:1">${p}</p></li>`).join('\n')}</ol>
</section>
<section class="a-fit" data-stop="side" data-in>
  <div class="on-red a-yes" data-in><h2>${lines('This is for', 'you if…')}</h2><ul>${["You're past founder-led sales and ready for a repeatable growth engine", 'You want Branding, Marketing and Sales owned by one accountable partner', 'You care about measurement: dashboards, attribution, outcomes', "You're willing to let the foundation get audited before the tactics get shipped", 'You want a partner who operates like an operator, not an order-taker'].map((t, i) => `<li class="r-fade" style="--i:${i + 1}">${yes}${t}</li>`).join('')}</ul></div>
  <div class="on-black a-no" data-in><h2>${lines("It's not for", 'you if…')}</h2><ul>${["You're shopping for the cheapest vendor instead of the right partner", 'You need a one-off deliverable with no interest in the system around it', 'You want tactics without strategy, or ads without a funnel to land them', "You're not prepared to track results or act on what the data shows", 'You want an account manager to babysit the work instead of senior ownership'].map((t, i) => `<li class="r-fade" style="--i:${i + 1}">${no}${t}</li>`).join('')}</ul></div>
</section>
<section class="on-paper r-pad h-reads" data-stop="rise" data-in>
  <div><h2 class="r-h">${lines(['lock', 'One machine.'], `Three <span class="r-cut">phases</span>.`)}</h2><p class="r-say r-fade" style="margin-top:1.6em;--i:2">Branding shapes what the market remembers. Marketing turns that clarity into demand. Sales converts the demand and feeds the evidence back into the system.</p></div>
  <div class="r-rows">${PILLARS.map((p, i) => `<a class="r-fade" style="--i:${i + 1}" href="${p.href}"><h3 style="font-size:clamp(44px,5.4vw,110px)">${p.name}</h3>${arrow}</a>`).join('')}</div>
</section>
${doors('Ready to build', 'the machine?', { bookLine: 'Bring the real constraint. We’ll tell you which discipline should move first, or whether Revelation is the wrong fit entirely.' }).replace('machine?<b>.</b>', 'machine?')}`;

export default [{ path: 'about.html', here: '/about', tone: 'dark', steps: true, main }];
