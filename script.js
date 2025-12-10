// Cart functionality
let cartCount = 0;
const cartBadge = document.querySelector('.cart .badge');
const cartButtons = document.querySelectorAll('.btn-cart');

cartButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    cartCount++;
    cartBadge.textContent = cartCount;
    
    // Animation
    button.style.transform = 'scale(1.2)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 200);
  });
});

// Wishlist functionality
const wishlistButtons = document.querySelectorAll('.wishlist');

wishlistButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    if (button.textContent === '♡') {
      button.textContent = '♥';
      button.style.color = 'red';
    } else {
      button.textContent = '♡';
      button.style.color = '';
    }
  });
});

// Slider navigation
const sliderButtons = document.querySelectorAll('.slider-btn');

sliderButtons.forEach(button => {
  button.addEventListener('click', () => {
    const grid = button.closest('.section-header').nextElementSibling;
    const scrollAmount = button.classList.contains('prev') ? -320 : 320;
    grid.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  });
});

// Partners slider
const partnersLeft = document.querySelector('.partners-slider .nav-arrow.left');
const partnersRight = document.querySelector('.partners-slider .nav-arrow.right');
const partnersGrid = document.querySelector('.partners-grid');

if (partnersLeft && partnersRight) {
  partnersLeft.addEventListener('click', () => {
    partnersGrid.scrollBy({
      left: -200,
      behavior: 'smooth'
    });
  });

  partnersRight.addEventListener('click', () => {
    partnersGrid.scrollBy({
      left: 200,
      behavior: 'smooth'
    });
  });
}

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    alert(`Thank you for subscribing with ${input.value}!`);
    input.value = '';
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});
