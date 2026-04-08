// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('open');
});

// Close menu when a nav link is clicked
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
  });
});

// ===== Sticky Header Shadow =====
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// ===== Scroll Fade-In Animation =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply fade-in to sections and cards
document.querySelectorAll('.card, .step, .feature, .areas-card, .gallery-item, .contact-form, .contact-info').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ===== Contact Form → WhatsApp =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;

  if (!name || !phone || !service) return;

  const serviceLabels = {
    'car-wash': 'Mobile Car Wash',
    'bnb-cleaning': 'BnB / Home Cleaning',
    'both': 'Both Services'
  };

  const message = `Hi Zizimo Wash! I'd like to book a service.\n\nName: ${name}\nPhone: ${phone}\nService: ${serviceLabels[service] || service}`;

  const whatsappUrl = `https://wa.me/254794072447?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
});
