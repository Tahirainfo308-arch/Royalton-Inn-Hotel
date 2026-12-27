'use strict';
const WA = '923214075111';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* Toast */
const toastEl = $('#toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 4200);
}

/* Header + progress + to-top */
const header = $('#siteHeader'), progress = $('#scrollProgress'), toTop = $('#toTop');
let scrollTicking = false;
function onScroll() {
  const y = scrollY;
  header.classList.toggle('scrolled', y > 60);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
  toTop.classList.toggle('show', y > 700);
  scrollTicking = false;
}
addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(onScroll);
}, { passive: true });
onScroll();
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

/* Mobile nav */
const navToggle = $('#navToggle'), navLinks = $('#navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  document.body.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
$$('#navLinks a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  document.body.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

/* Active nav link on scroll */
const sections = $$('main section[id]');
const navAnchors = $$('#navLinks a[href^="#"]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navAnchors.forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => navObserver.observe(s));

/* Dates: min = today, checkout after checkin */
const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split('T')[0];
function wireDates(inEl, outEl) {
  if (!inEl || !outEl) return;
  inEl.min = today; outEl.min = today;
  inEl.addEventListener('change', () => {
    if (!inEl.value) return;
    const next = new Date(inEl.value + 'T00:00:00'); next.setDate(next.getDate() + 1);
    outEl.min = new Date(next.getTime() - next.getTimezoneOffset() * 60000).toISOString().split('T')[0];
    if (!outEl.value || outEl.value <= inEl.value) outEl.value = outEl.min;
  });
}
wireDates($('#qbIn'), $('#qbOut'));
wireDates($('#bfIn'), $('#bfOut'));

function fmtDate(v) {
  return new Date(v + 'T00:00:00').toLocaleDateString('en-PK',
    { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
function nights(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5); }
function openWA(text) {
  window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
}

/* Quick booking bar */
$('#quickBook').addEventListener('submit', e => {
  e.preventDefault();
  const ci = $('#qbIn').value, co = $('#qbOut').value;
  if (!ci || !co || co <= ci) { toast('Please choose a check-out date after your check-in date.'); return; }
  openWA(`Assalam-o-Alaikum, I would like to check availability at Royalton Inn Hotel - Liberty.\n\nRoom: ${$('#qbRoom').value} +Tax/Night\nCheck In: ${fmtDate(ci)}\nCheck Out: ${fmtDate(co)} (${nights(ci, co)} night${nights(ci, co) > 1 ? 's' : ''})\nGuests: ${$('#qbGuests').value}\n\nPlease confirm availability and total price including tax. Shukriya!`);
  toast('Opening WhatsApp with your booking details…');
});

/* Room "Book" buttons -> prefill reservation form */
$$('.book-room').forEach(btn => btn.addEventListener('click', () => {
  const sel = $('#bfRoom');
  const idx = [...sel.options].findIndex(o => o.text === btn.dataset.room);
  if (idx >= 0) sel.selectedIndex = idx;
  document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
  toast(btn.dataset.room.split(' — ')[0] + ' selected — add your dates to book.');
}));

/* Room filters */
$$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
  $$('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  $$('#roomGrid .room-card[data-guests]').forEach(card => {
    const g = +card.dataset.guests;
    card.classList.toggle('hide', !(f === 'all' || (f === '2' && g <= 2) || (f === '4' && g >= 3)));
  });
}));

/* Dining tabs */
$$('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
  $$('.tab-btn').forEach(b => b.classList.remove('active'));
  $$('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(btn.dataset.tab).classList.add('active');
}));

/* Reviews carousel */
const cards = $$('.review-card'), dotsWrap = $('#revDots');
let revIndex = 0, revTimer;
cards.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Show review ' + (i + 1));
  d.addEventListener('click', () => showReview(i, true));
  dotsWrap.appendChild(d);
});
function showReview(i, manual) {
  revIndex = (i + cards.length) % cards.length;
  cards.forEach((c, j) => c.classList.toggle('active', j === revIndex));
  $$('#revDots button').forEach((d, j) => d.classList.toggle('active', j === revIndex));
  if (manual) restartReviews();
}
function restartReviews() {
  clearInterval(revTimer);
  revTimer = setInterval(() => showReview(revIndex + 1), 5500);
}
$('#revPrev').addEventListener('click', () => showReview(revIndex - 1, true));
$('#revNext').addEventListener('click', () => showReview(revIndex + 1, true));
showReview(0);
if (!matchMedia('(pointer:coarse)').matches) restartReviews();

/* Gallery lightbox */
const gItems = $$('.g-item'), lightbox = $('#lightbox'),
      lbImg = $('#lbImg'), lbCaption = $('#lbCaption');
let lbIndex = 0;
function openLightbox(i) {
  lbIndex = (i + gItems.length) % gItems.length;
  lbImg.src = gItems[lbIndex].dataset.full;
  lbCaption.textContent = gItems[lbIndex].querySelector('span').textContent;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
gItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
$('#lbClose').addEventListener('click', closeLightbox);
$('#lbPrev').addEventListener('click', e => { e.stopPropagation(); openLightbox(lbIndex - 1); });
$('#lbNext').addEventListener('click', e => { e.stopPropagation(); openLightbox(lbIndex + 1); });
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
  if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
});

/* Reservation form -> WhatsApp */
$('#bookForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#bfName').value.trim(), ci = $('#bfIn').value, co = $('#bfOut').value;
  const err = $('#bfError');
  if (!name || !ci || !co) { err.textContent = 'Please fill your name and both dates.'; return; }
  if (co <= ci) { err.textContent = 'Check-out must be after check-in. Please adjust your dates.'; return; }
  err.textContent = '';
  const note = $('#bfNote').value.trim();
  openWA(`Assalam-o-Alaikum, I would like to reserve a room at Royalton Inn Hotel - Liberty.\n\nName: ${name}\nRoom: ${$('#bfRoom').value}\nCheck In: ${fmtDate(ci)}\nCheck Out: ${fmtDate(co)} (${nights(ci, co)} night${nights(ci, co) > 1 ? 's' : ''})\nGuests: ${$('#bfGuests').value}${note ? '\nSpecial Requests: ' + note : ''}\n\nPlease confirm availability and total price including tax. Shukriya!`);
  toast('Opening WhatsApp — just press send to complete your request.');
});

/* Contact form -> WhatsApp */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  openWA(`Assalam-o-Alaikum, my name is ${$('#cfName').value.trim()} (${$('#cfPhone').value.trim()}).\n\n${$('#cfMsg').value.trim()}`);
  toast('Opening WhatsApp with your message…');
});

$('#year').textContent = new Date().getFullYear();
