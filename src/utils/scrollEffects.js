// Simple scroll effects: reveal-on-scroll and lightweight parallax
export function initScrollEffects() {
  if (typeof window === 'undefined') return;

  // Reveal on scroll using IntersectionObserver
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    revealObserver.observe(el);
  });

  // Parallax: translateY based on scroll position and data-speed
  const parallaxEls = Array.from(document.querySelectorAll('.parallax'));
  if (parallaxEls.length === 0) return;

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY || window.pageYOffset;
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.getAttribute('data-speed') || '0.15');
          const offset = Math.round((scrollY - (el.dataset.offsetTop || 0)) * speed);
          el.style.transform = `translateY(${offset}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }

  // Record initial offsets for performance
  parallaxEls.forEach(el => {
    el.dataset.offsetTop = el.getBoundingClientRect().top + window.scrollY;
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    parallaxEls.forEach(el => {
      el.dataset.offsetTop = el.getBoundingClientRect().top + window.scrollY;
    });
  });
}
