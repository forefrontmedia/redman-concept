/* The red brush line: one path for the phone, one for desktop, drawn as you scroll.
   Point: [section, x, y, width, layer]; layer 1 passes in front of the bottles. */
(() => {
const $ = s => document.querySelector(s), page = $('#page'), root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// a hoop: dir 1 comes in from the right behind the bottle and leaves right in front of it; -1 is the mirror
const hoop = (s, cx, cy, rx, ry, dir, w, t, size, drop = .95) => [
  [s, cx + dir * rx * .75, cy - ry * .86, w, 0], [s, cx, cy - ry, w, 0], [s, cx - dir * rx * .8, cy - ry * .62, w, 0],
  [s, cx - dir * rx, cy, w, 1], [s, cx - dir * rx * .74, cy + ry * .74, w, 1, t && { t, size, start: 1 }], [s, cx, cy + ry, w, 1], [s, cx + dir * rx * .8, cy + ry * drop, w, 1, t && { end: 1 }]];
const UP = null;
const band = (s, y, w, t, size, W, a = 1) => [UP, [s, -W * .12, y + 6 * a, w, 1, { t, size, start: 1 }], [s, W * .2, y - 8 * a, w, 1], [s, W * .5, y + 7 * a, w, 1], [s, W * .8, y - 6 * a, w, 1], [s, W * 1.12, y + 6 * a, w, 1, { end: 1 }]];
const phone = [
  ['top', 368, 528, 12, 0], ['top', 394, 540, 34, 0], ['top', 430, 566, 66, 1], ['top', 380, 588, 76, 1], ['top', 195, 588, 82, 1], ['top', 10, 596, 74, 1], ['top', -40, 644, 40, 0], ['top', -34, 730, 12, 0],
  ['nada-s', 10, 60, 7, 0], ['nada-s', 40, 200, 6, 0], ['nada-s', 90, 270, 6, 0], ...hoop('nada-s', 262, 494, 118, 222, -1, 7), ['nada-s', 60, 748, 9, 0],
  ['og-s', -30, 40, 20, 0], ['og-s', 130, 110, 28, 0], ['og-s', 330, 190, 32, 0], ['og-s', 330, 256, 34, 0], ...hoop('og-s', 130, 470, 118, 222, 1, 44, 'Heat 2 of 5', 30), ['og-s', 330, 704, 40, 0], ['og-s', 430, 760, 38, 0],
  ['chip-s', 420, 70, 36, 0], ['chip-s', 200, 160, 36, 0], ['chip-s', 46, 196, 37, 0], ['chip-s', 50, 262, 38, 0], ...hoop('chip-s', 268, 474, 114, 222, -1, 46, 'Heat 2 of 5', 30), ['chip-s', 50, 716, 42, 0], ['chip-s', -34, 772, 40, 0],
  ['apache-s', -30, 50, 38, 0], ['apache-s', 150, 110, 38, 0], ['apache-s', 346, 150, 40, 0], ['apache-s', 340, 212, 40, 0], ...hoop('apache-s', 124, 366, 114, 186, 1, 46, 'Heat 2 of 5', 30), ['apache-s', 330, 566, 46, 0], ['apache-s', 440, 640, 50, 0],
  ['puma-s', 430, 60, 54, 0], ['puma-s', 200, 190, 56, 0], ['puma-s', 48, 230, 58, 0], ['puma-s', 60, 312, 58, 0], ...hoop('puma-s', 262, 532, 118, 246, -1, 68, 'Heat 3 of 5', 44), ['puma-s', 30, 800, 66, 0], ['puma-s', -60, 900, 70, 0],
  ['cow-s', -50, 220, 78, 0], ['cow-s', 170, 300, 84, 0], ['cow-s', 350, 350, 88, 0], ['cow-s', 352, 440, 90, 1], ['cow-s', 200, 458, 90, 1], ['cow-s', 40, 480, 92, 1], ['cow-s', 24, 600, 94, 0], ['cow-s', 190, 700, 96, 0], ['cow-s', 360, 800, 98, 0], ['cow-s', 352, 940, 98, 1, { t: 'Heat 5 of 5', size: 64, start: 1 }], ['cow-s', 215, 1002, 100, 1], ['cow-s', 60, 1000, 98, 1, { end: 1 }], ['cow-s', -70, 1060, 90, 0],
  ...band('farm-s', 270, 66, 'From seed to sauce', 46, 390), ...band('farm-s', 670, 58, 'We start the seeds in January', 32, 390, -1), ...band('farm-s', 1230, 58, 'The plants move to our garden', 32, 390), ...band('farm-s', 1460, 58, 'We pick the peppers by hand', 32, 390, -1), ...band('farm-s', 1860, 58, 'They ferment for months', 36, 390), ...band('farm-s', 2280, 62, 'We bottle every batch ourselves', 31, 390, -1),
  UP, ['film-s', -60, 26, 26, 1], ['film-s', 190, 14, 22, 1], ['film-s', 440, 26, 28, 1], ['film-s', 470, 130, 28, 1], ['film-s', 420, 226, 30, 1], ['film-s', 190, 236, 30, 1], ['film-s', -40, 232, 34, 1],
  ['gran-s', -50, 120, 34, 0], ['gran-s', 60, 250, 36, 0], ['gran-s', 330, 330, 40, 0], ['gran-s', 420, 560, 60, 0], ['gran-s', 420, 740, 70, 1], ['gran-s', 300, 786, 76, 1], ['gran-s', 100, 776, 76, 1], ['gran-s', -50, 800, 70, 1], ['gran-s', -60, 960, 40, 0],
  ['packs-s', -40, 230, 30, 0], ['packs-s', 50, 340, 30, 0], ['packs-s', 200, 332, 30, 0], ['packs-s', 350, 314, 30, 0], ['packs-s', 432, 390, 30, 1], ['packs-s', 400, 482, 32, 1], ['packs-s', 250, 502, 32, 1], ['packs-s', 90, 512, 32, 1], ['packs-s', -50, 530, 32, 1], ['packs-s', -70, 680, 32, 0], ['packs-s', -30, 790, 32, 0], ['packs-s', 70, 830, 32, 0], ['packs-s', 210, 838, 32, 0], ['packs-s', 350, 850, 32, 0], ['packs-s', 436, 930, 32, 1], ['packs-s', 380, 1016, 34, 1], ['packs-s', 210, 1010, 34, 1], ['packs-s', 70, 998, 34, 1], ['packs-s', -60, 1016, 36, 1], ['packs-s', -70, 1150, 40, 0],
  ['merch-s', -40, 250, 50, 0], ['merch-s', 120, 330, 60, 0], ['merch-s', 380, 420, 66, 0], ['merch-s', 360, 640, 66, 0], ['merch-s', 180, 690, 62, 1], ['merch-s', -40, 790, 60, 0],
  UP, ['mkt-s', -60, 4, 52, 1], ['mkt-s', 130, -8, 52, 1], ['mkt-s', 280, 8, 54, 1], ['mkt-s', 450, 0, 54, 1], ['mkt-s', 480, 250, 54, 1], ['mkt-s', 430, 500, 56, 1], ['mkt-s', 260, 494, 56, 1], ['mkt-s', 110, 508, 54, 1], ['mkt-s', -60, 500, 50, 1], ['mkt-s', -70, 760, 40, 0],
  ['foot', -30, 40, 34, 0], ['foot', 24, 300, 40, 0], ['foot', 44, 140, 46, 0], ['foot', 130, 50, 52, 0], ['foot', 250, 46, 58, 0], ['foot', 344, 130, 62, 0], ['foot', 364, 260, 62, 0], ['foot', 310, 374, 58, 0], ['foot', 210, 424, 48, 0], ['foot', 110, 400, 34, 0]];
const desk = [
  ['top', 1402, 540, 20, 0], ['top', 1432, 640, 60, 1], ['top', 1490, 760, 104, 1], ['top', 1400, 800, 114, 1], ['top', 1000, 808, 118, 1], ['top', 500, 812, 112, 1], ['top', 60, 820, 104, 1], ['top', -80, 880, 60, 0],
  ['nada-s', -30, 60, 14, 0], ['nada-s', 240, 400, 12, 0], ['nada-s', 560, 420, 12, 0], ...hoop('nada-s', 950, 560, 200, 330, -1, 12), ['nada-s', 300, 930, 18, 0],
  ['og-s', -40, 20, 40, 0], ['og-s', 500, 60, 46, 0], ['og-s', 1100, 130, 50, 0], ['og-s', 1370, 320, 54, 0], ['og-s', 1180, 480, 56, 0], ['og-s', 800, 420, 58, 0], ...hoop('og-s', 340, 560, 220, 335, 1, 66, 'Heat 2 of 5', 46), ['og-s', 1100, 900, 60, 0], ['og-s', 1520, 960, 56, 0],
  ['chip-s', 1500, 60, 54, 0], ['chip-s', 900, 160, 54, 0], ['chip-s', 240, 290, 58, 0], ['chip-s', 90, 400, 58, 0], ['chip-s', 320, 470, 58, 0], ['chip-s', 660, 350, 58, 0], ...hoop('chip-s', 1030, 560, 220, 335, -1, 66, 'Heat 2 of 5', 46), ['chip-s', 300, 890, 58, 0], ['chip-s', -60, 930, 56, 0],
  ['apache-s', -40, 30, 54, 0], ['apache-s', 500, 70, 56, 0], ['apache-s', 1150, 160, 58, 0], ['apache-s', 1370, 320, 60, 0], ['apache-s', 1180, 460, 62, 0], ['apache-s', 800, 370, 64, 0], ...hoop('apache-s', 335, 470, 230, 300, 1, 70, 'Heat 2 of 5', 46), ['apache-s', 1100, 810, 66, 0], ['apache-s', 1520, 880, 74, 0],
  ['puma-s', 1520, 130, 80, 0], ['puma-s', 900, 250, 84, 0], ['puma-s', 220, 440, 86, 0], ['puma-s', 100, 560, 88, 0], ['puma-s', 320, 640, 88, 0], ['puma-s', 640, 470, 90, 0], ...hoop('puma-s', 1020, 570, 250, 378, -1, 100, 'Heat 3 of 5', 66), ['puma-s', 260, 1010, 94, 0], ['puma-s', -90, 1050, 100, 0],
  ['cow-s', -70, 200, 110, 0], ['cow-s', 420, 330, 118, 0], ['cow-s', 900, 250, 124, 0], ['cow-s', 1290, 250, 126, 0], ['cow-s', 1400, 400, 128, 0], ...hoop('cow-s', 1070, 800, 300, 315, 1, 146, 'Heat 5 of 5', 96), ['cow-s', 1540, 1150, 130, 0],
  ...band('farm-s', 560, 96, 'From seed to sauce', 68, 1440), UP, ['farm-s', -80, 1186, 92, 1, { t: 'We start the seeds in January', size: 56, start: 1 }], ['farm-s', 300, 1170, 92, 1], ['farm-s', 700, 1188, 92, 1, { end: 1 }], ['farm-s', 740, 1188, 92, 1, { t: 'The plants move to our garden', size: 56, start: 1 }], ['farm-s', 1100, 1172, 92, 1], ['farm-s', 1520, 1186, 92, 1, { end: 1 }],
  ...band('farm-s', 1660, 92, 'We pick the peppers by hand', 60, 1440, -1.4), UP, ['farm-s', -80, 2306, 92, 1, { t: 'They ferment for months', size: 56, start: 1 }], ['farm-s', 300, 2290, 92, 1], ['farm-s', 700, 2308, 92, 1, { end: 1 }], ['farm-s', 740, 2308, 92, 1, { t: 'We bottle every batch ourselves', size: 50, start: 1 }], ['farm-s', 1100, 2292, 92, 1], ['farm-s', 1520, 2306, 92, 1, { end: 1 }],
  UP, ['film-s', -80, 28, 40, 1], ['film-s', 700, 12, 40, 1], ['film-s', 1530, 28, 44, 1], ['film-s', 1580, 300, 44, 1], ['film-s', 1500, 640, 48, 1], ['film-s', 700, 648, 50, 1], ['film-s', -80, 636, 54, 1],
  ['gran-s', -90, 180, 56, 0], ['gran-s', 300, 420, 60, 0], ['gran-s', 860, 500, 70, 0], ['gran-s', 1300, 560, 84, 0], ['gran-s', 1500, 776, 100, 1], ['gran-s', 1400, 936, 112, 1], ['gran-s', 1000, 962, 116, 1], ['gran-s', 640, 950, 110, 1], ['gran-s', 300, 966, 96, 1], ['gran-s', -90, 996, 70, 1],
  ['packs-s', -60, 120, 44, 0], ['packs-s', 360, 330, 46, 0], ['packs-s', 700, 200, 46, 0], ['packs-s', 1050, 176, 46, 0], ['packs-s', 1360, 150, 46, 0], ['packs-s', 1470, 280, 48, 1], ['packs-s', 1380, 456, 50, 1], ['packs-s', 1050, 478, 50, 1], ['packs-s', 720, 502, 50, 1], ['packs-s', 590, 590, 48, 0], ['packs-s', 700, 690, 46, 0], ['packs-s', 1050, 692, 46, 0], ['packs-s', 1360, 712, 46, 0], ['packs-s', 1480, 850, 50, 1], ['packs-s', 1370, 1000, 52, 1], ['packs-s', 1050, 990, 52, 1], ['packs-s', 700, 976, 52, 1], ['packs-s', 380, 1050, 54, 0], ['packs-s', -80, 1130, 60, 0],
  ['merch-s', -60, 300, 90, 0], ['merch-s', 360, 380, 96, 0], ['merch-s', 900, 560, 100, 0], ['merch-s', 1500, 700, 90, 0],
  UP, ['mkt-s', -80, 4, 70, 1], ['mkt-s', 300, -10, 74, 1], ['mkt-s', 690, 4, 82, 1], ['mkt-s', 766, 90, 86, 1], ['mkt-s', 752, 450, 88, 1], ['mkt-s', 768, 810, 90, 1], ['mkt-s', 690, 898, 92, 1], ['mkt-s', 300, 906, 80, 1], ['mkt-s', -80, 890, 70, 1],
  ['foot', -80, 200, 40, 0], ['foot', 200, 560, 44, 0], ['foot', 470, 440, 52, 0], ['foot', 486, 220, 62, 0], ['foot', 610, 90, 74, 0], ['foot', 790, 66, 84, 0], ['foot', 940, 150, 90, 0], ['foot', 1000, 310, 90, 0], ['foot', 940, 480, 84, 0], ['foot', 800, 580, 70, 0], ['foot', 640, 580, 50, 0]];

const brush = new Image(), dry = new Image();
let P = [], words = [], u = 1, W = 0, H = 0, dpr = 1, tiles = {}, cur = 0, want = 0, raf = 0, TH = 0;
const STEP = 3;
function build() {
  const wide = innerWidth >= 1000; u = innerWidth / (wide ? 1440 : 390);
  W = page.clientWidth; H = page.scrollHeight; dpr = Math.min(devicePixelRatio || 1, 2); TH = 1200;
  const top = {}; document.querySelectorAll('.s').forEach(e => top[e.id] = e.offsetTop);
  const runs = [[]]; (wide ? desk : phone).forEach(p => p ? runs[runs.length - 1].push({ x: p[1] * u, y: top[p[0]] + p[2] * u, w: p[3] * u, z: p[4], m: p[5] }) : runs.push([]));
  P = []; words = []; let len = 0, T = null;
  runs.filter(r => r.length > 1 && r[0].w).forEach((r, ri, all) => {
    for (let i = 0; i < r.length - 1; i++) {
      const a = r[i - 1] || r[i], b = r[i], c = r[i + 1], d = r[i + 2] || c, L = Math.hypot(c.x - b.x, c.y - b.y);
      // tangents scaled to the segment keep uneven points from kinking
      const t1 = Math.hypot(c.x - a.x, c.y - a.y) || 1, t2 = Math.hypot(d.x - b.x, d.y - b.y) || 1, k = L * 1.05;
      const m1 = [(c.x - a.x) / t1 * k, (c.y - a.y) / t1 * k], m2 = [(d.x - b.x) / t2 * k, (d.y - b.y) / t2 * k];
      if (b.m && b.m.start) T = { t: b.m.t, size: b.m.size * u, from: P.length };
      if (b.m && b.m.end && T) { T.to = P.length; words.push(T); T = null; if (b.m.start) T = { t: b.m.t, size: b.m.size * u, from: P.length }; }
      const n = Math.max(2, Math.ceil(L * 1.15 / STEP));
      for (let j = 0; j < n; j++) {
        const t = j / n, t2_ = t * t, t3 = t2_ * t, h1 = 2 * t3 - 3 * t2_ + 1, h2 = t3 - 2 * t2_ + t, h3 = -2 * t3 + 3 * t2_, h4 = t3 - t2_;
        P.push({ x: h1 * b.x + h2 * m1[0] + h3 * c.x + h4 * m2[0], y: h1 * b.y + h2 * m1[1] + h3 * c.y + h4 * m2[1], w: b.w + (c.w - b.w) * (t2_ * 3 - t3 * 2), z: b.z, r: ri });
      }
    }
    const e = r[r.length - 1]; if (T) { T.to = P.length - 1; words.push(T); T = null; }
    P.push({ x: e.x, y: e.y, w: e.w, z: e.z, r: ri });
  });
  let mx = 0, tex = 0;
  P.forEach((p, i) => {
    const q = P[i + 1]; p.gap = !q || q.r !== p.r; const e = p.gap ? P[i - 1] : q, s = p.gap ? -1 : 1;
    p.a = Math.atan2(s * (e.y - p.y), s * (e.x - p.x)); p.l = p.gap ? 0 : Math.hypot(q.x - p.x, q.y - p.y);
    p.tx = tex; tex += p.l * 129 / p.w * .55; p.s = len; len += p.l; mx = Math.max(mx, p.y); p.m = mx;
  });
  // the first dab and the last one run dry, like the ring on the label
  P.len = len; P.end = P[P.length - 1].w * 9; P.head = 60 * u;
  tiles = {}; $('#back').textContent = $('#front').textContent = '';
  const svg = $('#words'); svg.textContent = '';
  words.forEach((k, i) => {
    if (!k.t) return; let q = P.slice(k.from, k.to + 1).filter((_, j) => j % 3 === 0); if (q[0].x > q[q.length - 1].x) q = q.reverse();
    const ns = 'http://www.w3.org/2000/svg', pa = document.createElementNS(ns, 'path'), t = document.createElementNS(ns, 'text'), tp = document.createElementNS(ns, 'textPath');
    pa.id = 'w' + i; pa.setAttribute('fill', 'none'); pa.setAttribute('d', 'M' + q.map(p => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L'));
    t.setAttribute('font-size', k.size); t.setAttribute('dy', '.3em'); t.setAttribute('text-anchor', 'middle'); tp.setAttribute('href', '#w' + i); tp.setAttribute('startOffset', '50%'); tp.textContent = k.t;
    t.append(tp); svg.append(pa, t); k.el = t;
  });
  const keep = cur; cur = 0; goal(); if (still) want = P.length - 1; paint(Math.max(still ? want : 0, Math.min(keep, P.length - 1)));
  tick();
}
function tile(z, n) {
  const k = z + '-' + n; if (tiles[k]) return tiles[k];
  const c = document.createElement('canvas'), h = Math.min(TH, H - n * TH); if (h <= 0) return null;
  c.width = Math.round(W * dpr); c.height = Math.round(h * dpr); c.style.top = n * TH + 'px'; c.style.height = h + 'px';
  (z ? $('#front') : $('#back')).append(c); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; return tiles[k] = g;
}
function paint(to) {
  const N = P.length;
  for (let i = cur; i < to; i++) {
    const p = P[i]; if (p.gap || p.x < -p.w - 9 || p.x > W + p.w + 9) continue;
    const h = p.w * 1.24, o = 1 + h * .02, left = P.len - p.s, c = Math.cos(p.a), s = Math.sin(p.a), r = h / 2 + 6;
    for (let n = Math.floor((p.y - r) / TH); n <= Math.floor((p.y + r) / TH); n++) {
      if (n < 0) continue; const g = tile(p.z, n); if (!g) continue;
      g.setTransform(c * dpr, s * dpr, -s * dpr, c * dpr, p.x * dpr, (p.y - n * TH) * dpr);
      if (left < P.end) { const f = left / P.end; g.drawImage(dry, Math.min(796, f * 796), 0, 3, 160, -o, -h / 2, p.l + 2 * o, h); }
      else g.drawImage(brush, p.tx % 3460, 0, 8, 160, -o, -h / 2, p.l + 2 * o, h);
    }
  }
  cur = Math.max(cur, to); words.forEach(k => k.el && cur > k.from + (k.to - k.from) * .8 && k.el.classList.add('on'));
}
function goal() {
  const y = scrollY + innerHeight + 90 * u - page.offsetTop; let a = 0, b = P.length - 1;
  while (a < b) { const m = (a + b + 1) >> 1; P[m].m <= y ? a = m : b = m - 1; }
  const hero = $('#nada-s').offsetTop - 60 * u; while (a < P.length - 1 && P[a].m < hero) a++;
  if (scrollY + innerHeight > document.documentElement.scrollHeight - 40) a = P.length - 1;
  want = Math.max(want, a);
}
function tick() { raf = 0; if (cur >= want) return; let hid = cur; const off = scrollY - page.offsetTop - 60; while (hid < want && P[hid].m < off) hid++; if (hid > cur) paint(hid); paint(Math.min(want, cur + Math.ceil(Math.max(12, (want - cur) * .13)))); raf = requestAnimationFrame(tick); }
function go() { goal(); root.classList.toggle('stuck', scrollY > 34); if (!raf) raf = requestAnimationFrame(tick); }
const ready = im => new Promise(r => { im.onload = im.onerror = r; });
const a = ready(brush), b = ready(dry); brush.src = 'i/brush.webp'; dry.src = 'i/dry.webp';
Promise.all([a, b]).then(() => { build(); addEventListener('scroll', go, { passive: true }); go(); let w = innerWidth, t; addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(() => { want = 0; build(); go(); }, 150); }); });

$('#shop').addEventListener('click', e => { e.preventDefault(); $('#nada-s').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });
// menu
const btn = $('#menu'), set = o => { root.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Close' : 'Menu'; };
btn.addEventListener('click', () => { const o = !root.classList.contains('open'); set(o); if (o) $('#nav a').focus(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { set(false); btn.focus(); } });
// film
$('#film').addEventListener('click', e => { const f = e.currentTarget, v = document.createElement('video'); v.src = '../../v/picking.mp4'; v.controls = v.autoplay = v.playsInline = true; v.id = 'filmv'; v.poster = '../../p/v-friends.webp'; const d = document.createElement('div'); d.id = 'film'; d.className = 'a'; d.append(v); f.replaceWith(d); v.focus(); v.play().catch(() => {}); });
})();
