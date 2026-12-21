const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});
document.getElementById('year').textContent = new Date().getFullYear();


// Premium motion: reveal sections/cards as they enter the viewport.
const revealTargets = document.querySelectorAll(
  '.section-label, .intro-grid > *, .section-heading, .statement-inner > *, .contact-grid > *, .gallery-card, .map-wrap, footer'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const animatedTargets = document.querySelectorAll('.reveal, .service-card');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
  animatedTargets.forEach((el) => revealObserver.observe(el));
} else {
  animatedTargets.forEach((el) => el.classList.add('is-visible'));
}

// Thin reading-progress line at the top of the page.
const progressBar = document.getElementById('scrollProgress');
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();
