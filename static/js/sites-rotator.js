    (function(){
      /* CTPVerse Sites rotator — random 1:1 banner, one of the seven other CTP sites.
   Own site (CTP Space Systems) is excluded. Ids are the source's ctpsites-link /
   ctpsites-img. Local org-avatar files in /assets/sites/, no hotlinking. */
      var sites = [
        { name: 'CTPVerse Dashboard', img: '/assets/sites/ctpverse-org-avatar.jpg',mob:'/assets/sites/ctpverse-org-avatar-mobile.jpg', url: 'https://ctpverse.github.io/' },
        { name: 'CTP-EOS', img: '/assets/sites/ctp-eos-triangle-logo.jpg',mob:'/assets/sites/ctp-eos-triangle-logo-mobile.jpg', url: 'https://ctp-eos.github.io/' },
        { name: 'CTP Magazine', img: '/assets/sites/ctp-magazine-1254x1254.png',mob:'/assets/sites/ctp-magazine-1254x1254-mobile.jpg', url: 'https://ctp-magazine.github.io/' },
        { name: 'FIN-DSP', img: '/assets/sites/findsp-logo-200x200.jpg',mob:'/assets/sites/findsp-logo-200x200-mobile.jpg', url: 'https://fin-dsp.github.io/' },
        { name: 'CTP Space Systems', img: '/assets/sites/ctp-space-systems-banner-plain.jpg',mob:'/assets/sites/ctp-space-systems-banner-plain-360.jpg', url: 'https://ctp-space-systems.github.io/' },
        { name: 'CTP Space Systems', img: '/assets/sites/ctp-space-systems-banner-logo-above.jpg',mob:'/assets/sites/ctp-space-systems-banner-logo-above-360.jpg', url: 'https://ctp-space-systems.github.io/' },
        { name: 'CTP Space Systems', img: '/assets/sites/ctp-space-systems-banner-logo-below.jpg',mob:'/assets/sites/ctp-space-systems-banner-logo-below-360.jpg', url: 'https://ctp-space-systems.github.io/' },
        { name: 'CTP Music Portal', img: '/assets/sites/ctp-music-org-avatar.jpg',mob:'/assets/sites/ctp-music-org-avatar-mobile.jpg', url: 'https://ctp-music.github.io/' },
        { name: 'CTP-PSY', img: '/assets/sites/ctp-psy-org-avatar.jpg',mob:'/assets/sites/ctp-psy-org-avatar-mobile.jpg', url: 'https://ctp-psy.github.io/' },
        { name: 'CTPETEAMS', img: '/assets/sites/ctpeteams-logo-400.jpg',mob:'/assets/sites/ctpeteams-logo-400-mobile.jpg', url: 'https://ctpeteams.github.io/' },
        { name: 'CTPIDM', img: '/assets/sites/ctpidm-org-avatar.jpg',mob:'/assets/sites/ctpidm-org-avatar-mobile.jpg', url: 'https://ctpidm.github.io/' },
        { name: 'CTP The Great Pyramid Project', img: '/assets/sites/ctptgp-footer.jpg',mob:'/assets/sites/ctptgp-footer-mobile.jpg', url: 'https://ctp-tgp.github.io/' },
        { name: 'CTPENN', img: '/assets/sites/ctpenn-org-avatar.jpg',mob:'/assets/sites/ctpenn-org-avatar-mobile.jpg', url: 'https://ctpenn.github.io/' },
        { name: 'Club CTP', img: '/assets/sites/club-ctp-logo.png',mob:'/assets/sites/club-ctp-logo-mobile.jpg', url: 'https://club-ctp.github.io/' },
    { name: 'CTP Energy', url: 'https://ctp-energy.github.io/', img: '/assets/sites/ctp-energy-logo.jpg',mob:'/assets/sites/ctp-energy-logo-mobile.jpg' },
    { name: 'Follow FIN-DSP on SoundCloud', url: 'https://soundcloud.com/fin-dsp', img: '/assets/sites/follow-fin-dsp-soundcloud.jpg',mob:'/assets/sites/follow-fin-dsp-soundcloud-mobile.jpg' },
    {name:'Follow FIN-DSP on YouTube',href:'https://www.youtube.com/@FIN-DSP',img:'/assets/sites/follow-fin-dsp-youtube.jpg',mob:'/assets/sites/follow-fin-dsp-youtube-mobile.jpg'}
      ];
      var link = document.getElementById('ctpsites-link');
      var img = document.getElementById('ctpsites-img');
      if(!link || !img || sites.length < 2) return;
      var idx = 0;
  var mq=window.matchMedia?window.matchMedia('(max-width: 767px)'):null;
  function isMobile(){ return !!(mq&&mq.matches); }
      var timer = null;
      function show(i){
        idx = i;
        img.src = isMobile()&&sites[i].mob?sites[i].mob:sites[i].img;
        img.alt = sites[i].name;
        link.href = sites[i].url;
        link.title = sites[i].name + ' — visit the site';
      }
      function randomNext(){
        var n = idx;
        while(n === idx){ n = Math.floor(Math.random() * sites.length); }
        show(n);
      }
      function stop(){ if(timer){ clearInterval(timer); timer = null; } }
      function start(){
        stop();
        timer = setInterval(randomNext, 5000);
      }
      document.addEventListener('visibilitychange', function(){ if(document.hidden){ stop(); } else { start(); } });
      /* Mobile delivery: the module sits in the left sidebar, below the
         fold on phones — do not start the 5 s swap cycle (one fresh
         image per tick) until the module scrolls near the viewport. */
      var rotBlock = (link.closest ? link.closest('section') : null) || link;
      if(rotBlock && window.IntersectionObserver){
        var rotObserver = new IntersectionObserver(function(entries){
          if(entries[0] && entries[0].isIntersecting){ rotObserver.disconnect(); start(); }
        }, { rootMargin: "400px" });
        rotObserver.observe(rotBlock);
      } else {
        start();
      }
    })();
