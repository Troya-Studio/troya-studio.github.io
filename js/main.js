(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Nav: solid on scroll, mobile menu, active link
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40 || nav.classList.contains('is-open'));
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#burger').addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    $('#burger').setAttribute('aria-expanded', open); onScroll();
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); onScroll(); }));

  const links = $$('#navLinks a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const t = $(l.hash); if (t) spy.observe(t); });

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  // Zones
  const img = $('#zoneImg'); let cur = 0, timer;
  const text = i => {
    const z = I18N.zones()[i];
    img.alt = z.n;
    $('#zoneNum').textContent = '0' + (i + 1);
    $('#zoneName').textContent = z.n;
    $('#zoneMult').textContent = z.m;
    $('#zoneDesc').textContent = z.d;
  };
  const show = i => {
    if (i === cur) return; cur = i;
    $$('.zones__tabs button').forEach(b => b.classList.toggle('is-active', +b.dataset.zone === i));
    img.classList.add('is-swap');
    setTimeout(() => {
      img.src = `assets/img/zone-${i + 1}.webp`; text(i);
      img.onload = () => img.classList.remove('is-swap');
      if (img.complete) img.classList.remove('is-swap');
    }, 250);
  };
  text(0); I18N.onChange(() => text(cur));
  const zones = [0, 1, 2, 3];
  const auto = () => { clearInterval(timer); timer = setInterval(() => show((cur + 1) % 4), 5000); };
  $$('.zones__tabs button').forEach(b => b.addEventListener('click', () => { show(+b.dataset.zone); auto(); }));
  zones.forEach((_, i) => { new Image().src = `assets/img/zone-${i + 1}.webp`; });
  auto();

  // Gallery arrows
  const track = $('#track');
  $$('.arrow').forEach(b => b.addEventListener('click', () => {
    const step = track.querySelector('img').offsetWidth + 20;
    track.scrollBy({ left: step * +b.dataset.dir, behavior: 'smooth' });
  }));

  // Trailer modal
  const modal = $('#modal'), mv = $('#modalVideo');
  const close = () => { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); mv.pause(); };
  $$('[data-open-trailer]').forEach(b => b.addEventListener('click', () => {
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    mv.currentTime = 0; mv.play().catch(() => {});
  }));
  $('#modalClose').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
