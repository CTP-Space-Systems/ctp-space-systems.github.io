/* Hero rotator: crossfade, default first, then random every step.
   Ported verbatim from the single-file source's inline <script> (centre
   column, after the hero figure). 59 slides in a JS array (42 original + 17 user UFO picks, FLIR frames removed — crosshair line framing); per-image link
   slots are all empty (assign only when the owner names them) except the
   seven Cosmo Special 1974 slides, which link to
   /ufo-around-the-world-cosmo-special-1974/. The default
   slide (hero-green-ufo-palm.jpg) shows first, then every step dissolves
   to a random slide of a DIFFERENT kind, so similar slides never sit
   adjacent (kinds: craft, photo, saucer, lights, collage, cosmo); crossfade is the two-<img> .on class swap; 5,000 ms
   interval; pauses when the tab is hidden; reduced motion: instant swap,
   no crossfade. */
/* ---------- Hero rotator: crossfade, default first, then random ---------- */
(function () {
  var slides = [{"src": "assets/hero/hero-green-ufo-palm.jpg", "alt": "Disc-shaped UFO over palm trees — green-tinted capture", "link": "", "kind": "photo"}, {"src": "assets/hero/hero-paperboy-ufo.jpg", "alt": "Paperboy, 1976 — cigar-shaped UFO with lit portholes overhead", "link": "", "kind": "photo"}, {"src": "assets/hero/disc-craft-earth-night.webp", "alt": "A smooth, elegant lenticular silver disc craft above Earth at night", "link": "", "kind": "craft"}, {"src": "assets/hero/triangular-craft.jpg", "alt": "Triangular CTP Space Systems craft", "link": "", "kind": "craft"}, {"src": "assets/hero/craft-earth.jpg", "alt": "Cylindrical craft over Earth", "link": "", "kind": "craft"}, {"src": "assets/hero/ufo-trees.jpg", "alt": "UFO over trees, black and white", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-disc.jpg", "alt": "UFO disc, centred", "link": "", "kind": "photo"}, {"src": "assets/hero/craft-interior.jpg", "alt": "Craft interior cabin", "link": "", "kind": "craft"}, {"src": "assets/hero/cylindrical-craft.jpg", "alt": "Cylindrical craft in space", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-space-cruiser.jpg", "alt": "CTP space cruiser", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-space-systems-cruiser.jpg", "alt": "CTP Space Systems, CTP Space Cruiser", "link": "", "kind": "craft"}, {"src": "assets/hero/ufo-airport.jpg", "alt": "UFO over airport", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-airport-2.jpg", "alt": "UFO over airport, second view", "link": "", "kind": "photo"}, {"src": "assets/hero/blue-craft-night.jpg", "alt": "CTP Space Cruiser™", "link": "", "kind": "craft"}, {"src": "assets/hero/cigar-craft-city.jpg", "alt": "Cigar craft over city", "link": "", "kind": "craft"}, {"src": "assets/hero/ufo-lights-trees.jpg", "alt": "CTPcraft w/ CEMAS™ Arrays", "link": "", "kind": "photo"}, {"src": "assets/hero/triangular-craft-top.jpg", "alt": "Triangular craft, top view", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-space-systems-saucer.jpg", "alt": "CTP Space Systems saucer craft", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-spaceliner.jpg", "alt": "CTP Space Systems, CTP Spaceliner", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-space-liner.jpg", "alt": "CTP Spaceliner™", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-industrial-space-platform.jpg", "alt": "CTP Space Systems, CTP Industrial Space Platform (CTPISP)", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-space-platform.jpg", "alt": "CTP Space Systems platform", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-diamond-craft.jpg", "alt": "CTP diamond craft", "link": "", "kind": "craft"}, {"src": "assets/hero/ctp-diamond-craft-dark.jpg", "alt": "CTP Space Systems diamond craft", "link": "", "kind": "craft"}, {"src": "assets/hero/x1-heavy-lift.jpg", "alt": "X-1 Heavy Lift Fuselage, CTP Space Systems", "link": "", "kind": "craft"}, {"src": "assets/hero/ovnimoon-ufo-mountains.jpg", "alt": "Silver disc UFO over snow-capped mountains", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-bright-orb-grey-sky.jpg", "alt": "Bright orb craft in a grey sky", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-disc-dome-blue-light.jpg", "alt": "Dark disc craft with dome and blue light", "link": "", "kind": "craft"}, {"src": "assets/hero/ufo-metallic-sphere-clouds.jpg", "alt": "Metallic sphere craft in a cloudy blue sky", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-classic-saucer-dome.jpg", "alt": "Classic saucer craft with dome", "link": "", "kind": "craft"}, {"src": "assets/hero/ufo-dark-sphere-trees.jpg", "alt": "Dark sphere craft above trees", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-dark-disc-grey-sky.jpg", "alt": "Dark disc craft in a grey sky", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-distant-orb-trees.jpg", "alt": "Distant orb craft above trees", "link": "", "kind": "photo"}, {"src": "assets/hero/ufo-bright-sphere-powerline.jpg", "alt": "Bright sphere craft above a power line", "link": "", "kind": "photo"}, {"src": "assets/hero/cosmo-st-george-red-disc.jpg", "alt": "Red disc UFO near St. George — UFOs Around the World, Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/", "kind": "cosmo"}, {"src": "assets/hero/cosmo-temple-saucer.jpg", "alt": "Flying saucer visiting a temple — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/", "kind": "cosmo"}, {"src": "assets/hero/cosmo-light-trails.jpg", "alt": "UFO light trails — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/", "kind": "cosmo"}, {"src": "assets/hero/cosmo-writing-lights.jpg", "alt": "Writing lights — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/", "kind": "cosmo"}, {"src": "assets/hero/cosmo-cliff-disc.jpg", "alt": "Disc over a cliff — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/", "kind": "cosmo"}, {"src": "assets/hero/cosmo-oregon-disc.jpg", "alt": "Flying saucer over Oregon — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/", "kind": "cosmo"}, {"src": "assets/hero/cosmo-reticle-hand.jpg", "alt": "Reticle sighting — Cosmo Special, 1974", "link": "/ufo-around-the-world-cosmo-special-1974/", "kind": "cosmo"}, {"src": "assets/hero/belgium-wave-hero.jpg", "alt": "Three lights in triangular formation above a Belgian road at night — the Belgian wave, 1989–1990", "link": "", "kind": "photo"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/saucer-lights-1.jpg", "alt": "Disc-shaped UFO with lights, grey sky", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/saucer-blur-lights.jpg", "alt": "Disc-shaped UFO with bright lights, close view", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/saucer-lights-2.jpg", "alt": "Disc-shaped UFO with lights and orange underside", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/texas-2008.jpg", "alt": "Dark disc UFO, Texas 2008", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/ocotlan-1993.jpg", "alt": "Disc-shaped UFO with lights, Ocotlan 1993", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/history-two-lights.jpg", "alt": "Two bright lights in the night sky", "link": "", "kind": "lights"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/dusk-saucer.jpg", "alt": "Disc-shaped UFO with lights at dusk", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/dark-disc.jpg", "alt": "Dark elongated disc UFO in a grey sky", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/bright-2008.jpg", "alt": "Bright UFO, April 2008", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/eclipse-1991-breton.jpg", "alt": "UFO during the July 11, 1991 eclipse, Puebla", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/eclipse-1991-arreguin.jpg", "alt": "UFO during the July 11, 1991 eclipse, Mexico City", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/small-white-disc.jpg", "alt": "Small white disc UFO in a blue sky", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/sunset-disc.jpg", "alt": "Dark disc UFO silhouetted against a sunset", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/ufo-collage-5.jpg", "alt": "UFO sightings collage", "link": "", "kind": "collage"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/dark-disc-blue-sky.jpg", "alt": "Dark disc UFO in a blue sky", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/metallic-disc-blue-sky.jpg", "alt": "Metallic disc UFO in a blue sky", "link": "", "kind": "saucer"}, {"src": "https://ctp-magazine.github.io/ctp-magazine-images/images/ufo-user-picks-dec9/metallic-saucer-mexico.jpg", "alt": "Metallic saucer UFO over Mexico in daylight", "link": "", "kind": "saucer"}];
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
    function nextReduce() { hist.push(idx); var curKind = order[idx].kind; var n = idx; var guard = 0; while ((n === idx || order[n].kind === curKind) && guard < 100) { n = Math.floor(Math.random() * order.length); guard++; } idx = n; var s = order[idx]; setSlide(a, s); applyLink(s); preload(order[(idx + 1) % order.length].src); }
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
  function next() { hist.push(idx); var curKind = order[idx].kind; var n = idx; var guard = 0; while ((n === idx || order[n].kind === curKind) && guard < 100) { n = Math.floor(Math.random() * order.length); guard++; } idx = n; show(idx); }
  function start() { if (!timer) timer = setInterval(next, 5000); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function goPrev() { if (hist.length) { idx = hist.pop(); show(idx); } else { next(); } stop(); start(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  start();
  var prevBtn = document.getElementById("hero-prev"), nextBtn = document.getElementById("hero-next");
  if (prevBtn) prevBtn.addEventListener("click", goPrev);
  if (nextBtn) nextBtn.addEventListener("click", function () { stop(); next(); start(); });
})();

