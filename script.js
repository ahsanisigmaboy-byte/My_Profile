/* ==========================================================================
   PORTFOLIO — Ahsani Taqwim Baiquni
   Daftar isi:
   1. Setup umum & elemen
   2. Navbar scroll effect
   3. Smooth scroll (navbar, hero button, scroll cue, footer)
   4. Mobile menu toggle
   5. Scrollspy (highlight menu aktif sesuai section)
   6. Dark mode toggle
   7. Scroll reveal (animasi muncul saat discroll)
   8. Tilt effect elegan di kartu project
   9. Tombol back to top
   10. Tahun otomatis di footer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     1. SETUP UMUM & ELEMEN
  ------------------------------------------------------------------ */
  const navbar        = document.getElementById('navbar');
  const hamburger      = document.getElementById('hamburger');
  const mobileMenu      = document.getElementById('mobileMenu');
  const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
  const themeToggle     = document.getElementById('themeToggle');
  const backToTop      = document.getElementById('backToTop');
  const yearEl        = document.getElementById('year');

  const navLinks   = document.querySelectorAll('.nav-link[data-link]');
  const scrollLinks  = document.querySelectorAll('[data-scroll]');
  const sections    = document.querySelectorAll('main section[id]');
  const revealEls   = document.querySelectorAll('.reveal');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     2. NAVBAR SCROLL EFFECT
     Navbar berubah jadi solid + blur begitu halaman discroll.
  ------------------------------------------------------------------ */
  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  /* ------------------------------------------------------------------
     3. SMOOTH SCROLL
     Semua elemen dengan atribut [data-scroll] akan discroll halus
     ke section tujuan, dengan offset supaya tidak ketutup navbar.
  ------------------------------------------------------------------ */
  function smoothScrollTo(targetId) {
    const target = document.querySelector(targetId);
    if (!target) return;

    const navHeight = navbar.offsetHeight;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;

    window.scrollTo({
      top: targetPosition,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      // Hanya proses link internal (anchor), biarkan link eksternal berjalan normal
      if (href && href.startsWith('#')) {
        e.preventDefault();
        closeMobileMenu();
        smoothScrollTo(href);
      }
    });
  });

  /* ------------------------------------------------------------------
     4. MOBILE MENU TOGGLE
  ------------------------------------------------------------------ */
  function openMobileMenu() {
    mobileMenu.classList.add('active');
    mobileMenuBackdrop.classList.add('active');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    mobileMenuBackdrop.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isActive = mobileMenu.classList.contains('active');
    isActive ? closeMobileMenu() : openMobileMenu();
  });

  mobileMenuBackdrop.addEventListener('click', closeMobileMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ------------------------------------------------------------------
     5. SCROLLSPY — menandai menu aktif sesuai section yang terlihat
  ------------------------------------------------------------------ */
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-45% 0px -50% 0px', // aktif saat section berada di tengah layar
    threshold: 0
  });

  sections.forEach(section => spyObserver.observe(section));

  /* ------------------------------------------------------------------
     6. DARK MODE TOGGLE
     Menyimpan preferensi di memori halaman (bukan localStorage) —
     kalau website ini sudah online di domain sendiri, kamu bisa
     tambahkan localStorage.setItem('theme', ...) agar tersimpan
     permanen antar kunjungan.
  ------------------------------------------------------------------ */
  const htmlEl = document.documentElement;

  themeToggle.addEventListener('click', () => {
    const isLight = htmlEl.getAttribute('data-theme') === 'light';
    htmlEl.setAttribute('data-theme', isLight ? 'dark' : 'light');
  });

  /* ------------------------------------------------------------------
     7. SCROLL REVEAL — fade + slide up saat elemen masuk viewport
  ------------------------------------------------------------------ */
  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // beri jeda kecil antar elemen dalam grid yang sama biar terasa "mengalir"
          const siblingIndex = Array.from(entry.target.parentElement.children).indexOf(entry.target);
          entry.target.style.transitionDelay = `${Math.min(siblingIndex, 6) * 0.08}s`;
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     8. TILT EFFECT ELEGAN DI KARTU PROJECT
     Efek miring lembut mengikuti posisi kursor (dinonaktifkan di
     perangkat sentuh & saat reduced-motion aktif).
  ------------------------------------------------------------------ */
  const isTouchDevice = window.matchMedia('(hover: none)').matches;

  if (!isTouchDevice && !prefersReducedMotion) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      let frame = null;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const rotateX = (-y * 7).toFixed(2);
          const rotateY = (x * 7).toFixed(2);
          card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        if (frame) cancelAnimationFrame(frame);
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  /* ------------------------------------------------------------------
     9. TOMBOL BACK TO TOP
  ------------------------------------------------------------------ */
  function handleBackToTop() {
    if (window.scrollY > 480) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  handleBackToTop();
  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ------------------------------------------------------------------
     10. TAHUN OTOMATIS DI FOOTER
  ------------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});