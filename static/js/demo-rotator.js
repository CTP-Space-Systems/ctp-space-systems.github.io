/* Demonstration of CTP Technologies rotator (Investors page).
   Dated live-capture craft photographs only — the whole collection,
   13 slides. (One slide removed Dec 6 — Resofactor's call; the file
   stays on disk and in the main-site hero.) No caption bar: place and date are burned into the
   images themselves; the place/date text survives only as per-slide
   alt text (accessibility). No AI-generated art, no pitch materials,
   no other hero images.
   Playback order is shuffled on each page load (Fisher-Yates over the
   chronological source list). Crossfade, first slide shown
   immediately, then one step every 6 s; 1.5 s dissolve. Prev/next
   arrows reset the 6 s timer. Pauses when the tab is hidden; first
   slide only when prefers-reduced-motion. Mobile delivery mirrors
   the homepage hero: each <img> sits in a <picture> with a
   (max-width: 800px) <source> to the -800 file, so a phone never
   fetches the 1920w file. */
(function () {
  'use strict';
  var rotator = document.getElementById('demo-rotator');
  if (!rotator) return;
  var a = document.getElementById('demo-img-a');
  var b = document.getElementById('demo-img-b');
  var prevBtn = document.getElementById('demo-prev');
  var nextBtn = document.getElementById('demo-next');
  if (!a || !b) return;

  var slides = [
    { src: '/assets/hero/fyffe-alabama-1976.jpg', cap: 'Fyffe, Alabama, USA — 1976' },
    { src: '/assets/hero/santa-monica-california-1990.jpg', cap: 'Santa Monica, California, USA — 1990' },
    { src: '/assets/hero/denver-colorado-1991.jpg', cap: 'Denver, Colorado, USA — 1991' },
    { src: '/assets/hero/espirito-santo-brazil-1991.jpg', cap: 'Espírito Santo, Brazil — May 29, 1991' },
    { src: '/assets/hero/tepoztlan-mexico-1992.jpg', cap: 'Tepoztlán, Mexico — June 7, 1992' },
    { src: '/assets/hero/gulf-breeze-florida-1994.jpg', cap: 'Gulf Breeze, Florida, USA — 1994' },
    { src: '/assets/hero/beijing-china-1995.jpg', cap: 'Beijing, China — February 3, 1995' },
    { src: '/assets/hero/scottsdale-arizona-1995.jpg', cap: 'Scottsdale, Arizona, USA — October 3, 1995' },
    { src: '/assets/hero/bryce-canyon-utah-1996.jpg', cap: 'Bryce Canyon, Utah, USA — July 1996' },
    { src: '/assets/hero/kannarraville-utah-1996.jpg', cap: 'Kannarraville, Utah, USA — June 6, 1996' },
    { src: '/assets/hero/topanga-canyon-california-1997.jpg', cap: 'Topanga Canyon, California, USA — 1997' },
    { src: '/assets/hero/milan-italy-2004.jpg', cap: 'Milan, Italy — November 27, 2004' },
    { src: '/assets/hero/milan-italy-2005.jpg', cap: 'Milan, Italy — May 8, 2005' }
  ];

  /* Shuffle the playback order on each load; the list above stays
     chronological as the source. */
  var order = slides.slice();
  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
  }

  var cur = a, nxt = b, idx = 0;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isMobile() { try { return window.matchMedia('(max-width: 800px)').matches; } catch (e) { return false; } }
  function src800(src) { return src.replace(/(\.[a-z0-9]+)$/i, '-800$1'); }
  function setSlide(img, s) {
    var pic = img.parentNode;
    var srcEl = pic ? pic.querySelector('source') : null;
    if (srcEl) srcEl.srcset = src800(s.src);
    img.src = s.src;
    img.srcset = src800(s.src) + ' 800w, ' + s.src + ' 1920w';
    img.alt = 'Live-capture craft photograph — ' + s.cap;
  }
  function preload(src) { var im = new Image(); im.src = isMobile() ? src800(src) : src; }
  function show(i) {
    var s = order[i];
    setSlide(nxt, s);
    nxt.classList.add('on');
    cur.classList.remove('on');
    var t = cur; cur = nxt; nxt = t;
    preload(order[(i + 1) % order.length].src);
  }

  setSlide(a, order[0]);
  a.classList.add('on');
  preload(order[1].src);
  if (reduce) return;

  var timer = null;
  function goTo(i) { idx = (i + order.length) % order.length; show(idx); }
  function next() { goTo(idx + 1); }
  function prev() { goTo(idx - 1); }
  function start() { if (!timer) timer = setInterval(next, 6000); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function resetTimer() { stop(); start(); }
  if (prevBtn) prevBtn.addEventListener('click', function () { prev(); resetTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { next(); resetTimer(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  start();
})();
