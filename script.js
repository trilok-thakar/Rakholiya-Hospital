/* =====================================================
   RAKHOLIYA HOSPITAL – JavaScript
   Preloader · Navbar · Cursor · Stats · Scroll Reveal
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── PRELOADER ─── */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1200);
  });
  document.body.style.overflow = 'hidden';

  /* ─── CUSTOM CURSOR ─── */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  // Smooth ring follow
  function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor hover effect
  const interactives = document.querySelectorAll('a, button, .service-card, .review-card, .gg-item');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '56px';
      ring.style.height = '56px';
      ring.style.opacity = '0.35';
      dot.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '36px';
      ring.style.height = '36px';
      ring.style.opacity = '0.6';
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });

  /* ─── NAVBAR SCROLL ─── */
  const nav = document.getElementById('mainNav');
  function handleNavScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ─── ACTIVE NAV LINK ─── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const observer  = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));

  /* ─── SCROLL REVEAL ─── */
  const revealEls = document.querySelectorAll('.scroll-reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.style.getPropertyValue('--delay') || '0s';
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObs.observe(el));

  /* ─── COUNTING ANIMATION ─── */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    if (!target) return;
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 25);
  }

  const statNums = document.querySelectorAll('.stat-num[data-count]');
  const statsObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statsObs.observe(el));

  /* ─── SMOOTH SCROLL FOR NAV LINKS ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });

      // Close mobile menu
      const bsCollapse = document.getElementById('navMenu');
      if (bsCollapse.classList.contains('show')) {
        const btn = document.querySelector('.navbar-toggler');
        btn.click();
      }
    });
  });

  /* ─── CONTACT FORM ─── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      const originalContent = btn.innerHTML;
      btn.innerHTML = '<span>Sending…</span><i class="fas fa-spinner fa-spin ms-2"></i>';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check ms-2"></i>';
        btn.style.background = '#27ae60';
        setTimeout(() => {
          btn.innerHTML = originalContent;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 2500);
      }, 1800);
    });
  }

  /* ─── PARALLAX ORB ─── */
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    document.querySelectorAll('.hero-orb').forEach((orb, i) => {
      const factor = (i + 1) * 0.5;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  /* ─── GALLERY LIGHTBOX (simple) ─── */
  document.querySelectorAll('.gg-item').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:9990;
        display:flex;align-items:center;justify-content:center;padding:1rem;
        cursor:pointer;animation:fade-up .3s ease;
      `;
      const image = document.createElement('img');
      image.src = img.src;
      image.style.cssText = 'max-width:90vw;max-height:90vh;border-radius:12px;object-fit:contain;';
      overlay.appendChild(image);
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });

  /* ─── FLOATING TOGGLER ANIMATION ─── */
  const toggler = document.querySelector('.navbar-toggler');
  if (toggler) {
    toggler.addEventListener('click', () => {
      toggler.classList.toggle('is-open');
    });
  }

  console.log('🏥 Rakholiya Hospital Website Loaded · Built for 2026');
});
