// Premium motion layer: hero word reveal, staggered scroll reveals,
// count-up stats, parallax, magnetic buttons, 3D card tilt with glare,
// scroll progress and a cursor follower.
// Skipped entirely when the user prefers reduced motion; without JS
// the page renders fully static (nothing is hidden in markup).
(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('anim');

  var finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

  /* ---------- Hero title: word-by-word mask reveal ---------- */
  var title = document.querySelector('.hero-title');
  if (title) {
    var words = title.textContent.trim().split(/\s+/);
    title.textContent = '';
    words.forEach(function (word, i) {
      var w = document.createElement('span');
      w.className = 'w';
      var wi = document.createElement('span');
      wi.className = 'wi';
      wi.textContent = word;
      wi.style.animationDelay = (0.35 + i * 0.1) + 's';
      w.appendChild(wi);
      title.appendChild(w);
      if (i < words.length - 1) title.appendChild(document.createTextNode(' '));
    });
  }

  /* ---------- Scroll reveals with per-container stagger ---------- */
  var revealTargets = document.querySelectorAll([
    '.section-head', '.about-left', '.about-photo', '.stat-card',
    '.project-card', '.service-row', '.profile-blurb', '.profile-photo',
    '.profile-id', '.timeline-item', '.tool-card', '.fan-card',
    '.contact-info', '.contact-form', '.footer-brand', '.footer-right'
  ].join(','));

  var siblingIndex = new Map();
  revealTargets.forEach(function (el) {
    var n = siblingIndex.get(el.parentNode) || 0;
    siblingIndex.set(el.parentNode, n + 1);
    el.classList.add('reveal');
    el.style.setProperty('--d', Math.min(n * 0.08, 0.4).toFixed(2) + 's');
  });

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
  revealTargets.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Count-up stats (3+, 10+ ...) ---------- */
  function countUp(el) {
    var m = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!m) return;
    var target = parseInt(m[1], 10);
    var suffix = m[2];
    var duration = 1100;
    var start = null;
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      countObserver.unobserve(entry.target);
      countUp(entry.target);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.stat-number, .exp-number').forEach(function (el) {
    countObserver.observe(el);
  });

  /* ---------- Scroll progress bar + hill parallax ---------- */
  var progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.appendChild(progress);

  var parallaxImgs = Array.prototype.slice.call(
    document.querySelectorAll('.hero-hill img, .tools-hill img, .footer-hill img')
  );

  var scrollScheduled = false;
  function onScrollFrame() {
    scrollScheduled = false;
    var vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    parallaxImgs.forEach(function (img) {
      var r = img.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var offCenter = r.top + r.height / 2 - vh / 2;
      img.style.translate = '0 ' + (-offCenter * 0.08).toFixed(1) + 'px';
    });
  }
  window.addEventListener('scroll', function () {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();

  /* ---------- Pointer-driven effects (desktop only) ---------- */
  if (!finePointer) return;

  /* Magnetic buttons */
  document.querySelectorAll('.btn-lg, .nav-pill .btn, .menu-btn').forEach(function (btn) {
    btn.classList.add('magnetic');
    btn.addEventListener('mousemove', function (e) {
      var r = btn.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width / 2) * 0.32;
      var y = (e.clientY - r.top - r.height / 2) * 0.32;
      btn.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.translate = '0px 0px';
    });
  });

  /* 3D tilt + glare on project cards */
  document.querySelectorAll('.project-card').forEach(function (card) {
    var glare = document.createElement('span');
    glare.className = 'card-glare';
    glare.setAttribute('aria-hidden', 'true');
    card.appendChild(glare);

    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      card.style.transform =
        'perspective(900px)' +
        ' rotateX(' + ((0.5 - py) * 6).toFixed(2) + 'deg)' +
        ' rotateY(' + ((px - 0.5) * 6).toFixed(2) + 'deg)' +
        ' translateY(-4px)';
      card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  /* Cursor follower: instant dot + trailing ring */
  var dot = document.createElement('div');
  dot.className = 'cursor-dot';
  var ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  var mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener('mousemove', function (e) {
    mx = e.clientX;
    my = e.clientY;
  }, { passive: true });

  document.addEventListener('mouseover', function (e) {
    var interactive = e.target.closest('a, button, input, textarea, .tool-card');
    ring.classList.toggle('is-hover', !!interactive);
  });

  (function follow() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.translate = mx + 'px ' + my + 'px';
    ring.style.translate = rx.toFixed(1) + 'px ' + ry.toFixed(1) + 'px';
    requestAnimationFrame(follow);
  })();
})();
