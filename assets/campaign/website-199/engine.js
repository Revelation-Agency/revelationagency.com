/* Fills a ready website design with one business's details. Works in the browser and in node. */
(function (root, make) { var m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.Site100 = m; })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  /* A bundled page can carry its files inside itself; then window.S100_FILES says where each one is. */
  var file = function (name, base) { var m = typeof S100_FILES !== 'undefined' ? S100_FILES : {}; return m[name] || base + name; };
  var digits = function (s) { return String(s || '').replace(/\D/g, ''); };

  var TRADES = {
    handyman: {
      label: 'Handyman', headline: 'Your fix-it list, handled.', sub: 'Repairs, installs and small projects around the house.',
      services: [{ name: 'Cabinets and shelves', line: 'Hung level, anchored right.' }, { name: 'Lights and fixtures', line: 'Fans, faucets, lights and hardware.' }, { name: 'Repairs at your place', line: 'Doors that stick, drywall, cracks and trim.' }, { name: 'Small projects', line: 'The jobs too small for a big crew.' }],
      photos: { hero: 'shop', a: 'drawer', b: 'van', c: 'kitchen' }, ask: 'What needs fixing?'
    },
    landscaping: {
      label: 'Landscaping', headline: 'A yard you want to be in.', sub: 'Planting, stonework, water and light for homes.',
      services: [{ name: 'Patios and paths', line: 'Stone and pavers, laid level.' }, { name: 'Planting', line: 'Plants that suit your soil and sun.' }, { name: 'Irrigation', line: 'Water where it is needed.' }, { name: 'Outdoor lighting', line: 'Paths, trees and seating after dark.' }],
      photos: { hero: 'yard', a: 'paver', b: 'night', c: 'garden' }, ask: 'What should your yard do?'
    },
    hvac: {
      label: 'Heating and air', headline: 'Hot house? Cold house? Fixed.', sub: 'Heating and cooling repair, service and installs.',
      services: [{ name: 'Repairs', line: 'Find the problem, explain it, fix it.' }, { name: 'New systems', line: 'Sized for your house.' }, { name: 'Tune-ups', line: 'Ready before the season turns.' }, { name: 'Vents and air flow', line: 'Rooms that finally match.' }],
      photos: { hero: 'hvac', a: 'family', b: 'van', c: 'living' }, ask: 'What is it doing, or not doing?'
    },
    remodeling: {
      label: 'Remodeling', headline: 'The kitchen you keep picturing.', sub: 'Kitchens, baths and built-ins, start to finish.',
      services: [{ name: 'Kitchens', line: 'Layout, cabinets, counters and lighting.' }, { name: 'Bathrooms', line: 'Tile, tubs, vanities and plumbing.' }, { name: 'Built-ins', line: 'Storage made for the room.' }, { name: 'Finish work', line: 'The details you touch every day.' }],
      photos: { hero: 'kitchen', a: 'bath', b: 'shop', c: 'drawer' }, ask: 'Which room is first?'
    }
  };
  var ALT = { shop: 'Wood drawers being clamped on a workbench', drawer: 'A hand resting on a new countertop', van: 'A white work van in a driveway', kitchen: 'A finished kitchen in morning light', bath: 'A finished bathroom with a stone tub', hvac: 'Gloved hands tightening a fitting on an air conditioner', family: 'A family relaxing on the sofa', living: 'A warm modern living room', paver: 'Hands setting a stone paver', yard: 'A finished garden at dusk', night: 'A garden lit at night', garden: 'Planting beside a stone wall' };

  var LOOKS = {
    workshop: { label: 'Workshop', line: 'Clean and friendly', colors: [{ name: 'Forest', accent: '#1F5A41' }, { name: 'Navy', accent: '#1D3F72' }, { name: 'Brick', accent: '#A23B22' }] },
    hearth: { label: 'Hearth', line: 'Warm and personal', colors: [{ name: 'Walnut', accent: '#6B3F22' }, { name: 'Olive', accent: '#525B2B' }, { name: 'Wine', accent: '#74283A' }] },
    utility: { label: 'Utility', line: 'Bold and direct', colors: [{ name: 'Amber', accent: '#F5B01B' }, { name: 'Orange', accent: '#FF7A33' }, { name: 'Sky', accent: '#6CC5F5' }] }
  };

  function normalize(lead) {
    lead = lead || {}; var t = TRADES[lead.trade] || TRADES.handyman;
    var sv = lead.services && lead.services.length ? lead.services.slice(0, 6).map(function (s) { return typeof s === 'string' ? { name: s, line: '' } : s; }) : t.services;
    return { business: (lead.business || '').trim() || t.label, trade: TRADES[lead.trade] ? lead.trade : 'handyman', t: t, phone: lead.phone || '', area: lead.area || '', owner: lead.owner || '', hours: lead.hours || '', logo: lead.logo || '', services: sv, headline: lead.headline || t.headline, sub: lead.sub || t.sub };
  }
  function missing(lead) {
    var m = []; lead = lead || {};
    if (!lead.logo) m.push('Your logo, if you have one');
    m.push('Photos of your own work');
    if (!lead.services || !lead.services.length) m.push('The jobs you want more of');
    if (!lead.hours) m.push('Your hours');
    if (!lead.area) m.push('The towns you serve');
    if (!lead.phone) m.push('The best number for calls');
    return m;
  }

  var PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></svg>';

  function html(lead, look, opts) {
    var d = normalize(lead), o = opts || {}, base = o.base == null ? 'files/' : o.base, L = LOOKS[look] ? look : 'workshop';
    var col = LOOKS[L].colors[o.color || 0] || LOOKS[L].colors[0], n = 0;
    var b = function () { return ' data-b style="--i:' + (n++) + '"'; };
    var pic = function (k, cls) { var f = d.t.photos[k]; return '<div class="pic ' + (cls || '') + '"><img src="' + file(f + '.webp', base) + '" alt="' + esc(ALT[f]) + '" draggable="false"></div>'; };
    var tel = digits(d.phone), call = function (cls, txt) { return tel ? '<a class="' + cls + '" href="tel:' + tel + '">' + PHONE + '<span>' + esc(txt || d.phone) + '</span></a>' : ''; };
    var name = d.logo ? '<img class="logo" src="' + esc(d.logo) + '" alt="' + esc(d.business) + '">' : '<b class="name">' + esc(d.business) + '</b>';
    var inArea = d.area ? ' in ' + esc(d.area) : '';
    var sv = function (withPics) { return d.services.map(function (s, i) { return '<li' + b() + '>' + (withPics && i < 3 ? pic(['a', 'c', 'b'][i]) : '') + '<div><h3>' + esc(s.name) + '</h3>' + (s.line ? '<p>' + esc(s.line) + '</p>' : '') + '</div></li>'; }).join(''); };
    var steps = '<ol class="steps">' + [['Call', 'Tell us what you need.'], ['Talk it through', 'We ask a few questions and look at the job.'], ['Set a day', 'You know what is happening and when.']].map(function (s) { return '<li' + b() + '><h3>' + s[0] + '</h3><p>' + s[1] + '</p></li>'; }).join('') + '</ol>';
    var foot = '<footer><span>' + esc(d.business) + '</span>' + (d.area ? '<span>' + esc(d.area) + '</span>' : '') + (d.hours ? '<span>' + esc(d.hours) + '</span>' : '') + '</footer>';
    var long = d.business.length > 22 ? ' long' : '', body;

    if (L === 'workshop') body =
      '<header' + b() + '>' + name + call('btn sm') + '</header>' +
      '<section class="hero"><div class="copy"><p class="kick"' + b() + '>' + esc(d.t.label) + inArea + '</p><h1' + b() + '>' + esc(d.headline) + '</h1><p class="lead"' + b() + '>' + esc(d.sub) + '</p><div class="acts"' + b() + '>' + call('btn', 'Call ' + d.phone) + '</div></div><div class="shot"' + b() + '>' + pic('hero') + '</div></section>' +
      '<section class="serv"><h2' + b() + '>What we do</h2><ul class="cards">' + sv(true) + '</ul></section>' +
      '<section class="how"><h2' + b() + '>How it works</h2>' + steps + '</section>' +
      '<section class="end"' + b() + '><h2>' + esc(d.t.ask) + '</h2><p>Call ' + esc(d.business) + (d.area ? '. Serving ' + esc(d.area) + '.' : '.') + '</p>' + call('btn inv') + '</section>' + foot;
    else if (L === 'hearth') body =
      '<section class="hero"><header' + b() + '>' + name + '</header><div class="shot"' + b() + '>' + pic('hero') + '</div><div class="copy"><h1' + b() + '>' + esc(d.headline) + '</h1><p class="lead"' + b() + '>' + esc(d.sub) + (d.area ? ' Serving ' + esc(d.area) + '.' : '') + '</p><div' + b() + '>' + call('btn', 'Call ' + d.phone) + '</div></div></section>' +
      '<section class="serv"><div class="side"' + b() + '>' + pic('a') + '</div><div><h2' + b() + '>What we can help with</h2><ul class="lines">' + sv(false) + '</ul></div></section>' +
      '<section class="wide"' + b() + '>' + pic('c') + '</section>' +
      '<section class="how"><h2' + b() + '>From first call to finished</h2>' + steps + '</section>' +
      '<section class="end"' + b() + '><h2>' + esc(d.t.ask) + '</h2>' + (d.owner ? '<p>Call and ask for ' + esc(d.owner) + '.</p>' : '<p>Call and tell us about it.</p>') + call('big') + '</section>' + foot;
    else body =
      '<section class="hero"><div class="bg"' + b() + '>' + pic('hero') + '</div><header' + b() + '>' + name + call('btn sm') + '</header><div class="copy"><p class="kick"' + b() + '>' + esc(d.t.label) + inArea + '</p><h1' + b() + '>' + esc(d.headline) + '</h1><p class="lead"' + b() + '>' + esc(d.sub) + '</p></div></section>' +
      '<div class="bar"' + b() + '>' + call('btn', 'Call ' + d.phone) + '</div>' +
      '<section class="serv"><h2' + b() + '>The work</h2><ul class="rows">' + sv(false) + '</ul></section>' +
      '<section class="duo"><div' + b() + '>' + pic('a') + '</div><div' + b() + '>' + pic('b') + '</div></section>' +
      '<section class="how"><h2' + b() + '>Three steps</h2>' + steps + '</section>' +
      '<section class="end"' + b() + '><h2>' + esc(d.t.ask) + '</h2>' + call('big') + '</section>' + foot;
    return '<div class="s100 look-' + L + (o.animate ? ' anim' : '') + '" style="--ac:' + col.accent + '"><div class="pg' + long + '">' + body + '</div></div>';
  }

  function fonts(base) {
    base = base == null ? 'files/' : base;
    return [['S100 DM', 'dm-sans', '100 1000'], ['S100 Fraunces', 'fraunces', '100 900'], ['S100 Archivo', 'archivo', '100 900']].map(function (f) { return '@font-face{font-family:"' + f[0] + '";src:url(' + file(f[1] + '.woff2', base) + ') format("woff2");font-weight:' + f[2] + ';font-display:swap}'; }).join('');
  }

  function css() {
    return `
.s100{container:s / inline-size;display:block;width:100%;text-align:left;-webkit-text-size-adjust:100%}
.s100 *{box-sizing:border-box;margin:0;padding:0}
.s100 .pg{overflow:hidden;font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased}
.s100 ul,.s100 ol{list-style:none}.s100 a{color:inherit;text-decoration:none}
.s100 h1,.s100 h2,.s100 h3{text-wrap:balance;overflow-wrap:break-word}
.s100 .pic{overflow:hidden;background:#8883}.s100 .pic img{display:block;width:100%;height:100%;object-fit:cover}
.s100 .logo{height:40px;width:auto;display:block}
.s100 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;font-weight:650;white-space:nowrap}
.s100 .btn svg,.s100 .big svg{width:18px;height:18px;flex:none}
.s100 .btn.sm{min-height:44px;padding:0 16px;font-size:14px}
.s100 .big{display:inline-flex;align-items:center;gap:.35em;white-space:nowrap;min-height:56px}
.s100 .big svg{width:.7em;height:.7em}
.s100 header{display:flex;align-items:center;justify-content:space-between;gap:14px}
.s100 footer{display:flex;flex-wrap:wrap;gap:6px 24px;font-size:14px}
.s100.anim [data-b]{animation:s100in .8s cubic-bezier(.2,.75,.2,1) both;animation-delay:calc(var(--i)*var(--gap,.14s) + var(--wait,0s))}
.s100.anim .shot .pic img,.s100.anim .bg .pic img{animation:s100zoom 2.6s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--wait,0s)}
@keyframes s100in{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes s100zoom{from{transform:scale(1.16)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.s100.anim *{animation:none!important}}

.look-workshop .pg{font-family:"S100 DM",system-ui,sans-serif;background:#F7F8F5;color:#18211C;--soft:#5A655E}
.look-workshop header{padding:14px 20px}.look-workshop .name{font-size:18px;font-weight:750;letter-spacing:-.02em;line-height:1.15}
.look-workshop .btn{background:var(--ac);color:#fff;border-radius:12px}.look-workshop .btn.sm{border-radius:10px}
.look-workshop .hero{padding:22px 20px 0;display:grid;gap:26px}
.look-workshop .kick{color:var(--ac);font-weight:650;font-size:15px;margin-bottom:12px}
.look-workshop h1{font-size:clamp(42px,12.4cqw,54px);line-height:1;letter-spacing:-.045em;font-weight:720}
.look-workshop .lead{color:var(--soft);font-size:18px;margin:16px 0 24px;max-width:32ch}
.look-workshop .acts .btn{width:100%}
.look-workshop .shot .pic{aspect-ratio:4/3;border-radius:20px}
.look-workshop h2{font-size:clamp(30px,8.4cqw,46px);letter-spacing:-.035em;line-height:1.05;font-weight:700}
.look-workshop h3{font-size:19px;letter-spacing:-.015em;font-weight:680;line-height:1.25}
.look-workshop .serv,.look-workshop .how{padding:64px 20px 0}
.look-workshop .cards{display:grid;gap:14px;margin-top:24px}
.look-workshop .cards li{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 1px 0 #18211c14}
.look-workshop .cards .pic{aspect-ratio:16/9}.look-workshop .cards li>div:last-child{padding:18px 20px 20px}
.look-workshop li p{color:var(--soft);margin-top:4px}
.look-workshop .steps{margin-top:22px;counter-reset:n}.look-workshop .steps li{counter-increment:n;padding:18px 0 18px 52px;position:relative;border-top:1px solid #18211c1f}
.look-workshop .steps li:before{content:counter(n);position:absolute;left:0;top:18px;width:34px;height:34px;border-radius:50%;background:color-mix(in srgb,var(--ac) 14%,#fff);color:var(--ac);display:grid;place-items:center;font-weight:700}
.look-workshop .end{margin:56px 12px 12px;background:var(--ac);color:#fff;border-radius:22px;padding:44px 24px;text-align:center}
.look-workshop .end p{opacity:.9;margin:12px 0 22px}.look-workshop .btn.inv{background:#fff;color:var(--ac)}
.look-workshop footer{padding:20px 20px 28px;color:var(--soft);justify-content:center}
@container s (min-width:760px){
.look-workshop header{padding:22px 56px}.look-workshop .name{font-size:22px}
.look-workshop .hero{grid-template-columns:1fr 1.15fr;align-items:center;padding:28px 56px 0;gap:56px}
.look-workshop h1{font-size:clamp(56px,6.4cqw,88px)}.look-workshop .lead{font-size:20px}.look-workshop .acts .btn{width:auto}
.look-workshop .shot .pic{aspect-ratio:1/1;max-height:560px;width:100%}
.look-workshop .serv,.look-workshop .how{padding:110px 56px 0}
.look-workshop .cards{grid-template-columns:repeat(12,1fr);gap:18px;margin-top:36px}
.look-workshop .cards li{grid-column:span 4}.look-workshop .cards li:nth-child(n+4){grid-column:span 12}
.look-workshop .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}.look-workshop .steps li{padding:64px 0 0}
.look-workshop .end{margin:100px 24px 24px;padding:88px 24px}}

.look-hearth .pg{font-family:"S100 DM",system-ui,sans-serif;background:#F6EFE4;color:#2B211A;--soft:#6D5D50}
.look-hearth h1,.look-hearth h2,.look-hearth h3,.look-hearth .name,.look-hearth .big{font-family:"S100 Fraunces",Georgia,serif;font-weight:420;letter-spacing:-.025em}
.look-hearth header{justify-content:center;padding:22px 20px 18px;text-align:center}.look-hearth .name{font-size:25px;line-height:1.1;font-weight:500}
.look-hearth .hero{padding:0 0 8px}.look-hearth .shot{padding:0 20px}
.look-hearth .shot .pic{aspect-ratio:4/4.5;border-radius:999px 999px 12px 12px}
.look-hearth .copy{padding:28px 24px 0;text-align:center}
.look-hearth h1{font-size:clamp(42px,12cqw,54px);line-height:1.02}
.look-hearth .lead{color:var(--soft);font-size:18px;margin:16px auto 24px;max-width:32ch}
.look-hearth .btn{background:var(--ac);color:#fff;border-radius:999px;padding:0 28px}
.look-hearth .serv{padding:76px 24px 0;display:grid;gap:34px}.look-hearth .side .pic{aspect-ratio:5/4;border-radius:10px}
.look-hearth h2{font-size:clamp(32px,9cqw,56px);line-height:1.06}
.look-hearth .lines{margin-top:18px}.look-hearth .lines li{border-top:1px solid #2b211a2e;padding:18px 0}
.look-hearth h3{font-size:23px;line-height:1.2}.look-hearth li p{color:var(--soft);margin-top:3px}
.look-hearth .wide{margin-top:52px}.look-hearth .wide .pic{aspect-ratio:4/3}
.look-hearth .how{padding:64px 24px 0}.look-hearth .steps{margin-top:22px;display:grid;gap:22px}.look-hearth .steps li{padding-left:18px;border-left:3px solid var(--ac)}
.look-hearth .end{text-align:center;padding:84px 20px 64px}.look-hearth .end p{color:var(--soft);margin:12px 0 10px}
.look-hearth .big{font-size:clamp(32px,9.6cqw,84px);color:var(--ac)}
.look-hearth footer{border-top:1px solid #2b211a2e;margin:0 24px;padding:20px 0 30px;justify-content:center;color:var(--soft)}
@container s (min-width:760px){
.look-hearth .hero{display:grid;grid-template-columns:1.05fr 1fr;column-gap:64px;padding:0 64px;align-items:center}
.look-hearth header{grid-column:1/-1;padding:30px 0 26px}.look-hearth .name{font-size:32px}
.look-hearth .shot{padding:0;order:2}.look-hearth .shot .pic{aspect-ratio:1/1.05;max-height:600px;width:100%}
.look-hearth .copy{text-align:left;padding:0}.look-hearth .lead{margin:22px 0 30px;font-size:20px}
.look-hearth h1{font-size:clamp(58px,6.6cqw,92px)}
.look-hearth .serv{grid-template-columns:1fr 1.2fr;gap:72px;padding:130px 64px 0;align-items:center}.look-hearth .side .pic{aspect-ratio:4/5}
.look-hearth .wide{margin-top:120px}.look-hearth .wide .pic{aspect-ratio:21/9}
.look-hearth .how{padding:110px 64px 0}.look-hearth .steps{grid-template-columns:repeat(3,1fr);gap:40px;margin-top:36px}
.look-hearth .end{padding:130px 40px 100px}}

.look-utility .pg{font-family:"S100 Archivo",system-ui,sans-serif;background:#131416;color:#F4F3EF;--soft:#B4B5B7}
.look-utility h1,.look-utility h2,.look-utility h3,.look-utility .big{font-weight:850;letter-spacing:-.035em;line-height:.98}
.look-utility .hero{position:relative;min-height:610px;display:flex;flex-direction:column;justify-content:space-between}
.look-utility .bg{position:absolute;inset:0}.look-utility .bg .pic{height:100%}
.look-utility .bg:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#131416d9 0,#1314164d 26%,#13141680 48%,#131416 97%)}
.look-utility header{position:relative;padding:16px 18px}.look-utility .name{font-size:18px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.look-utility .copy{position:relative;padding:0 18px 24px}
.look-utility .kick{color:var(--ac);font-weight:700;font-size:15px;margin-bottom:10px}
.look-utility h1{font-size:clamp(46px,14cqw,60px)}
.look-utility .lead{color:#E3E2DE;font-size:18px;margin-top:14px;max-width:32ch}
.look-utility .btn{background:var(--ac);color:#131416;border-radius:4px;font-weight:800}
.look-utility .bar{padding:0 18px}.look-utility .bar .btn{width:100%;min-height:62px;font-size:19px}
.look-utility .serv,.look-utility .how{padding:72px 18px 0}
.look-utility h2{font-size:clamp(40px,11.4cqw,76px)}
.look-utility .rows{margin-top:22px}.look-utility .rows li{padding:20px 0;border-top:2px solid #ffffff24}
.look-utility .rows h3{font-size:clamp(26px,7.4cqw,46px)}.look-utility li p{color:var(--soft);margin-top:7px;font-weight:450}
.look-utility .duo{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:44px}.look-utility .duo .pic{aspect-ratio:3/4}
.look-utility .steps{margin-top:20px;display:grid;gap:4px}.look-utility .steps li{background:#1F2124;padding:20px}.look-utility .steps h3{font-size:22px;color:var(--ac);letter-spacing:-.02em}
.look-utility .end{background:var(--ac);color:#131416;margin-top:72px;padding:48px 18px}.look-utility .end h2{margin-bottom:18px}
.look-utility .big{font-size:clamp(34px,10cqw,104px)}
.look-utility footer{padding:22px 18px 30px;color:var(--soft)}
@container s (min-width:760px){
.look-utility header{padding:24px 48px}.look-utility .name{font-size:24px}.look-utility .hero{min-height:700px}
.look-utility .copy{padding:0 48px 48px}.look-utility h1{font-size:clamp(80px,9.4cqw,136px);max-width:11ch}.look-utility .lead{font-size:22px}
.look-utility .bar{padding:0 48px}.look-utility .bar .btn{width:auto;padding:0 36px}
.look-utility .serv,.look-utility .how{padding:120px 48px 0}
.look-utility .rows li{display:grid;padding:26px 0}.look-utility .rows li>div{display:grid;grid-template-columns:1.3fr 1fr;align-items:baseline;gap:32px}.look-utility .rows p{font-size:19px;margin:0}
.look-utility .duo{margin-top:90px}.look-utility .duo .pic{aspect-ratio:4/3}
.look-utility .steps{grid-template-columns:repeat(3,1fr);margin-top:34px}.look-utility .steps li{padding:34px 28px 44px}
.look-utility .end{margin-top:120px;padding:88px 48px}.look-utility footer{padding:26px 48px 36px}}
.s100 .pg.long .name{font-size:16px}
@container s (min-width:760px){.s100 .pg.long .name{font-size:22px}}
`;
  }

  function mount(el, lead, look, opts) {
    var o = Object.assign({}, opts), doc = el.ownerDocument;
    if (!doc.getElementById('s100-fonts')) { var f = doc.createElement('style'); f.id = 's100-fonts'; f.textContent = fonts(o.base); doc.head.appendChild(f); }
    var r = el.shadowRoot || el.attachShadow({ mode: 'open' });
    function draw() { r.innerHTML = '<style>:host{display:block}' + css() + '</style>' + html(lead, look, o); }
    draw();
    return {
      root: r,
      update: function (l, k, more) { if (l) lead = l; if (k) look = k; Object.assign(o, more || {}); draw(); },
      play: function () { o.animate = true; draw(); }
    };
  }
  return { file: file, TRADES: TRADES, LOOKS: LOOKS, normalize: normalize, missing: missing, html: html, css: css, fonts: fonts, mount: mount };
});
