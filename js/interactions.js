/* ============================================================
   Trivikra Tech – Interactions
   Mouse effects, parallax, and micro-interactions
   ============================================================ */

'use strict';

(function () {
  document.addEventListener('DOMContentLoaded', initInteractions);

  function initInteractions() {
    // Check for reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    initMouseParallax();
    initCardTilt();
    initSmoothBackToTop();
  }

  /* ---------- Mouse Parallax on Hero ---------- */
  function initMouseParallax() {
    var heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;

    var glassElements = heroSection.querySelectorAll('.hero-glass-element');
    if (glassElements.length === 0) return;

    var ticking = false;

    heroSection.addEventListener('mousemove', function (e) {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(function () {
        var rect = heroSection.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;

        glassElements.forEach(function (el, index) {
          var speed = (index + 1) * 12;
          var translateX = x * speed;
          var translateY = y * speed;
          var baseRotation = parseFloat(el.style.getPropertyValue('--base-rotation')) || 0;
          el.style.transform = 'translate(' + translateX + 'px, ' + translateY + 'px) rotate(' + (baseRotation + x * 5) + 'deg)';
        });

        ticking = false;
      });
    });

    heroSection.addEventListener('mouseleave', function () {
      glassElements.forEach(function (el) {
        el.style.transition = 'transform 0.6s ease';
        el.style.transform = '';
        setTimeout(function () { el.style.transition = ''; }, 600);
      });
    });
  }

  /* ---------- Subtle Card Tilt ---------- */
  function initCardTilt() {
    var cards = document.querySelectorAll('.service-mega-card, .project-card');

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        var tiltX = (y - 0.5) * 6;
        var tiltY = (x - 0.5) * -6;

        card.style.transform = 'perspective(800px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) translateY(-6px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transition = 'transform 0.4s ease';
        card.style.transform = '';
        setTimeout(function () { card.style.transition = ''; }, 400);
      });
    });
  }

  /* ---------- Back to Top ---------- */
  function initSmoothBackToTop() {
    var backToTop = document.querySelector('.back-to-top');
    if (!backToTop) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
