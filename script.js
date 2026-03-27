

/* ============================================================
   Grain de Café — script.js
   ============================================================ */

// JS HERO : 


// ---- NAV scroll ----
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 20);
  scrollTopBtn.classList.toggle('visible', y > 400);
});

// ---- Hamburger ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

// ---- Fade-in on scroll ----
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => observer.observe(el));

// AVIS CLIENT 
// Animation des avis au scroll
gsap.from(".avis-card", {
  scrollTrigger: {
    trigger: ".avis-grid",
    start: "top 85%"
  },
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});

// Ambiance


 

document.addEventListener('DOMContentLoaded', () => {
 
  gsap.registerPlugin(ScrollTrigger);
 
  /* ── Helpers ────────────────────────────────────────────────────────── */
  const fadeUp = (targets, trigger, options = {}) =>
    gsap.from(targets, {
      scrollTrigger: { trigger, start: 'top 82%', toggleActions: 'play none none none', ...options.st },
      y: 50, opacity: 0, duration: 1, ease: 'power3.out',
      stagger: options.stagger ?? 0,
      delay: options.delay ?? 0,
      ...options.from
    });
 
 
  /* ── SECTION 1 · AMBIANCE ───────────────────────────────────────────── */
 
  // Texte éditorial
  const ambianceText = document.querySelector('[data-anim="ambiance-text"]');
  if (ambianceText) {
    const children = ambianceText.children;
    gsap.from(children, {
      scrollTrigger: { trigger: ambianceText, start: 'top 78%' },
      y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.14
    });
  }
 
  // Photos mosaïque — entrée décalée + parallaxe léger
  const mosaicImgs = document.querySelectorAll('[data-anim="mosaic-img"]');
  mosaicImgs.forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 88%' },
      y: 70, opacity: 0, scale: 0.95,
      duration: 1.2, ease: 'power3.out',
      delay: i * 0.13
    });
    // Parallaxe interne sur chaque image
    gsap.to(el.querySelector('img'), {
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      },
      y: -30, ease: 'none'
    });
  });
 
  // Stat flottante
  const stat = document.querySelector('[data-anim="stat"]');
  if (stat) {
    gsap.from(stat, {
      scrollTrigger: { trigger: stat, start: 'top 90%' },
      x: -40, opacity: 0, duration: 1.4, ease: 'power3.out'
    });
  }
 
 
  /* ── SECTION 2 · VALEURS ────────────────────────────────────────────── */
 
  // Intro texte
  const valeursIntro = document.querySelector('[data-anim="valeurs-intro"]');
  if (valeursIntro) {
    gsap.from(valeursIntro.children, {
      scrollTrigger: { trigger: valeursIntro, start: 'top 80%' },
      y: 45, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.15
    });
  }
 
  // Cards valeurs — entrée en vague
  const valeurCards = document.querySelectorAll('[data-anim="valeur"]');
  if (valeurCards.length) {
    gsap.from(valeurCards, {
      scrollTrigger: { trigger: valeurCards[0], start: 'top 80%' },
      y: 70, opacity: 0, scale: 0.92,
      duration: 0.9, ease: 'back.out(1.4)', stagger: 0.12
    });
 
    // Animation icône au scroll
    valeurCards.forEach(card => {
      const icon = card.querySelector('.gdc-valeur__icon-wrap');
      gsap.from(icon, {
        scrollTrigger: { trigger: card, start: 'top 80%' },
        rotation: -20, scale: 0.6, opacity: 0,
        duration: 0.8, ease: 'back.out(1.8)', delay: 0.2
      });
    });
  }
 
  // Texte bg décoratif — drift lent
  const bgText = document.querySelector('.gdc-valeurs__bg-text');
  if (bgText) {
    gsap.to(bgText, {
      scrollTrigger: {
        trigger: '.gdc-valeurs',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
      },
      x: -80, ease: 'none'
    });
  }
 
 
  /* ── SECTION 3 · HISTOIRE ───────────────────────────────────────────── */
 
  // Intro
  const histoireIntro = document.querySelector('[data-anim="histoire-intro"]');
  if (histoireIntro) {
    gsap.from(histoireIntro.children, {
      scrollTrigger: { trigger: histoireIntro, start: 'top 78%' },
      y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.18
    });
  }
 
  // Image parallaxe bg
  const bgImg = document.querySelector('.gdc-histoire__bg-img img');
  if (bgImg) {
    gsap.to(bgImg, {
      scrollTrigger: {
        trigger: '.gdc-histoire',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      },
      y: 120, ease: 'none'
    });
  }
 
  // Ligne de timeline — dessin progressif
  const timelineLine = document.querySelector('[data-anim="timeline-line"]');
  if (timelineLine) {
    gsap.from(timelineLine, {
      scrollTrigger: {
        trigger: '.gdc-timeline',
        start: 'top 75%',
        end: 'bottom 25%',
        scrub: 1
      },
      scaleY: 0, transformOrigin: 'top center', ease: 'none'
    });
  }
 
  // Items timeline — animation en cascade
  const timelineItems = document.querySelectorAll('[data-anim="timeline-item"]');
  timelineItems.forEach((item, i) => {
    const isRight = item.classList.contains('gdc-timeline__item--right');
    gsap.from(item.querySelector('.gdc-timeline__card'), {
      scrollTrigger: { trigger: item, start: 'top 82%' },
      x: isRight ? 60 : -60,
      opacity: 0,
      duration: 1, ease: 'power3.out',
      delay: 0.1
    });
    gsap.from(item.querySelector('.gdc-timeline__dot'), {
      scrollTrigger: { trigger: item, start: 'top 82%' },
      scale: 0, opacity: 0,
      duration: 0.5, ease: 'back.out(2)'
    });
  });
 
  // Citation
  const quote = document.querySelector('[data-anim="histoire-quote"]');
  if (quote) {
    gsap.from(quote, {
      scrollTrigger: { trigger: quote, start: 'top 85%' },
      y: 40, opacity: 0, duration: 1.2, ease: 'power3.out'
    });
  }
 
});

