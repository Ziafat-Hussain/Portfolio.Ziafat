// Typed rotating role text
if (typeof Typed !== 'undefined') {
  new Typed(".text", {
    strings: ["Web Developer"],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1400,
    loop: true
  });
}

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

if (menuToggle && navbar) {
  menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
  });

  navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navbar.classList.remove('active'));
  });
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});