// Gebeta Ethiopian Grocery & Kitchen — small interactions only

const header = document.getElementById('siteHeader');
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('primaryNav');

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('is-open'));
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 880) setOpen(false);
  });
}

// shadow once the page scrolls under the header
if (header) {
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// mark today's hours
const hoursList = document.getElementById('hoursList');
if (hoursList) {
  const today = new Date().getDay();
  hoursList.querySelectorAll('li[data-days]').forEach((row) => {
    const days = row.dataset.days.split(',').map(Number);
    if (days.includes(today)) row.classList.add('is-today');
  });
}

// gentle reveal on scroll
const revealItems = document.querySelectorAll('.reveal');
if (revealItems.length) {
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealItems.forEach((item) => io.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
