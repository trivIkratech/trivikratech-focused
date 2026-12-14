/* ============================================================
   Trivikra Tech – Scroll Animations
   IntersectionObserver-based reveal animations
   ============================================================ */

'use strict';

(function () {
  document.addEventListener('DOMContentLoaded', initScrollAnimations);

  function initScrollAnimations() {
    // Check for reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Make everything visible immediately
      document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    // Set up IntersectionObserver for reveals
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.02,
      rootMargin: '0px 0px -10px 0px'
    });

    // Observe all reveal elements
    document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(function (el) {
      revealObserver.observe(el);
    });

    // Process timeline animation
    initProcessTimeline();

    // Counter animation
    initCounterAnimation();
  }

  /* ---------- Process Timeline Steps ---------- */
  function initProcessTimeline() {
    var steps = document.querySelectorAll('.process-step');
    if (steps.length === 0) return;

    var stepObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.getAttribute('data-step-delay') || '0', 10);
          el.classList.add('visible');
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          setTimeout(function () {
            el.style.transform = '';
            el.style.transition = '';
          }, delay + 600);
          stepObserver.unobserve(el);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    steps.forEach(function (step, index) {
      var delay = index * 80;
      step.setAttribute('data-step-delay', String(delay));
      step.style.opacity = '0';
      step.style.transform = 'translateY(24px)';
      step.style.transition = 'opacity 0.55s ease ' + (delay / 1000) + 's, transform 0.55s ease ' + (delay / 1000) + 's';
      stepObserver.observe(step);
    });
  }

  /* ---------- Counter Animation ---------- */
  function initCounterAnimation() {
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length === 0) return;

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = easeOutQuart(progress);
      var current = Math.round(target * eased);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }
})();
