const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('navList');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navList.classList.toggle('open');
});

navList.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
  });
});

const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav__link');

function onScroll() {
  const scrollY = window.scrollY + 100;
  let current = '';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

window.addEventListener('scroll', onScroll, { passive: true });

const header   = document.getElementById('header');
const progress = document.getElementById('navProgress');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const scrollY   = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = Math.min((scrollY / docHeight) * 100, 100) + '%';

  // Transparente no topo, sólido ao rolar
  if (scrollY > 50) {
    header.classList.add('nav--scrolled');
  } else {
    header.classList.remove('nav--scrolled');
  }

  // Esconde nav ao rolar para baixo, mostra ao rolar para cima
  if (scrollY > lastScrollY && scrollY > 150) {
    header.classList.add('nav--hidden');
  } else {
    header.classList.remove('nav--hidden');
  }

  lastScrollY = scrollY;
}, { passive: true });

// ─── Carousel ───
const track = document.querySelector('.carousel__track');
const slides = document.querySelectorAll('.carousel__slide');
const dotsContainer = document.querySelector('.carousel__dots');
let current = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.classList.add('carousel__dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

function goTo(index) {
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  document.querySelectorAll('.carousel__dot').forEach((d, i) =>
    d.classList.toggle('active', i === current)
  );
}

document.querySelector('.carousel__btn--prev').addEventListener('click', () => goTo(current - 1));
document.querySelector('.carousel__btn--next').addEventListener('click', () => goTo(current + 1));

// ─── Hero carousel ───
const heroSlides = document.querySelectorAll('.hero-slide');
let heroIdx = 0;

setInterval(() => {
  heroSlides[heroIdx].classList.remove('active');
  heroIdx = (heroIdx + 1) % heroSlides.length;
  heroSlides[heroIdx].classList.add('active');
}, 10000);

// ─── 3D tilt nos cards de planos ───
document.querySelectorAll('.plan-card').forEach(card => {
  const isFeatured = card.classList.contains('plan-card--featured');

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'box-shadow 0.25s, border-color 0.25s';
    if (isFeatured) card.style.animation = 'none';
  });

  card.addEventListener('mousemove', (e) => {
    const rect  = card.getBoundingClientRect();
    const x     = e.clientX - rect.left;
    const y     = e.clientY - rect.top;
    const cx    = rect.width  / 2;
    const cy    = rect.height / 2;
    const rotY  =  ((x - cx) / cx) * 14;
    const rotX  = -((y - cy) / cy) * 10;
    const shine = `${(x / rect.width)  * 100}% ${(y / rect.height) * 100}%`;

    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(${isFeatured ? 16 : 10}px)`;
    card.style.setProperty('--shine', shine);
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.6s cubic-bezier(0.23,1,0.32,1), box-shadow 0.25s, border-color 0.25s';
    card.style.transform  = '';
    if (isFeatured) {
      setTimeout(() => { card.style.animation = 'floatCard 4s ease-in-out infinite'; }, 600);
    }
  });
});

// ─── Scroll reveal ───
const revealTargets = [
  '.section-title',
  '.section-desc',
  '.academia-desc',
  '.label',
  '.hero__title',
  '.hero__desc',
  '.hero__actions',
  '.hero__image-wrap',
  '.academia__content',
  '.academia__image-wrap',
  '.mod-card',
  '.dep-card',
  '.plan-card',
  '.cta-section__title',
  '.cta-section__content',
  '.cta-section__image-wrap',
  '.footer__brand',
  '.footer__col',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 0.08) + 's';
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
