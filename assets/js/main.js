/**
 * Top 5 Security and Bouncer Services - Main Client Script
 * Static site interactions: Quote forms (WhatsApp/Email dispatch),
 * Gallery filtering, Lightbox modal, Back-to-top, Active nav highlight.
 */

(function () {
  'use strict';

  const CONTACT_PHONE = '+919666000235';
  const CONTACT_EMAIL = 'top5services1@gmail.com';
  const WHATSAPP_NUMBER = '919666000235';

  document.addEventListener('DOMContentLoaded', () => {
    initBackToTop();
    initMobileDrawer();
    initQuoteForms();
    initGalleryFilter();
    initGalleryLightbox();
    initServicePreselection();
    updateCopyrightYear();
  });

  function initMobileDrawer() {
    const drawerEl = document.getElementById('mainNavbar');
    if (!drawerEl || typeof bootstrap === 'undefined') return;

    drawerEl.querySelectorAll('[data-bs-toggle="modal"], a[href^="#"]').forEach((el) => {
      el.addEventListener('click', () => {
        const instance = bootstrap.Offcanvas.getInstance(drawerEl);
        if (instance) instance.hide();
      });
    });
  }

  function updateCopyrightYear() {
    const yearEls = document.querySelectorAll('.js-current-year');
    const year = new Date().getFullYear();
    yearEls.forEach((el) => {
      el.textContent = year;
    });
  }

  function initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;

    const toggleVisibility = () => {
      if (window.scrollY > 320) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initServicePreselection() {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (!serviceParam) return;

    const selects = document.querySelectorAll('select[name="service"]');
    selects.forEach((select) => {
      for (const opt of select.options) {
        if (opt.value.toLowerCase() === serviceParam.toLowerCase()) {
          select.value = opt.value;
          break;
        }
      }
    });
  }

  /**
   * Static Quote / Contact Form Handler:
   * Validates inputs and gives the client immediate dispatch options
   * via WhatsApp or Email (mailto) without requiring a backend server.
   */
  function initQuoteForms() {
    const forms = document.querySelectorAll('.js-quote-form');
    forms.forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          return;
        }

        const data = new FormData(form);
        const name = (data.get('name') || '').toString().trim();
        const phone = (data.get('phone') || '').toString().trim();
        const email = (data.get('email') || '').toString().trim();
        const service = (data.get('service') || 'Security & Bouncer Inquiry').toString().trim();
        const location = (data.get('location') || 'Not specified').toString().trim();
        const duration = (data.get('duration') || 'Not specified').toString().trim();
        const guards = (data.get('guards') || 'Not specified').toString().trim();
        const message = (data.get('message') || '').toString().trim();

        const formattedText = [
          '*New Quote Request - Top 5 Security & Bouncer Services*',
          `Name: ${name}`,
          `Phone: ${phone}`,
          email ? `Email: ${email}` : null,
          `Service: ${service}`,
          `Location / Venue: ${location}`,
          duration !== 'Not specified' ? `Duration: ${duration}` : null,
          guards !== 'Not specified' ? `Personnel Needed: ${guards}` : null,
          message ? `Details: ${message}` : null,
        ]
          .filter(Boolean)
          .join('\n');

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedText)}`;
        const mailSubject = encodeURIComponent(`Quote Request: ${service} - ${name}`);
        const mailBody = encodeURIComponent(formattedText.replace(/\*/g, ''));
        const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;

        const feedbackBox = form.querySelector('.js-form-feedback');
        if (feedbackBox) {
          feedbackBox.innerHTML = `
            <div class="alert alert-success border-0 shadow-sm mt-3 mb-0" role="alert">
              <div class="d-flex align-items-start gap-2">
                <i class="bi bi-check-circle-fill fs-5 text-success"></i>
                <div>
                  <strong>Request Prepared!</strong> Send your quote details instantly to our 24/7 dispatch desk:
                  <div class="d-flex flex-wrap gap-2 mt-2">
                    <a href="${whatsappUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-success fw-semibold">
                      <i class="bi bi-whatsapp me-1"></i> Send via WhatsApp
                    </a>
                    <a href="${mailtoUrl}" class="btn btn-sm btn-navy fw-semibold">
                      <i class="bi bi-envelope-fill me-1"></i> Send via Email
                    </a>
                    <a href="tel:${CONTACT_PHONE}" class="btn btn-sm btn-outline-dark fw-semibold">
                      <i class="bi bi-telephone-fill me-1"></i> Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          `;
        }

        // Open WhatsApp directly for instant inquiry handoff if user clicked submit
        window.open(whatsappUrl, '_blank', 'noopener');
        form.classList.remove('was-validated');
      });
    });
  }

  /**
   * Filter gallery cards by category (all, bouncers, security, events)
   */
  function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const items = document.querySelectorAll('.gallery-item');
    if (!filterButtons.length || !items.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        items.forEach((item) => {
          const category = item.getAttribute('data-category') || '';
          if (filter === 'all' || category.split(' ').includes(filter)) {
            item.classList.remove('d-none');
          } else {
            item.classList.add('d-none');
          }
        });
      });
    });
  }

  /**
   * Lightbox modal preview for gallery photos
   */
  function initGalleryLightbox() {
    const lightboxModalEl = document.getElementById('galleryLightboxModal');
    if (!lightboxModalEl || typeof bootstrap === 'undefined') return;

    const modal = new bootstrap.Modal(lightboxModalEl);
    const modalImg = document.getElementById('lightboxImage');
    const modalTitle = document.getElementById('lightboxTitle');
    const modalCategory = document.getElementById('lightboxCategory');

    document.querySelectorAll('.gallery-tile[data-img]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const src = tile.getAttribute('data-img');
        const title = tile.getAttribute('data-title') || 'Top 5 Field Operations';
        const cat = tile.getAttribute('data-cat') || 'Operations';

        if (modalImg) modalImg.src = src;
        if (modalTitle) modalTitle.textContent = title;
        if (modalCategory) modalCategory.textContent = cat;
        modal.show();
      });
    });
  }
})();
