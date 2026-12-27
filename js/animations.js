'use strict';
/* Scroll reveal */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = (i % 4) * 90 + 'ms';
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal, .reveal-img').forEach(el => revealObserver.observe(el));

/* Animated counters */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = parseFloat(el.dataset.count),
          decimals = +(el.dataset.decimal || 0), start = performance.now(), dur = 1700;
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
    })(start);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* 3D tilt on cards (desktop pointers only) */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* Subtle hero parallax */
  const heroImg = document.querySelector('.hero-media img');
  if (heroImg) addEventListener('scroll', () => {
    if (scrollY < innerHeight) heroImg.style.translate = `0 ${scrollY * 0.22}px`;
  }, { passive: true });
}

/* Preloader */
const preloader = document.getElementById('preloader');
function hidePreloader() { if (preloader) preloader.classList.add('done'); }
addEventListener('load', () => setTimeout(hidePreloader, 450));
setTimeout(hidePreloader, 3200);
