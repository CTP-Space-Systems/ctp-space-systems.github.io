/* Hero rotator: crossfade, default first, then random every step.
   Ported verbatim from the single-file source's inline <script> (centre
   column, after the hero figure). 42 slides in a JS array; per-image link
   slots are all empty (assign only when the owner names them) except the
   seven Cosmo Special 1974 slides, which link to
   /ufo-around-the-world-cosmo-special-1974/. The default
   slide (hero-green-ufo-palm.jpg) shows first, then every step dissolves
   to a random slide; crossfade is the two-<img> .on class swap; 5,000 ms
   interval; pauses when the tab is hidden; reduced motion: instant swap,
   no crossfade. */
/* ---------- Hero rotator: crossfade, default first, then random ---------- */
(function () {
  var slides = [{"src": "assets/hero/hero-green-ufo-palm.jpg", "alt": "Disc-shaped UFO over palm trees \u2014 green-tinted capture", "link": ""}, {"src": "assets/hero/hero-paperboy-ufo.jpg", "alt": "Paperboy, 1976 — cigar-shaped UFO with lit portholes overhead", "link": ""}, {"src": "assets/hero/disc-craft-earth-night.webp", "alt": "A smooth, elegant lenticular silver disc craft above Earth at night", "link": ""}, {"src": "assets/hero/triangular-craft.jpg", "alt": "Triangular CTP Space Systems craft", "link": ""}, {"src": "assets/hero/craft-earth.jpg", "alt": "Cylindrical craft over Earth", "link": ""}, {"src": "assets/hero/ufo-trees.jpg", "alt": "UFO over trees, black and white", "link": ""}, {"src": "assets/hero/ufo-disc.jpg", "alt": "UFO disc, centred", "link": ""}, {"src": "assets/hero/craft-interior.jpg", "alt": "Craft interior cabin", "link": ""}, {"src": "assets/hero/cylindrical-craft.jpg", "alt": "Cylindrical craft in space", "link": ""}, {"src": "assets/hero/ctp-space-cruiser.jpg", "alt": "CTP space cruiser", "link": ""}, {"src": "assets/hero/ctp-space-systems-cruiser.jpg", "alt": "CTP Space Systems, CTP Space Cruiser", "link": ""}, {"src": "assets/hero/ufo-airport.jpg", "alt": "UFO over airport", "link": ""}, {"src": "assets/hero/ufo-airport-2.jpg", "alt": "UFO over airport, second view", "link": ""}, {"src": "assets/hero/blue-craft-night.jpg", "alt": "CTP Space Cruiser™", "link": ""}, {"src": "assets/hero/cigar-craft-city.jpg", "alt": "Cigar craft over city", "link": ""}, {"src": "assets/hero/ufo-lights-trees.jpg", "alt": "CTPcraft w/ CEMAS™ Arrays", "link": ""}, {"src": "assets/hero/uap-flir.jpg", "alt": "CTPcraft maneuvers", "link": ""}, {"src": "assets/hero/triangular-craft-top.jpg", "alt": "Triangular craft, top view", "link": ""}, {"src": "assets/hero/ctp-space-systems-saucer.jpg", "alt": "CTP Space Systems saucer craft", "link": ""}, {"src": "assets/hero/ctp-spaceliner.jpg", "alt": "CTP Space Systems, CTP Spaceliner", "link": ""}, {"src": "assets/hero/ctp-space-liner.jpg", "alt": "CTP Spaceliner™", "link": ""}, {"src": "assets/hero/ctp-industrial-space-platform.jpg", "alt": "CTP Space Systems, CTP Industrial Space Platform (CTPISP)", "link": ""}, {"src": "assets/hero/ctp-space-platform.jpg", "alt": "CTP Space Systems platform", "link": ""}, {"src": "assets/hero/ctp-diamond-craft.jpg", "alt": "CTP diamond craft", "link": ""}, {"src": "assets/hero/ctp-diamond-craft-dark.jpg", "alt": "CTP Space Systems diamond craft", "link": ""}, {"src": "assets/hero/x1-heavy-lift.jpg", "alt": "X-1 Heavy Lift Fuselage, CTP Space Systems", "link": ""}, {"src": "assets/hero/ovnimoon-ufo-mountains.jpg", "alt": "Silver disc UFO over snow-capped mountains", "link": ""}, {"src": "assets/hero/ufo-bright-orb-grey-sky.jpg", "alt": "Bright orb craft in a grey sky", "link": ""}, {"src": "assets/hero/ufo-disc-dome-blue-light.jpg", "alt": "Dark disc craft with dome and blue light", "link": ""}, {"src": "assets/hero/ufo-metallic-sphere-clouds.jpg", "alt": "Metallic sphere craft in a cloudy blue sky", "link": ""}, {"src": "assets/hero/ufo-classic-saucer-dome.jpg", "alt": "Classic saucer craft with dome", "link": ""}, {"src": "assets/hero/ufo-dark-sphere-trees.jpg", "alt": "Dark sphere craft above trees", "link": ""}, {"src": "assets/hero/ufo-dark-disc-grey-sky.jpg", "alt": "Dark disc craft in a grey sky", "link": ""}, {"src": "assets/hero/ufo-distant-orb-trees.jpg", "alt": "Distant orb craft above trees", "link": ""}, {"src": "assets/hero/ufo-bright-sphere-powerline.jpg", "alt": "Bright sphere craft above a power line", "link": ""}, {"src": "assets/hero/cosmo-st-george-red-disc.jpg", "alt": "Red disc UFO near St. George — UFOs Around the World, Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/"}, {"src": "assets/hero/cosmo-temple-saucer.jpg", "alt": "Flying saucer visiting a temple — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/"}, {"src": "assets/hero/cosmo-light-trails.jpg", "alt": "UFO light trails — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/"}, {"src": "assets/hero/cosmo-writing-lights.jpg", "alt": "Writing lights — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/"}, {"src": "assets/hero/cosmo-cliff-disc.jpg", "alt": "Disc over a cliff — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/"}, {"src": "assets/hero/cosmo-oregon-disc.jpg", "alt": "Flying saucer over Oregon — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/"}, {"src": "assets/hero/cosmo-reticle-hand.jpg", "alt": "Reticle sighting — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/"}, {"src": "assets/hero/belgium-wave-hero.jpg", "alt": "Three lights in triangular formation above a Belgian road at night — the Belgian wave, 1989–1990", "link": ""}];
  var link = document.getElementById("hero-link");
  var a = document.getElementById("hero-img-a");
  var b = document.getElementById("hero-img-b");
  var cur = a, nxt = b, idx = 0;
  var hist = []; /* indices shown before the current one, for the prev arrow */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function shuffle(arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  var order = [slides[0]].concat(shuffle(slides.slice(1)));
  function applyLink(s) { if (s.link) { link.setAttribute("href", s.link); link.style.cursor = "pointer"; } else { link.removeAttribute("href"); link.style.cursor = "default"; } }
  /* Mobile delivery: each hero <img> sits in a <picture> with a
     (max-width: 800px) <source> to the -800 file, so a phone never fetches
     the 1920w file however high its DPR. The rotator swaps src through JS,
     so keep the <source> in step, and preload the file the device will
     actually use (the -800 on phones). */
  function isMobile() { try { return window.matchMedia("(max-width: 800px)").matches; } catch (e) { return false; } }
  function src800(src) { return src.replace(/(\.[a-z0-9]+)$/i, "-800$1"); }
  function setSlide(img, s) {
    var pic = img.parentNode;
    var srcEl = pic ? pic.querySelector("source") : null;
    if (srcEl) srcEl.srcset = src800(s.src);
    img.src = s.src;
    /* The <img> also carries its own srcset (800w/1920w). On desktop the
       <source> media does not match, so the browser picks from the img's
       srcset, not from src — changing src alone leaves the old image
       showing. Keep the img's srcset in step with the new slide. */
    img.srcset = src800(s.src) + " 800w, " + s.src + " 1920w";
    img.alt = s.alt;
  }
  function preload(src) { var im = new Image(); im.src = isMobile() ? src800(src) : src; }
  function show(i) { var s = order[i]; setSlide(nxt, s); nxt.classList.add("on"); cur.classList.remove("on"); applyLink(s); var t = cur; cur = nxt; nxt = t; preload(order[(i + 1) % order.length].src); }
  setSlide(a, order[0]); a.classList.add("on"); applyLink(order[0]); preload(order[1].src);
  if (reduce) {
    /* Reduced motion: no crossfade, but still advance — instant swap on the
       visible image so every slide is seen. */
    var rTimer = null;
    function nextReduce() { hist.push(idx); var n = idx; while (n === idx && order.length > 1) { n = Math.floor(Math.random() * order.length); } idx = n; var s = order[idx]; setSlide(a, s); applyLink(s); preload(order[(idx + 1) % order.length].src); }
    function startReduce() { if (!rTimer) rTimer = setInterval(nextReduce, 5000); }
    function stopReduce() { if (rTimer) { clearInterval(rTimer); rTimer = null; } }
    function goPrevReduce() { if (hist.length) { idx = hist.pop(); var s = order[idx]; setSlide(a, s); applyLink(s); preload(order[(idx + 1) % order.length].src); } else { nextReduce(); } stopReduce(); startReduce(); }
    document.addEventListener("visibilitychange", function () { if (document.hidden) stopReduce(); else startReduce(); });
    startReduce();
    var prevBtnR = document.getElementById("hero-prev"), nextBtnR = document.getElementById("hero-next");
    if (prevBtnR) prevBtnR.addEventListener("click", goPrevReduce);
    if (nextBtnR) nextBtnR.addEventListener("click", function () { stopReduce(); nextReduce(); startReduce(); });
    return;
  }
  var timer = null;
  function next() { hist.push(idx); var n = idx; while (n === idx && order.length > 1) { n = Math.floor(Math.random() * order.length); } idx = n; show(idx); }
  function start() { if (!timer) timer = setInterval(next, 5000); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function goPrev() { if (hist.length) { idx = hist.pop(); show(idx); } else { next(); } stop(); start(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  start();
  var prevBtn = document.getElementById("hero-prev"), nextBtn = document.getElementById("hero-next");
  if (prevBtn) prevBtn.addEventListener("click", goPrev);
  if (nextBtn) nextBtn.addEventListener("click", function () { stop(); next(); start(); });
})();

