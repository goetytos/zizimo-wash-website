// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('open');
});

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
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.card, .step, .feature, .areas-card, .gallery-item, .contact-form, .contact-info, .hero-stats').forEach(el => {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});

// ===== Animated Stat Counters =====
const easeOutQuad = t => t * (2 - t);

const animateCounter = (el) => {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.round(target * easeOutQuad(progress));
    el.textContent = value.toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) counterObserver.observe(statsEl);

// ===== Hero Parallax (subtle) =====
const orbs = document.querySelectorAll('.hero-bg .orb');
if (orbs.length && window.matchMedia('(min-width: 960px)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > window.innerHeight) return;
    orbs.forEach((orb, i) => {
      const speed = (i + 1) * 0.08;
      orb.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
  }, { passive: true });
}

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
