/* ============================================================
   Trivikra Tech – Main JavaScript
   Core initialisation, navigation, and utilities
   ============================================================ */

'use strict';

(function () {
  /* ---------- DOM Ready ---------- */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initNavbar();
    initSmoothScroll();
    initDropdownHover();
    initMobileMenu();
    initContactForm();
    initQuoteModal();
    initBlogFilters();
    initServiceFilters();
    initProductFilters();
    initPackageWebsiteToggle();
    initTestimonialSlider();
    initAnalyticsTracking();
  }

  /* ---------- Sticky Navbar ---------- */
  function initNavbar() {
    const navbar = document.querySelector('.navbar-tt');
    if (!navbar) return;

    function onScroll() {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // set initial state

    // Set active nav link and aria-current="page" based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = navbar.querySelectorAll('.nav-link');

    const servicePages = ['design.html', 'development.html', 'web-app-saas.html', 'mobile-app-development.html'];

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
      if (servicePages.indexOf(currentPage) !== -1 && href === 'services.html') {
        link.classList.add('active');
      }
    });

    navbar.querySelectorAll('.dropdown-item').forEach(function (item) {
      if (item.getAttribute('href') === currentPage) {
        item.setAttribute('aria-current', 'page');
        item.classList.add('active');
      }
    });
  }

  /* ---------- Smooth Scroll for Anchors ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navbarHeight = document.querySelector('.navbar-tt')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Close mobile menu if open
          const navCollapse = document.querySelector('.navbar-collapse');
          if (navCollapse && navCollapse.classList.contains('show')) {
            var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
            if (bsCollapse) bsCollapse.hide();
          }
        }
      });
    });
  }

  /* ---------- Desktop Dropdown on Hover & Click Navigation ---------- */
  function initDropdownHover() {
    document.querySelectorAll('.navbar-tt .dropdown-toggle[href]').forEach(function (toggle) {
      toggle.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;

        if (window.innerWidth >= 992) {
          e.preventDefault();
          e.stopPropagation();
          window.location.href = href;
        } else if (this.classList.contains('show')) {
          window.location.href = href;
        }
      });
    });

    if (window.innerWidth < 992) return;

    var dropdowns = document.querySelectorAll('.navbar-tt .dropdown');

    dropdowns.forEach(function (dropdown) {
      var timer;

      dropdown.addEventListener('mouseenter', function () {
        clearTimeout(timer);
        var toggle = this.querySelector('.dropdown-toggle');
        var menu = this.querySelector('.dropdown-menu');
        if (toggle && menu) {
          toggle.classList.add('show');
          toggle.setAttribute('aria-expanded', 'true');
          menu.classList.add('show');
        }
      });

      dropdown.addEventListener('mouseleave', function () {
        var el = this;
        timer = setTimeout(function () {
          var toggle = el.querySelector('.dropdown-toggle');
          var menu = el.querySelector('.dropdown-menu');
          if (toggle && menu) {
            toggle.classList.remove('show');
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('show');
          }
        }, 150);
      });
    });
  }

  /* ---------- Mobile Menu ---------- */
  function initMobileMenu() {
    var toggler = document.querySelector('.navbar-toggler');
    var navCollapse = document.querySelector('.navbar-collapse');
    if (!toggler || !navCollapse) return;

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (navCollapse.classList.contains('show') &&
          !navCollapse.contains(e.target) &&
          !toggler.contains(e.target)) {
        var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });

    // Close on nav link click
    navCollapse.querySelectorAll('.nav-link:not(.dropdown-toggle)').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapse.classList.contains('show')) {
          var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }

  /* ---------- Contact & Popup Form Validation ---------- */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (form) bindFormValidation(form);
  }

  function bindFormValidation(form, onSuccess) {
    function validateField(field) {
      removeFieldError(field);
      var value = field.value.trim();

      if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required.');
        return false;
      }
      if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Please enter a valid email address.');
        return false;
      }
      if (field.name === 'phone' && value && !isValidPhone(value)) {
        showFieldError(field, 'Please enter a valid phone number.');
        return false;
      }
      return true;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.remove('was-validated');

      var isValid = true;
      var firstInvalid = null;
      var controls = form.querySelectorAll('.form-control, .form-select');

      controls.forEach(function (field) {
        field.dataset.touched = 'true';
        if (!validateField(field)) {
          isValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      var successMsg = form.querySelector('.form-success-msg');
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.textContent = 'Thank you for your enquiry. Our team will get back to you within 24 hours.';
      }

      form.reset();
      controls.forEach(function (field) {
        delete field.dataset.touched;
        removeFieldError(field);
      });

      if (successMsg) {
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      if (typeof onSuccess === 'function') onSuccess();

      trackEvent('form_submit', {
        event_category: 'lead_generation',
        form_id: form.id || 'enquiry_form',
        page_path: window.location.pathname
      });

      setTimeout(function () {
        if (submitBtn) submitBtn.disabled = false;
      }, 800);

      setTimeout(function () {
        if (successMsg) successMsg.style.display = 'none';
      }, 6000);
    });

    form.querySelectorAll('.form-control, .form-select').forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.value.trim() || field.dataset.touched === 'true') {
          field.dataset.touched = 'true';
          validateField(field);
        }
      });

      field.addEventListener('input', function () {
        field.dataset.touched = 'true';
        if (field.classList.contains('is-invalid')) {
          validateField(field);
        }
      });
    });
  }

  /* ---------- Global Quote Popup Modal ---------- */
  function initQuoteModal() {
    if (document.getElementById('quoteModal')) return;

    var modalHtml = '' +
      '<div class="modal fade quote-modal" id="quoteModal" tabindex="-1" aria-labelledby="quoteModalLabel" aria-hidden="true">' +
      '  <div class="modal-dialog modal-dialog-centered modal-lg">' +
      '    <div class="modal-content">' +
      '      <div class="modal-header">' +
      '        <div>' +
      '          <span class="section-label mb-1">Start a Project</span>' +
      '          <h3 class="modal-title h4 mb-0" id="quoteModalLabel">Request a Free Quote</h3>' +
      '        </div>' +
      '        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
      '      </div>' +
      '      <div class="modal-body">' +
      '        <p class="text-muted small mb-4">Share your project requirements and our team will respond within 24 hours.</p>' +
      '        <form class="contact-form" id="quotePopupForm" aria-labelledby="quoteModalLabel" novalidate>' +
      '          <div class="row g-3">' +
      '            <div class="col-md-6">' +
      '              <label for="popupName" class="form-label">Full Name *</label>' +
      '              <input type="text" class="form-control" id="popupName" name="name" autocomplete="name" placeholder="Your name" required>' +
      '            </div>' +
      '            <div class="col-md-6">' +
      '              <label for="popupEmail" class="form-label">Email Address *</label>' +
      '              <input type="email" class="form-control" id="popupEmail" name="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" placeholder="you@company.com" required>' +
      '            </div>' +
      '            <div class="col-md-6">' +
      '              <label for="popupPhone" class="form-label">Phone Number</label>' +
      '              <input type="tel" class="form-control" id="popupPhone" name="phone" autocomplete="tel" inputmode="tel" placeholder="+91 98765 43210">' +
      '            </div>' +
      '            <div class="col-md-6">' +
      '              <label for="popupService" class="form-label">Service Interested In</label>' +
      '              <select class="form-select" id="popupService" name="service">' +
      '                <option value="">Select a Service</option>' +
      '                <option value="ui-ux-design">UI/UX Design</option>' +
      '                <option value="website-design-development">Website Design and Development</option>' +
      '                <option value="web-app-saas-development">Web App and SaaS Development</option>' +
      '                <option value="mobile-app-development">Mobile App Development</option>' +
      '                <option value="other">Other</option>' +
      '              </select>' +
      '            </div>' +
      '            <div class="col-12">' +
      '              <label for="popupBudget" class="form-label">Estimated Budget</label>' +
      '              <select class="form-select" id="popupBudget" name="budget">' +
      '                <option value="">Select Budget Range</option>' +
      '                <option value="under-50k">Under &#8377;50,000</option>' +
      '                <option value="50k-1l">&#8377;50,000 - &#8377;1,00,000</option>' +
      '                <option value="1l-3l">&#8377;1,00,000 - &#8377;3,00,000</option>' +
      '                <option value="3l-5l">&#8377;3,00,000 - &#8377;5,00,000</option>' +
      '                <option value="5l+">&#8377;5,00,000+</option>' +
      '                <option value="not-sure">Not Sure Yet</option>' +
      '              </select>' +
      '            </div>' +
      '            <div class="col-12">' +
      '              <label for="popupMessage" class="form-label">Project Details *</label>' +
      '              <textarea class="form-control" id="popupMessage" name="message" rows="3" placeholder="Tell us about your goals, timeline, or questions..." required></textarea>' +
      '            </div>' +
      '            <div class="col-12">' +
      '              <div class="form-success-msg" role="status" aria-live="polite"></div>' +
      '            </div>' +
      '            <div class="col-12">' +
      '              <button type="submit" class="btn-primary-custom w-100 justify-content-center">Submit Enquiry <i class="bi bi-send ms-1"></i></button>' +
      '            </div>' +
      '          </div>' +
      '        </form>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    var modalEl = document.getElementById('quoteModal');
    var popupForm = document.getElementById('quotePopupForm');
    var bsModal = typeof bootstrap !== 'undefined' ? new bootstrap.Modal(modalEl) : null;

    if (popupForm) {
      bindFormValidation(popupForm);
    }

    var quoteTriggers = document.querySelectorAll('.btn-get-quote, [data-open-quote]');

    quoteTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        if (!bsModal) return;
        e.preventDefault();
        trackEvent('quote_modal_open', {
          event_category: 'engagement',
          trigger_text: (trigger.textContent || '').trim(),
          page_path: window.location.pathname
        });
        bsModal.show();

        var navCollapse = document.querySelector('.navbar-collapse');
        if (navCollapse && navCollapse.classList.contains('show')) {
          var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }

  function showFieldError(field, message) {
    field.classList.add('is-invalid');
    field.setAttribute('aria-invalid', 'true');
    var feedback = field.parentElement.querySelector('.invalid-feedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.className = 'invalid-feedback';
      feedback.id = (field.id || field.name || 'field') + '-error';
      field.parentElement.appendChild(feedback);
    }
    feedback.textContent = message;
    if (feedback.id) field.setAttribute('aria-describedby', feedback.id);
  }

  function removeFieldError(field) {
    field.classList.remove('is-invalid');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    var feedback = field.parentElement.querySelector('.invalid-feedback');
    if (feedback) feedback.textContent = '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return /^[\+]?[\d\s\-\(\)]{7,20}$/.test(phone);
  }

  /* ---------- Blog Category Filters ---------- */
  function initBlogFilters() {
    var filterBtns = document.querySelectorAll('.blog-filter-btn');
    var blogCards = document.querySelectorAll('.blog-card-wrapper');
    var searchInput = document.querySelector('.blog-search input');

    if (filterBtns.length === 0) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var category = btn.getAttribute('data-category');

        blogCards.forEach(function (card) {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Search
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var query = this.value.toLowerCase().trim();

        blogCards.forEach(function (card) {
          var heading = card.querySelector('h2, h3, h4');
          var title = heading ? heading.textContent.toLowerCase() : '';
          var excerpt = card.querySelector('p') ? card.querySelector('p').textContent.toLowerCase() : '';
          if (title.includes(query) || excerpt.includes(query)) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });

        // Reset filter buttons
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        if (filterBtns[0]) filterBtns[0].classList.add('active');
      });
    }
  }

  /* ---------- Service Category Filters ---------- */
  function initServiceFilters() {
    var filterBtns = document.querySelectorAll('.service-filter-btn');
    var serviceCards = document.querySelectorAll('.service-filter-item');

    if (filterBtns.length === 0 || serviceCards.length === 0) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        var category = btn.getAttribute('data-filter');

        serviceCards.forEach(function (card) {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Product Category Filters ---------- */
  function initProductFilters() {
    var filterBtns = document.querySelectorAll('.product-filter-btn');
    var productCards = document.querySelectorAll('.product-filter-item');

    if (filterBtns.length === 0 || productCards.length === 0) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        var category = btn.getAttribute('data-filter');

        productCards.forEach(function (card) {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Marketing Packages Website Toggle ---------- */
  function initPackageWebsiteToggle() {
    var packagesSection = document.getElementById('packages');
    if (!packagesSection) return;

    var websiteCheckbox = document.getElementById('noWebsiteCheck');
    if (!websiteCheckbox) return;

    var modeElements = packagesSection.querySelectorAll('[data-with-website][data-no-website]');

    function setMode(includeWebsite) {
      packagesSection.classList.toggle('is-no-website', !includeWebsite);

      modeElements.forEach(function (el) {
        var text = el.getAttribute(includeWebsite ? 'data-with-website' : 'data-no-website');
        if (text !== null) el.textContent = text;
      });
    }

    setMode(websiteCheckbox.checked);

    websiteCheckbox.addEventListener('change', function () {
      setMode(this.checked);
    });
  }

  /* ---------- Testimonial Slider ---------- */
  function initTestimonialSlider() {
    var slider = document.querySelector('.testimonial-slider');
    if (!slider) return;

    var slides = slider.querySelectorAll('.testimonial-slide');
    var prevBtn = slider.querySelector('.testimonial-prev');
    var nextBtn = slider.querySelector('.testimonial-next');
    var dotsContainer = slider.querySelector('.testimonial-dots');

    if (slides.length === 0) return;

    var current = 0;
    var autoplayTimer;

    // Create dots
    if (dotsContainer) {
      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
        dot.addEventListener('click', function () { goTo(i); });
        dotsContainer.appendChild(dot);
      });
    }

    function goTo(index) {
      slides[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      slides[current].classList.add('testimonial-slide-in');

      // Remove animation class after it ends
      setTimeout(function () {
        slides[current].classList.remove('testimonial-slide-in');
      }, 500);

      updateDots();
      resetAutoplay();
    }

    function updateDots() {
      if (!dotsContainer) return;
      dotsContainer.querySelectorAll('.testimonial-dot').forEach(function (dot, i) {
        dot.classList.toggle('active', i === current);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });

    // Autoplay
    function startAutoplay() {
      autoplayTimer = setInterval(function () { goTo(current + 1); }, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayTimer);
      startAutoplay();
    }

    // Set first slide active
    slides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === 0);
    });

    startAutoplay();

    // Pause on hover
    slider.addEventListener('mouseenter', function () { clearInterval(autoplayTimer); });
    slider.addEventListener('mouseleave', startAutoplay);
  }

  /* ---------- GA4 / GTM Conversion & Engagement Tracking ---------- */
  function trackEvent(eventName, params) {
    if (typeof window === 'undefined') return;
    var payload = Object.assign({ event: eventName }, params || {});
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  }

  function initAnalyticsTracking() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a, button');
      if (!link) return;

      var href = link.getAttribute('href') || '';
      var label = (link.textContent || '').trim().slice(0, 80);

      if (href.indexOf('tel:') === 0) {
        trackEvent('phone_click', { event_category: 'contact', link_url: href, page_path: window.location.pathname });
      } else if (href.indexOf('mailto:') === 0) {
        trackEvent('email_click', { event_category: 'contact', link_url: href, page_path: window.location.pathname });
      } else if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp.com') !== -1) {
        trackEvent('whatsapp_click', { event_category: 'contact', link_url: href, page_path: window.location.pathname });
      } else if (link.classList.contains('btn-primary-custom') || link.classList.contains('btn-accent')) {
        trackEvent('cta_click', { event_category: 'engagement', link_text: label, link_url: href, page_path: window.location.pathname });
      }
    });
  }
})();
