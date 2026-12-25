/* The red brush line: one path for the phone, one for desktop, drawn as you scroll.
   Point: [section, x, y, width, layer]; layer 1 passes in front of the bottles. Each page's own path is in its -line.js file. */
(() => {
const $ = s => document.querySelector(s), page = $('#page'), root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Where a cut-out stands, read from the page: centre of its foot, half width, tilt (all in layout units)
const at = id => { const e = document.getElementById(id), k = e, w = k.offsetWidth / u, h = k.offsetHeight / u, r = (parseFloat(getComputedStyle(k).rotate) || 0) * Math.PI / 180, n = /nada/.test((k.src || '')) ? .32 : .5;
  const x0 = k.offsetLeft / u + w / 2, y0 = k.offsetTop / u + h / 2, dx = w * (n - .5), dy = h / 2;
  return { s: k.closest('.s').id, x: x0 + dx * Math.cos(r) - dy * Math.sin(r), y: y0 + dx * Math.sin(r) + dy * Math.cos(r), top: k.offsetTop / u, h, hw: (n === .5 ? w / 2 : w * .32), r, cx: x0 + dx }; };
// the line comes in behind the bottle, runs round one side and out in front under its foot. dir 1 leaves right, -1 leaves left
const stand = (id, dir, w, o = {}) => { const b = at(id), s = b.s, ov = o.ov ?? b.h * .012, yb = d => b.y + w / 2 - ov + d * Math.tan(b.r), R = b.hw + w * .5 + (o.air ?? 14), e = o.e ?? .2, y = f => b.top + b.h * f, m = o.t && { t: o.t, size: Math.min(o.size, b.hw * .46), start: 1 };
  return [...(o.near ? [] : [[s, b.cx + dir * b.hw * 1.5, y(e + .035), w, 0]]), [s, b.cx, y(e), w, 0], [s, b.cx - dir * b.hw * 1.15, y(e + .1), w, 0], [s, b.x - dir * R, y(o.mid ?? .66), w, 0], [s, b.x - dir * (b.hw + w * .42), b.y - w * .1, w, 1],
    [s, b.x - dir * b.hw * .72, yb(-dir * b.hw * .72), w, 1, m], [s, b.x + dir * b.hw * .1, yb(dir * b.hw * .1), w, 1], [s, b.x + dir * b.hw, yb(dir * b.hw), w, 1, m && { end: 1 }], [s, b.x + dir * (b.hw + 46 * (o.k || 1)), yb(dir * b.hw) - 2, w, 1]]; };
// just the pass under a foot, for things already on the line
const under = (id, dir, w, o = {}) => { const b = at(id), ov = o.ov ?? b.h * .012, yb = d => b.y + w / 2 - ov + d * Math.tan(b.r), m = o.t && { t: o.t, size: Math.min(o.size, b.hw * .46), start: 1 }; return [[b.s, b.x - dir * b.hw, yb(-dir * b.hw), w, 1, m], [b.s, b.x, yb(0), w, 1], [b.s, b.x + dir * b.hw, yb(dir * b.hw), w, 1, m && { end: 1 }]]; };
const UP = null;
const to = (s, ...L) => L.map(p => [s, p[0], p[1], p[2], p[3] || 0, p[4]]);
// a loose wave straight across the page, left to right, with words painted on it
const band = (s, y, w, t, size, W, a = 1) => [[s, -W * .12, y + 6 * a, w, 1, t && { t, size, start: 1 }], [s, W * .2, y - 8 * a, w, 1], [s, W * .5, y + 7 * a, w, 1], [s, W * .8, y - 6 * a, w, 1], [s, W * 1.12, y + 6 * a, w, 1, t && { end: 1 }]];
const FOOT = { phone: [['foot', -30, 40, 34, 0], ['foot', 24, 300, 40, 0], ['foot', 44, 140, 46, 0], ['foot', 130, 50, 52, 0], ['foot', 250, 46, 58, 0], ['foot', 344, 130, 62, 0], ['foot', 364, 260, 62, 0], ['foot', 310, 374, 58, 0], ['foot', 210, 424, 48, 0], ['foot', 110, 400, 34, 0]], desk: [['foot', -80, 200, 40, 0], ['foot', 200, 560, 44, 0], ['foot', 470, 440, 52, 0], ['foot', 486, 220, 62, 0], ['foot', 610, 90, 74, 0], ['foot', 790, 66, 84, 0], ['foot', 940, 150, 90, 0], ['foot', 1000, 310, 90, 0], ['foot', 940, 480, 84, 0], ['foot', 800, 580, 70, 0], ['foot', 640, 580, 50, 0]] };
const kit = { stand, under, UP, to, band, at };

const brush = new Image(), dry = new Image();
let P = [], words = [], u = 1, W = 0, H = 0, dpr = 1, tiles = {}, cur = 0, want = 0, seen = 0, raf = 0, TH = 0;
const STEP = 3;
function build() {
  const wide = innerWidth >= 1000; u = innerWidth / (wide ? 1440 : 390);
  W = page.clientWidth; H = page.scrollHeight; dpr = Math.min(devicePixelRatio || 1, 2); TH = 1200;
  const top = {}; document.querySelectorAll('.s').forEach(e => top[e.id] = e.offsetTop);
  const runs = [[]]; [...(wide ? LINE.desk(kit) : LINE.phone(kit)), UP, ...FOOT[wide ? 'desk' : 'phone']].forEach(p => p ? runs[runs.length - 1].push({ x: p[1] * u, y: top[p[0]] + p[2] * u, w: p[3] * u, z: p[4], m: p[5] }) : runs.push([]));
  P = []; words = []; let len = 0, T = null;
  if (runs[0].length === 0) runs.shift();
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
  want = Math.min(want, P.length - 1); const keep = cur; cur = 0; goal(); if (still) want = P.length - 1; paint(Math.max(still ? want : 0, Math.min(keep, P.length - 1)));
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
  seen = Math.max(seen, scrollY); const y = seen + innerHeight + 90 * u - page.offsetTop; let a = 0, b = P.length - 1;
  while (a < b) { const m = (a + b + 1) >> 1; P[m].m <= y ? a = m : b = m - 1; }
  const hero = ($('#top').offsetTop + $('#top').offsetHeight) - 60 * u; while (a < P.length - 1 && P[a].m < hero) a++;
  if (seen + innerHeight > document.documentElement.scrollHeight - 40) a = P.length - 1;
  want = Math.max(want, a);
}
let last = 0, asked = 0;
const ask = () => { asked = performance.now(); raf = requestAnimationFrame(tick); };
function tick() { raf = 0; const now = performance.now(), dt = last ? Math.min(400, now - last) : 16; if (cur >= want) { last = 0; return; } last = now; let hid = cur; seen = Math.max(seen, scrollY); const off = seen - page.offsetTop - 60; while (hid < want && P[hid].m < off) hid++; if (hid > cur) paint(hid); paint(Math.min(want, cur + Math.ceil(Math.max(dt, (want - cur) * (1 - Math.exp(-dt / 95)))))); ask(); }
function go() { goal(); root.classList.toggle('stuck', scrollY > 34); if (!raf) ask(); else if (performance.now() - asked > 200) { cancelAnimationFrame(raf); tick(); } }
addEventListener('scroll', () => { seen = Math.max(seen, scrollY); }, { passive: true }); // counts scrolling done before the brush has loaded
const ready = im => new Promise(r => { im.onload = im.onerror = r; });
const a = ready(brush), b = ready(dry); brush.src = 'i/brush.webp'; dry.src = 'i/dry.webp';
Promise.all([a, b]).then(() => { build(); addEventListener('scroll', go, { passive: true }); go(); setInterval(() => { if (!document.hidden) go(); }, 250); // slow phones: keep the line moving when frames stall
  let w = innerWidth, t; new ResizeObserver(() => { if (Math.abs(page.scrollHeight - H) > 2) { build(); go(); } }).observe(page); addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(() => { want = seen = 0; build(); go(); }, 150); }); });

