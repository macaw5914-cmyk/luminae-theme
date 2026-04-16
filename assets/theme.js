const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealOnScroll() {
  if (prefersReducedMotion) return;
  const elements = document.querySelectorAll('.reveal-on-scroll');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-slide-up');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  elements.forEach((element) => observer.observe(element));
}

function handleHeaderScroll() {
  const header = document.querySelector('.glass-header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initHeroParallax() {
  if (prefersReducedMotion) return;
  const hero = document.querySelector('[data-hero-parallax]');
  if (!hero) return;
  const media = hero.querySelector('.hero-media');
  if (!media) return;

  const animate = () => {
    const offset = window.scrollY * 0.15;
    media.style.transform = `translateY(${offset}px) scale(1.03)`;
    requestAnimationFrame(animate);
  };
  animate();
}

function initMobileMenu() {
  const mobileMenuToggle = document.querySelector('[data-open-mobile-menu]');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!mobileMenuToggle || !mobileMenu) return;
  mobileMenuToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('is-open');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
  });
}

function init() {
  revealOnScroll();
  handleHeaderScroll();
  initHeroParallax();
  initMobileMenu();
}

document.addEventListener('DOMContentLoaded', init);
