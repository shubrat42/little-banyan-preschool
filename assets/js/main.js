/* Little Banyan – page interactions */
(function () {
  'use strict';

  function $(selector, context) { return (context || document).querySelector(selector); }
  function $$(selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); }
  function prefersReducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  var drawer, drawerOverlay, navToggle;
  var modal, modalDialog, modalForm, modalSuccess;
  var modalLastTrigger = null;
  var modalSubmitted = false;

  /* ---------- Helpers ---------- */
  function trapFocus(container, event) {
    var focusables = $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (!container.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
      return;
    }
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Mobile drawer ---------- */
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawerOverlay.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.classList.add('nav-open');
    window.setTimeout(function () { var btn = $('.icon-btn', drawer); if (btn) btn.focus(); }, 80);
  }

  function closeDrawer(returnFocus) {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawerOverlay.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.classList.remove('nav-open');
    if (returnFocus !== false) navToggle.focus();
  }

  function initDrawer() {
    navToggle = $('#nav-toggle');
    drawer = $('#mobile-drawer');
    drawerOverlay = $('#drawer-overlay');
    if (!navToggle || !drawer) return;
    navToggle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    $$('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', function () { closeDrawer(); });
    });
    $$('a', drawer).forEach(function (link) {
      link.addEventListener('click', function () { closeDrawer(false); });
    });
  }

  /* ---------- Enquiry modal ---------- */
  function openEnquiry(program) {
    if (!modal) return;
    if (drawer && drawer.classList.contains('is-open')) closeDrawer(false);
    modalForm.reset();
    clearFormErrors(modalForm);
    modalForm.hidden = false;
    modalSuccess.hidden = true;
    modalSubmitted = false;
    var submit = $('button[type="submit"]', modalForm);
    if (submit) submit.disabled = false;

    if (program) {
      var select = $('#q-program');
      if (select) {
        var match = $$('option', select).filter(function (opt) { return opt.value === program; })[0];
        if (match) select.value = program;
      }
    }

    modalLastTrigger = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    window.setTimeout(function () { modalDialog.focus(); }, 60);
  }

  function closeEnquiry() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (modalSubmitted) {
      modalForm.reset();
      clearFormErrors(modalForm);
      modalForm.hidden = false;
      modalSuccess.hidden = true;
      modalSubmitted = false;
    }
    if (modalLastTrigger && typeof modalLastTrigger.focus === 'function') {
      modalLastTrigger.focus();
    }
  }

  function initModal() {
    modal = $('#enquiry-modal');
    if (!modal) return;
    modalDialog = $('.modal__dialog', modal);
    modalForm = $('#quick-enquiry-form', modal);
    modalSuccess = $('.form-success', modal);
    $$('[data-close-modal]', modal).forEach(function (el) {
      el.addEventListener('click', closeEnquiry);
    });
  }

  function initEnquiryTriggers() {
    document.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('[data-open-enquiry]') : null;
      if (!trigger) return;
      event.preventDefault();
      openEnquiry(trigger.getAttribute('data-program') || '');
    });
  }

  /* ---------- Forms ---------- */
  function normalizePhone(value) {
    var digits = String(value || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
    if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
    return digits;
  }

  function validateField(field) {
    var rule = field.getAttribute('data-validate');
    var value = (field.value || '').trim();
    var message = '';

    if (rule === 'name') {
      if (value.length < 2) message = 'Please enter at least 2 characters.';
    } else if (rule === 'phone') {
      if (!/^[6-9]\d{9}$/.test(normalizePhone(value))) message = 'Enter a valid 10-digit Indian mobile number.';
    } else if (rule === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = 'Enter a valid email address, like name@example.com.';
    } else if (rule === 'select') {
      if (!value) message = 'Please choose an option.';
    } else if (rule === 'consent') {
      if (!field.checked) message = 'Please tick this box so we can contact you.';
    }
    return message;
  }

  function setFieldError(field, message) {
    var wrap = field.closest('.field');
    if (!wrap) return;
    wrap.classList.add('has-error');
    var error = $('.field__error', wrap);
    if (error) {
      error.textContent = message;
      if (error.id) field.setAttribute('aria-describedby', error.id);
    }
    field.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(field) {
    var wrap = field.closest('.field');
    if (!wrap) return;
    wrap.classList.remove('has-error');
    var error = $('.field__error', wrap);
    if (error) error.textContent = '';
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }

  function clearFormErrors(form) {
    $$('[data-validate]', form).forEach(clearFieldError);
    var alert = $('.form-alert', form);
    if (alert) {
      alert.classList.remove('is-visible');
      alert.textContent = '';
    }
  }

  function validateForm(form) {
    var fields = $$('[data-validate]', form);
    var firstInvalid = null;
    fields.forEach(function (field) {
      var message = validateField(field);
      if (message) {
        setFieldError(field, message);
        if (!firstInvalid) firstInvalid = field;
      } else {
        clearFieldError(field);
      }
    });

    var alert = $('.form-alert', form);
    if (firstInvalid) {
      if (alert) {
        alert.textContent = 'Please check the highlighted fields and try again.';
        alert.classList.add('is-visible');
      }
      firstInvalid.focus();
      if (firstInvalid.scrollIntoView) firstInvalid.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
      return false;
    }
    if (alert) {
      alert.classList.remove('is-visible');
      alert.textContent = '';
    }
    return true;
  }

  function setSuccessText(root, key, value) {
    $$('[data-success-' + key + ']', root).forEach(function (el) { el.textContent = value; });
  }

  function fillSuccess(form, data) {
    var success = form.parentNode.querySelector('.form-success');
    if (!success) return;
    var fullName = String(data.get('parentName') || '').trim();
    var firstName = fullName.split(/\s+/)[0] || 'parent';
    var phone = normalizePhone(data.get('phone'));
    var program = String(data.get('program') || '').trim();
    var childName = String(data.get('childName') || '').trim() || 'your child';
    var ref = 'LB-2027-' + String(Math.floor(100 + Math.random() * 900));

    setSuccessText(success, 'name', firstName);
    setSuccessText(success, 'child', childName);
    setSuccessText(success, 'phone', '+91 ' + phone);
    setSuccessText(success, 'ref', ref);
    setSuccessText(success, 'program', (!program || program.toLowerCase().indexOf('not sure') === 0) ? 'our programs' : program);

    form.hidden = true;
    success.hidden = false;
    if (form.id === 'quick-enquiry-form') modalSubmitted = true;
    success.setAttribute('tabindex', '-1');
    success.focus({ preventScroll: true });
    if (success.scrollIntoView) success.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
  }

  function initForms() {
    $$('form[data-form]').forEach(function (form) {
      var submit = $('button[type="submit"]', form);
      var originalLabel = submit ? submit.innerHTML : '';

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!validateForm(form)) return;

        // Honeypot check for bots.
        var honey = form.querySelector('input[name="website"]');
        if (honey && honey.value) return;

        var data = new FormData(form);
        if (submit) {
          submit.disabled = true;
          submit.innerHTML = 'Sending…';
        }

        window.setTimeout(function () {
          fillSuccess(form, data);
          if (submit) {
            submit.disabled = false;
            submit.innerHTML = originalLabel;
          }
        }, 450);
      });

      function revalidate(event) {
        var field = event.target;
        if (!field.matches || !field.matches('[data-validate]')) return;
        var wrap = field.closest('.field');
        if (!wrap || !wrap.classList.contains('has-error')) return;
        var message = validateField(field);
        if (message) setFieldError(field, message); else clearFieldError(field);
      }
      form.addEventListener('input', revalidate);
      form.addEventListener('change', revalidate);
    });

    $$('[data-form-reset]').forEach(function (button) {
      button.addEventListener('click', function () {
        var wrapper = button.closest('.form-wrap') || button.closest('.modal__dialog');
        if (!wrapper) return;
        var form = $('form[data-form]', wrapper);
        var success = $('.form-success', wrapper);
        if (!form) return;
        form.reset();
        clearFormErrors(form);
        var submit = $('button[type="submit"]', form);
        if (submit) submit.disabled = false;
        if (success) success.hidden = true;
        form.hidden = false;
        var first = $('input, select, textarea', form);
        if (first) first.focus();
      });
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    $$('[data-tab-group]').forEach(function (group) {
      var tabs = $$('[data-tab]', group);
      var panels = $$('[data-panel]', group);
      var images = $$('[data-tab-image]', group);
      if (!tabs.length) return;

      function activate(index, moveFocus) {
        index = (index + tabs.length) % tabs.length;
        var name = tabs[index].getAttribute('data-tab');
        tabs.forEach(function (tab, i) {
          var active = i === index;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
          tab.setAttribute('tabindex', active ? '0' : '-1');
        });
        panels.forEach(function (panel) {
          var active = panel.getAttribute('data-panel') === name;
          panel.classList.toggle('is-active', active);
          panel.hidden = !active;
        });
        images.forEach(function (image) {
          image.classList.toggle('is-active', image.getAttribute('data-tab-image') === name);
        });
        if (moveFocus) tabs[index].focus();
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () { activate(index, false); });
        tab.addEventListener('keydown', function (event) {
          if (event.key === 'ArrowRight') { event.preventDefault(); activate(index + 1, true); }
          else if (event.key === 'ArrowLeft') { event.preventDefault(); activate(index - 1, true); }
          else if (event.key === 'Home') { event.preventDefault(); activate(0, true); }
          else if (event.key === 'End') { event.preventDefault(); activate(tabs.length - 1, true); }
        });
      });
    });
  }

  /* ---------- Accordions ---------- */
  function initAccordions() {
    $$('.accordion').forEach(function (accordion) {
      var items = $$('.accordion__item', accordion);
      items.forEach(function (item) {
        var trigger = $('.accordion__trigger', item);
        var panel = $('.accordion__panel', item);
        if (!trigger || !panel) return;

        trigger.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          items.forEach(function (other) {
            other.classList.remove('is-open');
            var otherTrigger = $('.accordion__trigger', other);
            var otherPanel = $('.accordion__panel', other);
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
            if (otherPanel) otherPanel.inert = true;
          });
          if (!isOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            panel.inert = false;
          }
        });
      });
    });
  }

  /* ---------- Testimonials ---------- */
  function initTestimonials() {
    $$('[data-testimonial-slider]').forEach(function (root) {
      var slides = $$('.testimonial-slide', root);
      var dots = $$('[data-slider-dot]', root);
      var prev = $('[data-slider-prev]', root);
      var next = $('[data-slider-next]', root);
      if (!slides.length) return;
      var index = 0;

      function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach(function (slide, n) {
          var active = n === index;
          slide.classList.toggle('is-active', active);
          slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        dots.forEach(function (dot, n) {
          var active = n === index;
          dot.classList.toggle('is-active', active);
          if (active) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
        });
      }

      if (prev) prev.addEventListener('click', function () { show(index - 1); });
      if (next) next.addEventListener('click', function () { show(index + 1); });
      dots.forEach(function (dot, n) {
        dot.addEventListener('click', function () { show(n); });
      });
      show(0);
    });
  }

  /* ---------- Gallery + lightbox ---------- */
  function initGallery() {
    var gallery = $('[data-gallery]');
    var lightbox = $('#lightbox');
    if (!gallery || !lightbox) return;

    var filterWrap = $('.gallery-filters') || document;
    var filterButtons = $$('[data-filter]', filterWrap);
    var items = $$('.gallery__item', gallery);
    var lightboxImg = $('#lightbox-img');
    var lightboxTitle = $('#lightbox-title');
    var lightboxCaption = $('#lightbox-caption');
    var lightboxTag = $('#lightbox-tag');
    var lightboxCount = $('#lightbox-count');
    var lightboxDialog = $('.lightbox__dialog', lightbox);
    var visibleItems = [];
    var current = 0;
    var lastTrigger = null;

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');
        filterButtons.forEach(function (btn) {
          var active = btn === button;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        items.forEach(function (item) {
          var show = filter === 'all' || item.getAttribute('data-category') === filter;
          item.hidden = !show;
        });
      });
    });

    function renderLightbox() {
      var item = visibleItems[current];
      if (!item) return;
      var img = $('img', item);
      lightboxImg.src = item.getAttribute('data-full') || img.getAttribute('src');
      lightboxImg.alt = img.getAttribute('alt') || '';
      lightboxTitle.textContent = item.getAttribute('data-title') || '';
      lightboxCaption.textContent = item.getAttribute('data-caption') || '';
      lightboxTag.textContent = item.getAttribute('data-label') || '';
      lightboxCount.textContent = (current + 1) + ' of ' + visibleItems.length;
    }

    function openLightbox(item) {
      visibleItems = items.filter(function (entry) { return !entry.hidden; });
      current = visibleItems.indexOf(item);
      if (current < 0) current = 0;
      lastTrigger = item;
      renderLightbox();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      window.setTimeout(function () { lightboxDialog.focus(); }, 60);
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
      if (lastTrigger) lastTrigger.focus();
    }

    function step(direction) {
      if (!visibleItems.length) return;
      current = (current + direction + visibleItems.length) % visibleItems.length;
      renderLightbox();
    }

    items.forEach(function (item) {
      item.addEventListener('click', function () { openLightbox(item); });
    });
    $$('[data-lightbox-close]', lightbox).forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
    var prev = $('[data-lightbox-prev]', lightbox);
    var next = $('[data-lightbox-next]', lightbox);
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });

    document.addEventListener('keydown', function (event) {
      if (lightbox.classList.contains('is-open')) {
        if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); }
        else if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
        else if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
        else if (event.key === 'Tab') { trapFocus(lightboxDialog, event); }
      }
    });

    window.LB_LIGHTBOX = { close: closeLightbox };
  }

  /* ---------- Global keys, header state, back-to-top, visit preset ---------- */
  function initGlobal() {
    var header = $('.site-header');
    var topButton = $('#back-to-top');

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topButton) topButton.classList.toggle('is-visible', y > 560);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topButton) {
      topButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
    }

    document.addEventListener('keydown', function (event) {
      var lightbox = $('#lightbox');
      if (lightbox && lightbox.classList.contains('is-open')) return; // handled by gallery keys

      if (modal && modal.classList.contains('is-open')) {
        if (event.key === 'Escape') { event.preventDefault(); closeEnquiry(); }
        else if (event.key === 'Tab') { trapFocus(modalDialog, event); }
        return;
      }
      if (drawer && drawer.classList.contains('is-open')) {
        if (event.key === 'Escape') { event.preventDefault(); closeDrawer(); }
        else if (event.key === 'Tab') { trapFocus(drawer, event); }
      }
    });

    // Pre-select "Book a campus visit" when arriving from a Book a Visit button.
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get('enquiry') === 'visit') {
        var typeSelect = $('#f-type');
        if (typeSelect) typeSelect.value = 'visit';
      }
      if (params.get('program')) {
        var programSelect = $('#f-program');
        if (programSelect) {
          var wanted = params.get('program');
          $$('option', programSelect).forEach(function (opt) { if (opt.value === wanted) programSelect.value = wanted; });
        }
      }
    } catch (err) { /* older browsers: no preset, form still works */ }
  }

  function init() {
    initDrawer();
    initModal();
    initEnquiryTriggers();
    initForms();
    initTabs();
    initAccordions();
    initTestimonials();
    initGallery();
    initGlobal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
