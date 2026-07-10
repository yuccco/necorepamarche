(function () {
  'use strict';

  var HERO_HEIGHT = 760;

  /* Desktop header: slide down once the hero has been scrolled past. */
  function initHeaderScroll() {
    var onScroll = function () {
      var show = window.scrollY > HERO_HEIGHT;
      document.documentElement.classList.toggle('marche-nav-visible', show);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Mobile / tablet hamburger dropdown. */
  function initMobileHeader() {
    var headers = document.querySelectorAll('[data-marche-mobile-header]');
    headers.forEach(function (header) {
      var burger = header.querySelector('[data-marche-burger]');
      if (!burger) return;
      burger.addEventListener('click', function () {
        header.classList.toggle('marche-header--open');
      });
    });
  }

  /* Hero: background photo scales up slightly as the page scrolls through it. */
  function initHeroScale() {
    var photo = document.querySelector('[data-marche-hero-photo]');
    if (!photo) return;
    var onScroll = function () {
      var t = Math.min(1, Math.max(0, window.scrollY / 805));
      var scale = 1 + t * 0.18;
      photo.style.transform = 'scale(' + scale + ')';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Hero / any [data-marche-scroll-to] control: smooth-scroll to a target id. */
  function initScrollLinks() {
    document.querySelectorAll('[data-marche-scroll-to]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        var targetId = el.getAttribute('data-marche-scroll-to');
        var target = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* Shop list carousel: prev/next arrows step by (visible cards) at a time. */
  function initShopCarousel() {
    document.querySelectorAll('[data-marche-carousel]').forEach(function (root) {
      var track = root.querySelector('[data-marche-carousel-track]');
      var prev = root.querySelector('[data-marche-carousel-prev]');
      var next = root.querySelector('[data-marche-carousel-next]');
      if (!track || !prev || !next) return;

      var index = 0;

      function visibleCount() {
        var w = window.innerWidth;
        if (w < 640) return 1;
        if (w < 1024) return 2;
        return 3;
      }

      function cardStep() {
        var card = track.querySelector('.marche-card-shop');
        if (!card) return 0;
        var style = window.getComputedStyle(track);
        var gap = parseFloat(style.columnGap || style.gap || '0') || 0;
        return card.getBoundingClientRect().width + gap;
      }

      function maxIndex() {
        var total = track.children.length;
        return Math.max(0, total - visibleCount());
      }

      function update() {
        index = Math.min(index, maxIndex());
        var step = cardStep();
        track.style.transform = 'translateX(' + (-index * step) + 'px)';
        prev.disabled = index <= 0;
        next.disabled = index >= maxIndex();
      }

      prev.addEventListener('click', function () {
        index = Math.max(0, index - 1);
        update();
      });
      next.addEventListener('click', function () {
        index = Math.min(maxIndex(), index + 1);
        update();
      });
      window.addEventListener('resize', update);
      update();
    });
  }

  /* New items: client-side category filter driven by pill buttons. */
  function initCategoryFilter() {
    document.querySelectorAll('[data-marche-filter-group]').forEach(function (group) {
      var buttons = group.querySelectorAll('[data-marche-filter]');
      var gridId = group.getAttribute('data-marche-filter-group');
      var grid = document.getElementById(gridId);
      if (!grid) return;
      var cards = grid.querySelectorAll('[data-marche-category]');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var value = btn.getAttribute('data-marche-filter');
          buttons.forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          cards.forEach(function (card) {
            var show = value === 'all' || card.getAttribute('data-marche-category') === value;
            card.style.display = show ? '' : 'none';
          });
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMobileHeader();
    initHeroScale();
    initScrollLinks();
    initShopCarousel();
    initCategoryFilter();
  });
})();
