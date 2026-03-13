// ===== Mobile Navigation Toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close nav when clicking a link
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 150;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== Navbar background on scroll =====
const nav = document.querySelector('.nav');

function updateNavBackground() {
  if (window.scrollY > 50) {
    nav?.style.setProperty('background', 'rgba(10, 10, 15, 0.95)');
  } else {
    nav?.style.setProperty('background', 'rgba(10, 10, 15, 0.8)');
  }
}

window.addEventListener('scroll', updateNavBackground);

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Parallax effect for hero background =====
const bgGradient = document.querySelector('.bg-gradient');

window.addEventListener('scroll', () => {
  if (bgGradient) {
    const scrolled = window.scrollY;
    bgGradient.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// ===== Card hover effect enhancement =====
document.querySelectorAll('.experience-card, .project-card, .achievement-card').forEach(card => {
  card.addEventListener('mouseenter', function (e) {
    this.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.4s, box-shadow 0.4s';
  });
});
