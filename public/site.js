(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lang = document.body.dataset.lang || 'en';

  // nav: shadow on scroll, active link, mobile sheet
  const nav = $('#nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
  const path = location.pathname.replace(/^\/(hi|gu)(?=\/|$)/, '') || '/';
  $$('[data-nav]').forEach((a) => { if (path.startsWith(a.dataset.nav)) a.setAttribute('aria-current', 'page'); });
  const burger = $('.burger');
  burger?.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !e.target.closest('#nav')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') nav.classList.remove('open'); });

  // language switch keeps the current page
  $$('.lsw a').forEach((a) => { const l = a.dataset.lang; a.href = (l === 'en' ? '' : '/' + l) + (path === '/' && l !== 'en' ? '' : path) + location.hash; });

  // video player
  const dlg = $('#player'), box = dlg && $('.box', dlg);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b || !dlg) return;
    e.preventDefault();
    dlg.classList.toggle('wide', b.hasAttribute('data-wide'));
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0&playsinline=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    dlg.showModal();
  });
  if (dlg) {
    $('.x', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { box.innerHTML = ''; });
  }

  // gallery lightbox
  const lb = $('#lightbox');
  if (lb) {
    const items = $$('.gi'); let i = 0;
    const img = $('img', lb), cap = $('figcaption', lb);
    const show = (n) => { i = (n + items.length) % items.length; img.src = items[i].dataset.full; img.alt = cap.textContent = items[i].dataset.cap || ''; };
    items.forEach((b, n) => b.addEventListener('click', () => { show(n); lb.showModal(); }));
    $('.prev', lb).onclick = () => show(i - 1);
    $('.next', lb).onclick = () => show(i + 1);
    $('.x', lb).onclick = () => lb.close();
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  // headings: words rise in
  $$('h1.split, .h2.rv, .fcta h2').forEach((h) => {
    h.classList.add('split'); let n = 0;
    const walk = (node) => [...node.childNodes].forEach((c) => {
      if (c.nodeType === 1 && c.tagName !== 'BR') return walk(c);
      if (c.nodeType !== 3) return;
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) { f.append(' '); return; }
        const w = document.createElement('span'); w.className = 'w';
        const s = document.createElement('span'); s.style.setProperty('--i', n++); s.textContent = t;
        w.append(s); f.append(w);
      });
      c.replaceWith(f);
    });
    walk(h);
  });
  requestAnimationFrame(() => setTimeout(() => $$('h1.split').forEach((h) => h.classList.add('on')), 120));

  // count up
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count, t0 = performance.now() + 600;
    const tick = (t) => { const p = Math.min(Math.max((t - t0) / 1400, 0), 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    el.textContent = 0; requestAnimationFrame(tick);
  });

  // toast + copy number
  const toaster = $('.toaster');
  const toast = (msg) => {
    toaster.innerHTML = '';
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = '<i><svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="m3 8 3 3 7-7" stroke="currentColor" stroke-width="2.2"/></svg></i>';
    t.append(msg); toaster.append(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2600);
  };
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast(`${toaster.dataset.copied}: ${b.dataset.copy}`); }
    catch { location.href = 'tel:' + b.dataset.copy.replace(/\s/g, ''); }
  }));

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach((el) => {
    const g = [...el.parentElement.children].filter((c) => c.classList.contains('rv'));
    el.style.transitionDelay = Math.min(g.indexOf(el), 6) * 70 + 'ms';
    io.observe(el);
  });

  // map tabs
  $$('.vtab').forEach((b) => b.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    $$('.vtab').forEach((x) => x.classList.toggle('on', x === b));
    $('#vframe').src = b.dataset.map;
  }));

  // cases rail: arrows, progress, mouse drag
  const r = $('#rail');
  if (r) {
    const bar = $('#rbar'), [pv, nx] = $$('.arw');
    const upd = () => { const m = r.scrollWidth - r.clientWidth, p = m > 0 ? r.scrollLeft / m : 0, w = r.clientWidth / r.scrollWidth; bar.style.width = w * 100 + '%'; bar.style.transform = `translateX(${p * (1 / w - 1) * 100}%)`; pv.disabled = r.scrollLeft < 4; nx.disabled = r.scrollLeft > m - 4; };
    r.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    $$('.arw').forEach((b) => (b.onclick = () => r.scrollBy({ left: b.dataset.dir * r.clientWidth * 0.8, behavior: 'smooth' })));
    let down = false, x0 = 0, s0 = 0, moved = 0;
    r.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; x0 = e.clientX; s0 = r.scrollLeft; });
    addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { r.classList.add('drag'); moved = 1; } r.scrollLeft = s0 - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; r.classList.remove('drag'); });
    r.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  }

  // journey timeline fill
  const tl = $('.tl');
  if (tl) {
    const items = [...tl.children];
    const f = () => { const b = tl.getBoundingClientRect(), mid = innerHeight * 0.6; const p = Math.min(1, Math.max(0, (mid - b.top) / b.height)); tl.style.setProperty('--prog', p * 100 + '%'); items.forEach((li) => li.classList.toggle('lit', li.getBoundingClientRect().top + 20 < mid)); };
    addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); f();
  }
})();
