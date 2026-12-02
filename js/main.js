/* ============================================================
   Darussalam Islamic Academy — Main JavaScript
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Helpers ---------- */
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => {
    const pre = $('#preloader');
    if (pre) {
      setTimeout(() => pre.classList.add('hidden'), 400);
      setTimeout(() => { pre.style.display = 'none'; }, 1000);
    }
  });

  /* ---------- Current Year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header Scroll ---------- */
  const header = $('#header');
  const backTop = $('#backToTop');
  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (backTop) backTop.classList.toggle('visible', y > 500);
    updateActiveNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Menu ---------- */
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  const mobileOverlay = $('#mobileOverlay');
  const mobileClose = $('#mobileClose');

  function openMobile() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('active');
    mobileOverlay.classList.add('active');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeMobile() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  hamburger?.addEventListener('click', () => {
    mobileMenu.classList.contains('active') ? closeMobile() : openMobile();
  });
  mobileClose?.addEventListener('click', closeMobile);
  mobileOverlay?.addEventListener('click', closeMobile);
  $$('.mobile-link').forEach(l => l.addEventListener('click', closeMobile));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu?.classList.contains('active')) closeMobile();
  });

  /* ---------- Search Overlay ---------- */
  const searchToggle = $('#searchToggle');
  const searchOverlay = $('#searchOverlay');
  const searchClose = $('#searchClose');
  function openSearch() {
    searchOverlay.classList.add('active');
    searchOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('input', searchOverlay)?.focus(), 100);
  }
  function closeSearch() {
    searchOverlay.classList.remove('active');
    searchOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  searchToggle?.addEventListener('click', openSearch);
  searchClose?.addEventListener('click', closeSearch);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && searchOverlay?.classList.contains('active')) closeSearch();
  });

  /* ---------- Hero Slider ---------- */
  const slides = $$('.hero-slide');
  const dots = $$('.slider-dot');
  const prevBtn = $('#sliderPrev');
  const nextBtn = $('#sliderNext');
  let currentSlide = 0;
  let autoplayTimer;

  function goToSlide(i) {
    slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
    dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
    currentSlide = i;
  }
  function nextSlide() { goToSlide((currentSlide + 1) % slides.length); }
  function prevSlide() { goToSlide((currentSlide - 1 + slides.length) % slides.length); }
  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 6000);
  }
  function stopAutoplay() { clearInterval(autoplayTimer); }

  if (slides.length) {
    nextBtn?.addEventListener('click', () => { nextSlide(); startAutoplay(); });
    prevBtn?.addEventListener('click', () => { prevSlide(); startAutoplay(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { goToSlide(i); startAutoplay(); }));
    startAutoplay();
    // Pause on hover
    const slider = $('#heroSlider');
    slider?.addEventListener('mouseenter', stopAutoplay);
    slider?.addEventListener('mouseleave', startAutoplay);
  }

  /* ---------- Counter Animation ---------- */
  const counters = $$('.stat-num');
  function animateCounter(el) {
    const target = +el.dataset.count;
    const duration = 1800;
    const start = performance.now();
    const startVal = 0;
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(startVal + (target - startVal) * eased) + '+';
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => io.observe(c));
  } else {
    counters.forEach(c => c.textContent = c.dataset.count + '+');
  }

  /* ---------- Programs Filter ---------- */
  const programTabs = $$('.program-tab');
  const programCards = $$('.program-card');
  programTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      programTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      programCards.forEach(card => {
        const cats = card.dataset.category.split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- Faculty Filter ---------- */
  const facultyBtns = $$('.faculty-btn');
  const facultyCards = $$('.faculty-card');
  facultyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      facultyBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.faculty;
      facultyCards.forEach(card => {
        const cats = card.dataset.faculty.split(' ');
        const show = f === 'all' || cats.includes(f);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- Testimonials Slider ---------- */
  const tTrack = $('#testimonialTrack');
  const tCards = $$('.testimonial-card');
  const tDots = $('#testimonialDots');
  const tPrev = $('#tPrev');
  const tNext = $('#tNext');
  let tIndex = 0;

  if (tTrack && tCards.length) {
    // Build dots
    tCards.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `Slide ${i + 1}`);
      d.addEventListener('click', () => goToTestimonial(i));
      tDots.appendChild(d);
    });

    function goToTestimonial(i) {
      tIndex = (i + tCards.length) % tCards.length;
      tTrack.style.transform = `translateX(-${tIndex * 100}%)`;
      $$('.testimonial-dot').forEach((d, idx) => d.classList.toggle('active', idx === tIndex));
    }
    tPrev?.addEventListener('click', () => goToTestimonial(tIndex - 1));
    tNext?.addEventListener('click', () => goToTestimonial(tIndex + 1));

    // Autoplay
    let tTimer = setInterval(() => goToTestimonial(tIndex + 1), 7000);
    const tSlider = $('#testimonialSlider');
    tSlider?.addEventListener('mouseenter', () => clearInterval(tTimer));
    tSlider?.addEventListener('mouseleave', () => {
      tTimer = setInterval(() => goToTestimonial(tIndex + 1), 7000);
    });
  }

  /* ---------- Gallery Lightbox ---------- */
  const galleryItems = $$('.gallery-item');
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxClose = $('#lightboxClose');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const bg = getComputedStyle(item).backgroundImage;
      lightboxImage.style.backgroundImage = bg;
      lightboxImage.style.backgroundSize = 'cover';
      lightboxImage.style.backgroundPosition = 'center';
      lightboxCaption.textContent = item.dataset.caption || '';
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox?.classList.contains('active')) closeLightbox();
  });

  /* ---------- FAQ — only one open at a time ---------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach(other => { if (other !== item) other.open = false; });
      }
    });
  });

  /* ---------- Newsletter Form ---------- */
  const newsletterForm = $('#newsletterForm');
  const newsletterEmail = $('#newsletterEmail');
  const newsletterMsg = $('#newsletterMsg');
  newsletterForm?.addEventListener('submit', e => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) {
      newsletterMsg.textContent = 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা দিন।';
      newsletterMsg.className = 'form-msg error';
      return;
    }
    newsletterMsg.textContent = '✓ ধন্যবাদ! আপনি সফলভাবে সাবস্ক্রাইব করেছেন।';
    newsletterMsg.className = 'form-msg success';
    newsletterEmail.value = '';
  });

  /* ---------- Contact Form ---------- */
  const contactForm = $('#contactForm');
  const contactMsg = $('#contactMsg');
  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    const fields = [
      { id: 'cf-name', label: 'নাম' },
      { id: 'cf-email', label: 'ইমেইল', email: true },
      { id: 'cf-subject', label: 'বিষয়' },
      { id: 'cf-message', label: 'বার্তা' }
    ];
    let valid = true;
    fields.forEach(f => {
      const el = $('#' + f.id);
      el.classList.remove('error');
      if (!el.value.trim()) { el.classList.add('error'); valid = false; }
      if (f.email && el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) {
        el.classList.add('error'); valid = false;
      }
    });
    if (!valid) {
      contactMsg.textContent = 'অনুগ্রহ করে সব প্রয়োজনীয় ঘর সঠিকভাবে পূরণ করুন।';
      contactMsg.className = 'form-msg error';
      return;
    }
    contactMsg.textContent = '✓ ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।';
    contactMsg.className = 'form-msg success';
    contactForm.reset();
  });

  /* ---------- Language Toggle (visual only) ---------- */
  $$('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* ---------- Back to Top ---------- */
  backTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Cookie Consent ---------- */
  const cookieBox = $('#cookieConsent');
  const cookieAccept = $('#cookieAccept');
  if (cookieBox && !localStorage.getItem('cookieOK')) {
    setTimeout(() => cookieBox.classList.add('show'), 2000);
  }
  cookieAccept?.addEventListener('click', () => {
    localStorage.setItem('cookieOK', '1');
    cookieBox.classList.remove('show');
  });

  /* ---------- Scroll Spy (Active Nav) ---------- */
  const sections = $$('section[id]');
  const allNavLinks = $$('.nav-link, .mobile-link');
  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let currentId = '';
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.id;
      }
    });
    allNavLinks.forEach(l => {
      const href = l.getAttribute('href');
      l.classList.toggle('active', href === '#' + currentId);
    });
  }

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = (header?.offsetHeight || 80) + 10;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      if (window.innerWidth < 992) closeMobile();
    });
  });

  /* ---------- Resize handler ---------- */
  let rTimer;
  window.addEventListener('resize', () => {
    clearTimeout(rTimer);
    rTimer = setTimeout(() => {
      if (window.innerWidth >= 992 && mobileMenu?.classList.contains('active')) closeMobile();
    }, 150);
  });

})();
