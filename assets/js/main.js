// PT Digitalista Kreasi Indonesia - Multi-Page Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initActiveNavLink();
  initHeroSlider();
  initServiceTabs();
  initPortfolioTabs();
  initPortfolioDeck();
  initClientTabs();
  initMediaNetworkTabs();
  initLightbox();
  initContactForm();
  initCounters();
  initScrollReveal();
  initBackToTop();
});

/* -------------------------------------------------------------
   1. NAVBAR & ACTIVE NAVIGATION HIGHLIGHT
   ------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const updateNavbar = () => {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add('bg-white/95', 'shadow-lg', 'shadow-slate-900/5', 'py-2.5');
      navbar.classList.remove('bg-white/80', 'py-3.5');
    } else {
      navbar.classList.remove('bg-white/95', 'shadow-lg', 'shadow-slate-900/5', 'py-2.5');
      navbar.classList.add('bg-white/80', 'py-3.5');
    }
  };

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

function initActiveNavLink() {
  const rawPath = window.location.pathname.replace(/\/$/, '') || '/';
  const navLinks = document.querySelectorAll('.nav-item, .mobile-nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const cleanHref = href.replace(/\/$/, '') || '/';

    const isHome = (cleanHref === '/' || cleanHref === '/index.html' || cleanHref === 'index.html') &&
                   (rawPath === '/' || rawPath === '/index' || rawPath === '/index.html');

    const isAbout = (cleanHref === '/about' || cleanHref === '/tentang' || cleanHref === 'tentang.html' || cleanHref === 'about.html') &&
                    (rawPath === '/about' || rawPath === '/tentang' || rawPath === '/tentang.html' || rawPath === '/about.html');

    const isLayanan = (cleanHref === '/layanan' || cleanHref === 'layanan.html') &&
                      (rawPath === '/layanan' || rawPath === '/layanan.html');

    const isPortfolio = (cleanHref === '/portfolio' || cleanHref === 'portfolio.html') &&
                        (rawPath === '/portfolio' || rawPath === '/portfolio.html');

    const isKontak = (cleanHref === '/kontak' || cleanHref === 'kontak.html') &&
                     (rawPath === '/kontak' || rawPath === '/kontak.html');

    if (isHome || isAbout || isLayanan || isPortfolio || isKontak) {
      link.classList.add('text-brand-purple', 'font-bold');
      if (link.classList.contains('nav-item')) {
        link.classList.add('border-b-2', 'border-brand-purple', 'pb-1');
      }
      link.classList.remove('text-slate-700');
    }
  });
}

/* -------------------------------------------------------------
   2. HERO SLIDER (HOMEPAGE)
   ------------------------------------------------------------- */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  const sliderContainer = document.getElementById('hero-slider-container');
  const slideCounter = document.getElementById('hero-slide-counter');

  if (!slides.length) return;

  let currentSlide = 0;
  let slideInterval = null;
  const slideDuration = 6500;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.remove('opacity-0', 'pointer-events-none', 'translate-x-6');
        slide.classList.add('opacity-100', 'pointer-events-auto', 'translate-x-0');
      } else {
        slide.classList.add('opacity-0', 'pointer-events-none', 'translate-x-6');
        slide.classList.remove('opacity-100', 'pointer-events-auto', 'translate-x-0');
      }
    });

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.remove('bg-slate-300', 'w-3');
        dot.classList.add('bg-gradient-digitalista', 'w-9');
      } else {
        dot.classList.add('bg-slate-300', 'w-3');
        dot.classList.remove('bg-gradient-digitalista', 'w-9');
      }
    });

    if (slideCounter) {
      slideCounter.textContent = `0${index + 1} / 0${slides.length}`;
    }

    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((currentSlide - 1 + slides.length) % slides.length);
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(nextSlide, slideDuration);
  }

  function stopAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      startAutoplay();
    });
  });

  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);
  }

  showSlide(0);
  startAutoplay();
}

/* -------------------------------------------------------------
   3. SERVICES FILTER TABS (LAYANAN.HTML)
   ------------------------------------------------------------- */
function initServiceTabs() {
  const tabBtns = document.querySelectorAll('.service-tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');

      tabBtns.forEach(b => {
        b.classList.remove('bg-gradient-digitalista', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-100');
      });
      btn.classList.add('bg-gradient-digitalista', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-100');

      serviceCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.classList.remove('hidden');
          setTimeout(() => {
            card.classList.remove('opacity-0', 'scale-95');
            card.classList.add('opacity-100', 'scale-100');
          }, 20);
        } else {
          card.classList.add('opacity-0', 'scale-95');
          card.classList.remove('opacity-100', 'scale-100');
          setTimeout(() => card.classList.add('hidden'), 180);
        }
      });
    });
  });
}

