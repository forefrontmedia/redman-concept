(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 37.49rem)');

  /* ---- poster titles: size each line to its frame ---- */
  const ctx = document.createElement('canvas').getContext('2d');
  const wide = t => { ctx.font = '700 100px Antonio'; return ctx.measureText(t.toUpperCase()).width; };
  const fit = () => $$('.ln').forEach(el => {
    const w = wide(el.textContent.trim());
    if (!w) return;
    let cq;
    if (el.dataset.fitH) {
      const box = el.closest('.poster');
      const r = box.clientHeight / box.clientWidth || 4 / 3;
      cq = el.dataset.fitH * r * 100 * 100 / w;
    } else cq = (el.dataset.fit || .9) * 100 * 100 / w;
    if (el.dataset.max) cq = Math.min(cq, +el.dataset.max);
    el.style.fontSize = cq.toFixed(2) + 'cqw';
  });
  fit();
  if (document.fonts) document.fonts.load('700 100px Antonio').then(fit).catch(() => {});

  /* ---- opening shot: four cuts ---- */
  const stage = $('#stage'), hold = $('#hold');
  const beats = [1200, 1900, 1100, 2000];
  const first = +stage.dataset.f || 0;
  let f = first, timer = 0, paused = false, seen = true;
  const cut = () => {
    f = (f + 1) % beats.length;
    stage.dataset.f = f;
    timer = setTimeout(cut, beats[f]);
  };
  const run = () => {
    clearTimeout(timer);
    if (!paused && seen && phone.matches && !still.matches) timer = setTimeout(cut, beats[f]);
  };
  const pin = new URLSearchParams(location.search).get('f');
  if (pin) { f = +pin % beats.length; stage.dataset.f = f; paused = true; }
  const ready = Promise.all($$('.fr img', stage).map(i => i.decode ? i.decode().catch(() => {}) : 0));
  ready.then(() => {
    if (still.matches) return;
    hold.hidden = false;
    run();
  });
  hold.addEventListener('click', () => {
    paused = !paused;
    hold.setAttribute('aria-pressed', paused);
    hold.firstElementChild.textContent = paused ? 'Play the photos' : 'Pause the photos';
    run();
  });
  phone.addEventListener('change', () => {
    if (!phone.matches) { clearTimeout(timer); f = first; stage.dataset.f = first; } else run();
  });

  /* ---- bar: clear over the opening shot, solid after; the red line shows how far down you are ---- */
  const bar = $('#bar'), prog = $('#prog'), hero = $('.hero');
  let tick = false;
  const onScroll = () => {
    tick = false;
    const y = scrollY, edge = hero.offsetHeight - 120;
    bar.classList.toggle('over', y < edge);
    const was = seen;
    seen = y < hero.offsetHeight && !document.hidden;
    if (was !== seen) run();
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  document.addEventListener('visibilitychange', onScroll);
  onScroll();

  /* ---- menu ---- */
  const menu = $('#menu');
  $('#menub').addEventListener('click', () => menu.showModal());
  $('#menux').addEventListener('click', () => menu.close());
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.close(); });

  /* ---- the reel ---- */
  const reel = $('#reel'), cards = $$('.sauce', reel), tabs = $$('#idx a');
  const smooth = () => still.matches ? 'auto' : 'smooth';
  const pad = () => parseFloat(getComputedStyle(reel).paddingLeft);
  const to = i => {
    const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
    reel.scrollTo({ left: c.offsetLeft - reel.offsetLeft - pad(), behavior: smooth() });
  };
  let pick = null;
  const here = () => {
    if (pick !== null) return pick;
    if (reel.scrollLeft > 4 && reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 4) return cards.length - 1;
    const x = reel.scrollLeft - 4, p = pad();
    const n = cards.findIndex(c => c.offsetLeft - reel.offsetLeft - p >= x);
    return n < 0 ? cards.length - 1 : n;
  };
  const mark = () => { const n = here(); tabs.forEach((t, i) => t.classList.toggle('on', i === n)); };
  const go = i => { pick = Math.max(0, Math.min(cards.length - 1, i)); to(pick); mark(); };
  let rt = false;
  reel.addEventListener('scroll', () => {
    if (!rt) { rt = true; requestAnimationFrame(() => { rt = false; mark(); }); }
  }, { passive: true });
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(ev => reel.addEventListener(ev, () => { pick = null; }, { passive: true }));
  mark();
  tabs.forEach((t, i) => t.addEventListener('click', e => { e.preventDefault(); go(i); }));
  $('#milder').addEventListener('click', () => go(here() - 1));
  $('#hotter').addEventListener('click', () => go(here() + 1));
  const want = cards.findIndex(c => '#' + c.id === location.hash);
  if (want > 0) requestAnimationFrame(() => to(want));

  /* ---- films ---- */
  const loop = $('#loop');
  if (loop && !still.matches && 'IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(e => {
      if (loop.dataset.full) return;
      if (e.isIntersecting) {
        if (!loop.getAttribute('src')) loop.src = loop.dataset.src;
        loop.play().catch(() => {});
      } else loop.pause();
    }), { threshold: .25 }).observe(loop);
  }
  const screen = $('#screen'), big = $('#bigplay'), bill = $$('#bill a');
  const show = a => {
    const v = $('video', screen);
    v.dataset.full = '1';
    v.loop = false; v.muted = false; v.controls = true;
    v.removeAttribute('poster');
    v.setAttribute('aria-label', a.textContent);
    screen.style.setProperty('--r', a.dataset.r);
    screen.classList.add('full');
    big.hidden = true;
    bill.forEach(x => x.classList.toggle('on', x === a));
    v.src = a.getAttribute('href');
    v.play().catch(() => {});
    if (screen.getBoundingClientRect().top < 0) screen.scrollIntoView({ block: 'start' });
  };
  bill.forEach(a => a.addEventListener('click', e => { e.preventDefault(); show(a); }));
  big.addEventListener('click', e => { e.preventDefault(); show(bill[0]); });

  /* ---- email ---- */
  $('#sign').addEventListener('submit', e => {
    e.preventDefault();
    $('#sent').textContent = 'This is a concept, so nothing was sent. On the live site this joins the email list.';
  });
})();
