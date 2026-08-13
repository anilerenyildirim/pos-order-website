/**
 * Scroll ile beliren öğeler.
 *
 * `public/` altında duruyor ve `is:inline` ile çağrılıyor: Astro küçük script'leri
 * HTML'e gömüyor, gömülü script ise `_headers` içindeki `script-src 'self'` CSP'si
 * tarafından engellenirdi. Buradan ayrı dosya olarak servis edilir.
 *
 * Hareket kapalıysa CSS zaten hiçbir şeyi gizlemiyor; gözlemci hiç kurulmaz.
 */
(function () {
  var motionOk = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  var targets = document.querySelectorAll('.reveal');

  if (!motionOk || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) {
      el.classList.add('is-in');
    });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
  );

  targets.forEach(function (el) {
    io.observe(el);
  });
})();