$('#shop')?.addEventListener('click', e => { e.preventDefault(); $('#nada-s').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });
// menu
const btn = $('#menu'), set = o => { root.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Close' : 'Menu'; };
btn.addEventListener('click', () => { const o = !root.classList.contains('open'); set(o); if (o) $('#nav a').focus(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { set(false); btn.focus(); } });
// farm loop
const pz = $('#pause'); if (pz) { const v = $('#reel'), set2 = () => pz.textContent = v.paused ? 'Play' : 'Pause'; if (still) v.pause(); pz.addEventListener('click', () => v.paused ? v.play() : v.pause()); v.addEventListener('play', set2); v.addEventListener('pause', set2); }
})();
;(function(){function fit(){var vw=document.documentElement.clientWidth,r=document.createRange();document.querySelectorAll('.big').forEach(function(h){h.style.fontSize='';var els=h.querySelectorAll('span');if(!els.length)els=[h];var need=1;els.forEach(function(e){r.selectNodeContents(e);var b=r.getBoundingClientRect();if(!b.width)return;var room=vw-Math.max(b.left,0)-8;if(b.width>room)need=Math.min(need,room/b.width)});if(need<1){h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*need+'px';h.setAttribute('data-fit',need.toFixed(2))}else h.removeAttribute('data-fit')})}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('resize',fit)})();
