document.documentElement.classList.add('js');

const toggleButton = document.getElementById('darkModeToggle');
const body = document.body;
const logo = document.getElementById('banner');

function setDark(on) {
  body.classList.toggle('dark-mode', on);
  toggleButton.checked = on;
  logo.src = on ? 'assets/batman.png' : 'assets/chillguy.jpg';
  localStorage.setItem('dark', on ? '1' : '0');
}

setDark(localStorage.getItem('dark') === '1');
toggleButton.addEventListener('change', () => setDark(toggleButton.checked));

// Typing effect for the hero role
const roles = ['DevOps Engineer', 'Software Engineer', 'Full-Stack Developer'];
const typed = document.getElementById('typed');
let roleIndex = 0, charIndex = roles[0].length, deleting = true;

function typeLoop() {
  const word = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typed.textContent = word.slice(0, charIndex);
  let delay = deleting ? 50 : 90;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1800; }
  else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 300; }
  setTimeout(typeLoop, delay);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(typeLoop, 1800);

// Fade cards in as they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Gallery lightbox (native <dialog> handles Esc + focus)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const photos = [...document.querySelectorAll('.gallery-grid img')];
let photoIndex = 0;

function showPhoto(step) {
  photoIndex = (photoIndex + step + photos.length) % photos.length;
  lightboxImg.src = photos[photoIndex].src;
  lightboxImg.alt = photos[photoIndex].alt;
}

photos.forEach((img, i) => img.addEventListener('click', () => {
  photoIndex = i;
  showPhoto(0);
  lightbox.showModal();
}));

lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.open) return;
  if (e.key === 'ArrowRight') showPhoto(1);
  if (e.key === 'ArrowLeft') showPhoto(-1);
});

// document.addEventListener('contextmenu', function (e) {
//   e.preventDefault();
// });

// // Disable text selection
// document.addEventListener('selectstart', function (e) {
//   e.preventDefault();
// });

// // Disable keyboard shortcuts (e.g., Ctrl+C)
// document.addEventListener('keydown', function (e) {
//   if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's' || e.key === 'p' || e.key === 'f')) {
//       e.preventDefault();
//       alert("Keyboard shortcuts are disabled on this page.");
//   }
// });
// Scrollable banners (skills, blog): auto-scroll, loop, swipeable; prev/next arrows if present.
document.querySelectorAll('.marquee--scroll').forEach((strip) => {
  const controls = document.querySelector(`.marquee-controls[data-for="${strip.id}"]`);
  const group = strip.querySelector('.marquee-group');
  const SPEED = 40; // px per second
  const playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hovered = false, focused = false, holdUntil = 0;
  let pos = 0, last = performance.now();

  const loopWidth = () => group.offsetWidth; // includes trailing gap padding
  const cardStep = () => group.children[1].offsetLeft - group.children[0].offsetLeft;

  function wrap() {
    const w = loopWidth();
    if (strip.scrollLeft >= w) strip.scrollLeft -= w;
    pos = strip.scrollLeft;
  }

  function tick(now) {
    const dt = (now - last) / 1000;
    last = now;
    if (playing && !hovered && !focused && now > holdUntil) {
      pos += SPEED * dt;
      if (pos >= loopWidth()) pos -= loopWidth();
      strip.scrollLeft = pos;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // Manual swipe/trackpad scroll: follow the user and keep the loop seamless
  strip.addEventListener('scroll', () => {
    if (Math.abs(strip.scrollLeft - pos) > 2) { holdUntil = performance.now() + 1500; wrap(); }
  });

  controls?.querySelectorAll('[data-step]').forEach((btn) => btn.addEventListener('click', () => {
    const dir = Number(btn.dataset.step);
    // jump to the identical copy first so a smooth scroll never crosses the loop seam
    if (dir < 0 && strip.scrollLeft < cardStep()) strip.scrollLeft += loopWidth();
    if (dir > 0 && strip.scrollLeft + cardStep() >= loopWidth()) strip.scrollLeft -= loopWidth();
    holdUntil = performance.now() + 2500;
    strip.scrollBy({ left: dir * cardStep(), behavior: 'smooth' });
  }));

  strip.addEventListener('mouseenter', () => { hovered = true; });
  strip.addEventListener('mouseleave', () => { hovered = false; pos = strip.scrollLeft; });
  strip.addEventListener('focusin', () => { focused = true; });
  strip.addEventListener('focusout', () => { focused = false; pos = strip.scrollLeft; });
});
