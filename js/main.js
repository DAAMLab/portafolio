/* =============================================
   NAVBAR — scroll effect + hamburger
   ============================================= */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Fondo en navbar al hacer scroll
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveLink();
});

// Toggle menú mobile
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Cerrar menú al seleccionar un link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

/* =============================================
   SCROLL-SPY — marca el link activo en la nav
   ============================================= */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY + 100; // offset del navbar

  sections.forEach(section => {
    const sectionTop    = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId     = section.getAttribute('id');
    const link = navLinks.querySelector(`a[href="#${sectionId}"]`);

    if (link) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

/* =============================================
   EFECTO TYPING — hero subtitle
   ============================================= */
const typedEl = document.getElementById('typedText');
// Frases según el idioma activo (definidas en i18n.js)
function getPhrases() {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  return TYPED_PHRASES[lang];
}

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
let typingDelay = 100;

function typeEffect() {
  const phrases = getPhrases();
  const current = phrases[phraseIndex];
  charIndex = Math.min(charIndex, current.length);

  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    typingDelay = 50;
  } else {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    typingDelay = 100;
  }

  if (!isDeleting && charIndex === current.length) {
    // Pausa al terminar de escribir
    typingDelay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingDelay = 400;
  }

  setTimeout(typeEffect, typingDelay);
}

// Iniciar efecto con un pequeño delay inicial
setTimeout(typeEffect, 600);

/* =============================================
   AÑO ACTUAL en el footer
   ============================================= */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
