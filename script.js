/* =========================================================
   わんすあぽんあライド (Once Upon a Ride)
   Navigation, Hero Sparkles & Scroll Reveal
   ========================================================= */

(() => {
  'use strict';

  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const heroSparkles = document.getElementById('heroSparkles');

  /* ---------- Sticky Header Scroll State ---------- */
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 36) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    });
  }

  /* ---------- Mobile Navigation Drawer ---------- */
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Hero Magical Sparkles ---------- */
  if (heroSparkles) {
    for (let i = 0; i < 22; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-particle';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty('--dur', `${3.5 + Math.random() * 4.5}s`);
      dot.style.setProperty('--delay', `${Math.random() * 4}s`);
      const size = 4 + Math.random() * 5;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      heroSparkles.appendChild(dot);
    }
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
