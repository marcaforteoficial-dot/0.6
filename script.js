/* ============================================================
   MARCA FORTE — FERRO PARA MARCAR GADO
   script.js — Interatividade do site
   ============================================================ */

/* =============================================================
   CARROSSEL HERO
   Para adicionar suas fotos: coloque os arquivos na pasta
   "images/" e atualize os src no index.html
   ============================================================= */
function initCarousel() {
  const carousel   = document.getElementById('heroCarousel');
  if (!carousel) return;

  const slides     = carousel.querySelectorAll('.carousel-slide');
  const dots       = carousel.querySelectorAll('.carousel-dot');
  const btnPrev    = carousel.querySelector('.carousel-arrow--prev');
  const btnNext    = carousel.querySelector('.carousel-arrow--next');
  let   current    = 0;
  let   timer      = null;
  const INTERVAL   = 3500; // troca a cada 3,5 segundos

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, INTERVAL);
  }

  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  // Setas
  if (btnNext) btnNext.addEventListener('click', function() { stopAuto(); next(); startAuto(); });
  if (btnPrev) btnPrev.addEventListener('click', function() { stopAuto(); prev(); startAuto(); });

  // Bolinhas
  dots.forEach(function(dot) {
    dot.addEventListener('click', function() {
      stopAuto();
      goTo(parseInt(this.dataset.index));
      startAuto();
    });
  });

  // Pause ao passar o mouse
  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);

  // Touch/swipe no mobile
  let touchStartX = 0;
  carousel.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    stopAuto();
  }, { passive: true });
  carousel.addEventListener('touchend', function(e) {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { diff > 0 ? next() : prev(); }
    startAuto();
  }, { passive: true });

  // Inicia automático
  startAuto();
}

/* =============================================================
   PLACEHOLDER — exibido enquanto não há fotos reais
   (remove automaticamente quando a imagem carrega)
   ============================================================= */
function placeholderSVG(num) {
  const labels = ['Marca Personalizada','Aço Inoxidável','Acabamento Premium','Sob Medida'];
  const label  = labels[(num - 1) % labels.length];
  return `<div class="carousel-placeholder">
    <svg viewBox="0 0 80 80" fill="none" width="60" height="60">
      <rect x="36" y="4"  width="8" height="30" rx="3" fill="#c9a227" opacity="0.4"/>
      <rect x="28" y="32" width="24" height="6"  rx="2" fill="#c9a227" opacity="0.5"/>
      <rect x="32" y="38" width="16" height="38" rx="4" fill="#c9a227" opacity="0.3"
            stroke="#c9a227" stroke-width="1"/>
      <text x="40" y="62" text-anchor="middle" font-size="12" font-family="Georgia,serif"
            font-weight="bold" fill="#c9a227" opacity="0.6">MF</text>
    </svg>
    <span>${label}</span>
  </div>`;
}

document.addEventListener('DOMContentLoaded', function () {

  // Inicia o carrossel
  initCarousel();

  // ===== HEADER: Scroll behavior =====
  const header = document.getElementById('header');

  function handleScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on nav link click
    nav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target) && nav.classList.contains('open')) {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }


  // ===== FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(function (i) {
        i.classList.remove('open');
        const q = i.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if was closed)
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });


  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll(
    '.benefit-card, .step-card, .product-card, .testimonial-card, ' +
    '.insta-card, .faq-item, .gallery-item, .diferencial-item, ' +
    '.section-header, .whatsapp-box, .location-card'
  );

  revealElements.forEach(function (el) {
    el.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });


  // ===== SMOOTH SCROLL for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });


  // ===== ACTIVE NAV LINK on scroll =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 0) + 60;

    let current = '';
    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();


  // ===== STAGGERED animation for grids =====
  function staggerChildren(parentSelector, childSelector, baseDelay) {
    document.querySelectorAll(parentSelector).forEach(function (parent) {
      const children = parent.querySelectorAll(childSelector);
      children.forEach(function (child, index) {
        child.style.transitionDelay = (baseDelay + index * 0.08) + 's';
      });
    });
  }

  staggerChildren('.benefits-grid', '.benefit-card', 0);
  staggerChildren('.products-grid', '.product-card', 0);
  staggerChildren('.instagram-grid', '.insta-card', 0);
  staggerChildren('.testimonials-grid', '.testimonial-card', 0);
  staggerChildren('.steps-grid', '.step-card', 0.05);

});
