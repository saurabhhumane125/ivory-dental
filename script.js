/* IVORY DENTAL v3 — Hamburger menu, form with treatment, sticky CTA */
(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var hero = document.getElementById('hero');
  var stickyCta = document.getElementById('sticky-cta');
  var mapContainer = document.getElementById('map-container');
  var mapPlaceholder = document.getElementById('map-placeholder');
  var bookingForm = document.getElementById('booking-form');
  var hamburger = document.getElementById('nav-hamburger');
  var mobileMenu = document.getElementById('nav-mobile-menu');

  // Nav shadow on scroll
  var ticking = false;
  function updateNav() {
    nav.classList.toggle('nav--scrolled', window.scrollY > 10);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(updateNav); ticking = true; }
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('nav__hamburger--open');
      mobileMenu.classList.toggle('nav__mobile-menu--open');
    });
    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('nav__hamburger--open');
        mobileMenu.classList.remove('nav__mobile-menu--open');
      });
    });
  }

  // Sticky CTA — show after scrolling past hero
  if (stickyCta && hero && 'IntersectionObserver' in window) {
    var heroObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (window.innerWidth < 768) {
          stickyCta.classList.toggle('sticky-cta--visible', !entry.isIntersecting);
          stickyCta.setAttribute('aria-hidden', entry.isIntersecting ? 'true' : 'false');
        } else {
          stickyCta.classList.remove('sticky-cta--visible');
        }
      });
    }, { threshold: 0, rootMargin: '-64px 0px 0px 0px' });
    heroObs.observe(hero);

    var resizeT;
    window.addEventListener('resize', function () {
      clearTimeout(resizeT);
      resizeT = setTimeout(function () {
        if (window.innerWidth >= 768) stickyCta.classList.remove('sticky-cta--visible');
      }, 100);
    }, { passive: true });
  }

  // Lazy load Google Map
  if (mapContainer && 'IntersectionObserver' in window) {
    var mapLoaded = false;
    var mapObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !mapLoaded) {
          mapLoaded = true;
          loadMap();
          mapObs.unobserve(mapContainer);
        }
      });
    }, { threshold: 0, rootMargin: '200px' });
    mapObs.observe(mapContainer);
  }

  function loadMap() {
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.0!2d73.1305!3d19.2403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDE0JzI1LjEiTiA3M8KwMDcnNDkuOCJF!5e0!3m2!1sen!2sin!4v1700000000000';
    iframe.width = '100%'; iframe.height = '100%';
    iframe.style.border = '0'; iframe.allowFullscreen = true;
    iframe.loading = 'lazy'; iframe.title = 'Ivory Dental Clinic on Google Maps';
    if (mapPlaceholder) mapPlaceholder.style.display = 'none';
    mapContainer.appendChild(iframe);
  }

  // Booking form -> WhatsApp with treatment
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('booking-name').value.trim();
      var phone = document.getElementById('booking-phone').value.trim();
      var treatment = document.getElementById('booking-treatment').value;
      var time = document.getElementById('booking-time').value;
      if (!name || !phone || !treatment || !time) return;

      var msg = 'Hi, I\'d like to book an appointment at Ivory Dental.\n\n' +
        'Name: ' + name + '\nPhone: ' + phone + '\nTreatment: ' + treatment + '\nPreferred Time: ' + time;
      window.open('https://wa.me/917977184633?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }

  // Carousel touch pause
  var carousel = document.getElementById('carousel');
  if (carousel) {
    var track = carousel.querySelector('.carousel__track');
    if (track) {
      track.addEventListener('touchstart', function () {
        track.style.animationPlayState = 'paused';
      }, { passive: true });
      track.addEventListener('touchend', function () {
        setTimeout(function () { track.style.animationPlayState = 'running'; }, 3000);
      }, { passive: true });
    }
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        var top = el.getBoundingClientRect().top + window.pageYOffset - (nav ? nav.offsetHeight : 0);
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
})();
