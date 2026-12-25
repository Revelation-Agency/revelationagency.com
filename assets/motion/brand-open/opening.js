/* Revelation Agency homepage opening: sketch -> graphic map -> cinematic brand frame.
   Plays once, 5 seconds, then holds. render(t) is a pure function of time. */
(function () {
  const RED = '#d4201f', RED2 = '#c91c1d', DEEP = '#8f1213', INK = '#181818', PAPER = '#F6F3EE',
    SAND = '#e9dfd0', BLUSH = '#f4cdc6', GOLD = '#f2b33d', BLACK = '#0b0b0b', WHITE = '#ffffff';
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const pr = (t, a, b) => cl((t - a) / (b - a));
  const eo = x => 1 - Math.pow(1 - x, 3);
  const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const back = x => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const lerp = (a, b, x) => a + (b - a) * x;
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  let mark = null; const LOOP = 8;
  function load() {
    return Promise.all([
      new Promise(res => { const i = new Image(); i.onload = () => { mark = i; res(); }; i.onerror = res; i.src = (window.RA_OPENING_BASE || '') + 'ra-mark-red.png'; }),
      document.fonts ? Promise.all([document.fonts.load('100px "Bebas Neue"'), document.fonts.load('600 30px "Inter"')]).catch(() => 0) : 0
    ]);
  }

  /* ---------- hand-drawn strokes ---------- */
  function sampleCircle(cx, cy, r, a0 = -1.7, turns = 1.06, rx) {
    const p = []; const n = 44; rx = rx || r;
    for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI * 2 * turns; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * r]); }
    return p;
  }
  function sampleQ(a, c, b, n = 22) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; p.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); } return p; }
  function sampleL(a, b, n = 10) { const p = []; for (let i = 0; i <= n; i++) p.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]); return p; }
  function wob(pts, seed, amp = 2.2) {
    const r = rng(seed); let ox = 0, oy = 0;
    return pts.map(p => { ox = ox * .7 + (r() - .5) * amp; oy = oy * .7 + (r() - .5) * amp; return [p[0] + ox, p[1] + oy]; });
  }
  // The seed identifies a stroke in this drawing. Retain its two ink paths
  // once finished so the zoom still rasterizes crisp lines at each scale.
  const inkPaths = new Map();
  function hand(ctx, pts, p, o = {}) {
    if (p <= 0) return;
    const col = o.col || INK, w = o.w || 5;
    for (let pass = 0; pass < 2; pass++) {
      const seed = (o.seed || 1) * 31 + pass * 7;
      let path = p >= 1 && inkPaths.get(seed);
      if (!path) {
        const q = wob(pts, seed, pass ? 2.6 : 1.6);
        const n = Math.max(2, Math.ceil(q.length * cl(p)));
        path = new Path2D(); path.moveTo(q[0][0], q[0][1]);
        for (let i = 1; i < n; i++) path.lineTo(q[i][0], q[i][1]);
        if (p >= 1) inkPaths.set(seed, path);
      }
      ctx.lineWidth = pass ? w * .55 : w; ctx.strokeStyle = col; ctx.globalAlpha = (o.a || 1) * (pass ? .5 : .92);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(path);
    }
    ctx.globalAlpha = 1;
  }

  function person(ctx, x, flip, seed, hair) {
    ctx.save(); ctx.translate(x, 0); ctx.scale(flip, 1);
    hand(ctx, sampleCircle(0, -20, 60), 1, { seed });
    hand(ctx, sampleQ([-108, 200], [-104, 62], [0, 62]).concat(sampleQ([0, 62], [104, 62], [108, 200])), 1, { seed: seed + 1 });
    hand(ctx, sampleQ([70, 120], [130, 150], [178, 96]), 1, { seed: seed + 2 });           // arm gesturing
    hand(ctx, sampleCircle(184, 86, 13), 1, { seed: seed + 3, w: 4 });                     // hand
    hand(ctx, sampleQ([8, 2], [26, 18], [42, 0], 8), 1, { seed: seed + 4, w: 4 });          // smile
    hand(ctx, sampleCircle(26, -30, 3.2), 1, { seed: seed + 5, w: 5 });                    // eye
    if (hair === 1) for (let i = 0; i < 6; i++) hand(ctx, sampleQ([-54 + i * 14, -52], [-40 + i * 16, -98], [-10 + i * 13, -74], 8), 1, { seed: seed + 10 + i, w: 4 });
    else hand(ctx, sampleQ([-58, -30], [-30, -108], [52, -52], 14).concat(sampleQ([52, -52], [20, -70], [-40, -40], 10)), 1, { seed: seed + 20, w: 4.5 });
    ctx.restore();
  }

  function sketch(ctx, t, lit) {
    // table
    hand(ctx, sampleL([-400, 200], [400, 200], 30), 1, { seed: 3, w: 6 });
    hand(ctx, sampleL([-330, 204], [-350, 300]), 1, { seed: 4 }); hand(ctx, sampleL([330, 204], [350, 300]), 1, { seed: 5 });
    // paper + pencil on the table
    hand(ctx, sampleL([-70, 186], [60, 186]).concat(sampleL([60, 186], [84, 164]), sampleL([84, 164], [-46, 164]), sampleL([-46, 164], [-70, 186])), 1, { seed: 6, w: 3.5 });
    person(ctx, -265, 1, 40, 1); person(ctx, 265, -1, 70, 2);
    // left bubble
    const b1 = pr(t, 0, .42);
    hand(ctx, sampleCircle(-250, -220, 66, 1.9, .93, 118).concat(sampleL([-290, -160], [-300, -112], 4), sampleL([-300, -112], [-248, -157], 4)), b1, { seed: 8 });
    hand(ctx, sampleQ([-320, -238], [-290, -262], [-262, -238], 6).concat(sampleQ([-262, -238], [-232, -214], [-190, -240], 8)), pr(t, .2, .45), { seed: 9, w: 4 });
    hand(ctx, sampleQ([-312, -204], [-270, -226], [-232, -202], 8), pr(t, .3, .5), { seed: 10, w: 4 });
    // right bubble with a "?"
    const b2 = pr(t, .2, .6);
    hand(ctx, sampleCircle(260, -224, 62, 1.1, .93, 104).concat(sampleL([292, -166], [306, -116], 4), sampleL([306, -116], [250, -164], 4)), b2, { seed: 11 });
    hand(ctx, sampleQ([236, -246], [262, -282], [284, -246], 8).concat(sampleQ([284, -246], [262, -224], [262, -206], 6)), pr(t, .45, .68), { seed: 12, w: 5 });
    hand(ctx, sampleCircle(262, -188, 3), pr(t, .64, .72), { seed: 13, w: 5 });
    // bulb between them
    const bp = pr(t, .3, .8);
    if (lit > 0) { ctx.save(); ctx.globalAlpha = lit; ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, -150, 60 * (0.6 + .4 * eo(lit)), 0, 7); ctx.fill(); ctx.restore(); }
    hand(ctx, sampleCircle(0, -150, 64, 2.2, .82).concat(sampleL([-26, -92], [-26, -62], 4), sampleL([-26, -62], [26, -62], 4), sampleL([26, -62], [26, -92], 4)), bp, { seed: 14, w: 5.5 });
    hand(ctx, sampleL([-22, -76], [22, -76], 4), pr(t, .7, .82), { seed: 15, w: 4 });
    const rays = [[-104, -150, -134, -150], [-74, -226, -96, -250], [0, -252, 0, -284], [74, -226, 96, -250], [104, -150, 134, -150]];
    rays.forEach((r, i) => hand(ctx, sampleL([r[0], r[1]], [r[2], r[3]], 4), pr(t, .74 + i * .04, .9 + i * .04), { seed: 20 + i, w: 5, col: lit > .3 ? RED : INK }));
  }

  /* ---------- flat graphic icons ---------- */
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  function tile(ctx, col, r = 82) {
    ctx.fillStyle = 'rgba(24,24,24,.13)'; ctx.beginPath(); ctx.arc(9, 12, r, 0, 7); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  }
  const icons = {
    megaphone(ctx) {
      tile(ctx, BLUSH); ctx.save(); ctx.rotate(-.22);
      ctx.fillStyle = INK; rr(ctx, -30, 8, 20, 44, 7); ctx.fill();
      ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-46, -18); ctx.lineTo(28, -48); ctx.lineTo(28, 40); ctx.lineTo(-46, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = WHITE; ctx.beginPath(); ctx.ellipse(28, -4, 9, 44, 0, 0, 7); ctx.fill();
      ctx.fillStyle = INK; rr(ctx, -58, -20, 16, 34, 6); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(30, -4, 28, -.6, .6); ctx.stroke(); ctx.beginPath(); ctx.arc(30, -4, 44, -.5, .5); ctx.stroke();
      ctx.restore();
    },
    chat(ctx) {
      tile(ctx, INK); ctx.fillStyle = WHITE; rr(ctx, -50, -40, 100, 66, 22); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-26, 20); ctx.lineTo(-34, 48); ctx.lineTo(2, 24); ctx.fill();
      ctx.fillStyle = RED; [-24, 0, 24].forEach(x => { ctx.beginPath(); ctx.arc(x, -7, 8, 0, 7); ctx.fill(); });
    },
    target(ctx) {
      tile(ctx, WHITE);[[62, RED], [44, WHITE], [27, RED], [10, WHITE]].forEach(a => { ctx.fillStyle = a[1]; ctx.beginPath(); ctx.arc(0, 0, a[0], 0, 7); ctx.fill(); });
      ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(62, -62); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(50, -84); ctx.lineTo(86, -86); ctx.lineTo(84, -50); ctx.closePath(); ctx.fill();
    },
    play(ctx) {
      tile(ctx, RED); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(-20, -36); ctx.lineTo(40, 0); ctx.lineTo(-20, 36); ctx.closePath(); ctx.fill();
    },
    chart(ctx) {
      tile(ctx, SAND); ctx.fillStyle = INK;[[-46, 10, 34], [-12, -8, 52], [22, -30, 74]].forEach(b => { rr(ctx, b[0], b[1], 24, b[2], 5); ctx.fill(); });
      ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-52, -14); ctx.lineTo(-14, -40); ctx.lineTo(6, -28); ctx.lineTo(50, -62); ctx.stroke();
      ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(34, -70); ctx.lineTo(62, -72); ctx.lineTo(58, -44); ctx.closePath(); ctx.fill();
    },
    mail(ctx) {
      tile(ctx, GOLD); ctx.fillStyle = WHITE; rr(ctx, -52, -34, 104, 72, 10); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-48, -28); ctx.lineTo(0, 8); ctx.lineTo(48, -28); ctx.stroke();
      ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(50, -36, 17, 0, 7); ctx.fill();
      ctx.fillStyle = WHITE; ctx.font = '26px "Bebas Neue"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1', 50, -34);
    },
    screen(ctx) {
      ctx.fillStyle = 'rgba(24,24,24,.13)'; rr(ctx, -110, -66, 240, 160, 16); ctx.fill();
      ctx.fillStyle = WHITE; rr(ctx, -120, -80, 240, 160, 16); ctx.fill();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-120, -80, 240, 32, [16, 16, 0, 0]); ctx.fill();
      [RED, GOLD, WHITE].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(-100 + i * 20, -64, 6, 0, 7); ctx.fill(); });
      ctx.fillStyle = INK; rr(ctx, -100, -30, 120, 18, 6); ctx.fill();
      ctx.fillStyle = '#c9c2b6'; rr(ctx, -100, -2, 90, 10, 5); ctx.fill(); rr(ctx, -100, 16, 70, 10, 5); ctx.fill();
      ctx.fillStyle = RED; rr(ctx, -100, 40, 74, 24, 12); ctx.fill();
      ctx.fillStyle = BLUSH; rr(ctx, 36, -32, 66, 96, 10); ctx.fill();
      ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(69, 8, 18, 0, 7); ctx.fill();
    },
    phone(ctx) {
      tile(ctx, BLUSH, 86); ctx.save(); ctx.rotate(.14);
      ctx.fillStyle = INK; rr(ctx, -36, -62, 72, 124, 14); ctx.fill();
      ctx.fillStyle = WHITE; rr(ctx, -29, -52, 58, 104, 8); ctx.fill();
      ctx.fillStyle = RED; rr(ctx, -21, -42, 42, 42, 8); ctx.fill();
      ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(-6, -32); ctx.lineTo(10, -21); ctx.lineTo(-6, -10); ctx.fill();
      ctx.fillStyle = '#c9c2b6'; rr(ctx, -21, 10, 42, 8, 4); ctx.fill(); rr(ctx, -21, 26, 28, 8, 4); ctx.fill();
      ctx.restore();
    },
    bulb(ctx) {
      ctx.fillStyle = 'rgba(24,24,24,.13)'; ctx.beginPath(); ctx.arc(8, 4, 60, 0, 7); ctx.fill();
      ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, -8, 60, 0, 7); ctx.fill();
      ctx.fillStyle = RED; rr(ctx, -28, 30, 56, 34, 6); ctx.fill();
      ctx.fillStyle = INK; rr(ctx, -27, 50, 54, 34, 8); ctx.fill();
      ctx.fillStyle = PAPER; rr(ctx, -27, 62, 54, 6, 3); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(-24, -30, 10, 20, .6, 0, 7); ctx.fill();
    },
    plan(ctx, k = 1) {
      ctx.fillStyle = 'rgba(24,24,24,.13)'; rr(ctx, -80, -92, 180, 214, 16); ctx.fill();
      ctx.fillStyle = INK; rr(ctx, -90, -106, 180, 214, 16); ctx.fill();
      ctx.fillStyle = WHITE; rr(ctx, -76, -86, 152, 182, 8); ctx.fill();
      ctx.fillStyle = RED; rr(ctx, -34, -120, 68, 34, 10); ctx.fill();
      for (let i = 0; i < 3; i++) {
        const y = -52 + i * 46, on = pr(k, i * .28, i * .28 + .3);
        ctx.fillStyle = on > 0 ? RED : '#ddd6ca'; rr(ctx, -60, y, 28, 28, 7); ctx.fill();
        if (on > 0) { ctx.strokeStyle = WHITE; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-53, y + 14); ctx.lineTo(-48, y + 20); ctx.lineTo(-38, y + 8); ctx.stroke(); }
        ctx.fillStyle = INK; rr(ctx, -20, y + 4, 78 * (i === 1 ? .8 : 1), 8, 4); ctx.fill();
        ctx.fillStyle = '#c9c2b6'; rr(ctx, -20, y + 18, 50, 6, 3); ctx.fill();
      }
    },
    done(ctx, k = 1) {
      ctx.save(); ctx.rotate(k * .5);
      ctx.fillStyle = GOLD; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(-13, -74); ctx.lineTo(0, -104); ctx.lineTo(13, -74); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = 'rgba(24,24,24,.13)'; ctx.beginPath(); ctx.arc(9, 12, 80, 0, 7); ctx.fill();
      ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fill();
      ctx.strokeStyle = WHITE; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const c = eo(k); ctx.beginPath(); ctx.moveTo(-36, 2); ctx.lineTo(lerp(-36, -10, cl(c * 2)), lerp(2, 28, cl(c * 2)));
      if (c > .5) ctx.lineTo(lerp(-10, 38, (c - .5) * 2), lerp(28, -26, (c - .5) * 2)); ctx.stroke();
    }
  };

  function create(canvas, opt) {
    const ctx = canvas.getContext('2d'), tall = !!opt.tall, W = tall ? 1080 : 1920, H = tall ? 1920 : 1080;
    /* the canvas can be wider or taller than the design so it always fills the screen without cutting anything off;
       the design sits in the middle and the extra space is painted as background */
    const CW = opt.width || canvas.width, CH = opt.height || canvas.height, scale = canvas.width / CW, OX = (CW - W) / 2, OY = (CH - H) / 2;
    const L = tall ? {
      sk: [540, 900, 1.12], idea: [290, 610], plan: [770, 1010], done: [300, 1420],
      sat: [['megaphone', 800, 500, .1], ['chat', 560, 330, .02], ['target', 250, 1010, .42], ['chart', 880, 760, .3], ['screen', 540, 1700, .96, .82], ['play', 800, 1400, .72], ['mail', 150, 1230, .6], ['phone', 900, 1680, .88]],
      route: [[290, 610], [640, 560], [900, 760], [770, 1010], [640, 1260], [520, 1220], [300, 1420]],
      mark: [540, 640, 520], lab: [[290, 790], [770, 1210], [300, 1610]], text: [84, 1200, 912]
    } : {
      sk: [960, 548, 1.42], idea: [330, 640], plan: [960, 400], done: [1590, 640],
      sat: [['megaphone', 190, 300, .02], ['chat', 590, 210, .16], ['target', 650, 830, .3], ['chart', 1330, 200, .6], ['screen', 1010, 800, .5, .9], ['play', 1290, 850, .72], ['mail', 1750, 300, .86], ['phone', 1770, 900, .95]],
      route: [[330, 640], [470, 420], [760, 330], [960, 400], [1160, 470], [1440, 400], [1590, 640]],
      mark: [1420, 400, 470], lab: [[330, 830], [960, 610], [1590, 830]], text: [120, 640, 1000]
    };
    // route polyline through quadratic segments
    const R = L.route, route = [].concat(sampleQ(R[0], R[1], R[2], 30), sampleQ(R[2], [2 * R[2][0] - R[1][0], 2 * R[2][1] - R[1][1]], R[3], 20).slice(1), sampleQ(R[3], R[4], R[5], 30).slice(1), sampleQ(R[5], [2 * R[5][0] - R[4][0], 2 * R[5][1] - R[4][1]], R[6], 20).slice(1));
    const cum = [0]; for (let i = 1; i < route.length; i++) cum.push(cum[i - 1] + Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]));
    const total = cum[cum.length - 1];
    const at = f => { const d = cl(f) * total; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const k = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return [lerp(route[i - 1][0], route[i][0], k), lerp(route[i - 1][1], route[i][1], k)]; };
    // where PLAN sits along the route
    let planF = .5, best = 1e9; for (let i = 0; i < route.length; i++) { const d = Math.hypot(route[i][0] - L.plan[0], route[i][1] - L.plan[1]); if (d < best) { best = d; planF = cum[i] / total; } }
    const T0 = 1.42, T1 = 2.78; // route draw window
    const routeF = t => { const x = pr(t, T0, T1); return x < .5 ? lerp(0, planF, eio(x * 2)) : lerp(planF, 1, eio((x - .5) * 2)); };
    const tPlan = T0 + (T1 - T0) * .5;

    // glossy mark, built once
    let gloss = null;
    // the mark's red glow and its blurred reflection, built once
    let glow = null, mirror = null;
    function sprite(source) {
      const image = new Image();
      image.src = source.toDataURL();
      return image;
    }
    function* buildSoft() {
      const k = L.mark[2] * 1.245 / 4; glow = document.createElement('canvas'); glow.width = glow.height = Math.ceil(k * 2);
      const q = glow.getContext('2d'); q.shadowColor = 'rgba(212,32,31,.75)'; q.shadowBlur = 110 / 4; q.shadowOffsetX = 4000; q.drawImage(gloss, k / 2 - 4000, k / 2, k, k);
      glow = sprite(glow);
      yield;
      mirror = document.createElement('canvas'); mirror.width = mirror.height = Math.ceil(k * 2 * 1.2); const m = mirror.getContext('2d'); m.filter = 'blur(3px)'; m.drawImage(gloss, k * .2, k * .2, k * 2, k * 2);
      mirror = sprite(mirror);
    }
    function buildMark() {
      if (!mark) return; const s = 640, c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d');
      g.drawImage(mark, 0, 0);
      g.globalCompositeOperation = 'source-atop';
      let gr = g.createLinearGradient(0, 120, 0, 520); gr.addColorStop(0, 'rgba(255,120,100,.55)'); gr.addColorStop(.45, 'rgba(255,60,50,.08)'); gr.addColorStop(1, 'rgba(60,0,0,.55)'); g.fillStyle = gr; g.fillRect(0, 0, s, s);
      gr = g.createLinearGradient(60, 120, 420, 420); gr.addColorStop(0, 'rgba(255,255,255,.34)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, s, s);
      gloss = c;
    }
    const dots = []; { const r = rng(77); for (let i = 0; i < 46; i++) dots.push([r(), r(), 2 + r() * 9, r(), r() < .3]); }
    const grain = new Path2D();
    const random = rng(5);
    for (let i = 0; i < 260; i++) grain.rect(random() * W, random() * H, 2 + random() * 2, 2);

    function label(x, y, n, word, k) {
      if (k <= 0) return; ctx.save(); ctx.globalAlpha = cl(k * 1.4); ctx.translate(x, y + (1 - eo(k)) * 26); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.font = '74px "Bebas Neue"'; const w = ctx.measureText(word).width;
      ctx.fillStyle = RED; ctx.font = '34px "Bebas Neue"'; ctx.fillText(n, -w / 2 - 26, -30);
      ctx.fillStyle = INK; ctx.font = '74px "Bebas Neue"'; ctx.fillText(word, 6, 0); ctx.restore();
    }
    function pop(x, y, k, s, fn, rot = 0) { if (k <= 0) return; const e = back(cl(k)); ctx.save(); ctx.translate(x, y); ctx.scale(e * s, e * s); ctx.rotate((1 - cl(k)) * rot); fn(); ctx.restore(); }

    function drawMap(t) {
      // big soft colour fields
      const f = eo(pr(t, 1.05, 1.6));
      if (f > 0) {
        ctx.save(); ctx.globalAlpha = f;
        ctx.fillStyle = SAND; ctx.beginPath(); ctx.arc(tall ? 900 : 1500, tall ? 520 : 210, (tall ? 420 : 430) * f, 0, 7); ctx.fill();
        ctx.fillStyle = BLUSH; ctx.beginPath(); ctx.arc(tall ? 160 : 520, tall ? 1160 : 960, (tall ? 400 : 420) * f, 0, 7); ctx.fill();
        ctx.fillStyle = '#efe7da'; ctx.beginPath(); ctx.arc(tall ? 820 : 1120, tall ? 1560 : 640, (tall ? 360 : 300) * f, 0, 7); ctx.fill();
        // dot grid
        ctx.fillStyle = 'rgba(24,24,24,.16)'; const gx = tall ? 620 : 80, gy = tall ? 150 : 880; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(gx + i * 30, gy + j * 30, 4, 0, 7); ctx.fill(); }
        // plus marks and little shapes
        const r = rng(9); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
        for (let i = 0; i < 7; i++) { const x = r() * W, y = (tall ? 240 : 60) + r() * (H - 300), s = 12; ctx.globalAlpha = f * .5; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.moveTo(x, y - s); ctx.lineTo(x, y + s); ctx.stroke(); }
        for (let i = 0; i < 6; i++) { const x = r() * W, y = (tall ? 240 : 60) + r() * (H - 300); ctx.globalAlpha = f; ctx.fillStyle = i % 2 ? RED : GOLD; ctx.beginPath(); ctx.arc(x, y, 9 + r() * 7, 0, 7); ctx.fill(); }
        ctx.restore();
      }
      // route
      const rf = routeF(t);
      if (rf > 0) {
        ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const n = Math.max(2, Math.ceil(route.length * rf)); const head = at(rf);
        ctx.beginPath(); ctx.moveTo(route[0][0], route[0][1]); for (let i = 1; i < n - 1; i++) ctx.lineTo(route[i][0], route[i][1]); ctx.lineTo(head[0], head[1]);
        ctx.strokeStyle = 'rgba(24,24,24,.10)'; ctx.lineWidth = 30; ctx.stroke();
        ctx.setLineDash([4, 26]); ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
      }
      // satellites
      L.sat.forEach((s, i) => { const k = pr(t, 1.22 + s[3] * 1.35, 1.22 + s[3] * 1.35 + .34); pop(s[1], s[2], k, s[4] || 1, () => icons[s[0]](ctx), i % 2 ? .5 : -.5); });
      // stations
      const kI = pr(t, 1.12, 1.5), kP = pr(t, tPlan - .12, tPlan + .28), kD = pr(t, T1 - .1, T1 + .3);
      pop(L.plan[0], L.plan[1], kP, 1.05, () => icons.plan(ctx, pr(t, tPlan + .05, tPlan + .6)), -.3);
      pop(L.done[0], L.done[1], kD, 1.1, () => icons.done(ctx, pr(t, T1 + .04, T1 + .26)), .4);
      label(L.lab[0][0], L.lab[0][1], '01', 'IDEA', pr(t, 1.3, 1.6));
      label(L.lab[1][0], L.lab[1][1], '02', 'PLAN', pr(t, tPlan + .05, tPlan + .35));
      label(L.lab[2][0], L.lab[2][1], '03', 'DONE', pr(t, T1 + .02, T1 + .3));
      return { kI, head: at(rf), rf };
    }

    function drawSketchCard(t) {
      const m = eio(pr(t, 1.05, 1.5));           // 0 = full-screen sketch, 1 = card on the map
      const x = lerp(L.sk[0], L.idea[0], m), y = lerp(L.sk[1], L.idea[1] - 6, m), s = lerp(L.sk[2] * lerp(1.05, 1, eo(pr(t, 0, 1.05))), .3, m);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-.06 * m); ctx.scale(s, s);
      if (m > 0) {
        ctx.globalAlpha = m; ctx.fillStyle = 'rgba(24,24,24,.14)'; rr(ctx, -430, -300, 920, 680, 40); ctx.fill();
        ctx.fillStyle = WHITE; rr(ctx, -460, -340, 920, 680, 40); ctx.fill(); ctx.globalAlpha = 1;
      }
      if (t < 1.08) sketch(ctx, t, eo(pr(t, .78, 1.08)));
      else {
        // Once complete, only the position, rotation and size of this drawing change.
        if (!card) {
          card = document.createElement('canvas'); card.width = 1320; card.height = 960;
          const pen = card.getContext('2d'); pen.setTransform(1.5, 0, 0, 1.5, 660, 480);
          sketch(pen, 1.08, 1);
        }
        ctx.drawImage(card, -440, -320, 880, 640);
      }
      ctx.restore();
      // flat bulb badge lifts off the card
      const kb = pr(t, 1.2, 1.55);
      pop(L.idea[0] + 118, L.idea[1] - 122, kb, .78, () => icons.bulb(ctx), -.6);
    }

    // Keep the lights and the mark as separate plates. The browser can move
    // them without repainting a screenful of gradients, shadows and type.
    let stage, updateStage, lastTime, card;
    const preparation = makeStage();
    const [mx, my, ms] = L.mark, fy = my + ms * .47;
    const turn = Math.PI * 2;
    const wave = (phase, seed) => Math.sin((phase + seed) * turn) - Math.sin(seed * turn);
    function layer(el, x, y, w, h, additive = false) {
      Object.assign(el.style, {
        position: 'absolute', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px'
      });
      if (additive) el.style.mixBlendMode = 'plus-lighter';
      stage.append(el);
      return el;
    }
    function plate(x, y, w, h, scale = 1, additive = false) {
      const c = layer(document.createElement('canvas'), x, y, w, h, additive);
      c.width = Math.ceil(w * scale); c.height = Math.ceil(h * scale);
      const g = c.getContext('2d');
      g.scale(c.width / w, c.height / h);
      return g;
    }
    // The five-second drawing ends, but the approved eight-second lighting
    // cycle continues on the prepared layers. Sample the same motion curves
    // for Web Animations so there is no frame callback during the hold.
    const cycles = [], playing = [];
    function cycle(el, at, steps = 32) {
      const frames = Array.from({ length: steps + 1 }, (_, i) => at(i / steps));
      if (frames.some(frame => frame.opacity !== 0)) {
        cycles.push(new KeyframeEffect(el, frames, { duration: LOOP * 1000, iterations: Infinity }));
      }
    }
    function hold(offset) {
      for (const effect of cycles) {
        const animation = new Animation(effect, document.timeline);
        animation.play();
        animation.currentTime = offset;
        playing.push(animation);
      }
    }
    function stop() {
      for (const animation of playing) animation.cancel();
      playing.length = 0;
    }
    function* makeStage() {
      buildMark();
      yield;
      if (gloss) yield* buildSoft();
      yield;
      stage = document.createElement('div');
      stage.setAttribute('aria-hidden', 'true');
      Object.assign(stage.style, {
        position: 'absolute', left: '0', top: '0', transformOrigin: '0 0',
        transform: `scale(${innerWidth / CW},${innerHeight / CH}) translate(${OX}px,${OY}px)`
      });
      stage.hidden = true;
      canvas.after(stage);
      const box = (...args) => layer(document.createElement('div'), ...args);
      const updates = [];
      // Only the soft light fields need to be sampled below design resolution.
      const studio = box(-OX, -OY, CW, CH);
      studio.style.background = `radial-gradient(circle ${ms * 1.7}px at ${mx + OX}px ${my + ms * .1 + OY}px,rgba(150,18,16,.62),rgba(120,14,13,.44) 22.5%,rgba(90,10,10,.26) 45%,rgba(50.5,10.5,10.5,.13) 72.5%,rgba(11,11,11,0))`;
      const rays = [];
      const half = ms * .32, length = H * 1.1;
      const beam = document.createElement('canvas');
      beam.width = Math.ceil((2 * half + 160) / 4); beam.height = Math.ceil(length / 4);
      const q = beam.getContext('2d');
      q.setTransform(.25, 0, 0, .25, beam.width / 2, 0);
      const lg = q.createLinearGradient(0, 0, 0, length);
      lg.addColorStop(0, 'rgba(255,90,70,.11)'); lg.addColorStop(1, 'rgba(255,60,50,0)');
      q.filter = 'blur(6.5px)'; q.fillStyle = lg;
      q.beginPath(); q.moveTo(-18, 0); q.lineTo(18, 0); q.lineTo(half, length); q.lineTo(-half, length); q.fill();
      const src = beam.toDataURL();
      for (let i = 0; i < 5; i++) {
        const el = layer(document.createElement('img'), mx + (i - 2) * ms * .26 - half - 80, -ms * .9, 2 * half + 160, length, true);
        el.style.transformOrigin = '50% 0'; el.src = src;
        const rotation = (ph, sweep) => `rotate(${lerp(.5, .12, sweep) * (i - 2) * .5 + lerp(-.25, 0, sweep) + .07 * wave(ph, i * .13)}rad)`;
        cycle(el, ph => ({ transform: rotation(ph, 1) }));
        rays.push({ el, rotation });
      }
      yield;
      const r = ms * .74;
      const disc = box(mx - r, my - r, 2 * r, 2 * r);
      disc.style.borderRadius = '50%';
      disc.style.background = 'linear-gradient(135deg,#242424,#0e0e0e)';
      // Stroke lengths are in radians of the original circle. Only the
      // exposed arc changes during the entrance, then both rings just turn.
      function arc(radius, color, width) {
        const size = Math.ceil(radius + 8), ns = 'http://www.w3.org/2000/svg';
        const svg = layer(document.createElementNS(ns, 'svg'), mx - size, my - size, size * 2, size * 2);
        svg.style.overflow = 'visible';
        const path = document.createElementNS(ns, 'circle');
        for (const [key, value] of Object.entries({
          fill: 'none', stroke: color, 'stroke-width': width,
          cx: size, cy: size, r: radius
        })) path.setAttribute(key, value);
        svg.append(path);
        return svg;
      }
      const ring = arc(r, RED, 7);
      ring.firstChild.setAttribute('stroke-linecap', 'round');
      const rim = arc(r * 1.22, 'rgba(255,255,255,.10)', 2);
      const dashes = arc(r * 1.42, 'rgba(255,255,255,.22)', 5);
      const dashLength = r * 1.42 * 3.3;
      const pattern = Array(Math.floor(dashLength / 25)).fill('3 22');
      pattern.push(Math.min(dashLength % 25, 3), 2 * turn * r);
      dashes.firstChild.setAttribute('stroke-dasharray', pattern.join(' '));
      // The canvas version inherited round caps from the red ring, so its dots were rounder and longer.
      dashes.firstChild.setAttribute('stroke-linecap', 'round');
      const ringStyle = (ph, sc) => ({
        transform: `rotate(${-2.3 + ph * turn}rad) scale(${sc})`,
        filter: `drop-shadow(0 0 ${20 + 15 * (1 - Math.cos(ph * turn))}px ${RED})`
      });
      const dashRotation = (ph, k, sc) => `rotate(${1.2 - k - ph * turn}rad) scale(${sc})`;
      cycle(ring, ph => ringStyle(ph, 1));
      cycle(dashes, ph => ({ transform: dashRotation(ph, 1, 1) }), 1);
      const floor = box(mx - ms * .9, fy - ms * .9 * .12, ms * 1.8, ms * 1.8 * .12);
      floor.style.background = 'radial-gradient(ellipse closest-side,rgba(212,32,31,.42),rgba(212,32,31,0))';

      yield;
      const from = L.done;
      const control = [lerp(from[0], mx, .5) + (tall ? 380 : 0), lerp(from[1], my, .5) - (tall ? 0 : 420)];
      const pts = sampleQ(from, control, [mx, my], 40);
      // Keep the original discrete path samples. Reveal the next segment
      // without clearing or uploading a new transparent bitmap.
      const streak = box(0, 0, W, H, true);
      const ns = 'http://www.w3.org/2000/svg';
      const lines = document.createElementNS(ns, 'svg');
      Object.assign(lines.style, { width: '100%', height: '100%', overflow: 'visible' });
      streak.append(lines);
      for (const [width, color] of [[46, 'rgba(212,32,31,.25)'], [18, 'rgba(255,70,60,.7)'], [6, 'rgba(255,230,220,.95)']]) {
        const path = document.createElementNS(ns, 'polyline');
        Object.assign(path.style, { fill: 'none', stroke: color, strokeWidth: width, strokeLinecap: 'round', mixBlendMode: 'plus-lighter' });
        lines.append(path);
      }
      const hot = box(-90, -90, 180, 180, true);
      hot.style.background = 'radial-gradient(circle closest-side,rgba(255,240,230,1),rgba(255,70,60,.6) 30%,rgba(255,70,60,0))';
      streak.append(hot);
      let count = 0;
      function drawStreak(n) {
        if (count === n) return;
        count = n;
        const points = pts.slice(0, n).join(' ');
        for (const line of lines.children) line.setAttribute('points', points);
        const [x, y] = pts[n - 1];
        hot.style.transform = `translate(${x}px,${y}px)`;
      }

      const s = ms * 1.245;
      if (gloss) {
        gloss = sprite(gloss);
        yield;
        layer(mirror, mx - s * .6, 2 * fy - my - s * .4, s * 1.2, s * 1.2);
        mirror.style.transformOrigin = '50% 33.333333%';
        const fade = box(mx - ms, fy, ms * 2, ms * .6);
        fade.style.background = 'linear-gradient(rgba(11,11,11,.25),#0b0b0b 83.333333%)';
        layer(glow, mx - s, my - s, s * 2, s * 2);
        layer(gloss, mx - s / 2, my - s / 2, s, s);
        const mask = box(mx - s / 2, my - s / 2, s, s, true);
        mask.style.mask = `url("${mark.src}") center/contain no-repeat`;
        const shine = document.createElement('div');
        mask.append(shine);
        // Same gradient vector as (-130,0) -> (130,120) in the 640px mark.
        Object.assign(shine.style, {
          position: 'absolute', width: '200%', height: '100%', left: '-100%',
          background: 'linear-gradient(114.775deg, transparent 40%, rgba(255,235,225,.75) 50%, transparent 60%)'
        });
        const pulse = ph => 1 + .015 * (1 - Math.cos(ph * turn * 2));
        const sweep = ph => `translateX(${(lerp(-260, 900, cl(ph / .45)) - 120) / 12.8}%)`;
        cycle(glow, ph => ({ transform: `scale(${pulse(ph)})` }));
        cycle(shine, ph => ({ transform: sweep(ph) }), 20);
        updates.push((t, ph, a) => {
          const km = pr(t, 3.38, 3.95), strength = cl(km * 3);
          const sc = lerp(.72, 1, back(km)) * lerp(1.04, 1, eo(pr(t, 3.9, 5)));
          mirror.style.opacity = .2 * strength * a;
          mirror.style.transform = `scale(${sc},${-sc})`;
          fade.style.opacity = glow.style.opacity = gloss.style.opacity = strength;
          glow.style.transform = `scale(${sc * pulse(ph)})`;
          gloss.style.transform = `scale(${sc})`;
          shine.style.transform = sweep(ph);
        });
      }
      yield;
      const flash = box(mx - ms * 1.5, my - ms * 1.5, ms * 3, ms * 3, true);
      flash.style.background = 'radial-gradient(circle closest-side,rgba(255,235,225,1),rgba(255,157.5,142.5,.8) 12.5%,rgba(255,80,60,.6) 25%,rgba(255,70,55,.3) 62.5%,rgba(255,60,50,0))';
      yield;
      const specks = box(0, 0, W, H, true);
      for (const [i, p] of dots.entries()) {
        if (i % 10 === 0) yield;
        const radius = p[2] * (p[4] ? .5 : 1.4);
        const el = box(-radius, -radius, 2 * radius, 2 * radius);
        specks.append(el);
        el.style.background = p[4] ? '#ffd9d0' : RED; el.style.borderRadius = '50%';
        const position = (ph, a, drift) => {
          const x = p[0] * W + (p[3] - .5) * 160 * (1 - drift) + 26 * wave(ph, p[3]);
          const y = p[1] * H - 120 * (1 - drift) * p[3] - 34 * wave(ph, p[0] + .25);
          const hidden = (tall ? y > H * .58 : (x < W * .62 && y > H * .5)) || Math.hypot(x - mx, y - my) < ms * .78;
          return {
            opacity: hidden ? 0 : a * (.1 + p[3] * .3) * (1 + .3 * wave(ph, p[1])),
            transform: `translate(${x}px,${y}px)`
          };
        };
        cycle(el, ph => position(ph, 1, 1));
        updates.push((t, ph, a, drift) => Object.assign(el.style, position(ph, a, drift)));
      }
      const vignette = box(-OX, -OY, CW, CH);
      vignette.style.background = `radial-gradient(circle,transparent ${Math.min(W, H) * .45}px,rgba(0,0,0,.6) ${Math.max(W, H) * .75}px)`;
      const top = Math.floor(L.text[1] - 50 + OY) - OY;
      const type = plate(0, 0, CW, 540, scale);
      type.canvas.style.transform = `translate(${-OX}px,${top}px)`;
      type.translate(OX, -top);
      let lastK, lastText;
      return (t, ph) => {
        const a = eo(pr(t, 3.3, 4.1)), sweep = eo(pr(t, 3.3, 5));
        // The streak adds light to the map until black has fully covered it.
        stage.style.mixBlendMode = t < 3.4 ? 'plus-lighter' : 'normal';
        studio.style.opacity = floor.style.opacity = vignette.style.opacity = a;
        rays.forEach(({ el, rotation }) => {
          el.style.opacity = a;
          el.style.transform = rotation(ph, sweep);
        });
        const k = eo(pr(t, 3.4, 4.2)), sc = lerp(.86, 1, k);
        if (k !== lastK) {
          lastK = k;
          disc.style.opacity = rim.style.opacity = ring.style.opacity = dashes.style.opacity = k;
          disc.style.transform = rim.style.transform = `scale(${sc})`;
          ring.firstChild.setAttribute('stroke-dasharray', `${r * 2.5 * k} ${r * turn}`);
        }
        Object.assign(ring.style, ringStyle(ph, sc));
        dashes.style.transform = dashRotation(ph, k, sc);
        const sp = pr(t, 3, 3.42), sf = 1 - pr(t, 3.42, 3.85);
        streak.style.opacity = sp > 0 ? sf : 0;
        if (sp > 0 && sf > 0) drawStreak(Math.max(2, Math.ceil(pts.length * eio(sp))));
        flash.style.opacity = pr(t, 3.36, 3.5) * (1 - pr(t, 3.5, 3.95));
        for (const update of updates) update(t, ph, a, sweep);
        const textTime = cl(t, 3.95, 4.94);
        if (opt.text !== false && textTime !== lastText) {
          lastText = textTime;
          type.clearRect(-OX, top, CW, 540);
          drawText(type, textTime);
        }
      };
    }

    function drawText(ctx, t) {
      const [tx, ty, mw] = L.text;
      const k1 = eo(pr(t, 3.95, 4.35)), k2 = eo(pr(t, 4.05, 4.5)), k3 = eo(pr(t, 4.2, 4.7));
      const fit = (txt, px) => { ctx.font = px + 'px "Bebas Neue"'; return Math.min(px, px * mw / ctx.measureText(txt).width); };
      ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.globalAlpha = k1; ctx.fillStyle = RED; ctx.fillRect(tx, ty - 11, 64 * k1, 4);
      ctx.font = '600 26px "Inter"'; try { ctx.letterSpacing = '7px'; } catch (e) { } ctx.fillStyle = WHITE; ctx.fillText('IDEA. PLAN. DONE.', tx + 88, ty);
      try { ctx.letterSpacing = '0px'; } catch (e) { }
      const f1 = fit('REVELATION AGENCY', 190), y1 = ty + 36 + f1 * .86;
      ctx.font = f1 + 'px "Bebas Neue"'; ctx.globalAlpha = k2; ctx.fillStyle = WHITE; ctx.fillText('REVELATION AGENCY', tx, y1 + (1 - k2) * 30);
      const f2 = fit('WE HELP WITH MARKETING & SALES.', 120), y2 = y1 + f2 * .98 + 8;
      ctx.font = f2 + 'px "Bebas Neue"'; ctx.globalAlpha = k3; ctx.fillStyle = RED; ctx.fillText('WE HELP WITH MARKETING & SALES.', tx, y2 + (1 - k3) * 30);
      // what we do, as chips
      const chips = ['WEBSITES', 'VIDEO', 'ADS', 'SOCIAL', 'AI SYSTEMS'];
      ctx.font = '600 22px "Inter"'; ctx.textBaseline = 'middle'; try { ctx.letterSpacing = '3px'; } catch (e) { }
      const pad = 22, gap = 14, ws = chips.map(c => ctx.measureText(c).width + pad * 2), tw = ws.reduce((x, y) => x + y, 0) + gap * (chips.length - 1);
      const sc = Math.min(tall ? 1.5 : 1.15, mw / tw), cy = (y2 + (tall ? 84 : 66)) / sc; let x = tx / sc; ctx.scale(sc, sc);
      chips.forEach((c, i) => { const k = eo(pr(t, 4.35 + i * .06, 4.7 + i * .06)); if (k > 0) { ctx.globalAlpha = k; ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 1.5; ctx.fillStyle = 'rgba(255,255,255,.06)'; rr(ctx, x, cy - 24 + (1 - k) * 14, ws[i], 48, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f2efea'; ctx.fillText(c, x + pad, cy + 1 + (1 - k) * 14); } x += ws[i] + gap; });
      ctx.restore();
    }

    function render(time) {
      if (time === lastTime) return;
      lastTime = time;
      const t = cl(time, 0, 5), ph = time > 5 ? (time - 5) % LOOP / LOOP : 0;
      // Spread one-time lighting work over the map, catching up on a seek.
      if (t >= 1.25 && !updateStage) {
        do { updateStage = preparation.next().value; } while (t > 2.98 && !updateStage);
      }
      if (updateStage) {
        stage.hidden = t <= 2.98;
        if (!stage.hidden) updateStage(t, ph);
      }
      if (t >= 3.4) {
        if (canvas.hidden) return;
        card = null;
        canvas.hidden = true;
        document.body.style.background = BLACK;
        return;
      }
      canvas.hidden = false;
      document.body.style.background = '';
      ctx.setTransform(scale, 0, 0, canvas.height / CH, OX * scale, OY * canvas.height / CH);
      ctx.fillStyle = PAPER; ctx.fillRect(-OX, -OY, CW, CH);
      // paper grain
      ctx.fillStyle = 'rgba(24,24,24,.05)'; ctx.fill(grain);
      // the whole flat world pulls back slowly, then tips away as the lights go down
      const out = eio(pr(t, 2.95, 3.5)), zoom = lerp(1.06, 1, eo(pr(t, 1.05, 2.9)));
      ctx.save();
      ctx.translate(W / 2, H / 2 + out * H * .16); ctx.scale(zoom * lerp(1, .8, out), zoom * lerp(1, .42, out)); ctx.translate(-W / 2, -H / 2);
      const m = drawMap(t); drawSketchCard(t);
      // travelling red dot
      if (m.rf > 0 && t < T1 + .12) { const h = m.head; ctx.globalAlpha = 1 - pr(t, T1 - .02, T1 + .12); ctx.fillStyle = 'rgba(212,32,31,.25)'; ctx.beginPath(); ctx.arc(h[0], h[1], 34, 0, 7); ctx.fill(); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(h[0], h[1], 19, 0, 7); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(h[0], h[1], 7, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.restore();
      if (t > 2.98) {
        ctx.save(); ctx.globalAlpha = eio(pr(t, 2.98, 3.4)); ctx.fillStyle = BLACK;
        ctx.fillRect(-OX, -OY, CW, CH); ctx.restore();
      }
    }
    return {
      render, hold, stop, duration: 5, loop: LOOP,
      pause: () => playing.forEach(a => a.pause()),
      resume: () => playing.forEach(a => a.play()),
      offset: () => playing[0]?.currentTime || 0,
      destroy() { stop(); stage?.remove(); }
    };
  }
  window.RAOpening = { load, create };
})();
