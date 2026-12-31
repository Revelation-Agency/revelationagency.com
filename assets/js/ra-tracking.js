/*
 * Revelation Agency: ad and visitor counting. Meta and Google are both ON. Blank an ID to turn it off, and put the
 * old sentence back on /privacy the same day.
 *
 * With both IDs blank this file loads nothing from Meta or Google. It only remembers which
 * campaign link a visitor arrived on, in their own browser, until they close the tab.
 *
 * What it sends once an ID is in: the page visited, the campaign link, "Lead" when a form is
 * accepted and "Schedule" when a call is booked. Never a name, phone, email or message.
 *
 * Load it in <head>, without defer, before every other script on the page.
 * Off for anyone who pressed "Turn off" on /privacy, or whose browser sends Global Privacy Control.
 */
(function () {
  'use strict';
  if (window.top !== window.self) return;   // a page shown inside another page is not a second visit
  var META_PIXEL_ID = '1123547405647040';   // numbers only, from Meta Events Manager
  var GOOGLE_TAG_ID = 'G-VVC9MBVQ59';   // starts with G-, from Google Analytics

  var LIVE_HOSTS = ['www.revelationagency.com', 'revelationagency.com'];
  var OFF_KEY = 'ra_no_tracking';
  var PRIVATE = { name: 'ra_lead_name', phone: 'ra_lead_phone', email: 'ra_lead_email' };

  function save(store, key, value) { try { window[store].setItem(key, value); return true; } catch (e) { return false; } }
  function read(store, key) { try { return window[store].getItem(key) || ''; } catch (e) { return ''; } }
  function clean(v) { return String(v || '').replace(/[^A-Za-z0-9._-]/g, '').slice(0, 60); }

  // Our forms send people to the calendar with their name and phone in the address. Meta and Google
  // read the address, so move those into the browser's own storage and take them out of it first.
  var url = new URL(location.href), moved = false;
  Object.keys(PRIVATE).forEach(function (k) {
    if (!url.searchParams.has(k)) return;
    if (!save('sessionStorage', PRIVATE[k], url.searchParams.get(k))) return;
    url.searchParams.delete(k); moved = true;
  });
  if (moved) try { history.replaceState(history.state, '', url.pathname + url.search + url.hash); } catch (e) {}

  var campaign = clean(url.searchParams.get('utm_campaign') || url.searchParams.get('campaign'));
  if (campaign) save('sessionStorage', 'ra_campaign', campaign);
  campaign = campaign || read('sessionStorage', 'ra_campaign');

  function refused() { return navigator.globalPrivacyControl === true || read('localStorage', OFF_KEY) === '1'; }
  var clear = !/[?&](name|phone|email)=/.test(location.search);   // still in the address: send nothing
  var allowed = clear && LIVE_HOSTS.indexOf(location.hostname) !== -1 && !refused();
  var meta = allowed && /^\d{8,20}$/.test(META_PIXEL_ID), google = allowed && /^G-[A-Z0-9]{4,}$/.test(GOOGLE_TAG_ID);

  function load(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }

  if (meta) {
    var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    window._fbq = window._fbq || f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    load('https://connect.facebook.net/en_US/fbevents.js');
    f('set', 'autoConfig', false, META_PIXEL_ID);   // stops it reading buttons and page details by itself
    f('init', META_PIXEL_ID);
    f('track', 'PageView');
  }
  if (google) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    load('https://www.googletagmanager.com/gtag/js?id=' + GOOGLE_TAG_ID);
    window.gtag('js', new Date());
    window.gtag('config', GOOGLE_TAG_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  }

  // Call only after our own system has accepted the form or booking: raTrack('lead', 'ai-toolkit') or raTrack('schedule').
  // The second word is the page or campaign it came from.
  var NAMES = { lead: ['Lead', 'generate_lead'], schedule: ['Schedule', 'book_call'] };
  window.raTrack = function (what, from) {
    var n = NAMES[what]; if (!n) return;
    from = clean(from);
    try { if (meta) window.fbq('track', n[0], from ? { content_name: from } : {}); } catch (e) {}
    try { if (google) window.gtag('event', n[1], campaign ? { campaign_name: campaign } : {}); } catch (e) {}
  };

  function ready() {
    // The switch on /privacy.
    var b = document.querySelector('[data-ra-tracking-switch]');
    if (b) {
      var say = document.querySelector('[data-ra-tracking-status]');
      var show = function () {
        var gpc = navigator.globalPrivacyControl === true, off = refused();
        if (!META_PIXEL_ID && !GOOGLE_TAG_ID) { b.hidden = true; if (say) say.textContent = 'Counting is not switched on for this website yet.'; return; }
        b.hidden = gpc; b.textContent = off ? 'Turn counting back on' : 'Turn counting off';
        if (say) say.textContent = gpc ? 'Counting is off for you. Your browser asked us not to track.' : off ? 'Counting is off in this browser.' : 'Counting is on in this browser.';
      };
      b.addEventListener('click', function () {
        var off = read('localStorage', OFF_KEY) === '1';
        try { if (off) localStorage.removeItem(OFF_KEY); else localStorage.setItem(OFF_KEY, '1'); } catch (e) {}
        if (meta || google) location.reload(); else show();   // reload so what is running stops
      });
      show();
    }
    // Meta asks for a notice on every page that uses its tracking. Shown only while something is on.
    if (meta || google) {
      var p = document.createElement('p');
      p.setAttribute('data-ra-tracking-notice', '');
      p.style.cssText = 'margin:0;padding:14px 20px;background:#0f0f0f;color:#cfcac3;font:14px/1.5 Helvetica,Arial,sans-serif;text-align:center';
      p.innerHTML = 'We use ' + (meta && google ? 'Meta and Google tools' : meta ? 'a Meta tool' : 'a Google tool') + ' to count visits and see which ads work. <a href="/privacy#counting" style="color:#fff">How it works, or turn it off</a>';
      document.body.appendChild(p);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
