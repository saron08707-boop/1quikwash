// 1QuikWash Mobile Detailing — interactions

const header = document.getElementById('siteHeader');
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('primaryNav');

/* ---------- mobile nav ---------- */
if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setOpen(false);
  });
}

/* ---------- header shadow ---------- */
if (header) {
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- before / after sliders ---------- */
document.querySelectorAll('[data-ba]').forEach((stage) => {
  const handle = stage.querySelector('.ba-handle');
  if (!handle) return;
  let dragging = false;

  const paint = (percent) => {
    const clamped = Math.min(100, Math.max(0, percent));
    stage.style.setProperty('--pos', clamped + '%');
    handle.setAttribute('aria-valuenow', String(Math.round(clamped)));
  };

  const fromPointer = (clientX) => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    paint(((clientX - rect.left) / rect.width) * 100);
  };

  stage.addEventListener('pointerdown', (event) => {
    dragging = true;
    stage.setPointerCapture(event.pointerId);
    fromPointer(event.clientX);
  });
  stage.addEventListener('pointermove', (event) => {
    if (dragging) fromPointer(event.clientX);
  });
  const stop = () => { dragging = false; };
  stage.addEventListener('pointerup', stop);
  stage.addEventListener('pointercancel', stop);
  stage.addEventListener('lostpointercapture', stop);

  handle.addEventListener('keydown', (event) => {
    const current = Number(handle.getAttribute('aria-valuenow')) || 50;
    const step = event.shiftKey ? 10 : 4;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      paint(current - step);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      paint(current + step);
    } else if (event.key === 'Home') {
      event.preventDefault();
      paint(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      paint(100);
    }
  });
});

/* ---------- package pre-select ---------- */
const serviceSelect = document.getElementById('qService');
const vehicleSelect = document.getElementById('qVehicle');
const hoodInput = document.getElementById('qHood');
const quoteSection = document.getElementById('quote');

document.querySelectorAll('[data-package]').forEach((button) => {
  button.addEventListener('click', () => {
    const wanted = button.getAttribute('data-package');
    if (serviceSelect) {
      const match = Array.from(serviceSelect.options).find((opt) => opt.value === wanted);
      if (match) serviceSelect.value = wanted;
    }
    if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const target = !vehicleSelect?.value ? vehicleSelect : hoodInput;
      if (target) target.focus({ preventScroll: true });
    }, 600);
  });
});

/* ---------- quote form ---------- */
const form = document.getElementById('quoteForm');
const formError = document.getElementById('formError');
const success = document.getElementById('formSuccess');
const successName = document.getElementById('successName');
const successSend = document.getElementById('successSend');
const successReset = document.getElementById('successReset');

const digits = (value) => (value || '').replace(/\D/g, '');

if (form && success) {
  const nameInput = document.getElementById('qName');
  const phoneInput = document.getElementById('qPhone');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const vehicle = vehicleSelect ? vehicleSelect.value : '';
    const service = serviceSelect ? serviceSelect.value : '';
    const hood = hoodInput ? hoodInput.value.trim() : '';

    const valid = name.length > 1 && digits(phone).length >= 10 && vehicle && service && hood.length > 1;
    if (!valid) {
      formError.hidden = false;
      const focusTarget = name.length <= 1 ? nameInput
        : digits(phone).length < 10 ? phoneInput
        : !vehicle ? vehicleSelect
        : !service ? serviceSelect
        : hoodInput;
      focusTarget?.focus();
      return;
    }

    formError.hidden = true;

    const body = [
      'New quote request for 1QuikWash:',
      'Name: ' + name,
      'Phone: ' + phone,
      'Vehicle: ' + vehicle,
      'Service: ' + service,
      'Neighborhood: ' + hood,
    ].join('\n');

    successSend.setAttribute('href', 'sms:+17068042641?&body=' + encodeURIComponent(body));
    successName.textContent = name.split(' ')[0];

    form.hidden = true;
    success.hidden = false;
    success.focus({ preventScroll: true });
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  successReset?.addEventListener('click', () => {
    success.hidden = true;
    form.hidden = false;
    nameInput.focus();
  });
}

/* ---------- reveal on scroll ---------- */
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
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    revealItems.forEach((item) => io.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
}

/* ---------- year ---------- */
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
