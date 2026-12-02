/* ================================================
   NÚCLEO AFFETO — script.js
   Interatividade: Header, Mobile Nav, Animações,
   Galeria Modal + Lightbox
   ================================================ */

// ─── Galeria Modal ────────────────────────────────
const GALLERY_IMGS = [
  { src: '/img/imagenda da clinica/114b092f-488e-4656-8063-e9cd52a8d542.jpeg', alt: 'Profissional com estante' },
  { src: '/img/imagenda da clinica/450b43d4-c307-4c52-a801-f410c68db3e4.jpeg', alt: 'Sala de espera — poltronas azuis' },
  { src: '/img/imagenda da clinica/4a2dce2c-e0a2-4006-9d58-fe4a0fb883c9.jpeg', alt: 'Sala de atendimento — sofá bege' },
  { src: '/img/imagenda da clinica/75e0ba05-e60f-459c-bac5-d4d527f4c684.jpeg', alt: 'Mesa de trabalho e estante' },
  { src: '/img/imagenda da clinica/5345ca78-e64d-405c-9162-9722e561c3fc.jpeg', alt: 'Mesa branca com cadeira' },
  { src: '/img/imagenda da clinica/8bef677d-1f1e-4313-9093-4a31f17efd6c.jpeg', alt: 'Poltrona com tapete chevron' },
  { src: '/img/imagenda da clinica/b520aff5-e9eb-4b27-af7b-96050cb5990c.jpeg', alt: 'Poltrona — Aqui tem Amor' },
  { src: '/img/imagenda da clinica/thumb-sobre.jpeg', alt: 'Detalhe decorativo da estante' },
];

let currentLbIndex = 0;

function openGallery() {
  const modal = document.getElementById('galleryModal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  const modal = document.getElementById('galleryModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Fecha ao clicar no fundo do modal
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('galleryModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeGallery();
    });
  }
});

function openLightbox(index) {
  currentLbIndex = index;
  const lb   = document.getElementById('lightbox');
  const img  = document.getElementById('lightboxImg');
  const ctr  = document.getElementById('lbCounter');
  if (!lb || !img) return;

  img.src = GALLERY_IMGS[index].src;
  img.alt = GALLERY_IMGS[index].alt;
  if (ctr) ctr.textContent = `${index + 1} / ${GALLERY_IMGS.length}`;

  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  // Volta para o modal da galeria (não fecha tudo)
  document.body.style.overflow = 'hidden';
}

function lbNavigate(dir) {
  currentLbIndex = (currentLbIndex + dir + GALLERY_IMGS.length) % GALLERY_IMGS.length;
  const img = document.getElementById('lightboxImg');
  const ctr = document.getElementById('lbCounter');
  if (!img) return;

  // Fade rápido ao trocar imagem
  img.style.opacity = '0';
  img.style.transform = `translateX(${dir > 0 ? '20px' : '-20px'})`;
  setTimeout(() => {
    img.src = GALLERY_IMGS[currentLbIndex].src;
    img.alt = GALLERY_IMGS[currentLbIndex].alt;
    img.style.transition = 'opacity .3s, transform .3s';
    img.style.opacity = '1';
    img.style.transform = 'translateX(0)';
    if (ctr) ctr.textContent = `${currentLbIndex + 1} / ${GALLERY_IMGS.length}`;
  }, 150);
}

// Teclado: ESC fecha, setas navegam
document.addEventListener('keydown', (e) => {
  const lb    = document.getElementById('lightbox');
  const modal = document.getElementById('galleryModal');
  if (lb && lb.classList.contains('open')) {
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowRight')  lbNavigate(1);
    if (e.key === 'ArrowLeft')   lbNavigate(-1);
  } else if (modal && modal.classList.contains('open')) {
    if (e.key === 'Escape') closeGallery();
  }
});

// Swipe mobile no lightbox
let lbTouchStartX = 0;
document.addEventListener('touchstart', (e) => {
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open')) lbTouchStartX = e.touches[0].clientX;
});
document.addEventListener('touchend', (e) => {
  const lb = document.getElementById('lightbox');
  if (!lb || !lb.classList.contains('open')) return;
  const diff = lbTouchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) lbNavigate(diff > 0 ? 1 : -1);
});

// ─── Header: efeito scroll ───────────────────────
const header = document.getElementById('header');

function updateHeader() {
  if (!header) return;
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    // Só remove o "scrolled" na home (que tem hero transparente)
    const isHomePage = document.querySelector('.hero');
    if (isHomePage) header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader(); // roda ao carregar

// ─── Menu Mobile ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // Fecha ao clicar em qualquer link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // Fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });
}

// ─── Animações de entrada (Intersection Observer) ─
const fadeEls = document.querySelectorAll('.fade-up');

if (fadeEls.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  fadeEls.forEach(el => observer.observe(el));
}

// ─── Smooth scroll para âncoras ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 90; // altura do header fixo
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
