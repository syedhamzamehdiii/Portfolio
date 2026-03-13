// ===== Typing Effect =====
const typingText = document.querySelector('.typing-text');
if (typingText) {
  const text = "Hello, I'm ";
  let i = 0;
  function type() {
    if (i < text.length) {
      typingText.textContent += text.charAt(i);
      i++;
      setTimeout(type, 80);
    } else {
      setTimeout(() => {
        typingText.textContent = '';
        i = 0;
        type();
      }, 3000);
    }
  }
  setTimeout(type, 500);
}

// ===== Scroll Progress Bar =====
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = progress + '%';
});

// ===== Back to Top Button =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }
});
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
  const scrollY = window.scrollY;
  sections.forEach((section, index) => {
    const top = section.offsetTop - 150;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) link.classList.add('active');
      });
    }
  });
  if (scrollY < 300) {
    navLinks.forEach(link => link.classList.remove('active'));
  }
}

window.addEventListener('scroll', highlightNav);
window.addEventListener('load', highlightNav);

// ===== Mobile Navigation Toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navLinksEl = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinksEl.classList.toggle('active');
});

navLinksEl?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle?.classList.remove('active');
    navLinksEl?.classList.remove('active');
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
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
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
