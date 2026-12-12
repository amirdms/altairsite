/* Altair · site vitrine
   Sans bibliothèque : en-tête, menu mobile, mot qui change, vidéos, carrousel,
   cartes empilées, ligne du process. Tout le mouvement respecte « réduire les animations ». */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var motionOK = !reduce.matches;
  var safePlay = function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
  var clamp = function (n) { return Math.max(0, Math.min(1, n)); };

  /* En-tête */
  var header = $('#header');
  var darkZones = $$('.about__panel, .contact, .footer, .card--dark, .card--violet');
  var onScrollHeader = function () {
    var y = header.offsetHeight / 2;
    var dark = darkZones.some(function (el) { var r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    header.classList.toggle('header--dark', dark);
    var y2 = window.scrollY;
    if (!menu.classList.contains('is-open')) header.classList.toggle('is-hidden', y2 > 160 && y2 > lastY + 2 ? true : (y2 < lastY - 2 || y2 <= 160) ? false : header.classList.contains('is-hidden'));
    lastY = y2;
  };
  var lastY = window.scrollY;

  /* Menu plein écran (bouton à trois barres) */
  var menu = $('#menu');
  var burger = $('.burger');
  var setMenu = function (open) {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.documentElement.classList.toggle('menu-open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    if (open) { header.classList.remove('is-hidden'); setTimeout(function () { $('a', menu).focus({ preventScroll: true }); }, 300); }
  };
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); }
  });

  /* Apparitions au défilement (une fois) */
  var onceIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); onceIO.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  $$('.reveal, .art, .week, .voice, .folder').forEach(function (el) { onceIO.observe(el); });

  /* Mot qui change : entreprise / projet / événement */
  var words = $$('.rotator__word');
  var w = 0;
  if (words.length > 1) {
    setInterval(function () {
      if (document.hidden) return;
      var cur = words[w];
      w = (w + 1) % words.length;
      var nxt = words[w];
      words.forEach(function (el) { el.classList.remove('is-out'); });
      cur.classList.remove('is-on');
      cur.classList.add('is-out');
      nxt.classList.add('is-on');
    }, 2600);
  }

  /* Vidéos des services : elles tournent seulement quand on les voit */
  var autoIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { if (motionOK) safePlay(en.target); } else en.target.pause();
    });
  }, { threshold: 0.25 });
  $$('video[data-auto]').forEach(function (v) { autoIO.observe(v); });

  /* Étoiles filantes : de temps en temps, une formation traverse l'écran (partout sous l'accueil) */
  if (motionOK) {
    var flyby = $('.skyline .flyby');
    var heroEl = $('#accueil');
    var darkAt = function (y) {
      var el = document.elementFromPoint(window.innerWidth / 2, y);
      return !!(el && el.closest('.hero__panel, .about__panel, .contact, .footer, .card--dark, .card--violet, .folder--cta, .perk--big, .flow__item'));
    };
    var launch = function () {
      var heroBottom = heroEl.getBoundingClientRect().bottom;
      if (document.hidden || menu.classList.contains('is-open') || heroBottom > window.innerHeight * 0.4 || flyby.classList.contains('is-flying')) return;
      var y = window.innerHeight * (0.15 + Math.random() * 0.55);
      flyby.style.setProperty('--fy', Math.round(y) + 'px');
      flyby.style.setProperty('--fw', Math.round(170 + Math.random() * 150) + 'px');
      flyby.style.setProperty('--fd', (2.4 + Math.random() * 1.2).toFixed(2) + 's');
      flyby.classList.toggle('is-light', darkAt(y));
      flyby.classList.add('is-flying');
    };
    flyby.addEventListener('animationend', function () { flyby.classList.remove('is-flying'); });
    var nextFlight = function () {
      setTimeout(function () { launch(); nextFlight(); }, 6000 + Math.random() * 5000);
    };
    nextFlight();
    var firstOut = false;
    window.addEventListener('scroll', function () {
      if (!firstOut && heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.4) { firstOut = true; setTimeout(launch, 800); }
    }, { passive: true });
  }

  /* Curseur : une ombre violette suit la souris */
  if (motionOK && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var cur = document.createElement('div');
    cur.className = 'cursor';
    cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<span class="cursor__glow"></span>';
    document.body.appendChild(cur);
    var glow = cur.firstChild;
    var mx = -999, my = -999, gx = mx, gy = my, curRaf = 0;
    var moveCursor = function () {
      gx += (mx - gx) * 0.22; gy += (my - gy) * 0.22;
      glow.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
      curRaf = (Math.abs(mx - gx) + Math.abs(my - gy) > 0.5) ? requestAnimationFrame(moveCursor) : 0;
    };
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      if (mx === -999) { gx = e.clientX; gy = e.clientY; }
      mx = e.clientX; my = e.clientY;
      cur.classList.add('is-on');
      if (!curRaf) curRaf = requestAnimationFrame(moveCursor);
    });
    document.documentElement.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); });
  }

  /* Bouton WhatsApp flottant (téléphone) : après l'accueil, caché dans la section Contact */
  var fab = $('.fab');
  var contactEl = $('#contact');
  var updateFab = function () {
    var vh = window.innerHeight;
    var pastHero = $('#accueil').getBoundingClientRect().bottom < vh * 0.5;
    var atContact = contactEl.getBoundingClientRect().top < vh * 0.85;
    fab.classList.toggle('is-on', pastHero && !atContact && !menu.classList.contains('is-open'));
  };

  /* Accueil : un ciel d'étoiles qui s'allument autour du doigt ou de la souris */
  var skyCv = $('.hero__stars');
  if (skyCv && skyCv.getContext) {
    var cx = skyCv.getContext('2d');
    var panel = $('.hero__panel');
    var dots = [], cw = 0, ch = 0, dpr = 1;
    var ptr = { x: -999, y: -999, on: false };
    var skyOn = true, rafId = 0;
    var seed = function () {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = panel.clientWidth; ch = panel.clientHeight;
      skyCv.width = cw * dpr; skyCv.height = ch * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(240, Math.round(cw * ch / 5200));
      dots = [];
      for (var i = 0; i < n; i++) {
        dots.push({ x: Math.random() * cw, y: Math.random() * ch, r: 0.4 + Math.random() * 1.1, a: 0.15 + Math.random() * 0.55, ph: Math.random() * 6.28, sp: 0.6 + Math.random() * 1.4 });
      }
    };
    var paint = function (t) {
      cx.clearRect(0, 0, cw, ch);
      var near = [];
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var tw = motionOK ? Math.sin(t / 1000 * d.sp + d.ph) * 0.22 : 0;
        var boost = 0;
        if (ptr.on) {
          var dist = Math.hypot(d.x - ptr.x, d.y - ptr.y);
          boost = Math.max(0, 1 - dist / 170);
          if (boost > 0.25) near.push(d);
        }
        var al = Math.min(1, Math.max(0.05, d.a + tw + boost * 0.9));
        cx.globalAlpha = al;
        cx.fillStyle = boost > 0.2 ? '#C4B5FD' : '#FFFFFF';
        cx.beginPath(); cx.arc(d.x, d.y, d.r * (1 + boost * 1.6), 0, 6.283); cx.fill();
      }
      /* les étoiles proches du doigt se relient : une constellation se forme */
      cx.strokeStyle = '#C4B5FD'; cx.lineWidth = 0.8;
      for (var a = 0; a < near.length; a++) {
        for (var b = a + 1; b < near.length; b++) {
          var dd = Math.hypot(near[a].x - near[b].x, near[a].y - near[b].y);
          if (dd < 95) { cx.globalAlpha = (1 - dd / 95) * 0.5; cx.beginPath(); cx.moveTo(near[a].x, near[a].y); cx.lineTo(near[b].x, near[b].y); cx.stroke(); }
        }
      }
      cx.globalAlpha = 1;
    };
    var loop = function (t) { paint(t); if (skyOn) rafId = requestAnimationFrame(loop); };
    seed();
    if (motionOK) {
      new IntersectionObserver(function (en) {
        skyOn = en[0].isIntersecting;
        cancelAnimationFrame(rafId);
        if (skyOn) rafId = requestAnimationFrame(loop);
      }).observe(panel);
      panel.addEventListener('pointermove', function (e) {
        var r = panel.getBoundingClientRect();
        ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true;
      });
      panel.addEventListener('pointerleave', function () { ptr.on = false; });
      panel.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') ptr.on = false; });
    } else {
      paint(0);
    }
    var skyResize = 0;
    window.addEventListener('resize', function () {
      clearTimeout(skyResize);
      skyResize = setTimeout(function () { seed(); if (!motionOK) paint(0); }, 150);
    });
  }

  /* Contact : le message s'écrit tout seul quand on arrive */
  var composer = $('.composer');
  if (composer && motionOK) {
    var cText = $('.composer__text');
    var full = cText.textContent;
    new IntersectionObserver(function (en, obs) {
      if (!en[0].isIntersecting) return;
      obs.disconnect();
      cText.textContent = '';
      var k = 0;
      var tick = function () {
        k++;
        cText.textContent = full.slice(0, k);
        if (k < full.length) setTimeout(tick, full[k - 1] === ',' ? 260 : 38 + Math.random() * 40);
        else setTimeout(function () { composer.classList.add('is-sent'); }, 300);
      };
      setTimeout(tick, 350);
    }, { threshold: 0.5 }).observe(composer);
  }

  /* Dossiers des réalisations : un toucher ouvre ou referme */
  $$('.folder__hit').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.parentElement;
      var open = !f.classList.contains('is-open');
      $$('.folder__hit').forEach(function (b) {
        var isThis = b === btn && open;
        b.parentElement.classList.toggle('is-open', isThis);
        b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/^(Ouvrir|Fermer)/, isThis ? 'Fermer' : 'Ouvrir'));
      });
    });
  });

  /* Boutons son : un seul son à la fois */
  var soundBtns = $$('.sound-btn');
  var flowMuted = true;
  var setSoundBtn = function (btn, on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    $('.sound-btn__label', btn).textContent = on ? 'Couper le son' : 'Activer le son';
  };
  var muteAll = function () {
    soundBtns.forEach(function (b) { setSoundBtn(b, false); });
    $$('video').forEach(function (v) { v.muted = true; });
    flowMuted = true;
  };

  /* Vidéo de l'équipe (À propos) */
  var aboutVideo = $('#about-video');
  var aboutBtn = $('[data-sound="about-video"]');
  if (!motionOK) aboutVideo.controls = true;
  new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { if (motionOK || !aboutVideo.muted) safePlay(aboutVideo); }
      else aboutVideo.pause();
    });
  }, { threshold: 0.3 }).observe(aboutVideo);
  aboutBtn.addEventListener('click', function () {
    var on = aboutBtn.getAttribute('aria-pressed') !== 'true';
    muteAll();
    aboutVideo.muted = !on;
    setSoundBtn(aboutBtn, on);
    if (on) safePlay(aboutVideo);
  });

  /* Carrousel de vidéos */
  var flow = $('#flow');
  var items = $$('.flow__item', flow);
  var flowBtn = $('[data-sound="flow"]');
  var progress = $('#flow-progress');
  var capType = $('#flow-type');
  var capTitle = $('#flow-title');
  var current = 0;
  var flowVisible = false;
  var raf = 0;

  var tick = function () {
    var v = $('video', items[current]);
    progress.style.transform = 'scaleX(' + (v.duration ? v.currentTime / v.duration : 0) + ')';
    raf = requestAnimationFrame(tick);
  };
  var show = function (i) {
    var n = items.length;
    current = (i + n) % n;
    items.forEach(function (item, k) {
      var d = (k - current + n) % n;
      var v = $('video', item);
      item.classList.remove('is-active', 'is-prev', 'is-next', 'is-prev2', 'is-next2');
      if (d === 0) item.classList.add('is-active');
      else if (d === 1) item.classList.add('is-next');
      else if (d === n - 1) item.classList.add('is-prev');
      else if (d === 2) item.classList.add('is-next2');
      else if (d === n - 2) item.classList.add('is-prev2');
      item.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      if (d !== 0) { v.pause(); v.currentTime = 0; v.muted = true; }
    });
    capType.textContent = items[current].dataset.type;
    capTitle.textContent = items[current].dataset.title;
    var active = $('video', items[current]);
    active.muted = flowMuted;
    if (flowVisible && (motionOK || !flowMuted)) safePlay(active);
  };
  items.forEach(function (item, k) {
    var v = $('video', item);
    v.addEventListener('ended', function () { if (k === current) show(current + 1); });
    item.addEventListener('click', function () {
      if (k !== current) { show(k); return; }
      if (!motionOK && v.paused) { safePlay(v); return; }
      show(current + 1);
    });
  });
  $('[data-flow="prev"]').addEventListener('click', function () { show(current - 1); });
  $('[data-flow="next"]').addEventListener('click', function () { show(current + 1); });
  flow.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });
  flowBtn.addEventListener('click', function () {
    var on = flowBtn.getAttribute('aria-pressed') !== 'true';
    muteAll();
    flowMuted = !on;
    setSoundBtn(flowBtn, on);
    var v = $('video', items[current]);
    v.muted = flowMuted;
    if (on) safePlay(v);
  });
  new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      flowVisible = en.isIntersecting;
      var v = $('video', items[current]);
      if (flowVisible) { if (motionOK) safePlay(v); if (!raf) tick(); }
      else { v.pause(); cancelAnimationFrame(raf); raf = 0; }
    });
  }, { threshold: 0.35 }).observe(flow);
  show(0);

  /* Sur téléphone : glisser le doigt pour changer de vidéo */
  var touchX = null, touchY = null;
  flow.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
  flow.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* Cartes empilées : la carte recouverte recule légèrement */
  var stackItems = $$('.stack__item');
  stackItems.forEach(function (li, i) { li.style.setProperty('--i', i); });
  var cards = stackItems.map(function (li) { return $('.card', li); });
  var updateStack = function () {
    for (var i = 0; i < stackItems.length - 1; i++) {
      var next = stackItems[i + 1];
      var stickyTop = parseFloat(getComputedStyle(next).top) || 0;
      var p = clamp(1 - (next.getBoundingClientRect().top - stickyTop) / (cards[i].offsetHeight || 1));
      cards[i].style.transform = p > 0 ? 'scale(' + (1 - p * 0.05).toFixed(4) + ')' : '';
    }
  };

  /* Process : la ligne se remplit et chaque étape s'allume */
  var road = $('#road');
  var proc = $('#process');
  var fill = $('#road-fill');
  var steps = $$('.road__step', road);
  var vertical = window.matchMedia('(max-width: 860px)');
  var updateRoad = function () {
    var r = road.getBoundingClientRect();
    var vh = window.innerHeight;
    var pr = proc.getBoundingClientRect();
    var p = !motionOK ? 1 : vertical.matches ? clamp((vh * 0.55 - r.top) / r.height) : clamp((-pr.top + vh * 0.1) / Math.max(1, pr.height - vh * 1.1));
    fill.style.setProperty('--p', p.toFixed(3));
    steps.forEach(function (s, i) {
      var at = vertical.matches ? (s.offsetTop) / r.height : i / (steps.length - 1);
      s.classList.toggle('is-on', p >= at - 0.001);
    });
  };

  var ticking = false;
  var onScroll = function () {
    ticking = false;
    onScrollHeader();
    updateFab();
    if (motionOK) updateStack();
    updateRoad();
  };
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  if (reduce.addEventListener) reduce.addEventListener('change', function () { location.reload(); });
})();
