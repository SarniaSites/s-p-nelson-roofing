(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header: a quiet shadow once the page scrolls, and the active section in the nav.
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = [...document.querySelectorAll('.nav-link')];
  if ('IntersectionObserver' in window && navLinks.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.setAttribute('aria-current', a.hash === '#' + e.target.id ? 'true' : 'false'));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach((a) => { const t = document.querySelector(a.hash); if (t) io.observe(t); });
  }

  // Reveal job photos once.
  const reveals = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => ro.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Lightbox: arrows, Esc, swipe, focus returned on close.
  const lb = document.getElementById('lightbox');
  const items = [...document.querySelectorAll('[data-lb]')];
  if (lb && items.length) {
    const img = lb.querySelector('img');
    const cap = lb.querySelector('figcaption');
    let i = 0, opener = null, x0 = null;
    const show = (n) => {
      i = (n + items.length) % items.length;
      const a = items[i], t = a.querySelector('img');
      img.style.opacity = '0';
      img.onload = () => { img.style.opacity = '1'; };
      img.src = a.getAttribute('href');
      img.alt = t ? t.alt : '';
      cap.textContent = a.dataset.caption || '';
    };
    const open = (n, from) => {
      opener = from; lb.hidden = false; show(n);
      requestAnimationFrame(() => lb.classList.add('open'));
      document.body.style.overflow = 'hidden';
      lb.querySelector('[data-close]').focus();
    };
    const close = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => { lb.hidden = true; }, reduce ? 0 : 230);
      if (opener) opener.focus();
    };
    items.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); open(n, a); }));
    lb.querySelector('[data-close]').addEventListener('click', close);
    lb.querySelector('[data-prev]').addEventListener('click', () => show(i - 1));
    lb.querySelector('[data-next]').addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'Tab') {
        const f = [...lb.querySelectorAll('button')];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) show(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    });
  }

  // Quote form: inline validation, then a sending state.
  const form = document.getElementById('quote');
  if (form) {
    const rules = {
      name: (v) => v.trim().length > 1,
      phone: (v) => v.replace(/[^0-9]/g, '').length >= 6,
      email: (v) => v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      message: (v) => v.trim().length > 3,
    };
    const check = (el) => {
      const ok = rules[el.name] ? rules[el.name](el.value) : true;
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      const err = document.getElementById('e-' + el.name);
      if (err) err.classList.toggle('hidden', ok);
      return ok;
    };
    Object.keys(rules).forEach((n) => {
      const el = form.elements[n];
      el.addEventListener('blur', () => { if (el.value) check(el); });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
    });
    form.addEventListener('submit', (e) => {
      const bad = Object.keys(rules).map((n) => form.elements[n]).filter((el) => !check(el));
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
      const btn = form.querySelector('[type=submit]');
      btn.disabled = true;
      btn.querySelector('[data-label]').textContent = 'Sending…';
    });
  }
})();
