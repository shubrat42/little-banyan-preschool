/* Little Banyan – shared components, icons, header, footer and enquiry modal */
(function () {
  'use strict';

  var SITE = {
    name: 'Little Banyan',
    phoneDisplay: '+91 80 4712 3456',
    phoneHref: 'tel:+918047123456',
    mobileDisplay: '+91 98450 12345',
    mobileHref: 'tel:+919845012345',
    whatsapp: 'https://wa.me/919845012345?text=Hello%20Little%20Banyan%2C%20I%20would%20like%20to%20know%20more%20about%20admissions.',
    email: 'hello@littlebanyan.in',
    admissionsEmail: 'admissions@littlebanyan.in',
    address: 'No. 42, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12th+Main+Road+Indiranagar+Bengaluru+560038',
    visitHref: 'admissions-contact.html?enquiry=visit#enquiry'
  };

  var NAV = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About Us', href: 'about.html' },
    { id: 'programs', label: 'Programs', href: 'programs.html' },
    { id: 'teachers', label: 'Teachers & Activities', href: 'teachers-activities.html' },
    { id: 'admissions', label: 'Admissions & Contact', href: 'admissions-contact.html' }
  ];

  var ICONS = {
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
    'arrow-up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
    'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'check': '<path d="m5 12 4.5 4.5L19 7"/>',
    'star': '<path d="m12 2.6 2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.05 1.1-6.5-4.7-4.6 6.5-.95L12 2.6Z" fill="currentColor" stroke="none"/>',
    'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'close': '<path d="M6 6l12 12M18 6 6 18"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 6-6 6 6 6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    'book': '<path d="M2 4h7a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z"/><path d="M22 4h-7a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h8Z"/>',
    'palette': '<path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a2 2 0 0 1 0-4h2.5A5.5 5.5 0 0 0 21 6.5 9 9 0 0 0 12 3Z"/><circle cx="7.6" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="10" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none"/>',
    'music': '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    'heart': '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    'leaf': '<path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 16-10 16"/><path d="M4 21c3-5 7-8 12-10"/>',
    'sprout': '<path d="M12 21v-9"/><path d="M12 12C12 7 8 5 4 5c0 4 3 7 8 7Z"/><path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7Z"/>',
    'bus': '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10H4Z"/><path d="M4 12h16M8 16v3M16 16v3"/><circle cx="7.5" cy="16" r=".8" fill="currentColor"/><circle cx="16.5" cy="16" r=".8" fill="currentColor"/>',
    'sparkles': '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3ZM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>',
    'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    'calendar': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    'zoom': '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>',
    'chat': '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.2-5.6A8.4 8.4 0 1 1 21 11.5Z"/><path d="M8.5 9.5c0 3 2 5 5 5"/>',
    'instagram': '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none"/>',
    'facebook': '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/>',
    'youtube': '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/>'
  };

  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  function injectSprite() {
    var symbols = Object.keys(ICONS).map(function (key) {
      return '<symbol id="i-' + key + '" viewBox="0 0 24 24">' + ICONS[key] + '</symbol>';
    }).join('');
    var holder = document.createElement('div');
    holder.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite" aria-hidden="true" focusable="false">' + symbols + '</svg>';
    document.body.insertBefore(holder.firstChild, document.body.firstChild);
  }

  function brandMark() {
    return '' +
      '<svg class="brand__mark" viewBox="0 0 56 56" aria-hidden="true" focusable="false">' +
        '<circle cx="40" cy="14" r="7" fill="#FFD25A"/>' +
        '<path d="M28 47V30" stroke="#385469" stroke-width="4.6" stroke-linecap="round"/>' +
        '<path d="M28 36c-5-1-8-4-9-8M28 39c5-1 8-4 9-8" stroke="#385469" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
        '<path d="M11 23c0-8 7-13 17-13s17 5 17 13c0 4.4-3.4 7.6-7.8 7.6H18.8C14.4 30.6 11 27.4 11 23Z" fill="#F39F5F"/>' +
        '<path d="M14.5 22.5C15.5 17.5 19 14 23 12.5" stroke="#43A574" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<path d="M21.5 44c0 1.6 1.3 2.9 2.9 2.9M34.5 44c0 1.6-1.3 2.9-2.9 2.9" stroke="#385469" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '</svg>';
  }

  function brandHTML() {
    return '<a class="brand" href="index.html" aria-label="Little Banyan Preschool and Kindergarten – Home">' +
      brandMark() +
      '<span class="brand__text"><span class="brand__name">Little <em>Banyan</em></span><span class="brand__tag">Preschool &amp; Kindergarten</span></span>' +
    '</a>';
  }

  function headerHTML(page) {
    var links = NAV.map(function (item) {
      var current = item.id === page ? ' aria-current="page"' : '';
      return '<li><a href="' + item.href + '"' + current + '>' + item.label + '</a></li>';
    }).join('');

    return '' +
      '<img class="site-header__bg" src="assets/images/deco/top-bar.png" alt="" aria-hidden="true">' +
      '<div class="container header-inner">' +
        brandHTML() +
        '<nav class="main-nav" aria-label="Primary navigation"><ul>' + links + '</ul></nav>' +
        '<div class="header-actions">' +
          '<button type="button" class="btn btn--primary btn--sm header-cta" data-open-enquiry>Enquire Now ' + icon('arrow-right') + '</button>' +
          '<button type="button" class="nav-toggle" id="nav-toggle" aria-label="Open navigation menu" aria-controls="mobile-drawer" aria-expanded="false">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
        '</div>' +
      '</div>';
  }

  function drawerHTML(page) {
    var links = NAV.map(function (item) {
      var current = item.id === page ? ' aria-current="page"' : '';
      return '<li><a href="' + item.href + '"' + current + '>' + item.label + icon('arrow-right') + '</a></li>';
    }).join('');

    return '' +
      '<div class="drawer-overlay" id="drawer-overlay" data-close-drawer></div>' +
      '<aside class="mobile-drawer" id="mobile-drawer" aria-hidden="true" aria-label="Mobile navigation">' +
        '<div class="mobile-drawer__top">' + brandHTML() +
          '<button type="button" class="icon-btn" data-close-drawer aria-label="Close navigation menu">' + icon('close') + '</button>' +
        '</div>' +
        '<nav class="mobile-drawer__nav" aria-label="Mobile primary navigation"><ul>' + links + '</ul></nav>' +
        '<div class="mobile-drawer__contact">' +
          '<span class="mobile-drawer__label">Talk to our admissions team</span>' +
          '<a href="' + SITE.phoneHref + '">' + icon('phone') + SITE.phoneDisplay + '</a>' +
          '<a href="mailto:' + SITE.email + '">' + icon('mail') + SITE.email + '</a>' +
          '<span class="mobile-drawer__hours">' + icon('clock') + 'Mon–Fri, 8:00 AM – 4:30 PM</span>' +
        '</div>' +
        '<button type="button" class="btn btn--primary btn--block" data-open-enquiry>Enquire Now ' + icon('arrow-right') + '</button>' +
      '</aside>';
  }

  function footerHTML() {
    var quickLinks = NAV.map(function (item) {
      return '<li><a href="' + item.href + '">' + item.label + '</a></li>';
    }).join('');

    return '' +
      '<img class="site-footer__wave" src="assets/images/deco/footer-top.png" alt="" aria-hidden="true">' +
      '<div class="site-footer__main">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-col footer-brand">' +
              brandHTML() +
              '<p>A warm, play-filled preschool and kindergarten in Indiranagar, Bengaluru. Since 2011, we have helped little children take their first confident steps into school — with stories, songs, messy play and a lot of love.</p>' +
              '<div class="footer-social" aria-label="Follow Little Banyan">' +
                '<a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Little Banyan on Instagram">' + icon('instagram') + '</a>' +
                '<a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Little Banyan on Facebook">' + icon('facebook') + '</a>' +
                '<a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="Little Banyan on YouTube">' + icon('youtube') + '</a>' +
                '<a href="' + SITE.whatsapp + '" target="_blank" rel="noopener" aria-label="Chat with Little Banyan on WhatsApp">' + icon('chat') + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h3 class="footer-title">Quick Links</h3>' +
              '<ul class="footer-links">' + quickLinks + '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h3 class="footer-title">Our Programs</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="programs.html#playgroup">Playgroup</a></li>' +
                '<li><a href="programs.html#nursery">Nursery</a></li>' +
                '<li><a href="programs.html#junior-kg">Junior KG</a></li>' +
                '<li><a href="programs.html#senior-kg">Senior KG</a></li>' +
                '<li><a href="programs.html#daycare">Daycare &amp; Extended Care</a></li>' +
              '</ul>' +
              '<ul class="footer-links footer-links--spaced">' +
                '<li><a href="' + SITE.visitHref + '">Book a Campus Visit</a></li>' +
                '<li><a href="admissions-contact.html#enquiry">Admission Enquiry</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h3 class="footer-title">Visit Our Campuses</h3>' +
              '<div class="campus-card">' +
                '<span class="campus-card__icon">' + icon('map-pin') + '</span>' +
                '<div><strong>Indiranagar — Main Campus</strong>' +
                '<p>' + SITE.address + '</p>' +
                '<a href="' + SITE.phoneHref + '">' + SITE.phoneDisplay + '</a></div>' +
              '</div>' +
              '<div class="campus-card">' +
                '<span class="campus-card__icon">' + icon('sprout') + '</span>' +
                '<div><strong>HSR Layout — Extension Campus</strong>' +
                '<p>No. 18, 27th Main Road, Sector 2, HSR Layout, Bengaluru, Karnataka 560102</p>' +
                '<span class="campus-card__note">Visits by appointment</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<p>&copy; <span data-year>2026</span> Little Banyan Preschool &amp; Kindergarten. All rights reserved.</p>' +
            '<p>Indiranagar &amp; HSR Layout, Bengaluru &middot; Admissions 2027–28 now open</p>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function modalHTML() {
    return '' +
      '<div class="modal" id="enquiry-modal" aria-hidden="true">' +
        '<div class="modal__overlay" data-close-modal></div>' +
        '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-title" tabindex="-1">' +
          '<button type="button" class="modal__close" data-close-modal aria-label="Close enquiry form">' + icon('close') + '</button>' +
          '<div class="modal__head">' +
            '<span class="eyebrow">Admissions 2027–28</span>' +
            '<h2 id="enquiry-modal-title">Let’s Start With a Hello</h2>' +
            '<p>Share a few details and our admissions team will call you within one working day.</p>' +
          '</div>' +
          '<form class="form" id="quick-enquiry-form" data-form novalidate>' +
            '<div class="form-alert" role="alert"></div>' +
            '<div class="form-grid">' +
              '<div class="field">' +
                '<label for="q-name">Parent’s full name <span class="req" aria-hidden="true">*</span></label>' +
                '<input class="input" type="text" id="q-name" name="parentName" placeholder="e.g. Priya Sharma" autocomplete="name" data-validate="name" required>' +
                '<span class="field__error" id="q-name-error"></span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="q-phone">Mobile number <span class="req" aria-hidden="true">*</span></label>' +
                '<input class="input" type="tel" id="q-phone" name="phone" placeholder="10-digit mobile number" inputmode="numeric" autocomplete="tel" data-validate="phone" required>' +
                '<span class="field__error" id="q-phone-error"></span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="q-child">Child’s name <span class="req" aria-hidden="true">*</span></label>' +
                '<input class="input" type="text" id="q-child" name="childName" placeholder="Your little one’s name" data-validate="name" required>' +
                '<span class="field__error" id="q-child-error"></span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="q-program">Program of interest <span class="req" aria-hidden="true">*</span></label>' +
                '<select class="input select" id="q-program" name="program" data-validate="select" required>' +
                  '<option value="">Select a program</option>' +
                  '<option value="Playgroup">Playgroup (1.5–2.5 yrs)</option>' +
                  '<option value="Nursery">Nursery (2.5–3.5 yrs)</option>' +
                  '<option value="Junior KG">Junior KG (3.5–4.5 yrs)</option>' +
                  '<option value="Senior KG">Senior KG (4.5–5.5 yrs)</option>' +
                  '<option value="Daycare &amp; Extended Care">Daycare &amp; Extended Care</option>' +
                  '<option value="Not sure yet">Not sure yet — please guide us</option>' +
                '</select>' +
                '<span class="field__error" id="q-program-error"></span>' +
              '</div>' +
              '<div class="field field--full">' +
                '<label for="q-message">Anything you’d like us to know? <span class="optional">(optional)</span></label>' +
                '<textarea class="input textarea" id="q-message" name="message" rows="2" placeholder="Your child’s age, preferred start month, or a question for us"></textarea>' +
              '</div>' +
              '<div class="field field--full field--check">' +
                '<label class="checkbox-field" for="q-consent">' +
                  '<input type="checkbox" id="q-consent" name="consent" data-validate="consent" required>' +
                  '<span>I agree to be contacted by Little Banyan about this enquiry. <span class="req" aria-hidden="true">*</span></span>' +
                '</label>' +
                '<span class="field__error" id="q-consent-error"></span>' +
              '</div>' +
            '</div>' +
            '<button type="submit" class="btn btn--primary btn--block">Send Enquiry ' + icon('arrow-right') + '</button>' +
            '<p class="form-note">' + icon('shield') + ' Your details stay private. We never share them with third parties.</p>' +
          '</form>' +
          '<div class="form-success" hidden>' +
            '<span class="form-success__icon">' + icon('check') + '</span>' +
            '<h3>Thank you, <span data-success-name>parent</span>!</h3>' +
            '<p>We have noted your interest in <strong data-success-program>our programs</strong> for <strong data-success-child>your child</strong>.</p>' +
            '<p>Our admissions team will call you on <strong data-success-phone>your mobile number</strong> within one working day. Your reference number is <strong data-success-ref>LB-0000</strong>.</p>' +
            '<div class="form-success__actions">' +
              '<a class="btn btn--navy" href="' + SITE.phoneHref + '">' + icon('phone') + ' Call Admissions</a>' +
              '<button type="button" class="btn btn--outline" data-close-modal>Close</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function lightboxHTML() {
    return '' +
      '<div class="lightbox" id="lightbox" aria-hidden="true">' +
        '<div class="lightbox__overlay" data-lightbox-close></div>' +
        '<div class="lightbox__dialog" role="dialog" aria-modal="true" aria-label="School photo gallery" tabindex="-1">' +
          '<button type="button" class="lightbox__close" data-lightbox-close aria-label="Close photo gallery">' + icon('close') + '</button>' +
          '<button type="button" class="lightbox__nav lightbox__nav--prev" data-lightbox-prev aria-label="Previous photo">' + icon('chevron-left') + '</button>' +
          '<figure class="lightbox__figure">' +
            '<img id="lightbox-img" alt="">' +
            '<figcaption><span class="lightbox__tag" id="lightbox-tag"></span><strong id="lightbox-title"></strong><p id="lightbox-caption"></p><span class="lightbox__count" id="lightbox-count"></span></figcaption>' +
          '</figure>' +
          '<button type="button" class="lightbox__nav lightbox__nav--next" data-lightbox-next aria-label="Next photo">' + icon('chevron-right') + '</button>' +
        '</div>' +
      '</div>';
  }

  function init() {
    injectSprite();
    var page = document.body.getAttribute('data-page') || 'home';

    var header = document.querySelector('[data-site-header]');
    if (header) {
      header.className = 'site-header';
      header.innerHTML = headerHTML(page);
    }

    var footer = document.querySelector('[data-site-footer]');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML = footerHTML();
    }

    // Drawer, modal and lightbox containers
    var extras = document.createElement('div');
    extras.innerHTML = drawerHTML(page) + modalHTML() + lightboxHTML();
    while (extras.firstChild) document.body.appendChild(extras.firstChild);

    // Back to top button
    var topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'back-to-top';
    topBtn.id = 'back-to-top';
    topBtn.setAttribute('aria-label', 'Back to top');
    topBtn.innerHTML = icon('arrow-up');
    document.body.appendChild(topBtn);

    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  window.LB = {
    site: SITE,
    icon: icon,
    brandMark: brandMark
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
