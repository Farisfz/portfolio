const toggleButton = document.getElementById('darkModeToggle');
const body = document.body;
const logo = document.getElementById('banner');

toggleButton.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

  // Update button text
  if (body.classList.contains('dark-mode')) {
    toggleButton.textContent = "☀️ Light Mode";
    logo.src = 'assets/batman.png';
  } else {
    toggleButton.textContent = "🌙 Dark Mode";
    logo.src = 'assets/chillguy.jpg';
  }
});

function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

let currentSlide = 0;
let autoSlideInterval;

function moveSlide(direction) {
  const track = document.querySelector('.gallery-track');
  const images = track.querySelectorAll('img');
  const totalImages = images.length;
  
  currentSlide = (currentSlide + direction + totalImages) % totalImages;
  updateSlider();
}

function updateSlider() {
  const track = document.querySelector('.gallery-track');
  const offset = currentSlide * (100 / 3);
  track.style.transform = `translateX(-${offset}%)`;
  
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

function createDots() {
  const dotsContainer = document.querySelector('.slider-dots');
  const track = document.querySelector('.gallery-track');
  const images = track.querySelectorAll('img');
  
  images.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.onclick = () => {
      currentSlide = index;
      updateSlider();
      resetAutoSlide();
    };
    dotsContainer.appendChild(dot);
  });
}

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    moveSlide(1);
  }, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

document.addEventListener('DOMContentLoaded', () => {
  createDots();
  updateSlider();
  startAutoSlide();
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