/* -------------------------------------------------------------
   4. PORTFOLIO GALLERY FILTER TABS (PORTFOLIO.HTML)
   ------------------------------------------------------------- */
function initPortfolioTabs() {
  const tabBtns = document.querySelectorAll('.portfolio-tab-btn');
  const items = document.querySelectorAll('.portfolio-item');

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');

      tabBtns.forEach(b => {
        b.classList.remove('bg-gradient-digitalista', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-100');
      });
      btn.classList.add('bg-gradient-digitalista', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-100');

      items.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        if (cat === 'all' || itemCat === cat) {
          item.classList.remove('hidden');
          setTimeout(() => {
            item.classList.remove('opacity-0', 'scale-95');
            item.classList.add('opacity-100', 'scale-100');
          }, 20);
        } else {
          item.classList.add('opacity-0', 'scale-95');
          item.classList.remove('opacity-100', 'scale-100');
          setTimeout(() => item.classList.add('hidden'), 180);
        }
      });
    });
  });
}

/* -------------------------------------------------------------
   4B. PORTFOLIO 44-SLIDE PRESENTATION DECK VIEWER (PORTFOLIO.HTML)
   ------------------------------------------------------------- */
function initPortfolioDeck() {
  const stage = document.getElementById('deck-stage');
  const mainImg = document.getElementById('deck-main-img');
  if (!stage || !mainImg) return;

  const totalSlides = 44;
  const counterEl = document.getElementById('deck-counter');
  const chapterBadgeEl = document.getElementById('deck-chapter-badge');
  const progressBar = document.getElementById('deck-progress-bar');
  const jumpSelect = document.getElementById('deck-jump-select');
  const prevBtn = document.getElementById('deck-prev');
  const nextBtn = document.getElementById('deck-next');
  const prevBarBtn = document.getElementById('deck-prev-bar');
  const nextBarBtn = document.getElementById('deck-next-bar');
  const zoomBtn = document.getElementById('deck-zoom-btn');
  const chapterBtns = document.querySelectorAll('.deck-chapter-btn');
  const thumbBtns = document.querySelectorAll('.deck-thumb');

  const lbModal = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let currentIndex = 0;
  let deckLightboxOpen = false;
  const preloaded = new Set();

  const pad2 = (n) => String(n).padStart(2, '0');
  const slideSrc = (idx) => `assets/images/portfolio/web/slide-${pad2(idx + 1)}.jpg`;

  const getChapterLabel = (idx) => {
    const page = idx + 1;
    if (page === 1) return 'Cover';
    if (page <= 23) return 'Pemerintah Pusat';
    if (page <= 39) return 'Pemerintah Daerah';
    if (page <= 43) return 'Swasta & Brand';
    return 'BUMN';
  };

  const preloadSlide = (idx) => {
    if (idx < 0 || idx >= totalSlides || preloaded.has(idx)) return;
    preloaded.add(idx);
    const img = new Image();
    img.src = slideSrc(idx);
  };

  const syncLightbox = () => {
    if (!deckLightboxOpen || !lbImg) return;
    lbImg.src = slideSrc(currentIndex);
    if (lbCaption) {
      lbCaption.textContent = `Portfolio PT Digitalista Kreasi Indonesia — Slide ${pad2(currentIndex + 1)} / ${totalSlides} (${getChapterLabel(currentIndex)})`;
    }
  };

  const goToSlide = (idx, scrollThumb = true) => {
    const target = ((idx % totalSlides) + totalSlides) % totalSlides;
    currentIndex = target;

    const src = slideSrc(target);
    const label = getChapterLabel(target);

    mainImg.classList.add('opacity-40');
    const loader = new Image();
    loader.onload = () => {
      mainImg.src = src;
      mainImg.alt = `Portfolio PT Digitalista Kreasi Indonesia — Slide ${pad2(target + 1)} (${label})`;
      mainImg.classList.remove('opacity-40');
    };
    loader.onerror = () => {
      mainImg.src = src;
      mainImg.classList.remove('opacity-40');
    };
    loader.src = src;

    if (counterEl) counterEl.textContent = `Slide ${pad2(target + 1)} / ${totalSlides}`;
    if (chapterBadgeEl) chapterBadgeEl.textContent = label;
    if (progressBar) progressBar.style.width = `${((target + 1) / totalSlides) * 100}%`;
    if (jumpSelect) jumpSelect.value = String(target);

    // Sync active Chapter Tab
    chapterBtns.forEach(btn => {
      const start = parseInt(btn.getAttribute('data-chapter-start') || '0', 10);
      const end = parseInt(btn.getAttribute('data-chapter-end') || '0', 10);
      const isActive = target >= start && target <= end;
      if (isActive) {
        btn.classList.add('bg-gradient-digitalista', 'text-white', 'shadow-md');
        btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-100', 'border', 'border-slate-200');
      } else {
        btn.classList.remove('bg-gradient-digitalista', 'text-white', 'shadow-md');
        btn.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-100', 'border', 'border-slate-200');
      }
    });

    // Sync active Thumbnail & center it inside the horizontal filmstrip
    thumbBtns.forEach((btn, i) => {
      if (i === target) {
        btn.classList.add('ring-2', 'ring-brand-pink', 'opacity-100');
        btn.classList.remove('ring-1', 'ring-white/15', 'opacity-55');
        if (scrollThumb) {
          const thumbsWrap = document.getElementById('deck-thumbs');
          if (thumbsWrap) {
            const left = btn.offsetLeft - (thumbsWrap.clientWidth / 2) + (btn.clientWidth / 2);
            thumbsWrap.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
          }
        }
      } else {
        btn.classList.remove('ring-2', 'ring-brand-pink', 'opacity-100');
        btn.classList.add('ring-1', 'ring-white/15', 'opacity-55');
      }
    });

    // Preload adjacent slides for instant next/prev flips
    preloadSlide(target + 1);
    preloadSlide(target + 2);
    preloadSlide(target - 1);

    syncLightbox();
  };

  const openDeckLightbox = () => {
    if (!lbModal || !lbImg) return;
    deckLightboxOpen = true;
    if (lbPrev) lbPrev.classList.remove('hidden');
    if (lbNext) lbNext.classList.remove('hidden');
    syncLightbox();
    lbModal.classList.remove('hidden');
    setTimeout(() => lbModal.classList.remove('opacity-0'), 20);
  };

  const closeDeckLightbox = () => {
    deckLightboxOpen = false;
    if (lbPrev) lbPrev.classList.add('hidden');
    if (lbNext) lbNext.classList.add('hidden');
  };

  // Button listeners
  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); goToSlide(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); goToSlide(currentIndex + 1); });
  if (prevBarBtn) prevBarBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  if (nextBarBtn) nextBarBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
  if (zoomBtn) zoomBtn.addEventListener('click', openDeckLightbox);
  mainImg.addEventListener('click', openDeckLightbox);

  if (lbPrev) lbPrev.addEventListener('click', (e) => { e.stopPropagation(); goToSlide(currentIndex - 1, false); });
  if (lbNext) lbNext.addEventListener('click', (e) => { e.stopPropagation(); goToSlide(currentIndex + 1, false); });

  const lbClose = document.getElementById('lightbox-close');
  if (lbClose) lbClose.addEventListener('click', closeDeckLightbox);
  if (lbModal) {
    lbModal.addEventListener('click', (e) => {
      if (e.target === lbModal || e.target.id === 'lightbox-backdrop') closeDeckLightbox();
    });
  }

  chapterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const start = parseInt(btn.getAttribute('data-chapter-start') || '0', 10);
      goToSlide(start);
    });
  });

  thumbBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-slide-index') || '0', 10);
      goToSlide(idx);
    });
  });

  if (jumpSelect) {
    jumpSelect.addEventListener('change', (e) => {
      goToSlide(parseInt(e.target.value, 10) || 0);
    });
  }

  // Keyboard navigation (ArrowLeft / ArrowRight / Escape)
  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === 'ArrowRight') {
      goToSlide(currentIndex + 1, !deckLightboxOpen);
    } else if (e.key === 'ArrowLeft') {
      goToSlide(currentIndex - 1, !deckLightboxOpen);
    } else if (e.key === 'Escape' && deckLightboxOpen) {
      closeDeckLightbox();
    }
  });

  // Mobile Touch Swipe on stage & lightbox
  const attachSwipe = (el) => {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    el.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goToSlide(currentIndex + 1, !deckLightboxOpen);
        else goToSlide(currentIndex - 1, !deckLightboxOpen);
      }
    }, { passive: true });
  };

  attachSwipe(stage);
  attachSwipe(lbModal);

  // Initial state & preload slide 2-3
  preloaded.add(0);
  preloadSlide(1);
  preloadSlide(2);
}

