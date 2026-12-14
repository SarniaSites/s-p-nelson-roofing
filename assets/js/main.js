/* S P Nelson Roofing: menu, header, hero entrance, reveals, services preview, lightbox, form */
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero entrance: starts once fonts and the hero photo are ready (or after 1.2s at most)
  var started = false;
  function start() { if (!started) { started = true; requestAnimationFrame(function () { doc.classList.add('is-loaded'); }); } }
  var heroImg = document.querySelector('.hero-photo img');
  Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    heroImg && !heroImg.complete ? new Promise(function (r) { heroImg.addEventListener('load', r); heroImg.addEventListener('error', r); }) : Promise.resolve()
  ]).then(start);
  setTimeout(start, 1200);

  // Header: solid background once the page scrolls
  var header = document.querySelector('[data-header]');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  var btn = document.querySelector('[data-menu-btn]');
  var menu = document.querySelector('[data-menu]');
  function setMenu(open) {
    if (!btn || !menu) return;
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    var l = btn.querySelector('[data-menu-label]'); if (l) l.textContent = open ? 'Close' : 'Menu';
    if (open) header.classList.add('is-scrolled'); else onScroll();
  }
  if (btn) btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Scroll reveals (once)
  var revealEls = document.querySelectorAll('[data-reveal], [data-clip], .draw');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Stepped line in the job section draws as you scroll through it
  var drawSvg = document.querySelector('[data-scroll-draw]');
  if (drawSvg) {
    var path = drawSvg.querySelector('path');
    var section = drawSvg.closest('section');
    var ticking = false;
    function draw() {
      ticking = false;
      var r = section.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      drawSvg.style.clipPath = reduce ? 'none' : 'inset(-10px ' + ((1 - p) * 100).toFixed(2) + '% -10px 0)';
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
    draw();
  }

  // Active nav item
  var navLinks = document.querySelectorAll('[data-nav]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) navLinks.forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'job', 'reviews', 'contact'].forEach(function (id) { var s = document.getElementById(id); if (s) navIo.observe(s); });
  }

  // Services: the preview photo follows the row you hover or focus
  var previews = document.querySelectorAll('[data-preview]');
  document.querySelectorAll('[data-svc]').forEach(function (row) {
    function show() {
      var key = row.getAttribute('data-svc');
      document.querySelectorAll('[data-svc]').forEach(function (r) { r.classList.toggle('is-active', r === row); });
      previews.forEach(function (p) {
        var on = p.getAttribute('data-preview') === key;
        if (p.tagName === 'IMG') p.classList.toggle('is-on', on); else p.style.opacity = on ? '1' : '0';
      });
    }
    row.addEventListener('mouseenter', show);
    row.addEventListener('focusin', show);
  });

  // Lightbox
  var photos = [
    ['slate-roof', 'A newly slated roof with two rooflights'],
    ['flat-before', 'Flat roof, 01: before'],
    ['flat-prepared', 'Flat roof, 02: prepared'],
    ['flat-halfway', 'Flat roof, 03: the new finish going on'],
    ['flat-finished', 'Flat roof, 04: finished'],
    ['flat-prepared-2', 'The same roof, prepared, looking toward the house'],
    ['flat-finished-2', 'The same roof, finished'],
    ['flat-finished-3', 'The same roof, finished along the gutter edge'],
    ['flat-roof-skylights', 'Another flat roof, before work']
  ];
  var lb = document.querySelector('[data-lb]');
  if (lb) {
  var lbImg = lb.querySelector('[data-lb-img]');
  var lbCap = lb.querySelector('[data-lb-cap]');
  var lbCount = lb.querySelector('[data-lb-count]');
  var idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + photos.length) % photos.length;
    lbImg.style.opacity = '0';
    var src = 'images/work/' + photos[idx][0] + '.webp';
    var pre = new Image();
    pre.onload = function () { lbImg.src = src; lbImg.alt = photos[idx][1]; lbImg.style.opacity = '1'; };
    pre.src = src;
    lbCap.textContent = photos[idx][1];
    lbCount.textContent = (idx + 1) + ' of ' + photos.length;
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    lb.classList.remove('hidden'); lb.classList.add('flex');
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    show(i);
    lb.querySelector('[data-lb-close]').focus();
  }
  function closeLb() {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () { lb.classList.add('hidden'); lb.classList.remove('flex'); }, reduce ? 0 : 250);
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('[data-lb-open]').forEach(function (el) {
    el.addEventListener('click', function () { openLb(parseInt(el.getAttribute('data-lb-open'), 10)); });
  });
  lb.querySelector('[data-lb-close]').addEventListener('click', closeLb);
  lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.hasAttribute('data-lb-stage')) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.classList.contains('hidden')) closeLb(); else setMenu(false); }
    if (lb.classList.contains('hidden')) return;
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'Tab') { // keep focus inside the viewer
      var f = Array.prototype.filter.call(lb.querySelectorAll('button'), function (b) { return b.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
  });

  }

  // Form: inline validation, then a sending state
  var form = document.querySelector('[data-form]');
  if (form) {
    var fields = form.querySelectorAll('input:not([type=hidden]):not([name=_honey]), textarea');
    function check(f) { var bad = !f.checkValidity(); f.classList.toggle('is-invalid', bad); f.setAttribute('aria-invalid', String(bad)); return !bad; }
    fields.forEach(function (f) {
      f.addEventListener('blur', function () { if (f.value) check(f); });
      f.addEventListener('input', function () { if (f.classList.contains('is-invalid')) check(f); });
    });
    form.addEventListener('submit', function (e) {
      var ok = true, first = null;
      fields.forEach(function (f) { if (!check(f)) { ok = false; first = first || f; } });
      if (!ok) { e.preventDefault(); first.focus(); return; }
      var b = form.querySelector('[data-submit]');
      b.disabled = true; b.style.opacity = '0.75';
      form.querySelector('[data-submit-label]').textContent = 'Sending…';
    });
  }
})();
