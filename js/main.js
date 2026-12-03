const menuButton = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

if (menuButton && mobileNav) {
  menuButton.addEventListener('click', function () {
    mobileNav.classList.toggle('open');
  });
}

const slides = document.querySelectorAll('.slider-slide');
const dots = document.querySelectorAll('.slider-dot');
const prevButton = document.getElementById('slider-prev');
const nextButton = document.getElementById('slider-next');
let currentSlide = 0;

function showSlide(index) {
  if (slides.length === 0) {
    return;
  }

  if (index < 0) {
    currentSlide = slides.length - 1;
  } else if (index >= slides.length) {
    currentSlide = 0;
  } else {
    currentSlide = index;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.toggle('hidden', i !== currentSlide);
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.toggle('active', i === currentSlide);
  }
}

if (prevButton && nextButton) {
  prevButton.addEventListener('click', function () {
    showSlide(currentSlide - 1);
  });

  nextButton.addEventListener('click', function () {
    showSlide(currentSlide + 1);
  });
}

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener('click', function () {
    showSlide(i);
  });
}