/* -------------------------------------------------------------
   5. CLIENT DIRECTORY CATEGORY FILTER TABS (PORTFOLIO.HTML)
   ------------------------------------------------------------- */
function initClientTabs() {
  const tabBtns = document.querySelectorAll('.client-tab-btn');
  const groups = document.querySelectorAll('.client-group');

  if (!tabBtns.length || !groups.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const sector = btn.getAttribute('data-sector');

      tabBtns.forEach(b => {
        b.classList.remove('bg-gradient-digitalista', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-100');
      });
      btn.classList.add('bg-gradient-digitalista', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-100');

      groups.forEach(group => {
        const groupSector = group.getAttribute('data-sector');
        if (sector === 'all' || groupSector === sector) {
          group.classList.remove('hidden');
          setTimeout(() => {
            group.classList.remove('opacity-0');
            group.classList.add('opacity-100');
          }, 20);
        } else {
          group.classList.add('opacity-0');
          group.classList.remove('opacity-100');
          setTimeout(() => group.classList.add('hidden'), 180);
        }
      });
    });
  });
}

/* -------------------------------------------------------------
   5B. MEDIA NETWORK CATEGORY FILTER & EXPAND (INDEX.HTML)
   ------------------------------------------------------------- */
function initMediaNetworkTabs() {
  const tabBtns = document.querySelectorAll('.media-tab-btn');
  const cards = document.querySelectorAll('.media-logo-card');
  const toggleBtn = document.getElementById('media-toggle-btn');
  const toggleWrap = document.getElementById('media-toggle-wrap');

  if (!tabBtns.length || !cards.length) return;

  let activeCat = 'all';
  let expanded = false;

  const renderMediaGrid = () => {
    cards.forEach((card, idx) => {
      const cat = card.getAttribute('data-media-cat');
      if (activeCat === 'all') {
        const shouldShow = expanded || idx < 24;
        card.classList.toggle('hidden', !shouldShow);
      } else {
        card.classList.toggle('hidden', cat !== activeCat);
      }
    });

    if (toggleWrap) {
      toggleWrap.classList.toggle('hidden', activeCat !== 'all');
    }
    if (toggleBtn) {
      toggleBtn.innerHTML = expanded
        ? '<span>Tampilkan Lebih Ringkas</span><span>&uarr;</span>'
        : '<span>Tampilkan Seluruh 88 Jaringan Media</span><span>&darr;</span>';
    }
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-media-cat') || 'all';

      tabBtns.forEach(b => {
        b.classList.remove('bg-gradient-digitalista', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-100', 'border', 'border-slate-200');
      });
      btn.classList.add('bg-gradient-digitalista', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-100', 'border', 'border-slate-200');

      renderMediaGrid();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      expanded = !expanded;
      renderMediaGrid();
    });
  }

  renderMediaGrid();
}

