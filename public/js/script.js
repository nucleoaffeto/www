/* ================================================
   NÚCLEO AFFETO — script.js
   Interatividade: Header, Mobile Nav, Animações, fallback de imagens,
   Galeria Modal + Lightbox
   ================================================ */

// ─── Imagens com fallback ─────────────────────────
// Logo do topo: se a imagem não carregar, mostra o texto "Núcleo Affeto".
// Logos de convênios: se a imagem não carregar, mostra o nome (alt).
function onImageError(img, fallback) {
  if (img.complete && img.naturalWidth === 0) fallback(img);
  else img.addEventListener('error', () => fallback(img), { once: true });
}
document.querySelectorAll('.logo img').forEach((img) =>
  onImageError(img, (el) => el.closest('.logo').classList.add('logo-fallback'))
);
document.querySelectorAll('.conv-logo img').forEach((img) =>
  onImageError(img, (el) => { el.parentNode.textContent = el.alt; })
);

// ─── Hero das especialidades: efeito de entrada do fundo ─
const svcHeroBg = document.getElementById('svcHeroBg');
if (svcHeroBg) setTimeout(() => svcHeroBg.classList.add('loaded'), 50);

// ─── Galeria Modal ────────────────────────────────
// A lista de fotos vem das miniaturas da própria galeria (src/data/site.ts → GALLERY).
const GALLERY_IMGS = Array.from(document.querySelectorAll('.gallery-thumb img'))
  .map((img) => ({ src: img.getAttribute('src'), alt: img.alt }));

let currentLbIndex = 0;

// Cliques: [data-gallery-open], [data-gallery-close], [data-lightbox-index],
// [data-lightbox-close] e [data-lightbox-nav="-1|1"]
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-gallery-open], [data-gallery-close], [data-lightbox-index], [data-lightbox-close], [data-lightbox-nav]');
  if (!el) return;
  if (el.hasAttribute('data-gallery-open'))   openGallery();
  if (el.hasAttribute('data-gallery-close'))  closeGallery();
  if (el.hasAttribute('data-lightbox-index')) openLightbox(Number(el.dataset.lightboxIndex));
  if (el.hasAttribute('data-lightbox-close')) closeLightbox();
  if (el.hasAttribute('data-lightbox-nav'))   lbNavigate(Number(el.dataset.lightboxNav));
});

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

// ─── Página "sem conexão": botão Tentar novamente ─
document.querySelectorAll('[data-reload]').forEach((btn) => {
  btn.addEventListener('click', () => window.location.reload());
});

// ─── App instalável / modo offline (public/sw.js) ─
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
