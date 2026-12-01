document.addEventListener('DOMContentLoaded', function () {
  if (window.lucide) lucide.createIcons();

  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var iconOpen = document.getElementById('menuIconOpen');
  var iconClose = document.getElementById('menuIconClose');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        if (iconOpen) iconOpen.classList.add('hidden');
        if (iconClose) iconClose.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        if (iconOpen) iconOpen.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
      }
    });

    mobileMenu.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        if (iconOpen) iconOpen.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
      });
    });
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  document.querySelectorAll('.flash').forEach(function (el, i) {
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateX(12px)';
      setTimeout(function () { el.remove(); }, 250);
    }, 5000 + i * 300);
  });

  var counters = document.querySelectorAll('.dv-stat-number[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var counterIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var target = parseInt(el.getAttribute('data-count'), 10);
            var dur = 900;
            var start = performance.now();
            function step(now) {
              var p = Math.min((now - start) / dur, 1);
              var eased = 1 - Math.pow(1 - p, 3);
              var val = Math.floor(eased * target);
              el.textContent = target >= 1000 ? (val / 1000).toFixed(1) + 'K' : val;
              if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            counterIo.unobserve(el);
          }
        });
      }, { threshold: 0.3 });
      counters.forEach(function (c) { counterIo.observe(c); });
    } else {
      counters.forEach(function (c) {
        var target = parseInt(c.getAttribute('data-count'), 10);
        c.textContent = target >= 1000 ? (target / 1000).toFixed(1) + 'K' : target;
      });
    }
  }
});
