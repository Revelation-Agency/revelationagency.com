// Pieces shared by several pages: the message form and the list of questions.
import { arrow, dot, lines } from './shell.mjs';

const field = (id, label, o = {}) => `<div class="ra-form__field${o.full ? ' is-full' : ''}"><label for="ra-form-${id}">${label}${o.need ? ' <span>*</span>' : ''}</label>${o.area
  ? `<textarea id="ra-form-${id}" name="${id}" required maxlength="4000"></textarea>`
  : `<input type="${o.type || 'text'}" id="ra-form-${id}" name="${id}" autocomplete="${o.auto}"${o.need ? ' required' : ''} maxlength="${o.max || 120}">`}${o.error ? `<p class="ra-form__error" data-error-for="${id}">${o.error}</p>` : ''}</div>`;

export const form = `<div>
<form id="ra-contact-form" class="r-form" data-webhook="https://auto.revelationagency.com/webhook/revelation-lead" data-reviii="https://app.reviii.com/api/public/web-form/revelationagency" novalidate>
  <h3>Start the conversation${dot}</h3>
  <div class="ra-form__hp" aria-hidden="true"><label for="ra-form-hp">Leave this field empty</label><input type="text" name="hp_website" id="ra-form-hp" tabindex="-1" autocomplete="off"></div>
  ${field('name', 'Your name', { need: 1, auto: 'name', error: 'Please share your name.' })}
  ${field('email', 'Email', { need: 1, type: 'email', auto: 'email', max: 160, error: 'Please share a valid email.' })}
  ${field('phone', 'Phone', { type: 'tel', auto: 'tel', max: 40 })}
  ${field('company', 'Company', { auto: 'organization' })}
  ${field('message', 'What can we help you build?', { need: 1, full: 1, area: 1, error: 'A sentence or two is enough to get us started.' })}
  <div class="ra-form__footer"><button type="submit" class="r-btn ra-form__submit"><span class="ra-form__submit-label">Send message</span>${arrow}</button><p>A direct read. No pitch theater. We will respond with the clearest next step.</p></div>
  <div id="ra-form-status" class="ra-form__status" role="status" aria-live="polite"></div>
</form>
<div id="ra-form-success" class="ra-form__success" role="status" aria-live="polite" tabindex="-1"><h3>Message received${dot}</h3><p>We'll review the brief and follow up. If it's urgent, call <a href="tel:+15592017039">(559) 201-7039</a> or <a href="/booking">start a growth conversation</a>.</p></div>
</div>`;
export const formScript = v => `\n<script src="/assets/site/contact.js?v=${v}" defer></script>`;

export const faq = (title, lead, items, more = '') => `<section class="on-paper r-pad r-faq" id="faq" data-in>
  <div><h2 class="r-h">${lines(...title)}</h2><p class="r-say r-fade" style="margin-top:1.4em">${lead}</p>${more}</div>
  <div>${items.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}<i aria-hidden="true"></i></summary><div>${a.map(p => `<p>${p}</p>`).join('')}</div></details>`).join('\n')}</div>
</section>`;
