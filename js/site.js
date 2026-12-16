// Slimix site: language switch (Türkçe / English), screenshots per language, scroll reveals, hero motion.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('slimix-lang'); } catch (e) {}
  var fromUrl = /[?&]lang=(tr|en)/.exec(location.search);
  var lang = fromUrl ? fromUrl[1] : saved || ((navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');

  function apply(l) {
    lang = l; root.setAttribute('data-lang', l); root.setAttribute('lang', l);
    document.querySelectorAll('img[data-shot]').forEach(function (img) {
      img.src = (img.getAttribute('data-base') || 'img/') + l + '/' + img.getAttribute('data-shot') + '.jpg';
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll('.lang').forEach(function (b) { b.textContent = l === 'tr' ? 'English' : 'Türkçe'; });
  }
  apply(lang);

  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.querySelectorAll('.lang').forEach(function (b) {
      b.addEventListener('click', function () {
        var n = lang === 'tr' ? 'en' : 'tr';
        try { localStorage.setItem('slimix-lang', n); } catch (e) {}
        apply(n);
      });
    });

    // fade and rise in as sections scroll into view
    var els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
      els.forEach(function (el) { io.observe(el); });
    } else els.forEach(function (el) { el.classList.add('in'); });

    // hero phones open up a little as you scroll
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var p1 = document.querySelector('.stage .p1'), p2 = document.querySelector('.stage .p2'), p3 = document.querySelector('.stage .p3');
    if (p1 && !reduce) {
      var ticking = false;
      var move = function () {
        ticking = false;
        var small = window.innerWidth <= 860;
        var k = Math.min(1, window.scrollY / 600), x = (small ? 130 : 250) + k * (small ? 20 : 60), r = 8 + k * 4, s = small ? .8 : .88;
        p1.style.transform = 'translateY(' + (-k * 30) + 'px) scale(' + (1 + k * .03) + ')';
        p2.style.transform = 'translateX(' + (-x) + 'px) translateY(' + (small ? 60 : 70) + 'px) rotate(' + (-r) + 'deg) scale(' + s + ')';
        p3.style.transform = 'translateX(' + x + 'px) translateY(' + (small ? 60 : 70) + 'px) rotate(' + r + 'deg) scale(' + s + ')';
      };
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
      window.addEventListener('resize', move); move();
    }

    // world gallery arrows
    var rail = document.querySelector('.rail');
    document.querySelectorAll('[data-rail]').forEach(function (b) {
      b.addEventListener('click', function () { rail.scrollBy({ left: (b.getAttribute('data-rail') === 'next' ? 1 : -1) * 520, behavior: reduce ? 'auto' : 'smooth' }); });
    });
  });
})();
