// =====================================================
// Dra. Emilia Barros — Cirugía Maxilofacial
// Main JS — interacciones de la home
// =====================================================

// --- Nav scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// --- Mobile menu toggle ---
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('open'))
);

// --- FAQ accordion ---
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// --- Reveal on scroll ---
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// --- Botón "Agendar hora" ---
// Pendiente: conectar a sistema de agendamiento (Calendly, WhatsApp, Dentalink, etc.)
// Por ahora los botones con href="#" no hacen nada; los con href="#agendar" hacen scroll a esa sección.
document.querySelectorAll('.agendar-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    if (btn.getAttribute('href') === '#') {
      e.preventDefault();
      // TODO: redirigir al sistema de agendamiento
    }
  });
});
