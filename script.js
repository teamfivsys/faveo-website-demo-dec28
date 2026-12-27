const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('project-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const lines = [
    'New FAVEO project enquiry',
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Service: ${data.get('service')}`,
    '',
    'Project details:',
    `${data.get('message')}`,
  ];
  const url = `https://wa.me/917356137106?text=${encodeURIComponent(lines.join('\n'))}`;
  const feedback = document.querySelector('.form-feedback');
  if (feedback) feedback.textContent = 'Opening WhatsApp — tap Send there to deliver your enquiry.';
  window.open(url, '_blank', 'noopener,noreferrer');
});

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (e) => {
  if (window.matchMedia('(pointer:fine)').matches) {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }
}, { passive: true });

/* cinematic layer: word-by-word hero entrance, staggered reveals, progress + parallax */
const heroTitle = document.querySelector('.hero h1');
if (heroTitle) {
  let wordIndex = 0;
  const wrapWords = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); }
          else { const span = document.createElement('span'); span.className = 'w'; span.style.setProperty('--i', wordIndex++); span.textContent = part; frag.appendChild(span); }
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1 && !child.classList.contains('red-dot')) { wrapWords(child); }
    });
  };
  wrapWords(heroTitle);
  const redDot = heroTitle.querySelector('.red-dot');
  const heroWords = heroTitle.querySelectorAll('.w');
  if (redDot && heroWords.length) heroWords[heroWords.length - 1].appendChild(redDot);
}
const staggerReveal = (selector) => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 120}ms`;
    observer.observe(el);
  });
};
staggerReveal('.service-card');
staggerReveal('.work-card');
staggerReveal('.process-row');
const statementTitle = document.querySelector('.statement h2');
if (statementTitle) { statementTitle.classList.add('reveal'); observer.observe(statementTitle); }
const scrollProgress = document.querySelector('.scroll-progress');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scrollTicking = false;
const updateOnScroll = () => {
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = limit > 0 ? window.scrollY / limit : 0;
  if (scrollProgress) scrollProgress.style.transform = `scaleX(${ratio})`;
  if (!reduceMotion.matches && window.innerWidth > 1000) {
    const heroArt = document.querySelector('.hero-art');
    if (heroArt && window.scrollY < 900) heroArt.style.transform = `translateY(${window.scrollY * 0.08}px)`;
  }
  scrollTicking = false;
};
window.addEventListener('scroll', () => { if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(updateOnScroll); } }, { passive: true });
updateOnScroll();
