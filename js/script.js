const toRoll = document.getElementById("header")
const pixelsAmount = '50'

document.addEventListener("scroll", function() {

    if (window.scrollY > pixelsAmount) {
        toRoll.classList.add("scrolled")
    } else {
        toRoll.classList.remove("scrolled")
    }
})

document.querySelector('.open-menu').addEventListener('click', e => {
    document.querySelector('header .sidebar').classList.add('open')
})

document.querySelector('.close-menu button').addEventListener('click', e => {
    document.querySelector('header .sidebar').classList.remove('open')
})

document.querySelector('.sidebar .backdrop').addEventListener('click', e => {
    document.querySelector('header .sidebar').classList.remove('open')
})

ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content h1', { origin: 'top' });

ScrollReveal().reveal('.home-img', { origin: 'bottom' });

ScrollReveal().reveal('.home-content h1', { origin: 'left' });

ScrollReveal().reveal('.home-content p', { origin: 'right' });

const typed = new Typed('.multiple-text', {
    strings: ['Sofás', 'Cadeiras', 'Colchões', 'Poltronas', 'Bancos de carro' ],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

AOS.init()

let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelectorAll('.carousel-slide');
  const totalSlides = slides.length;
  if (index >= totalSlides) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = totalSlides - 1;
  } else {
    currentSlide = index;
  }
  const offset = -currentSlide * 100;
  document.querySelector('.carousel').style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

// Initialize the first slide
showSlide(currentSlide);