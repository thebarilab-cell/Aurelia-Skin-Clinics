// ============ Aurelia Skin ============

// Sticky nav
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const toggle = document.getElementById('navToggle');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('open'))
);

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Consultation form
const form = document.getElementById('consultForm');
const success = document.getElementById('formSuccess');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  if (!name || !email) {
    form.querySelector('input:invalid, select:invalid, textarea:invalid')?.focus();
    return;
  }
  success.hidden = false;
  form.reset();
  setTimeout(() => success.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
});

// Subtle parallax on hero
const heroImg = document.querySelector('.hero__bg img');
if (heroImg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const y = Math.min(window.scrollY, 600);
    heroImg.style.transform = `translateY(${y * 0.15}px) scale(1.05)`;
  }, { passive: true });
}