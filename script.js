// Rotokohu Blue Lavender — interactions

// Sticky nav
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Mobile nav toggle (simple anchor scroll fallback — links remain in DOM)
const toggle = document.querySelector('.nav-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    const open = links.style.display === 'flex';
    links.style.display = open ? '' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '100%';
    links.style.right = '20px';
    links.style.background = '#fff';
    links.style.padding = '20px 26px';
    links.style.borderRadius = '14px';
    links.style.boxShadow = '0 20px 50px -20px rgba(28,21,48,0.4)';
    links.querySelectorAll('a.navlink').forEach(a => a.style.color = '#221c30');
  });
}

// Rolling hero
const slides = Array.from(document.querySelectorAll('.hero-slide'));
const dots = Array.from(document.querySelectorAll('.hero-dots button'));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (slides.length > 1 && !reduce) {
  let i = 0;
  const show = (n) => {
    slides.forEach((s, idx) => s.classList.toggle('active', idx === n));
    dots.forEach((d, idx) => d.classList.toggle('active', idx === n));
    i = n;
  };
  dots.forEach((d, idx) => d.addEventListener('click', () => show(idx)));
  setInterval(() => show((i + 1) % slides.length), 6000);
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Review page: star rating → route honest feedback (4-5 stars to Google, lower to private form)
const starRow = document.querySelector('[data-stars]');
if (starRow) {
  const stars = Array.from(starRow.querySelectorAll('svg'));
  const GOOGLE_URL = 'https://search.google.com/local/writereview?placeid=REPLACE_WITH_GOOGLE_PLACE_ID';
  stars.forEach((star, idx) => {
    star.addEventListener('mouseenter', () => stars.forEach((s, j) => s.style.fill = j <= idx ? '#7d5ba6' : 'rgba(125,91,166,0.25)'));
    star.addEventListener('click', () => {
      const rating = idx + 1;
      if (rating >= 4) { window.location.href = GOOGLE_URL; }
      else { window.location.href = 'private.html'; }
    });
  });
  starRow.addEventListener('mouseleave', () => stars.forEach(s => s.style.fill = 'rgba(125,91,166,0.25)'));
}

// Footer year
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
