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
    },
    plumbing: {
      label: 'Plumbing', headline: 'Drip, leak or clog?', sub: 'Plumbing repairs for kitchens, baths and laundry rooms.',
      services: [{ name: 'Faucets', line: 'Fix a drip or put in a new faucet.' }, { name: 'Slow drains', line: 'Clear clogs in sinks, tubs and showers.' }, { name: 'Leak repairs', line: 'Find and fix leaks in pipes and fittings.' }, { name: 'Toilets', line: 'Fix a tank that keeps running.' }],
      photos: { hero: 'faucet', a: 'kitchen', b: 'van', c: 'bath' }, ask: 'Where is the trouble?'
    },
    cleaning: {
      label: 'House cleaning', headline: 'Come home to a clean house.', sub: 'One-time or regular cleaning, room by room.',
      services: [{ name: 'Kitchens', line: 'Wipe down counters, sinks and stovetops.' }, { name: 'Bathrooms', line: 'Scrub tubs, showers, sinks and toilets.' }, { name: 'Living spaces', line: 'Dust shelves, tables and windowsills.' }, { name: 'Floors', line: 'Vacuum rugs and mop hard floors.' }],
      photos: { hero: 'cloths', a: 'kitchen', b: 'living', c: 'bath' }, ask: 'Which rooms need a hand?'
    },
    roofing: {
      label: 'Roofing', headline: 'A roof ready for rain.', sub: 'Roof repairs and replacement for your home.',
      services: [{ name: 'Shingle repairs', line: 'Replace loose or missing shingles.' }, { name: 'Flashing', line: 'Repair the seals around vents and chimneys.' }, { name: 'Roof checks', line: 'Look for wear and trace signs of leaks.' }, { name: 'New roofs', line: 'Take off the old roof and put on the new one.' }],
      photos: { hero: 'roof', a: 'shingles', b: 'van', c: 'flashing' }, ask: 'What needs a closer look?'
    },
    salon: {
      label: 'Hair salon and barber', headline: 'A trim or a new look?', sub: 'Haircuts, fades and styling for long or short hair.',
      services: [{ name: 'Haircuts', line: 'Keep the length or try a new shape.' }, { name: 'Clipper cuts', line: 'Short cuts, tapers and fades.' }, { name: 'Styling', line: 'A blowout with a round brush.' }, { name: 'Trims', line: 'Tidy up bangs, ends and necklines.' }],
      photos: { hero: 'chair', a: 'shears', b: 'dryer', c: 'clippers' }, ask: 'What cut do you have in mind?'
    },
    autorepair: {
      label: 'Auto repair', headline: 'What’s that noise?', sub: 'Car repairs and routine care, from brakes to oil changes.',
      services: [{ name: 'Brake repairs', line: 'Replace worn brake pads and rotors.' }, { name: 'Batteries', line: 'Test the battery and replace it if needed.' }, { name: 'Tire rotation', line: 'Rotate tires to help them wear evenly.' }, { name: 'Oil changes', line: 'Replace the oil and filter.' }],
      photos: { hero: 'engine', a: 'brakes', b: 'tire', c: 'jumper' }, ask: 'What is your car doing?'
    },
    roadside: {
      label: 'Roadside assistance', headline: 'Stuck on the road?', sub: 'Help with a flat tire, a dead battery or keys locked inside.',
      services: [{ name: 'Lockouts', line: 'Open the car when the keys are inside.' }, { name: 'Jump starts', line: 'Give a weak battery a boost.' }, { name: 'Fuel delivery', line: 'Bring fuel when the tank runs dry.' }, { name: 'Tire changes', line: 'Take off the flat and put on your spare.' }],
      photos: { hero: 'tire', a: 'keys', b: 'van', c: 'jumper' }, ask: 'Where are you stopped?'
    },
    pest: {
      label: 'Pest and bird control', headline: 'Pigeons on the roof?', sub: 'Help with birds, ants and other pests around your home.',
      services: [{ name: 'Bird proofing', line: 'Fit mesh under solar panels to keep birds out.' }, { name: 'Ant control', line: 'Trace ant trails back to entry points.' }, { name: 'Outdoor pests', line: 'Check for pests along walls and walkways.' }, { name: 'Rodent control', line: 'Find and seal gaps where mice get in.' }],
      photos: { hero: 'birdguard', a: 'roof', b: 'garden', c: 'kitchen' }, ask: 'What have you spotted?'
    }
  };
  var ALT = { shop: 'Wood drawers being clamped on a workbench', drawer: 'A hand resting on a new countertop', van: 'A white work van in a driveway', kitchen: 'A finished kitchen in morning light', bath: 'A finished bathroom with a stone tub', hvac: 'Gloved hands tightening a fitting on an air conditioner', family: 'A family relaxing on the sofa', living: 'A warm modern living room', paver: 'Hands setting a stone paver', yard: 'A finished garden at dusk', night: 'A garden lit at night', garden: 'Planting beside a stone wall',
    faucet: 'Water running from a chrome faucet into a sink', cloths: 'Spray bottle, folded cloths and a scrub brush on a kitchen counter',
    roof: 'A shingled roof with two gables', shingles: 'Overlapping rows of gray roof shingles', flashing: 'Metal flashing around a brick chimney',
    chair: 'An empty salon chair facing a mirror', shears: 'Hair shears and a comb on a towel', clippers: 'Hair clippers with two guards', dryer: 'A blow dryer and a round brush',
    engine: 'A gloved hand using a ratchet on a car engine', brakes: 'A brake rotor and caliper with the wheel off', tire: 'A car tire beside the road',
    keys: 'Keys on a car seat', jumper: 'A red jumper cable clamped to a car battery', birdguard: 'A pigeon beside wire mesh under a rooftop solar panel'
  };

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

  // Home keeps its original filename so existing concept links still work.
  function pages(count) {
    if (count === undefined) count = 1;
    if (!Number.isInteger(count) || count < 1 || count > 5) throw new Error('Choose a page count from 1 to 5.');
    return ['Home', 'Services', 'About', 'Gallery', 'Contact'].slice(0, count).map(function (label, i) {
      var id = label.toLowerCase();
      return { id: id, label: label, file: (i ? id : 'site') + '.html' };
    });
  }

  function missing(lead, opts) {
    var m = []; lead = lead || {};
    if (!lead.logo) m.push('Your logo, if you have one');
    m.push('Photos of your own work');
    if (!lead.services || !lead.services.length) m.push('The jobs you want more of');
    if (!lead.hours) m.push('Your hours');
    if (!lead.area || (opts && opts.pages >= 3 && !lead.area.trim())) m.push('The towns you serve');
    if (opts && opts.pages >= 3) {
      if (!(lead.owner || '').trim()) m.push('The owner’s name');
      if (!(lead.ownerWords || '').trim()) m.push('A note in the owner’s own words');
    }
    if (!lead.phone) m.push('The best number for calls');
    return m;
  }

  var PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></svg>';

  function menu(list, current) {
    return '<nav class="menu" aria-label="Main">' + list.map(function (page) {
      return '<a href="' + page.file + '"' + (current === page ? ' aria-current="page"' : '') + '>' + page.label + '</a>';
    }).join('') + '</nav>';
  }

  function required(value, label) {
    return (value || '').trim() ? esc(value) : '<span class="blank">Blaine to set: ' + label + '</span>';
  }

  // The form has no destination or named fields. Even Enter cannot send a request.
  var form = function (d) { return '<form method="dialog" autocomplete="off">' +
    '<h2>Send a message</h2><p>Preview: once your website is set up, messages from this form come straight to you.' + (d.phone ? ' For now, call or text ' + esc(d.phone) + '.' : '') + '</p>' +
    '<label>Name<input type="text"></label><label>Phone<input type="tel"></label>' +
    '<label>Message<textarea rows="4"></textarea></label><button class="btn" type="button" disabled aria-disabled="true">Send</button></form>'; };

  function innerPage(page, lead, d, look, pic, call) {
    var area = required(d.area, 'service area');
    var title = '<h1>' + page.label + '</h1>';
    if (page.id === 'services') {
      var cards = look === 'workshop';
      var style = cards ? 'cards' : look === 'hearth' ? 'lines' : 'rows';
      // Home previews up to six services. The full list belongs here.
      var services = lead.services && lead.services.length ? lead.services : d.services;
      return title + '<ul class="' + style + '">' + services.map(function (service, i) {
        var s = typeof service === 'string' ? { name: service } : service || {};
        return '<li>' + (cards && s.photo && d.t.photos[s.photo] ? pic(s.photo) : '') +
          '<div><section><h3>' + required(s.name, 'service name') + '</h3>' +
          (s.line ? '<p>' + esc(s.line) + '</p>' : '') + '</section></div></li>';
      }).join('') + '</ul>';
    }
    if (page.id === 'gallery') {
      return title + '<div class="gallery">' + ['hero', 'a', 'b', 'c'].map(function (key) { return pic(key); }).join('') + '</div>';
    }
    if (page.id === 'about') {
      return title + '<div class="details"><div class="shot">' + pic('hero') + '</div><div>' +
        '<h2>' + required(d.owner, 'owner name') + '</h2><p>Owner, ' + esc(d.business) + '</p>' +
        '<p class="lead">' + required(lead.ownerWords, 'a note in the owner’s own words') + '</p>' +
        '<h3>Service area</h3><p>' + area + '</p></div></div>';
    }
    return title + '<div class="details"><div>' + call('btn', 'Call ' + d.phone) +
      '<h3>Service area</h3><p>' + area + '</p>' + (d.hours ? '<h3>Hours</h3><p>' + esc(d.hours) + '</p>' : '') +
      '</div>' + form(d) + '</div>';
  }

  function html(lead, look, opts) {
    var d = normalize(lead), o = opts || {}, base = o.base == null ? 'files/' : o.base, L = LOOKS[look] ? look : 'workshop';
    var col = LOOKS[L].colors[o.color || 0] || LOOKS[L].colors[0], n = 0;
    var b = function () { return ' data-b style="--i:' + (n++) + '"'; };
    var pic = function (k, cls) { var f = d.t.photos[k]; return '<div class="pic ' + (cls || '') + '"><img src="' + file(f + '.webp', base) + '" alt="' + esc(ALT[f]) + '" draggable="false"></div>'; };
    var tel = digits(d.phone), call = function (cls, txt) { return tel ? '<a class="' + cls + '" href="tel:' + tel + '">' + PHONE + '<span>' + esc(txt || d.phone) + '</span></a>' : ''; };
    var name = d.logo ? '<img class="logo" src="' + esc(d.logo) + '" alt="' + esc(d.business) + '">' : '<b class="name">' + esc(d.business) + '</b>';
    var inArea = d.area ? ' in ' + esc(d.area) : '';
    var sv = function (withPics) { return d.services.map(function (s, i) { return '<li' + b() + '>' + (withPics && s.photo && d.t.photos[s.photo] ? pic(s.photo) : '') + '<div><h3>' + esc(s.name) + '</h3>' + (s.line ? '<p>' + esc(s.line) + '</p>' : '') + '</div></li>'; }).join(''); };
    var steps = '<ol class="steps">' + [['Call', 'Tell us what you need.'], ['Talk it through', 'We ask a few questions and look at the job.'], d.trade === 'roadside' ? ['On the way', 'We tell you when we can get there before we head out.'] : ['Set a day', 'You know what is happening and when.']].map(function (s) { return '<li' + b() + '><h3>' + s[0] + '</h3><p>' + s[1] + '</p></li>'; }).join('') + '</ol>';
    var foot = '<footer><span>' + esc(d.business) + '</span>' + (d.area ? '<span>' + esc(d.area) + '</span>' : '') + (d.hours ? '<span>' + esc(d.hours) + '</span>' : '') + '</footer>';
    var long = d.business.length > 22 ? ' long' : '', body;

    var list = pages(o.pages), current = list.find(function (p) { return p.id === (o.page || 'home'); });
    if (!current) throw new Error('This page is outside the selected concept.');
    if (current.id !== 'home') {
      body = '<header>' + name + (L === 'hearth' ? '' : call('btn sm')) + '</header>' +
        '<main class="how inner">' + innerPage(current, lead, d, L, pic, call) + '</main>' +
        '<section class="end"><h2>' + esc(d.t.ask) + '</h2>' +
        (L === 'workshop' ? '<p>' + esc(d.business) + '</p>' + call('btn inv') : call('big')) + '</section>' + foot;
    } else if (L === 'workshop') body =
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
    if (list.length > 1) body = menu(list, current) + body;
    return '<div class="s100 look-' + L + (o.animate ? ' anim' : '') + '" style="--ac:' + col.accent + '"><div class="pg' + long + '">' + body + '</div></div>';
  }

  function fonts(base) {
    base = base == null ? 'files/' : base;
    return [['S100 DM', 'dm-sans', '100 1000'], ['S100 Fraunces', 'fraunces', '100 900'], ['S100 Archivo', 'archivo', '100 900']].map(function (f) { return '@font-face{font-family:"' + f[0] + '";src:url(' + file(f[1] + '.woff2', base) + ') format("woff2");font-weight:' + f[2] + ';font-display:swap}'; }).join('');
  }

  function css(opts) {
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
` + (opts && opts.pages > 1 ? `
.s100 header{flex-wrap:wrap}
.s100 header .name:has(+.btn){flex:1 1 min-content}
.s100 .menu{display:flex;flex-wrap:wrap;justify-content:space-evenly;border-bottom:1px solid color-mix(in srgb,currentColor 18%,transparent);font-size:clamp(14px,4cqw,18px);font-weight:650}
.s100 .menu a{display:grid;place-items:center;min-width:44px;min-height:48px;padding:0 3px}
.s100 .menu [aria-current]{color:var(--ac);box-shadow:inset 0 -3px}
.s100 .inner{padding-top:32px;max-width:1200px;margin:auto}
.s100 .inner .rows section{display:contents}
.s100 .details,.s100 .gallery{display:grid;gap:24px;margin-top:28px}
.s100 .gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.s100 .gallery .pic,.look-utility .details .pic{aspect-ratio:4/5}
.look-workshop .gallery .pic{border-radius:18px}
.look-hearth .gallery .pic{border-radius:10px}
.look-hearth .details .shot{padding:0}
.s100 .details h3,.s100 .details label,.s100 .details button{display:block;margin-top:22px}
.s100 .details button{border:0;font-family:inherit;font-size:16px}
.s100 .details p{margin-top:8px;color:var(--soft)}
.s100 .details input,.s100 .details textarea{display:block;width:100%;min-height:48px;padding:10px;margin-top:6px;border:1px solid var(--soft);color:inherit;background:transparent;font:inherit;resize:vertical}
@container s (min-width:760px){
.s100 .details{grid-template-columns:1fr 1fr;gap:56px}
.s100 .gallery{gap:18px}.s100 .gallery .pic{aspect-ratio:4/3}}
` : '');
  }

  function mount(el, lead, look, opts) {
    var o = Object.assign({}, opts), doc = el.ownerDocument;
    if (!doc.getElementById('s100-fonts')) { var f = doc.createElement('style'); f.id = 's100-fonts'; f.textContent = fonts(o.base); doc.head.appendChild(f); }
    var r = el.shadowRoot || el.attachShadow({ mode: 'open' });
    function draw() { r.innerHTML = '<style>:host{display:block}' + css(o) + '</style>' + html(lead, look, o); }
    draw();
    return {
      root: r,
      update: function (l, k, more) { if (l) lead = l; if (k) look = k; Object.assign(o, more || {}); draw(); },
      play: function () { o.animate = true; draw(); }
    };
  }
  return { file: file, pages: pages, TRADES: TRADES, LOOKS: LOOKS, normalize: normalize, missing: missing, html: html, css: css, fonts: fonts, mount: mount };
});
