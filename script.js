/**
 * Hello Kitty one-pager — subtle scroll and load enhancements
 */

(function () {
  'use strict';

  // Optional: add a tiny class after load for any fade-in you might add later
  window.addEventListener('load', function () {
    document.body.classList.add('loaded');
  });

  // Optional: gentle parallax on hero bow (very subtle on mobile)
  var heroBow = document.querySelector('.hero__bow-wrap');
  if (heroBow && window.matchMedia('(min-width: 600px)').matches) {
    window.addEventListener('scroll', function () {
      var scrolled = window.scrollY;
      var rate = 0.08;
      heroBow.style.transform = 'translateY(' + scrolled * rate + 'px)';
    }, { passive: true });
  }
})();