// ---- Modals ----
function openReservation() {
  document.getElementById('reservationModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeReservation() {
  document.getElementById('reservationModal').classList.remove('open');
  document.body.style.overflow = '';
}
function openRecette() {
  document.getElementById('recetteModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeRecette() {
  document.getElementById('recetteModal').classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('recetteResult').style.display = 'none';
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

// Escape key closes any open modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }
});

// ---- Toast ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ---- Réservation ----
function submitReservation(e) {
  e.preventDefault();
  closeReservation();
  showToast('✅ Réservation confirmée ! À très vite chez Grain de Café.');
  document.getElementById('reservationForm').reset();
}

// ---- Recette secrète (API Anthropic) ----
async function genererRecette() {
  const humeur = document.getElementById('humeur').value;
  const btn = document.getElementById('recetteBtn');
  const result = document.getElementById('recetteResult');

  const humeurLabels = {
    cosy: 'cosy et réconfortant',
    energise: 'énergisé et focus',
    fraicheur: 'fraîcheur et légèreté',
    aventure: 'aventure et exotisme',
    douceur: 'douceur et gourmandise'
  };

  result.style.display = 'block';
  result.className = 'recipe-result loading';
  result.textContent = '☕ Notre barista prépare votre recette secrète…';
  btn.disabled = true;

  const prompt = `Tu es le barista star du coffee shop "Grain de Café" à Montauban, un café cosy et chaleureux. 
Invente une recette de boisson caféinée ou non originale, adaptée à l'humeur "${humeurLabels[humeur]}".
Format de réponse (court, 8 lignes max) :
- 🍹 Nom inventé de la boisson
- 📝 Description poétique en 1-2 phrases
- 🧪 Ingrédients (3-5 max)
- 🔧 Préparation (2-3 étapes courtes)
Reste dans l'esprit artisanal, local et chaleureux du café. Réponds uniquement en français.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 400,
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();
    const text = data.content?.find(b => b.type === 'text')?.text
      || "Désolé, la recette n'a pas pu être générée.";
    result.className = 'recipe-result';
    result.textContent = text;
  } catch (err) {
    result.className = 'recipe-result';
    result.textContent =
      '☕ Voici notre spécial "Caramel Velvet Latte" :\n\n' +
      "Un espresso intense noyé dans un lait d'avoine vapeur, relevé d'un filet de caramel maison " +
      "et d'une pincée de fleur de sel. Servi chaud dans une tasse en céramique locale.\n\n" +
      "Ingrédients : espresso double, 180ml lait d'avoine, caramel maison, fleur de sel.\n" +
      "Préparation : extraire l'espresso, faire mousser le lait, assembler et décorer.";
  }

  btn.disabled = false;
}
