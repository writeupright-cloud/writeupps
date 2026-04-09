/* ============================================
   WriteUpRight — JavaScript
   Exact replica of writeupright-fawn.vercel.app
   ============================================ */

// ============================================
// HERO ANIMATION — exact match to reference site
// ============================================

const HERO_SENTENCE = "Everything your business needs to get online and get noticed.";
const CYCLE_WORDS   = ["Social Media", "Websites", "Ads", "Designing"];
const STAGGER_MS    = 80;   // 0.08s per word (matches staggerChildren: 0.08)
const WORD_DURATION = 600;  // 0.6s per word animation

// 1. Build word spans
const wordsLine = document.getElementById('heroWordsLine');
const words     = HERO_SENTENCE.split(' ');
words.forEach((w, i) => {
  const span = document.createElement('span');
  span.className = 'hero-word';
  span.textContent = w;
  wordsLine.appendChild(span);
});

// 2. Stagger words in — each word: opacity 0→1, y 40→0
const wordSpans = document.querySelectorAll('.hero-word');
const totalWordDuration = words.length * STAGGER_MS + WORD_DURATION;

wordSpans.forEach((span, i) => {
  setTimeout(() => {
    span.classList.add('visible');
  }, i * STAGGER_MS + 100); // small initial delay
});

// 3. After words finish: show subtext (slide from left), buttons, images
setTimeout(() => {
  const sub  = document.getElementById('heroSub');
  const btns = document.getElementById('heroBtns');
  const imgs = document.getElementById('heroImages');

  if (sub)  sub.classList.add('visible');
  if (btns) setTimeout(() => btns.classList.add('visible'), 150);
  if (imgs) setTimeout(() => imgs.classList.add('visible'), 300);
}, totalWordDuration + 100);

// 4. Start cycling words animation (after words appear)
let cycleIndex = 0;
const cycleWordEl = document.getElementById('heroCycleWord');

// Show first word after sentence animates in
setTimeout(() => {
  cycleWordEl.classList.add('word-visible');

  // Then cycle every 3 seconds
  setInterval(() => {
    // Exit current word (slide up)
    cycleWordEl.classList.remove('word-visible');
    cycleWordEl.classList.add('word-exit');

    setTimeout(() => {
      // Next word
      cycleIndex = (cycleIndex + 1) % CYCLE_WORDS.length;
      cycleWordEl.textContent = CYCLE_WORDS[cycleIndex];

      // Reset position (bottom) then animate in
      cycleWordEl.classList.remove('word-exit');
      cycleWordEl.style.transition = 'none';
      cycleWordEl.style.opacity = '0';
      cycleWordEl.style.transform = 'translateY(20px)';

      // Force reflow
      cycleWordEl.offsetHeight;

      cycleWordEl.style.transition = '';
      cycleWordEl.classList.add('word-visible');
    }, 400); // matches exit transition duration

  }, 3000); // cycle every 3s

}, words.length * STAGGER_MS + 200);


// ============================================
// MOBILE MENU
// ============================================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileClose  = document.getElementById('mobileClose');
const mobileMenu   = document.getElementById('mobileMenu');

hamburgerBtn.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});
mobileClose.addEventListener('click', closeNav);
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

function closeNav() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}


// ============================================
// SCROLL REVEAL — service cards with stagger
// ============================================
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Service cards — stagger by data-delay
const serviceCards = document.querySelectorAll('.service-card');
const serviceObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const delay = parseInt(entry.target.dataset.delay || '0');
    setTimeout(() => entry.target.classList.add('visible'), delay);
    serviceObs.unobserve(entry.target);
  });
}, { threshold: 0.08 });
serviceCards.forEach(card => serviceObs.observe(card));


// ============================================
// STAT COUNTERS — animate on scroll
// ============================================
function animateCount(el, target, duration = 2000) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statEls = document.querySelectorAll('.stat-big[data-target]');
const statObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCount(entry.target, parseInt(entry.target.dataset.target, 10));
    statObs.unobserve(entry.target);
  });
}, { threshold: 0.5 });
statEls.forEach(el => statObs.observe(el));


// ============================================
// FAQ ACCORDION
// ============================================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.parentElement;
    const isOpen = item.classList.contains('open');
    const ico    = btn.querySelector('.faq-ico');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      const ic = i.querySelector('.faq-ico');
      if (ic) ic.textContent = '+';
    });

    // Toggle clicked
    if (!isOpen) {
      item.classList.add('open');
      if (ico) ico.textContent = '−';
    }
  });
});

// Set first FAQ open icon on load
const firstFaqIco = document.querySelector('.faq-item.open .faq-ico');
if (firstFaqIco) firstFaqIco.textContent = '−';


// ============================================
// SCROLL TO TOP
// ============================================
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
