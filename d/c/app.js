(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // menu
  const btn = document.querySelector('.nav__menu');
  const menu = document.getElementById('menu');
  if (btn && menu) {
    const close = menu.querySelector('.menu__close');
    const set = (open) => {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      (open ? menu.querySelector('a') : btn).focus({ preventScroll: true });
    };
    btn.addEventListener('click', () => set(menu.hidden));
    close.addEventListener('click', () => set(false));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) set(false); });
  }

  // each moon rises once, when its part of the page comes into view
  const moons = document.querySelectorAll('.beat__moon, .packs__moon, .market__moon');
  if ('IntersectionObserver' in window && !still) {
    const rise = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-up'); rise.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    moons.forEach((m) => rise.observe(m));
  } else {
    moons.forEach((m) => m.classList.add('is-up'));
  }

  // footage plays while it is on screen, and each clip has its own pause
  document.querySelectorAll('video[data-inview]').forEach((v) => {
    const b = v.parentElement.querySelector('.vbtn');
    let held = still;
    const label = () => { if (b) b.textContent = v.paused ? 'Play' : 'Pause'; };
    v.addEventListener('play', label);
    v.addEventListener('pause', label);
    label();
    if (b) b.addEventListener('click', () => {
      if (v.paused) { held = false; v.play().catch(() => {}); } else { held = true; v.pause(); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !held) v.play().catch(() => {});
          else if (!e.isIntersecting) v.pause();
        }
      }, { threshold: 0.35 }).observe(v);
    }
  });
})();
