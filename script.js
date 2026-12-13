const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const yearEl = document.getElementById('year');

// Footer year
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile menu
function setMenu(open) {
  siteNav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    setMenu(!siteNav.classList.contains('open'));
  });

  // Close after choosing a link
  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // Close with Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // Close when clicking outside the menu
  document.addEventListener('click', (event) => {
    if (
      siteNav.classList.contains('open') &&
      !siteNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenu(false);
    }
  });
}

// Highlight the nav link of the section currently in view
const navLinks = document.querySelectorAll('.nav a[href^="#"]');
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isCurrent);
          if (isCurrent) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    // A section counts as current when it crosses the upper-middle of the screen
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}
