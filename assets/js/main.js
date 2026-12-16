(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* hero entrance once fonts are in */
  const go = () => requestAnimationFrame(() => {
    root.classList.add('ready');
    document.querySelectorAll('.hero-mark .draw').forEach(el => el.classList.add('in'));
  });
  (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]) : Promise.resolve()).then(go);

  /* header */
  const header = document.querySelector('.site-header');
  const bar = document.querySelector('.callbar');
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle('is-scrolled', y > 24);
    bar && bar.classList.toggle('show', y > window.innerHeight * 0.7);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    const setOpen = open => {
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('.label').textContent = open ? 'Close' : 'Menu';
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) setTimeout(() => menu.querySelector('a')?.focus(), 200);
    };
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); btn.focus(); } });
  }

  /* reveals */
  const targets = document.querySelectorAll('.rv, .draw:not(.hero-draw), .reveal-oval, .reveal-curtain');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    targets.forEach(t => io.observe(t));
  } else targets.forEach(t => t.classList.add('in'));

  /* pause ambient loops off screen */
  const hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => hero.classList.toggle('paused', !en.isIntersecting)).observe(hero);
  }

  /* closing wordmark: the outlined AMIGOS fills as it crosses the screen */
  const outline = document.querySelector('.stack .outline');
  if (outline && !reduce) {
    let ticking = false;
    const fill = () => {
      ticking = false;
      const r = outline.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      outline.style.setProperty('--fill', (p * 100).toFixed(1) + '%');
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(fill); } }, { passive: true });
    fill();
  } else if (outline) outline.style.setProperty('--fill', '100%');

  /* click-to-load map */
  document.querySelectorAll('[data-load-map]').forEach(b => b.addEventListener('click', () => {
    const box = b.closest('.map-box');
    const f = document.createElement('iframe');
    f.src = box.dataset.src;
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.title = 'Map showing Amigos at 49 North Plantation, St Peter Port';
    box.replaceChildren(f);
  }));

  /* bucket builder */
  const builder = document.getElementById('bucket');
  if (builder) {
    const out = builder.querySelector('[data-bucket-out]');
    const update = () => {
      const s = builder.querySelector('input[name="spirit"]:checked');
      const m = builder.querySelector('input[name="mixer"]:checked');
      out.textContent = `${s.value} with ${m.value}`;
      out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump');
    };
    builder.addEventListener('change', update);
  }

  /* gallery filters + lightbox */
  const grid = document.querySelector('.g-grid');
  if (grid) {
    const items = [...grid.querySelectorAll('.g-item')];
    document.querySelectorAll('.chip-btn[data-filter]').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.chip-btn[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filter;
      items.forEach(it => it.classList.toggle('is-hidden', f !== 'all' && it.dataset.cat !== f));
    }));

    const lb = document.getElementById('lightbox');
    const img = lb.querySelector('img');
    const cap = lb.querySelector('p');
    let idx = 0, lastFocus = null;
    const visible = () => items.filter(i => !i.classList.contains('is-hidden'));
    const show = i => {
      const list = visible();
      idx = (i + list.length) % list.length;
      const it = list[idx];
      img.src = it.dataset.full;
      img.alt = it.querySelector('img').alt;
      cap.textContent = it.querySelector('figcaption').textContent;
    };
    const open = it => { lastFocus = it; show(visible().indexOf(it)); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb-close').focus(); };
    const close = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
    items.forEach(it => it.addEventListener('click', () => open(it)));
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
    lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

  /* form: inline validation + sending state */
  const form = document.querySelector('form.enquiry');
  if (form) {
    const check = field => {
      const input = field.querySelector('input, select, textarea');
      const ok = input.checkValidity();
      field.classList.toggle('invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    form.querySelectorAll('.field').forEach(f => {
      const input = f.querySelector('input, select, textarea');
      input.addEventListener('blur', () => { if (input.value) check(f); });
      input.addEventListener('input', () => { if (f.classList.contains('invalid')) check(f); });
    });
    form.addEventListener('submit', e => {
      const bad = [...form.querySelectorAll('.field')].filter(f => !check(f));
      if (bad.length) { e.preventDefault(); bad[0].querySelector('input, select, textarea').focus(); return; }
      const b = form.querySelector('button[type="submit"]');
      b.disabled = true; b.classList.add('is-sending'); b.querySelector('.label').textContent = 'Sending…';
    });
  }

  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();

/* draggable photo strip */
(() => {
  const s = document.querySelector('.strip');
  if (!s || !window.matchMedia('(pointer: fine)').matches) return;
  let down = false, x0 = 0, l0 = 0, moved = false;
  s.addEventListener('pointerdown', e => { down = true; moved = false; x0 = e.clientX; l0 = s.scrollLeft; s.classList.add('dragging'); });
  window.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 3) moved = true; s.scrollLeft = l0 - dx; });
  window.addEventListener('pointerup', () => { down = false; s.classList.remove('dragging'); });
  s.addEventListener('click', e => { if (moved) e.preventDefault(); }, true);
})();