/* -------------------------------------------------------------
   6. LIGHTBOX MODAL
   ------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const triggers = document.querySelectorAll('[data-lightbox]');

  if (!modal || !modalImg) return;

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const imgSrc = trigger.getAttribute('data-lightbox-src') || trigger.querySelector('img')?.src;
      const caption = trigger.getAttribute('data-lightbox-caption') || trigger.querySelector('img')?.alt || '';

      if (imgSrc) {
        modalImg.src = imgSrc;
        if (modalCaption) modalCaption.textContent = caption;
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 20);
      }
    });
  });

  const closeModal = () => {
    modal.classList.add('opacity-0');
    setTimeout(() => modal.classList.add('hidden'), 250);
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.id === 'lightbox-backdrop') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* -------------------------------------------------------------
   7. CONTACT FORM & WHATSAPP GENERATOR
   ------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name')?.value.trim() || '';
    const phone = document.getElementById('form-phone')?.value.trim() || '';
    const company = document.getElementById('form-company')?.value.trim() || 'Perorangan';
    const service = document.getElementById('form-service')?.value.trim() || 'Umum';
    const message = document.getElementById('form-message')?.value.trim() || '';

    const text =
`Halo Tim PT Digitalista Kreasi Indonesia,

Saya ingin berkonsultasi mengenai layanan:
*Nama:* ${name}
*Instansi/Brand:* ${company}
*Nomor Kontak:* ${phone}
*Layanan yang diminati:* ${service}

*Pesan/Kebutuhan:*
${message}

Mohon informasi lebih lanjut terkait penawaran dan proposal kerjasamanya. Terima kasih!`;

    const encodedText = encodeURIComponent(text);
    const waNumber = '6281931807456';
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg> Menghubungkan ke WhatsApp...
      `;
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        window.open(waUrl, '_blank');
      }, 600);
    } else {
      window.open(waUrl, '_blank');
    }
  });
}

/* -------------------------------------------------------------
   8. STATS COUNTER ON SCROLL
   ------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter-number');
  if (!counters.length) return;

  let started = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target') || '0', 10);
          const suffix = counter.getAttribute('data-suffix') || '+';
          const duration = 1800;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.textContent = target + suffix;
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current) + suffix;
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.25 });

  const statsSection = document.getElementById('stats-section');
  if (statsSection) observer.observe(statsSection);
}

/* -------------------------------------------------------------
   9. SCROLL REVEAL ENTRANCE ANIMATIONS
   ------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* -------------------------------------------------------------
   10. BACK TO TOP BUTTON
   ------------------------------------------------------------- */
function initBackToTop() {
  const bttBtn = document.getElementById('back-to-top');
  if (!bttBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      bttBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      bttBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    } else {
      bttBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      bttBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    }
  }, { passive: true });

  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
