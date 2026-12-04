// TR metinleri HTML'de; burada yalnızca EN çeviriler ve dil değiştirme mantığı var.
window.I18N = (() => {
  const en = {
    'nav.game': 'Game', 'nav.features': 'Features', 'nav.zones': 'Zones', 'nav.gallery': 'Gallery', 'nav.studio': 'Studio',
    'cta.play': 'Play Now', 'cta.get': 'GET IT ON', 'cta.trailer': 'Watch Trailer',
    'hero.eyebrow': 'TROYA STUDIO PRESENTS',
    'hero.tag': 'Shred scrap, turn it into cash. Grow your factory from a rusty garage all the way to orbit.',
    'about.eyebrow': 'ABOUT THE GAME',
    'about.title': 'A relaxing, satisfying and<br><em>unstoppable</em> factory.',
    'about.text': 'Cyber Scrap Shredder is an idle factory game. Your machines produce scrap, the conveyor belt carries it to a giant shredder, and every piece turns into cash. Use your earnings to upgrade your factory, unlock new zones and watch your income grow exponentially.',
    'about.s1': 'Unique zones', 'about.s2': 'Original machines', 'about.s3': 'Income multiplier',
    'feat.eyebrow': 'FEATURES', 'feat.title': 'Produce. Shred. <em>Earn.</em>',
    'f1.t': 'Drag &amp; Place', 'f1.d': 'Buy a machine and drag it onto the floor. Move it around and design your own layout.',
    'f2.t': 'Endless Upgrades', 'f2.d': 'Cutter speed, scrap value, conveyor and chip scanner. Every upgrade gives a visible income boost.',
    'f3.t': 'Mini Games', 'f3.d': 'Sort chips on the scanner belt and hit the press right on time. Show off your reflexes.',
    'f4.t': 'Modules &amp; Reactor', 'f4.d': 'Merge module pieces for up to x15 power. Fire up the Cyber Core Reactor.',
    'f5.t': 'Earn While Away', 'f5.d': 'Your factory never stops. Collect your offline earnings when you return.',
    'f6.t': 'Final Stage', 'f6.d': 'Reach the Singularity Core and beat the three-phase final challenge.',
    'zones.eyebrow': 'ZONES', 'zones.title': 'From garage <em>to orbit.</em>',
    'zt1': '01 · Garage', 'zt2': '02 · Neon', 'zt3': '03 · Graveyard', 'zt4': '04 · Orbit',
    'gal.eyebrow': 'GALLERY', 'gal.title': 'In-game <em>shots.</em>',
    'tr.title': 'Official Trailer', 'tr.text': 'Ready to shred your first scrap?',
    'st.eyebrow': 'STUDIO',
    'st.p1': 'Troya Studio is an independent game studio making mobile games. We build games you can pick up on a short break and enjoy, with every tap feeling satisfying.',
    'st.p2': 'Cyber Scrap Shredder is our first game. More projects are on the way.',
    'st.live': 'Idle · Android · Out now', 'st.new': 'New Game', 'st.soon': 'Coming soon',
    'band.title': 'Play for free.', 'band.text': 'Cyber Scrap Shredder is out now on Google Play.',
    'foot': '© <span class="year">2026</span> Troya Studio. All rights reserved.<br>Google Play and the Google Play logo are trademarks of Google LLC.',
    'meta.title': 'Troya Studio — Cyber Scrap Shredder',
    'meta.desc': 'Cyber Scrap Shredder by Troya Studio: shred scrap, turn it into cash and grow your factory from a garage to orbit. Free on Google Play.'
  };

  const zones = {
    tr: [
      { n: 'Paslı Garaj', m: 'x1 gelir', d: 'Her şeyin başladığı yer. Birkaç eski makine, bir konveyör ve büyük hayaller.' },
      { n: 'Neon E-Atık Tesisi', m: 'x4 gelir', d: 'Parlayan devreler ve neon ışıklar. Elektronik atıklar burada servete dönüşür.' },
      { n: 'Robot Mezarlığı', m: 'x25 gelir', d: 'Dev testereler ve hidrolik presler. Emekli robotlar son yolculuklarına burada çıkar.' },
      { n: 'Yörünge Enkaz İstasyonu', m: 'x150 gelir', d: 'Uzayda hurda öğüt. Uydu parçaları ve kuantum hurdası seni bekliyor.' }
    ],
    en: [
      { n: 'Rusty Garage', m: 'x1 income', d: 'Where it all begins. A few old machines, one conveyor belt and big dreams.' },
      { n: 'Neon E-Waste Plant', m: 'x4 income', d: 'Glowing circuits and neon lights. Electronic waste turns into a fortune here.' },
      { n: 'Robot Graveyard', m: 'x25 income', d: 'Giant saws and hydraulic presses. Retired robots take their final ride here.' },
      { n: 'Orbital Debris Station', m: 'x150 income', d: 'Shred scrap in space. Satellite parts and quantum scrap are waiting for you.' }
    ]
  };

  const els = [...document.querySelectorAll('[data-i18n]')];
  const tr = new Map(els.map(e => [e, e.innerHTML]));
  const meta = document.querySelector('meta[name="description"]');
  const trMeta = { title: document.title, desc: meta.content };
  const listeners = [];
  let lang = 'tr';

  const set = l => {
    lang = l === 'en' ? 'en' : 'tr';
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    els.forEach(e => { e.innerHTML = lang === 'en' ? (en[e.dataset.i18n] ?? tr.get(e)) : tr.get(e); });
    document.title = lang === 'en' ? en['meta.title'] : trMeta.title;
    meta.content = lang === 'en' ? en['meta.desc'] : trMeta.desc;
    document.querySelectorAll('.year').forEach(y => y.textContent = new Date().getFullYear());

    // Dile özel görseller (assets/img/en/)
    const dir = lang === 'en' ? 'assets/img/en/' : 'assets/img/';
    document.querySelectorAll('[data-img]').forEach(i => { i.src = dir + i.dataset.img + '.webp'; });

    // Dile özel fragman
    const src = lang === 'en' ? 'assets/video/trailer-en.mp4' : 'assets/video/trailer.mp4';
    document.querySelectorAll('video[data-video]').forEach(v => {
      v.poster = dir + 'feature.webp';
      const s = v.querySelector('source');
      if (s.getAttribute('src') === src) return;
      s.setAttribute('src', src);
      const playing = !v.paused; v.load(); if (playing || v.autoplay) v.play().catch(() => {});
    });

    document.querySelectorAll('[data-lang]').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on);
    });
    listeners.forEach(f => f(lang));
  };

  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));
  let start = 'tr';
  try { start = localStorage.getItem('lang') || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en'); } catch (e) {}
  set(start);

  return { get lang() { return lang; }, zones: () => zones[lang], onChange: f => listeners.push(f), set };
})();
